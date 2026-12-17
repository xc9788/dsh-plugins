/** Host half: persists per-Session task board statuses. */

import { execFile } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { mkdir, readFile, realpath, rename, rm, stat, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

export const name = 'task-board'
export const inject = ['webServer']

/** Exact Host route used by the Client half. */
export const ROUTE_PATH = '/local-plugin/task-board'

const MAX_BODY_BYTES = 64 * 1024
const MAX_SESSION_ID_LENGTH = 200
const USER_HISTORY_LIMIT = 50
const STATUSES = new Set(['todo', 'doing', 'done', 'paused'])
const API_REVISION = '3'
const GIT_TIMEOUT_MS = 120_000
const GIT_MAX_BUFFER = 16 * 1024 * 1024

let writeTail = Promise.resolve()

/** @returns {string} The durable task board state path under the resolved DSH home. */
function statePath() {
  const home = process.env.DSH_HOME?.trim() || join(homedir(), '.dsh')
  return join(home, 'data', 'task-board', 'state.json')
}

/** @returns {{ version: number, tasks: Record<string, { status: string, updatedAt: number }>, pins: Record<string, boolean>, hidden: Record<string, boolean> }} Empty state. */
function emptyState() {
  return { version: 1, tasks: {}, pins: {}, hidden: {} }
}

/** @returns {Promise<{ version: number, tasks: Record<string, { status: string, updatedAt: number }>, pins: Record<string, boolean>, hidden: Record<string, boolean> }>} Stored state. */
async function readState() {
  let text
  try {
    text = await readFile(statePath(), 'utf8')
  } catch (error) {
    if (error !== null && typeof error === 'object' && 'code' in error
      && (error.code === 'ENOENT' || error.code === 'ENOTDIR')) return emptyState()
    throw Object.assign(new Error('cannot read task board state', { cause: error }), { status: 500, code: 'state-read-failed' })
  }
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    throw Object.assign(new Error('invalid task board state file'), { status: 500, code: 'state-read-failed' })
  }
  if (parsed === null || typeof parsed !== 'object' || parsed.version !== 1
    || parsed.tasks === null || typeof parsed.tasks !== 'object' || Array.isArray(parsed.tasks)) {
    throw Object.assign(new Error('invalid task board state file'), { status: 500, code: 'state-read-failed' })
  }
  const tasks = {}
  for (const [sessionId, entry] of Object.entries(parsed.tasks)) {
    const status = entry !== null && typeof entry === 'object' && entry.status === 'planned' ? 'todo' : entry?.status
    if (entry === null || typeof entry !== 'object' || Array.isArray(entry)
      || typeof status !== 'string' || !STATUSES.has(status)
      || typeof entry.updatedAt !== 'number' || !Number.isFinite(entry.updatedAt)) {
      throw Object.assign(new Error('invalid task board state entry'), { status: 500, code: 'state-read-failed' })
    }
    tasks[sessionId] = { status, updatedAt: entry.updatedAt }
  }
  const pins = {}
  if (parsed.pins !== undefined && parsed.pins !== null) {
    if (typeof parsed.pins !== 'object' || Array.isArray(parsed.pins)) {
      throw Object.assign(new Error('invalid task board pin state'), { status: 500, code: 'state-read-failed' })
    }
    for (const [sessionId, pinned] of Object.entries(parsed.pins)) {
      if (typeof pinned !== 'boolean') {
        throw Object.assign(new Error('invalid task board pin entry'), { status: 500, code: 'state-read-failed' })
      }
      if (pinned) pins[sessionId] = true
    }
  }
  const hidden = {}
  if (parsed.hidden !== undefined && parsed.hidden !== null) {
    if (typeof parsed.hidden !== 'object' || Array.isArray(parsed.hidden)) {
      throw Object.assign(new Error('invalid task board hidden state'), { status: 500, code: 'state-read-failed' })
    }
    for (const [sessionId, hiddenEntry] of Object.entries(parsed.hidden)) {
      if (typeof hiddenEntry !== 'boolean') {
        throw Object.assign(new Error('invalid task board hidden entry'), { status: 500, code: 'state-read-failed' })
      }
      if (hiddenEntry) hidden[sessionId] = true
    }
  }
  return { version: 1, tasks, pins, hidden }
}

/** @param {{ version: number, tasks: Record<string, { status: string, updatedAt: number }>, pins: Record<string, boolean>, hidden: Record<string, boolean> }} state - State to persist. @returns {Promise<void>} */
async function persistState(state) {
  const file = statePath()
  await mkdir(dirname(file), { recursive: true })
  const temporary = `${file}.${process.pid}.${Date.now()}.tmp`
  try {
    await writeFile(temporary, `${JSON.stringify(state, null, 2)}\n`, 'utf8')
    await rename(temporary, file)
  } catch (error) {
    await rm(temporary, { force: true }).catch(() => {})
    throw error
  }
}

/** @param {() => Promise<unknown>} task - Serialized state mutation. @returns {Promise<unknown>} */
function serialized(task) {
  const run = writeTail.then(task, task)
  writeTail = run.then(() => {}, () => {})
  return run
}

/**
 * Read the last non-empty assistant text output for one Session.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context.
 * @param {unknown} sessionId - Session whose last output is requested.
 * @param {boolean} full - Return the complete output instead of the tooltip preview truncation.
 * @returns {Promise<{ text: string, time: number | null }>} Preview or full output text and event time.
 */
async function readLastOutput(ctx, sessionId, full = false) {
  if (typeof sessionId !== 'string' || sessionId.length === 0 || sessionId.length > MAX_SESSION_ID_LENGTH) {
    throw Object.assign(new Error('invalid session id'), { status: 400, code: 'invalid-session-id' })
  }
  const query = ctx.get('sessionQuery')
  if (query === undefined) {
    throw Object.assign(new Error('session query service unavailable'), { status: 503, code: 'session-query-unavailable' })
  }
  let snapshot
  try {
    snapshot = await query.readSurface(sessionId)
  } catch (error) {
    throw Object.assign(new Error('session output unavailable', { cause: error }), { status: 404, code: 'session-unavailable' })
  }
  const events = Array.isArray(snapshot?.events) ? snapshot.events : []
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index]
    if (event === null || typeof event !== 'object' || event.type !== 'assistant/message') continue
    const content = event.data?.message?.content ?? event.data?.content
    if (!Array.isArray(content)) continue
    const text = content
      .filter(block => block !== null && typeof block === 'object' && block.type === 'text' && typeof block.text === 'string')
      .map(block => block.text)
      .join('\n')
      .trim()
    if (text.length === 0) continue
    const limit = 8000
    const preview = full ? text : (text.length > limit ? `${text.slice(0, limit)}…` : text)
    return { text: preview, time: typeof event.time === 'number' ? event.time : null }
  }
  return { text: '', time: null }
}

/** @param {unknown} event - Raw session event. @returns {string} Non-empty assistant text output. */
function assistantOutputText(event) {
  const content = event?.data?.message?.content ?? event?.data?.content
  if (!Array.isArray(content)) return ''
  return content
    .filter(block => block !== null && typeof block === 'object' && block.type === 'text' && typeof block.text === 'string')
    .map(block => block.text)
    .join('\n')
    .trim()
}

/** @param {{ kind: string, text: string }[]} process - Ordered process entries. @param {number} limit - Maximum lines kept. @returns {{ kind: string, text: string }[]} Newest process entries within the line limit. */
function capProcessLines(process, limit = 1000) {
  const kept = []
  let remaining = limit
  for (let index = process.length - 1; index >= 0 && remaining > 0; index -= 1) {
    const entry = process[index]
    const lines = entry.text.split('\n')
    if (lines.length > remaining) {
      const tail = lines.slice(-remaining).join('\n')
      if (tail.trim() !== '') kept.unshift({ kind: entry.kind, text: tail })
      remaining = 0
      break
    }
    kept.unshift(entry)
    remaining -= lines.length
  }
  return kept
}

/** @param {unknown} event - Raw session event. @returns {{ text: string, time: number | null, attachments: number } | null} Last human-submitted prompt. */
function readSubmittedPrompt(event) {
  if (event === null || typeof event !== 'object' || event.type !== 'user/message') return null
  const data = event.data
  const message = data?.message ?? data
  if (message === null || typeof message !== 'object') return null
  const source = message.source
  if (source !== null && typeof source === 'object' && typeof source.kind === 'string' && source.kind !== 'user') return null
  const content = message.content
  if (!Array.isArray(content)) return null
  const text = content
    .filter(block => block !== null && typeof block === 'object' && block.type === 'text' && typeof block.text === 'string')
    .map(block => block.text)
    .join('\n')
    .trim()
  const attachments = content.filter(block => block !== null && typeof block === 'object'
    && (block.type === 'image' || block.type === 'file')).length
  if (text.length === 0 && attachments === 0) return null
  return { text, time: typeof event.time === 'number' ? event.time : null, attachments }
}

/** @param {readonly unknown[]} events - Assistant/tool events of the current or last turn. @returns {{ kind: string, text: string }[]} Ordered reasoning and tool-call steps. */
function readTurnProcess(events) {
  const process = []
  for (const event of events) {
    if (event === null || typeof event !== 'object' || event.type !== 'assistant/message') continue
    const content = event.data?.message?.content ?? event.data?.content
    if (!Array.isArray(content)) continue
    for (const block of content) {
      if (block === null || typeof block !== 'object') continue
      if (block.type === 'reasoning' && typeof block.text === 'string' && block.text.trim() !== '') {
        process.push({ kind: 'reasoning', text: block.text.trim() })
      } else if (block.type === 'tool-call' && typeof block.name === 'string' && block.name.trim() !== '') {
        process.push({ kind: 'tool', text: block.name.trim() })
      }
    }
  }
  return capProcessLines(process.slice(-1000), 1000)
}

/**
 * Read complete output, turn timing, and process steps for one Session.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context.
 * @param {unknown} sessionId - Session whose complete output is requested.
 * @returns {Promise<{ text: string, time: number | null, running: boolean, startedAt: number | null, durationMs: number | null, endReason: string | null, outputSeq: number | null, outputTiming: { running: boolean, startedAt: number | null, durationMs: number | null, endReason: string | null } | null, process: { kind: string, text: string }[], userHistory: { text: string, time: number | null, attachments: number, seq: number | null }[], lastUser: { text: string, time: number | null, attachments: number, seq: number | null } | null }>} Complete output payload.
 */
async function readSessionOutput(ctx, sessionId) {
  if (typeof sessionId !== 'string' || sessionId.length === 0 || sessionId.length > MAX_SESSION_ID_LENGTH) {
    throw Object.assign(new Error('invalid session id'), { status: 400, code: 'invalid-session-id' })
  }
  const query = ctx.get('sessionQuery')
  if (query === undefined) {
    throw Object.assign(new Error('session query service unavailable'), { status: 503, code: 'session-query-unavailable' })
  }
  let snapshot
  try {
    snapshot = await query.readSession(sessionId)
  } catch (error) {
    throw Object.assign(new Error('session output unavailable', { cause: error }), { status: 404, code: 'session-unavailable' })
  }
  const events = Array.isArray(snapshot?.events) ? snapshot.events : []
  let lastTurnStart = null
  let lastTurnStartIndex = -1
  let lastTurnEnd = null
  let endReason = null
  const turnStarts = new Map()
  const turnEnds = new Map()
  for (let index = 0; index < events.length; index += 1) {
    const event = events[index]
    if (event === null || typeof event !== 'object') continue
    if (event.type === 'turn/start') {
      lastTurnStart = event
      lastTurnStartIndex = index
      lastTurnEnd = null
      endReason = null
      if (typeof event.data?.turn === 'number') turnStarts.set(event.data.turn, event)
    } else if (event.type === 'turn/end' && lastTurnStart !== null) {
      lastTurnEnd = event
      endReason = typeof event.data?.reason?.kind === 'string' ? event.data.reason.kind : null
      if (typeof event.data?.turn === 'number') turnEnds.set(event.data.turn, event)
    }
  }
  const running = lastTurnStart !== null && lastTurnEnd === null
  const startedAt = typeof lastTurnStart?.time === 'number' ? lastTurnStart.time : null
  const durationMs = !running && lastTurnStart !== null && lastTurnEnd !== null
    && typeof lastTurnStart.time === 'number' && typeof lastTurnEnd.time === 'number'
    ? Math.max(0, lastTurnEnd.time - lastTurnStart.time)
    : null
  let output = null
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index]
    if (event === null || typeof event !== 'object' || event.type !== 'assistant/message') continue
    const text = assistantOutputText(event)
    if (text.length === 0) continue
    output = {
      text,
      time: typeof event.time === 'number' ? event.time : null,
      seq: typeof event.seq === 'number' ? event.seq : null,
      turn: typeof event.data?.turn === 'number' ? event.data.turn : null,
    }
    break
  }
  let outputTiming = null
  if (output !== null && output.turn !== null && turnStarts.has(output.turn)) {
    const start = turnStarts.get(output.turn)
    const end = turnEnds.get(output.turn)
    const startedAtForOutput = typeof start?.time === 'number' ? start.time : null
    outputTiming = {
      running: end === undefined,
      startedAt: startedAtForOutput,
      durationMs: end !== undefined && startedAtForOutput !== null && typeof end.time === 'number'
        ? Math.max(0, end.time - startedAtForOutput)
        : null,
      endReason: end !== undefined && typeof end.data?.reason?.kind === 'string' ? end.data.reason.kind : null,
    }
  }
  const process = readTurnProcess(events.slice(lastTurnStartIndex < 0 ? 0 : lastTurnStartIndex))
  const userHistory = []
  for (const event of events) {
    const submitted = readSubmittedPrompt(event)
    if (submitted === null) continue
    userHistory.push({ ...submitted, seq: typeof event.seq === 'number' ? event.seq : null })
  }
  const recentUserHistory = userHistory.slice(-USER_HISTORY_LIMIT)
  const lastUser = recentUserHistory.length > 0 ? recentUserHistory[recentUserHistory.length - 1] : null
  return {
    text: output === null ? '' : output.text,
    time: output === null ? null : output.time,
    running,
    startedAt,
    durationMs,
    endReason,
    outputSeq: output === null ? null : output.seq,
    outputTiming,
    process,
    userHistory: recentUserHistory,
    lastUser,
  }
}

/** @param {import('node:http').ServerResponse} res - Response. @param {number} status - Status. @param {unknown} payload - JSON body. */
function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.setHeader('x-task-board-api', API_REVISION)
  res.end(JSON.stringify(payload))
}

/** @param {import('@deepseek-ai/cordis').Context} ctx - Host context. @returns {boolean} Whether new Sessions can request a worktree here. */
function worktreeSupport(ctx) {
  const forgePanel = ctx.get('forgePanel')
  if (typeof forgePanel?.requestWorktree === 'function') return true
  if (typeof ctx.get('agents')?.get !== 'function') return false
  if (typeof ctx.get('worktrees')?.create === 'function') return true
  const workingDirectory = ctx.get('workingDirectory')
  return typeof workingDirectory?.get === 'function' && typeof workingDirectory?.set === 'function'
}

/** @param {import('@deepseek-ai/cordis').Context} ctx - Host context. @param {object} state - Board state. @returns {object} State plus current host capabilities. */
function withCapabilities(ctx, state) {
  return { ...state, capabilities: { worktree: worktreeSupport(ctx) } }
}

/**
 * Run Git without a shell and return stdout.
 * @param {string[]} args - Arguments after the shared Git safety options and `-C <cwd>`.
 * @param {string} cwd - Directory whose repository is queried.
 * @param {{ env?: Record<string, string>, allowedExitCodes?: number[] }} options - Extra environment and accepted statuses.
 * @returns {Promise<string>} Stdout.
 */
function runGit(args, cwd, { env, allowedExitCodes = [0] } = {}) {
  return new Promise((resolvePromise, reject) => {
    execFile('git', ['-c', 'core.hooksPath=/dev/null', '-c', 'core.fsmonitor=false', '-C', cwd, ...args], {
      timeout: GIT_TIMEOUT_MS,
      maxBuffer: GIT_MAX_BUFFER,
      windowsHide: true,
      env: env === undefined ? process.env : { ...process.env, ...env },
    }, (error, stdout, stderr) => {
      if (error !== null) {
        const exitCode = typeof error.code === 'number' ? error.code : -1
        if (!allowedExitCodes.includes(exitCode)) {
          const detail = String(stderr || stdout || error.message).trim()
          reject(new Error(detail || 'git command failed'))
          return
        }
      }
      resolvePromise(String(stdout))
    })
  })
}

/** @param {string} path - Candidate path. @returns {Promise<boolean>} Whether the path exists, including a dangling symlink. */
async function pathExists(path) {
  try {
    await stat(path)
    return true
  } catch (error) {
    if (error !== null && typeof error === 'object' && 'code' in error
      && (error.code === 'ENOENT' || error.code === 'ENOTDIR')) return false
    throw error
  }
}

/**
 * Generate a branch and checkout name that is valid for Git and identifies the Session.
 * @param {string} sessionId - Session that will own the checkout.
 * @returns {string} A fresh candidate name.
 */
function directWorktreeName(sessionId) {
  const id = String(sessionId)
    .replace(/^session-/u, '')
    .replace(/[^a-zA-Z0-9]/gu, '')
    .slice(0, 8)
    .toLowerCase() || 'session'
  return `dsh-${id}-${randomBytes(3).toString('hex')}`
}

/**
 * Disable repository-configured checkout filters for one command without changing Git config.
 * @param {string} checkout - New checkout whose Git config is read.
 * @returns {Promise<Record<string, string>>} Environment overrides for the checkout command.
 */
async function checkoutFilterEnv(checkout) {
  const configured = await runGit([
    'config', '--null', '--name-only', '--get-regexp', '^filter\\.',
  ], checkout, { allowedExitCodes: [0, 1] })
  const drivers = new Set()
  for (const key of configured.split('\0')) {
    const separator = key.lastIndexOf('.')
    if (separator > 'filter.'.length
      && ['clean', 'smudge', 'process', 'required'].includes(key.slice(separator + 1))) {
      drivers.add(key.slice('filter.'.length, separator))
    }
  }
  const env = { GIT_CONFIG_COUNT: String(drivers.size * 4) }
  let index = 0
  for (const driver of drivers) {
    for (const attribute of ['clean', 'smudge', 'process', 'required']) {
      env[`GIT_CONFIG_KEY_${index}`] = `filter.${driver}.${attribute}`
      env[`GIT_CONFIG_VALUE_${index}`] = attribute === 'required' ? 'false' : ''
      index++
    }
  }
  return env
}

/**
 * Create a checkout and switch a not-yet-started Session to it without any DSH worktree service.
 * This is the fallback for fresh profiles where the official forge bundle, its worktree service,
 * and its composer menu are not installed. It never uses a shell and disables checkout hooks and
 * configured filters, like the official worktree service.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context carrying Agents and Working directory.
 * @param {any} agent - Session Agent that will enter the checkout.
 * @param {string} sessionId - Session id used to name the branch.
 * @returns {Promise<Record<string, unknown>>} Worktree request result.
 */
async function createWorktreeWithoutService(ctx, agent, sessionId) {
  const workingDirectory = ctx.get('workingDirectory')
  if (workingDirectory === undefined || typeof workingDirectory.get !== 'function'
    || typeof workingDirectory.set !== 'function') {
    throw Object.assign(new Error('worktree unavailable'), { status: 503, code: 'worktree-unavailable' })
  }
  const current = workingDirectory.get(agent.session)
  if (typeof current !== 'string' || current.length === 0) throw new Error('current working directory unavailable')
  const cwd = await realpath(current)
  const repositoryRoot = await realpath((await runGit(['rev-parse', '--show-toplevel'], cwd)).trim())
  const baseCommit = (await runGit(['rev-parse', '--verify', 'HEAD^{commit}'], cwd)).trim()
  const pool = join(cwd, '.agents', 'worktrees')
  await mkdir(pool, { recursive: true })
  const ignoreFile = join(pool, '.gitignore')
  if (!(await pathExists(ignoreFile))) {
    await writeFile(ignoreFile, '*\n', { encoding: 'utf8', flag: 'wx' }).catch((error) => {
      if (!(error !== null && typeof error === 'object' && error.code === 'EEXIST')) throw error
    })
  }
  let lastError
  for (let attempt = 0; attempt < 3; attempt++) {
    const branch = directWorktreeName(sessionId)
    const target = join(pool, branch)
    if (await pathExists(target)) continue
    const existing = await runGit([
      'rev-parse', '--verify', '--quiet', `refs/heads/${branch}`,
    ], repositoryRoot, { allowedExitCodes: [0, 1] })
    if (existing.trim().length > 0) continue
    let added = false
    try {
      await runGit([
        '--work-tree', repositoryRoot, 'worktree', 'add', '--no-checkout',
        '-b', branch, '--', target, baseCommit,
      ], repositoryRoot)
      added = true
      const filterEnv = await checkoutFilterEnv(target)
      await runGit([
        '--work-tree', target, 'reset', '--hard', '--no-recurse-submodules', baseCommit,
      ], target, { env: filterEnv })
      const path = await workingDirectory.set(agent, target, AbortSignal.timeout(30_000))
      return {
        ok: true,
        mode: 'git',
        worktree: { path, branch, baseCommit, repositoryRoot },
      }
    } catch (error) {
      lastError = error
      if (added) {
        await runGit(['worktree', 'remove', '--force', '--', target], repositoryRoot).catch(() => {})
        await runGit(['branch', '-D', branch], repositoryRoot).catch(() => {})
      }
      if (!added && attempt < 2 && /already exists|already checked out|already used/iu.test(String(error))) continue
      break
    }
  }
  throw lastError ?? new Error('could not allocate a worktree name')
}

/**
 * Create or request a worktree for a Session that has not started its first turn.
 * The official forge panel path records the request and holds the first message
 * until the worktree exists. Without that service the worktree service creates
 * and enters the checkout directly; when neither official service is mounted,
 * this plugin creates the checkout and moves the Session with its own Git fallback.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context.
 * @param {string} sessionId - Session created for a quick-start message.
 * @returns {Promise<Record<string, unknown>>} Worktree request result.
 */
async function requestWorktree(ctx, sessionId) {
  const forgePanel = ctx.get('forgePanel')
  if (typeof forgePanel?.requestWorktree === 'function') {
    const sessions = ctx.get('sessions')
    const session = typeof sessions?.get === 'function' ? sessions.get(sessionId) : undefined
    if (session === undefined) {
      throw Object.assign(new Error('session unavailable'), { status: 404, code: 'session-unavailable' })
    }
    try {
      await forgePanel.requestWorktree(session, null, null, AbortSignal.timeout(30_000))
      return { ok: true, mode: 'requested' }
    } catch (error) {
      if (error === null || typeof error !== 'object' || error.code !== 'forgePanel/worktrees-unavailable') {
        throw Object.assign(new Error('worktree request failed', { cause: error }), { status: 500, code: 'worktree-failed' })
      }
    }
  }
  const worktrees = ctx.get('worktrees')
  const agents = ctx.get('agents')
  const agent = typeof agents?.get === 'function' ? agents.get(sessionId) : undefined
  if (typeof worktrees?.create === 'function' && agent !== undefined) {
    try {
      const created = await worktrees.create(agent, {}, AbortSignal.timeout(600_000))
      return {
        ok: true,
        mode: 'created',
        worktree: {
          path: created.path,
          branch: created.branch,
          baseCommit: created.baseCommit,
          repositoryRoot: created.repositoryRoot,
        },
      }
    } catch (error) {
      if (error === null || typeof error !== 'object' || error.code !== 'WORKTREE_UNAVAILABLE') {
        throw Object.assign(new Error('worktree creation failed', { cause: error }), { status: 500, code: 'worktree-failed' })
      }
    }
  }
  if (typeof agents?.get !== 'function' || typeof ctx.get('workingDirectory')?.set !== 'function') {
    throw Object.assign(new Error('worktree unavailable'), { status: 503, code: 'worktree-unavailable' })
  }
  if (agent === undefined) {
    throw Object.assign(new Error('session unavailable'), { status: 404, code: 'session-unavailable' })
  }
  try {
    return await createWorktreeWithoutService(ctx, agent, sessionId)
  } catch (error) {
    if (error !== null && typeof error === 'object' && error.code === 'worktree-unavailable') throw error
    throw Object.assign(new Error('worktree creation failed', { cause: error }), { status: 500, code: 'worktree-failed' })
  }
}

/** @param {import('node:http').IncomingMessage} req - Incoming request. @returns {Promise<unknown>} Parsed JSON body. */
async function readJsonBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.byteLength
    if (size > MAX_BODY_BYTES) throw new Error('request body too large')
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks, size).toString('utf8'))
}

/** @param {import('@deepseek-ai/cordis').Context} ctx - Host context. @param {unknown} body - Request body. @returns {Promise<{ version: number, tasks: Record<string, { status: string, updatedAt: number }>, pins: Record<string, boolean>, hidden: Record<string, boolean> }>} Updated state. */
async function mutate(ctx, body) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    throw Object.assign(new Error('invalid request'), { status: 400, code: 'invalid-request' })
  }
  if (body.action === 'delete') {
    const sessionIds = Array.isArray(body.sessionIds) ? body.sessionIds : null
    if (sessionIds === null || sessionIds.length === 0 || sessionIds.length > 500
      || sessionIds.some(id => typeof id !== 'string' || id.length === 0 || id.length > MAX_SESSION_ID_LENGTH)) {
      throw Object.assign(new Error('invalid session ids'), { status: 400, code: 'invalid-session-ids' })
    }
    // The Client only enables deletion for archived cards; hiding a card does not remove Session logs,
    // so a Host registry mismatch (for example an unavailable or stale archive projection) must not block it.
    return await serialized(async () => {
      const state = await readState()
      for (const id of sessionIds) {
        state.hidden[id] = true
        delete state.tasks[id]
        delete state.pins[id]
      }
      await persistState(state)
      return state
    })
  }
  if (body.action === 'worktree') {
    const { sessionId } = body
    if (typeof sessionId !== 'string' || sessionId.length === 0 || sessionId.length > MAX_SESSION_ID_LENGTH) {
      throw Object.assign(new Error('invalid session id'), { status: 400, code: 'invalid-session-id' })
    }
    return await requestWorktree(ctx, sessionId)
  }
  const { sessionId } = body
  if (typeof sessionId !== 'string' || sessionId.length === 0 || sessionId.length > MAX_SESSION_ID_LENGTH) {
    throw Object.assign(new Error('invalid session id'), { status: 400, code: 'invalid-session-id' })
  }
  if (body.action === 'pin' || typeof body.pinned === 'boolean') {
    if (typeof body.pinned !== 'boolean') {
      throw Object.assign(new Error('invalid pinned state'), { status: 400, code: 'invalid-pinned' })
    }
    return await serialized(async () => {
      const state = await readState()
      if (body.pinned) state.pins[sessionId] = true
      else delete state.pins[sessionId]
      await persistState(state)
      return state
    })
  }
  let { status } = body
  if (status === 'planned') status = 'todo'
  if (typeof status !== 'string' || !STATUSES.has(status)) {
    throw Object.assign(new Error('invalid status'), { status: 400, code: 'invalid-status' })
  }
  return await serialized(async () => {
    const state = await readState()
    state.tasks[sessionId] = { status, updatedAt: Date.now() }
    await persistState(state)
    return state
  })
}

/**
 * Register the owner-only read/update route for task board statuses.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context carrying WebServer.
 */
export function apply(ctx) {
  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ROUTE_PATH,
    auth: 'required',
    handler: async (req, res, peer) => {
      if (peer?.principal.kind !== 'owner') {
        sendJson(res, 403, { error: 'forbidden' })
        return
      }
      try {
        if (req.method === 'GET') {
          const params = new URL(String(req.url ?? '/'), 'http://localhost').searchParams
          const preview = params.get('preview')
          if (preview !== null) {
            const full = params.get('full') === '1'
            sendJson(res, 200, full ? await readSessionOutput(ctx, preview) : await readLastOutput(ctx, preview))
            return
          }
          sendJson(res, 200, withCapabilities(ctx, await readState()))
          return
        }
        if (req.method === 'POST') {
          sendJson(res, 200, withCapabilities(ctx, await mutate(ctx, await readJsonBody(req))))
          return
        }
        res.setHeader('allow', 'GET, POST')
        sendJson(res, 405, { error: 'method-not-allowed' })
      } catch (error) {
        const status = error !== null && typeof error === 'object' && typeof error.status === 'number' ? error.status : 500
        const code = error !== null && typeof error === 'object' && typeof error.code === 'string' ? error.code : 'internal'
        if (status === 500) console.warn('task-board: request failed', error)
        sendJson(res, status, { error: code })
      }
    },
  }), `task-board: GET/POST ${ROUTE_PATH}`)
}
