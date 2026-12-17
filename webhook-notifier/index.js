/** Host half: watches associated workspaces, builds notifications, and posts them to Feishu / WeCom bots. */

import { parseSettings, validateWebhookUrl } from './lib/settings.js'
import { credentialFromRecord, credentialKeyFor, recordFromCredential } from './lib/records.js'
import { sendWebhook } from './lib/delivery.js'
import { testNotification } from './lib/messages.js'
import {
  latestAssistantText,
  latestTitle,
  parsePlanArguments,
  parseQuestionArguments,
  toolResultIsPending,
} from './lib/session-events.js'

export const name = 'webhook-notifier'
export const inject = ['webServer']

/** Exact owner-only route used by the settings page. */
export const ROUTE_PATH = '/local-plugin/webhook-notifier'

const MAX_BODY_BYTES = 128 * 1024
const APPROVAL_DELAY_MS = 450
const TOOL_CALL_DELAY_MS = 450
const NOTIFICATION_MEMORY = 2000
const WEBHOOK_ID = /^[a-z][a-z0-9-]{0,39}$/

/** @param {number} status @param {string} code @param {Record<string, unknown>} [extra] @returns {Error & { status: number, code: string }} */
function httpError(status, code, extra = {}) {
  return Object.assign(new Error(code), { status, code, ...extra })
}

/** @param {import('node:http').ServerResponse} res @param {number} status @param {unknown} payload */
function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.setHeader('x-webhook-notifier-api', '1')
  res.end(JSON.stringify(payload))
}

/** @param {import('node:http').IncomingMessage} req @returns {Promise<Record<string, any>>} */
async function readJsonBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    size += buffer.byteLength
    if (size > MAX_BODY_BYTES) throw httpError(413, 'request-too-large')
    chunks.push(buffer)
  }
  let parsed
  try {
    parsed = JSON.parse(Buffer.concat(chunks, size).toString('utf8'))
  } catch {
    throw httpError(400, 'invalid-json')
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw httpError(400, 'invalid-request')
  }
  return parsed
}

/** @param {unknown} value @returns {string} A short, single-line diagnostic without credentials. */
function safeMessage(value) {
  return String(value instanceof Error ? value.message : value ?? '')
    .replace(/\s+/gu, ' ')
    .trim()
    .slice(0, 400)
}

/**
 * Read the workspace choices and distinguish a truly empty registry from an unavailable one.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context.
 * @returns {{ workspaces: Array<{ id: string, title: string, path: string, sessionCount: number }>, error: string | null }} Workspace choices and service state.
 */
function readWorkspaceState(ctx) {
  const registry = ctx.get('workspaceRegistry')
  if (typeof registry?.list !== 'function') {
    return { workspaces: [], error: 'workspace-service-unavailable' }
  }
  try {
    const result = []
    for (const workspace of registry.list()) {
      if (workspace === null || typeof workspace !== 'object') continue
      let sessionCount = 0
      try {
        if (Array.isArray(workspace.sessionIds)) sessionCount = workspace.sessionIds.length
      } catch {
        // A live registry update can make one getter throw; the workspace stays selectable.
      }
      result.push({
        id: String(workspace.id),
        title: String(workspace.title ?? ''),
        path: String(workspace.path ?? ''),
        sessionCount,
      })
    }
    return { workspaces: result, error: null }
  } catch {
    return { workspaces: [], error: 'workspace-list-failed' }
  }
}

/** @param {any} credentials @param {string} webhookId @returns {Promise<{ url: string, secret: string } | undefined>} */
async function readCredential(credentials, webhookId) {
  if (typeof credentials?.readRecord !== 'function') return undefined
  return credentialFromRecord(await credentials.readRecord(credentialKeyFor(webhookId)))
}

/**
 * Read settings for the browser without exposing URLs or signing secrets.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context.
 * @param {ReturnType<typeof parseSettings>} settings - Non-secret settings.
 */
async function describeSettings(ctx, settings) {
  const credentials = ctx.get('credentials')
  const webhooks = []
  for (const webhook of settings.webhooks) {
    let credential
    try {
      credential = await readCredential(credentials, webhook.id)
    } catch {
      credential = undefined
    }
    webhooks.push({
      ...webhook,
      configured: Boolean(credential?.url),
      secretConfigured: Boolean(credential?.secret),
    })
  }
  return { ...settings, webhooks }
}

/** @param {import('@deepseek-ai/cordis').Context} ctx @returns {{ configEditor: boolean, credentials: boolean, workspaces: boolean }} */
function capabilitiesOf(ctx) {
  const editor = ctx.get('configEditor')
  const credentials = ctx.get('credentials')
  const registry = ctx.get('workspaceRegistry')
  return {
    configEditor: typeof editor?.edit === 'function',
    credentials: typeof credentials?.modifyRecord === 'function' && typeof credentials?.readRecord === 'function',
    workspaces: typeof registry?.list === 'function',
  }
}

/** @param {import('@deepseek-ai/cordis').Context} ctx @returns {any} The config editor entry for this plugin. */
function configEntryOf(ctx) {
  if (ctx.fiber?.entry !== undefined) return ctx.fiber.entry
  const editor = ctx.get('configEditor')
  if (typeof editor?.entries !== 'function') return undefined
  try {
    return editor.entries().find(entry => entry.options?.id === 'webhook-notifier'
      || entry.options?.name === '@local/webhook-notifier')
  } catch {
    return undefined
  }
}

/**
 * Apply the Host plugin.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context.
 * @param {unknown} rawConfig - Raw config persisted in the profile patch.
 */
export function apply(ctx, rawConfig) {
  let settings
  try {
    settings = parseSettings(rawConfig)
  } catch (error) {
    throw new Error(`webhook-notifier: invalid configuration (${typeof error?.code === 'string' ? error.code : 'unknown'})`)
  }

  let disposed = false
  /** @type {Map<string, ReturnType<typeof setTimeout>>} */
  const timers = new Map()
  /** @type {Set<string>} */
  const pendingApprovals = new Set()
  /** @type {Set<string>} */
  const pendingQuestionApprovals = new Set()
  /** @type {Map<string, { kind: 'question' | 'planReview', timerKey: string, time: number, questions?: any[], planText?: string }>} */
  const pendingToolCalls = new Map()
  /** @type {Set<string>} */
  const notified = new Set()
  let questionRequestSequence = 0

  /** @param {string} key @param {number} delay @param {() => void} run */
  function later(key, delay, run) {
    if (disposed) return
    const previous = timers.get(key)
    if (previous !== undefined) clearTimeout(previous)
    const timer = setTimeout(() => {
      timers.delete(key)
      if (disposed) return
      try {
        run()
      } catch (error) {
        console.warn(`webhook-notifier: scheduled action failed (${typeof error?.code === 'string' ? error.code : 'unexpected'})`)
      }
    }, delay)
    if (typeof timer.unref === 'function') timer.unref()
    timers.set(key, timer)
  }

  /** @param {string} key */
  function cancel(key) {
    const timer = timers.get(key)
    if (timer !== undefined) {
      clearTimeout(timer)
      timers.delete(key)
    }
  }

  /** @param {string} sessionId @param {string} suffix @returns {string} */
  function approvalKey(sessionId, suffix) {
    return `approval\u0000${sessionId}\u0000${suffix}`
  }

  /** @param {string} sessionId @param {string} callId @returns {string} */
  function callKey(sessionId, callId) {
    return `tool\u0000${sessionId}\u0000${callId}`
  }

  /** @returns {boolean} Whether any enabled webhook can receive a notification. */
  function hasEnabledWebhook() {
    return settings.webhooks.some(webhook => webhook.enabled)
  }

  /** @param {any} session @returns {{ id: string, title: string, path: string } | undefined} */
  function associatedWorkspace(session) {
    if (settings.workspaceIds.length === 0) return undefined
    const registry = ctx.get('workspaceRegistry')
    if (typeof registry?.list !== 'function') return undefined
    let workspaces
    try {
      workspaces = registry.list()
    } catch {
      return undefined
    }
    const selected = new Set(settings.workspaceIds)
    let cwdMatch
    const cwd = typeof session?.header?.cwd === 'string' ? session.header.cwd.replace(/[\\/]+$/u, '') : undefined
    for (const workspace of workspaces) {
      if (workspace === null || typeof workspace !== 'object' || !selected.has(workspace.id)) continue
      let sessionIds = []
      try {
        sessionIds = Array.isArray(workspace.sessionIds) ? workspace.sessionIds : []
      } catch {
        sessionIds = []
      }
      if (sessionIds.includes(session.id)) {
        return { id: workspace.id, title: typeof workspace.title === 'string' ? workspace.title : '', path: String(workspace.path ?? '') }
      }
      if (cwdMatch === undefined && cwd !== undefined && typeof workspace.path === 'string'
        && workspace.path.replace(/[\\/]+$/u, '') === cwd) {
        cwdMatch = { id: workspace.id, title: typeof workspace.title === 'string' ? workspace.title : '', path: workspace.path }
      }
    }
    return cwdMatch
  }

  /** @param {any} session @returns {string} */
  function sessionTitle(session) {
    try {
      const current = ctx.get('sessionTitle')?.get?.(session)
      if (typeof current?.title === 'string' && current.title.trim() !== '') return current.title.trim()
    } catch {
      // Fall back to the committed log below.
    }
    try {
      const events = typeof session.snapshotEvents === 'function' ? session.snapshotEvents() : []
      const fromLog = latestTitle(events)
      if (fromLog !== '') return fromLog
    } catch {
      // A disposed Session is not readable; the notification still has a safe fallback title.
    }
    return '未命名会话'
  }

  /** @param {any} session @param {number | undefined} turn @returns {string} */
  function assistantOutput(session, turn) {
    try {
      const events = typeof session.snapshotEvents === 'function' ? session.snapshotEvents() : []
      return latestAssistantText(events, turn)
    } catch {
      return ''
    }
  }

  /**
   * Deliver a notification to every enabled webhook once for this plugin activation.
   * @param {'completed' | 'approval' | 'question' | 'planReview'} kind - Workflow node.
   * @param {Record<string, any>} notification - Message fields.
   * @param {string} key - Stable per-event dedupe key.
   */
  async function deliver(kind, notification, key) {
    if (!settings.events[kind] || !hasEnabledWebhook() || notified.has(key)) return
    notified.add(key)
    if (notified.size > NOTIFICATION_MEMORY) {
      const oldest = notified.values().next().value
      if (oldest !== undefined) notified.delete(oldest)
    }
    const credentials = ctx.get('credentials')
    if (typeof credentials?.readRecord !== 'function') {
      console.warn('webhook-notifier: credentials service unavailable; notification skipped')
      return
    }
    const targets = settings.webhooks.filter(webhook => webhook.enabled)
    await Promise.allSettled(targets.map(async (webhook) => {
      try {
        const credential = await readCredential(credentials, webhook.id)
        if (credential === undefined) {
          console.warn(`webhook-notifier: webhook "${webhook.id}" has no stored URL; notification skipped`)
          return
        }
        const result = await sendWebhook(webhook.provider, credential, notification)
        if (!result.ok) {
          console.warn(`webhook-notifier: delivery to webhook "${webhook.id}" failed (${result.code}`
            + `${typeof result.status === 'number' ? `, HTTP ${result.status}` : ''})`)
        }
      } catch (error) {
        console.warn(`webhook-notifier: delivery to webhook "${webhook.id}" failed (`
          + `${typeof error?.code === 'string' ? error.code : 'unexpected'})`)
      }
    }))
  }

  /** @param {string} kind @param {Record<string, any>} notification @param {string} key */
  function dispatch(kind, notification, key) {
    void deliver(kind, notification, key).catch(() => {
      console.warn(`webhook-notifier: notification dispatch failed (${kind})`)
    })
  }

  /**
   * Decide which workflow action a Session event represents, if any.
   * @param {any} session - Live Session.
   * @param {Record<string, any>} event - Committed Session event.
   */
  function onSessionEvent(session, event) {
    if (disposed || session === null || typeof session !== 'object' || event === null || typeof event !== 'object') return
    try {
      const origin = session.header?.origin
      if (origin === 'subagent' || origin === 'side') return
      const eventTime = typeof event.time === 'number' ? event.time : Date.now()

      if (event.type === 'approval/decided') {
        const id = String(event.data?.id ?? '')
        if (id === '') return
        const key = approvalKey(String(session.id), id)
        pendingApprovals.delete(key)
        cancel(key)
        return
      }

      if (event.type === 'tool/result') {
        const callId = String(event.data?.message?.toolCallId ?? '')
        if (callId === '') return
        const key = callKey(String(session.id), callId)
        const pending = pendingToolCalls.get(key)
        if (pending === undefined) return
        if (pending.kind === 'question' && toolResultIsPending(event)) return
        pendingToolCalls.delete(key)
        cancel(pending.timerKey)
        return
      }

      if (event.type === 'user/message') {
        const source = event.data?.source
        if (source?.kind !== 'user-question-reply' || typeof source.callId !== 'string') return
        const key = callKey(String(session.id), source.callId)
        const pending = pendingToolCalls.get(key)
        if (pending?.kind !== 'question') return
        pendingToolCalls.delete(key)
        cancel(pending.timerKey)
        return
      }

      if (event.type === 'approval/asked') {
        if (!settings.events.approval || !hasEnabledWebhook()) return
        const approvalId = String(event.data?.id ?? '')
        if (approvalId === '' || session.id === undefined) return
        const workspace = associatedWorkspace(session)
        if (workspace === undefined) return
        const key = approvalKey(String(session.id), approvalId)
        pendingApprovals.add(key)
        later(key, APPROVAL_DELAY_MS, () => {
          if (!pendingApprovals.delete(key)) return
          dispatch('approval', {
            type: 'approval',
            sessionTitle: sessionTitle(session),
            workspaceTitle: workspace.title,
            time: eventTime,
            toolName: typeof event.data?.toolName === 'string' ? event.data.toolName : '',
            reason: typeof event.data?.reason === 'string' ? event.data.reason : '',
          }, key)
        })
        return
      }

      if (event.type === 'tool/call') {
        const toolName = event.data?.name
        const callId = String(event.data?.callId ?? '')
        if (callId === '' || (toolName !== 'ask_user_question' && toolName !== 'exit_plan_mode')) return
        const kind = toolName === 'ask_user_question' ? 'question' : 'planReview'
        if (!settings.events[kind] || !hasEnabledWebhook()) return
        const workspace = associatedWorkspace(session)
        if (workspace === undefined) return
        const questions = kind === 'question' ? parseQuestionArguments(event.data?.arguments) : undefined
        const planText = kind === 'planReview' ? parsePlanArguments(event.data?.arguments) : undefined
        if (kind === 'question' && questions.length === 0) return
        if (kind === 'planReview' && planText === '') return
        const key = callKey(String(session.id), callId)
        const timerKey = `${kind}\u0000${String(session.id)}\u0000${callId}`
        pendingToolCalls.set(key, {
          kind,
          timerKey,
          time: eventTime,
          ...(questions === undefined ? {} : { questions }),
          ...(planText === undefined ? {} : { planText }),
        })
        later(timerKey, TOOL_CALL_DELAY_MS, () => {
          const pending = pendingToolCalls.get(key)
          if (pending === undefined || pending.kind !== kind) return
          pendingToolCalls.delete(key)
          dispatch(kind, {
            type: kind,
            sessionTitle: sessionTitle(session),
            workspaceTitle: workspace.title,
            time: pending.time,
            ...(kind === 'question'
              ? { questions: pending.questions ?? [] }
              : { planText: pending.planText ?? '' }),
          }, timerKey)
        })
        return
      }

      if (event.type === 'turn/end') {
        if (event.data?.reason?.kind !== 'completed' || !settings.events.completed || !hasEnabledWebhook()) return
        const workspace = associatedWorkspace(session)
        if (workspace === undefined) return
        const turn = typeof event.data?.turn === 'number' ? event.data.turn : undefined
        const seq = event.seq ?? event.time ?? Date.now()
        const key = `completed\u0000${String(session.id)}\u0000${String(seq)}`
        later(key, 0, () => {
          dispatch('completed', {
            type: 'completed',
            sessionTitle: sessionTitle(session),
            workspaceTitle: workspace.title,
            time: eventTime,
            outputText: assistantOutput(session, turn) || '（本轮没有文本输出）',
          }, key)
        })
      }
    } catch (error) {
      console.warn(`webhook-notifier: session event handling failed (${typeof error?.code === 'string' ? error.code : 'unexpected'})`)
    }
  }

  /**
   * Watch approval-intent user questions, which can be raised directly through
   * `ctx.userQuestions.ask()` without an `ask_user_question` tool call (for
   * example computer-use application access). The request is observed before
   * the existing answerer chain and delegated to unchanged.
   * @param {Record<string, any>} request - `user-questions/request` payload.
   * @returns {string | undefined} Pending-notification key, if one was scheduled.
   */
  function observeUserQuestionApproval(request) {
    if (disposed || !settings.events.approval || !hasEnabledWebhook()) return undefined
    const questions = Array.isArray(request?.questions) ? request.questions : []
    const approval = questions.find(question => question?.intent?.kind === 'approval')
    if (approval === undefined) return undefined
    const agent = request.agent
    const sessionId = typeof agent?.id === 'string' ? agent.id : ''
    if (sessionId === '') return undefined
    const session = ctx.get('sessions')?.get?.(sessionId) ?? agent.session
    if (session === null || typeof session !== 'object') return undefined
    const origin = session.header?.origin
    if (origin === 'subagent' || origin === 'side') return undefined
    const workspace = associatedWorkspace(session)
    if (workspace === undefined) return undefined
    const subject = typeof approval.intent?.subject?.name === 'string' ? approval.intent.subject.name : ''
    const prompt = typeof approval.question === 'string' ? approval.question : ''
    const reason = `${subject !== '' ? `${subject}：` : ''}${prompt}`.trim()
    const key = `question-approval\u0000${sessionId}\u0000${++questionRequestSequence}`
    pendingQuestionApprovals.add(key)
    later(key, APPROVAL_DELAY_MS, () => {
      if (!pendingQuestionApprovals.delete(key)) return
      dispatch('approval', {
        type: 'approval',
        sessionTitle: sessionTitle(session),
        workspaceTitle: workspace.title,
        time: Date.now(),
        toolName: '',
        reason,
      }, key)
    })
    return key
  }

  /**
   * Observe an approval-intent question without changing who answers it.
   * @param {Record<string, any>} request - `user-questions/request` payload.
   * @param {() => unknown} next - The remaining answerer chain.
   * @returns {unknown} The original chain result.
   */
  function onUserQuestionRequest(request, next) {
    let key
    try {
      key = observeUserQuestionApproval(request)
    } catch {
      key = undefined
    }
    let result
    try {
      result = next()
    } catch (error) {
      if (key !== undefined) {
        pendingQuestionApprovals.delete(key)
        cancel(key)
      }
      throw error
    }
    if (key !== undefined) {
      Promise.resolve(result).then(() => {
        pendingQuestionApprovals.delete(key)
        cancel(key)
      }, () => {
        pendingQuestionApprovals.delete(key)
        cancel(key)
      })
    }
    return result
  }

  ctx.on('session/event', onSessionEvent, { global: true })
  ctx.on('user-questions/request', onUserQuestionRequest, { global: true, prepend: true })
  ctx.effect(() => () => {
    disposed = true
    for (const timer of timers.values()) clearTimeout(timer)
    timers.clear()
    pendingApprovals.clear()
    pendingQuestionApprovals.clear()
    pendingToolCalls.clear()
    notified.clear()
  }, 'webhook-notifier: timers')

  /** @returns {Promise<any>} */
  async function readState() {
    const workspaceState = readWorkspaceState(ctx)
    const capabilities = capabilitiesOf(ctx)
    if (workspaceState.error !== null) capabilities.workspaces = false
    return {
      settings: await describeSettings(ctx, settings),
      workspaces: workspaceState.workspaces,
      workspaceError: workspaceState.error,
      capabilities,
    }
  }

  /**
   * Validate and persist settings posted by the settings page.
   * @param {Record<string, any>} body - Save request.
   */
  async function saveSettings(body) {
    let nextSettings
    try {
      nextSettings = parseSettings(body.settings)
    } catch (error) {
      throw httpError(400, typeof error?.code === 'string' ? error.code : 'invalid-settings',
        error?.webhookId ? { webhookId: error.webhookId } : {})
    }
    const credentials = ctx.get('credentials')
    if (typeof credentials?.readRecord !== 'function' || typeof credentials?.modifyRecord !== 'function') {
      throw httpError(503, 'credentials-unavailable')
    }
    const editor = ctx.get('configEditor')
    const entry = configEntryOf(ctx)
    if (typeof editor?.edit !== 'function' || entry === undefined) {
      throw httpError(503, 'config-editor-unavailable')
    }
    const updates = body.credentials !== null && typeof body.credentials === 'object' && !Array.isArray(body.credentials)
      ? body.credentials
      : {}
    const previousRawRecords = new Map()
    const nextRecords = new Map()
    for (const webhook of nextSettings.webhooks) {
      const previous = await credentials.readRecord(credentialKeyFor(webhook.id))
      previousRawRecords.set(webhook.id, previous)
      const update = Object.hasOwn(updates, webhook.id) ? updates[webhook.id] : undefined
      if (update !== undefined && (update === null || typeof update !== 'object' || Array.isArray(update))) {
        throw httpError(400, 'invalid-credentials', { webhookId: webhook.id })
      }
      const existing = credentialFromRecord(previous)
      const suppliedUrl = typeof update?.url === 'string' ? update.url.trim() : ''
      let url = suppliedUrl !== '' ? suppliedUrl : existing?.url ?? ''
      if (url === '') throw httpError(400, 'webhook-url-required', { webhookId: webhook.id })
      try {
        url = validateWebhookUrl(webhook.provider, url)
      } catch (error) {
        throw httpError(400, typeof error?.code === 'string' ? error.code : 'invalid-webhook-url',
          { webhookId: webhook.id })
      }
      let secret = webhook.provider === 'feishu' ? existing?.secret ?? '' : ''
      if (update?.clearSecret === true) secret = ''
      if (typeof update?.secret === 'string' && update.secret.trim() !== '') secret = update.secret.trim()
      if (secret.length > 1000) throw httpError(400, 'invalid-webhook-secret', { webhookId: webhook.id })
      nextRecords.set(webhook.id, recordFromCredential({ url, secret }))
    }

    /** Restore the raw credential records captured before this save started. */
    async function restoreCredentialRecords(ids) {
      let complete = true
      for (const id of ids) {
        try {
          const previous = previousRawRecords.get(id)
          if (previous === undefined) {
            if (typeof credentials.deleteRecord !== 'function') throw new Error('deleteRecord unavailable')
            await credentials.deleteRecord(credentialKeyFor(id))
          } else {
            await credentials.modifyRecord(credentialKeyFor(id), async () => previous)
          }
        } catch {
          complete = false
        }
      }
      return complete
    }

    const writtenIds = []
    try {
      for (const webhook of nextSettings.webhooks) {
        writtenIds.push(webhook.id)
        await credentials.modifyRecord(credentialKeyFor(webhook.id), async () => nextRecords.get(webhook.id))
      }
    } catch (error) {
      const restored = await restoreCredentialRecords(writtenIds)
      throw httpError(500, 'save-failed', {
        detail: safeMessage(error) + (restored ? '' : ' · credential rollback incomplete'),
      })
    }
    try {
      await editor.edit(entry, current => ({
        ...current,
        workspaceIds: nextSettings.workspaceIds,
        events: nextSettings.events,
        webhooks: nextSettings.webhooks,
      }))
    } catch (error) {
      const restored = await restoreCredentialRecords(writtenIds)
      throw httpError(500, 'save-failed', {
        detail: safeMessage(error) + (restored ? '' : ' · credential rollback incomplete'),
      })
    }

    const previousIds = new Set(settings.webhooks.map(webhook => webhook.id))
    const nextIds = new Set(nextSettings.webhooks.map(webhook => webhook.id))
    settings = nextSettings
    await Promise.allSettled([...previousIds].filter(id => !nextIds.has(id)).map(async (id) => {
      if (typeof credentials.deleteRecord === 'function') await credentials.deleteRecord(credentialKeyFor(id))
    }))
  }

  /** @param {Record<string, any>} body - Test request. */
  async function testWebhook(body) {
    const id = typeof body.id === 'string' ? body.id : ''
    if (!WEBHOOK_ID.test(id)) throw httpError(400, 'invalid-webhook')
    const webhook = settings.webhooks.find(item => item.id === id)
    if (webhook === undefined) throw httpError(404, 'webhook-not-found')
    const credentials = ctx.get('credentials')
    if (typeof credentials?.readRecord !== 'function') throw httpError(503, 'credentials-unavailable')
    let credential
    try {
      credential = await readCredential(credentials, webhook.id)
    } catch {
      throw httpError(500, 'credentials-read-failed')
    }
    if (credential === undefined) return { ok: false, error: 'webhook-not-configured' }
    const result = await sendWebhook(webhook.provider, credential, testNotification())
    if (result.ok) return { ok: true }
    return {
      ok: false,
      error: 'delivery-failed',
      code: result.code,
      ...(typeof result.status === 'number' ? { status: result.status } : {}),
      ...(typeof result.detail === 'string' && result.detail !== '' ? { detail: result.detail } : {}),
    }
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ROUTE_PATH,
    auth: 'required',
    handler: async (req, res, peer) => {
      if (peer?.principal?.kind !== 'owner') {
        sendJson(res, 403, { error: 'forbidden' })
        return
      }
      try {
        if (req.method === 'GET') {
          sendJson(res, 200, await readState())
          return
        }
        if (req.method === 'POST') {
          const body = await readJsonBody(req)
          if (body.action === 'save') {
            await saveSettings(body)
            sendJson(res, 200, { ok: true })
            return
          }
          if (body.action === 'test') {
            sendJson(res, 200, await testWebhook(body))
            return
          }
          throw httpError(400, 'invalid-action')
        }
        res.setHeader('allow', 'GET, POST')
        sendJson(res, 405, { error: 'method-not-allowed' })
      } catch (error) {
        const status = typeof error?.status === 'number' ? error.status : 500
        const code = typeof error?.code === 'string' ? error.code : 'internal'
        if (status >= 500) console.warn(`webhook-notifier: request failed (${code})`)
        sendJson(res, status, {
          error: code,
          ...(typeof error?.webhookId === 'string' ? { webhookId: error.webhookId } : {}),
          ...(typeof error?.detail === 'string' && error.detail !== '' ? { detail: error.detail } : {}),
        })
      }
    },
  }), `webhook-notifier: GET/POST ${ROUTE_PATH}`)
}

/** Exposed for focused unit tests without booting a Host. */
export const __test = { configEntryOf }
