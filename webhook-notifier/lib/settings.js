/** Validation and normalization for the Webhook notifier's stored settings. */

/** Closed set of webhook providers supported by this version. */
export const PROVIDERS = ['feishu', 'wecom']

/** Closed set of workflow nodes that can produce a notification. */
export const EVENT_TYPES = ['completed', 'approval', 'question', 'planReview']

/** Maximum number of webhook channels one configuration may contain. */
export const MAX_WEBHOOKS = 10

/** All nodes are enabled for a fresh installation. */
export const DEFAULT_EVENTS = Object.freeze({
  completed: true,
  approval: true,
  question: true,
  planReview: true,
})

const WEBHOOK_ID = /^[a-z][a-z0-9-]{0,39}$/
const MAX_WORKSPACES = 500
const MAX_URL_LENGTH = 2048
const FEISHU_HOSTS = new Set(['open.feishu.cn', 'open.larksuite.com'])
const FEISHU_PREFIX = '/open-apis/bot/v2/hook/'

/**
 * Create a coded, user-presentable validation error.
 * @param {string} code - Stable machine-readable reason.
 * @param {Record<string, unknown>} [details] - Optional field context for the Client.
 * @returns {Error & { code: string }} The error to throw.
 */
export function settingsError(code, details = {}) {
  return Object.assign(new Error(code), { code, ...details })
}

/** @param {unknown} value @returns {value is Record<string, any>} */
function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/**
 * Parse settings, applying defaults for omitted fields and rejecting malformed data.
 * The same parser runs when the Host activates the plugin and when the settings page saves it.
 * @param {unknown} raw - Raw plugin config.
 * @returns {{ workspaceIds: string[], events: typeof DEFAULT_EVENTS, webhooks: Array<{ id: string, name: string, provider: 'feishu' | 'wecom', enabled: boolean }> }} Strictly shaped settings.
 */
export function parseSettings(raw) {
  if (raw === undefined || raw === null) raw = {}
  if (!isRecord(raw)) throw settingsError('invalid-settings')

  const workspaceIds = []
  if (raw.workspaceIds !== undefined) {
    if (!Array.isArray(raw.workspaceIds) || raw.workspaceIds.length > MAX_WORKSPACES) {
      throw settingsError('invalid-workspace-ids')
    }
    const seen = new Set()
    for (const id of raw.workspaceIds) {
      if (typeof id !== 'string' || id.trim().length === 0 || id.length > 200) {
        throw settingsError('invalid-workspace-ids')
      }
      if (seen.has(id)) continue
      seen.add(id)
      workspaceIds.push(id)
    }
  }

  const events = { ...DEFAULT_EVENTS }
  if (raw.events !== undefined) {
    if (!isRecord(raw.events)) throw settingsError('invalid-events')
    for (const key of EVENT_TYPES) {
      if (raw.events[key] === undefined) continue
      if (typeof raw.events[key] !== 'boolean') throw settingsError('invalid-events')
      events[key] = raw.events[key]
    }
  }

  const webhooks = []
  if (raw.webhooks !== undefined) {
    if (!Array.isArray(raw.webhooks) || raw.webhooks.length > MAX_WEBHOOKS) {
      throw settingsError('invalid-webhooks')
    }
    const ids = new Set()
    for (const entry of raw.webhooks) {
      if (!isRecord(entry) || typeof entry.id !== 'string' || !WEBHOOK_ID.test(entry.id)) {
        throw settingsError('invalid-webhook')
      }
      if (ids.has(entry.id)) throw settingsError('duplicate-webhook-id', { webhookId: entry.id })
      ids.add(entry.id)
      if (typeof entry.name !== 'string') throw settingsError('invalid-webhook-name', { webhookId: entry.id })
      const name = entry.name.trim()
      if (name.length === 0 || name.length > 60) {
        throw settingsError('invalid-webhook-name', { webhookId: entry.id })
      }
      if (!PROVIDERS.includes(entry.provider)) {
        throw settingsError('invalid-webhook-provider', { webhookId: entry.id })
      }
      if (entry.enabled !== undefined && typeof entry.enabled !== 'boolean') {
        throw settingsError('invalid-webhook', { webhookId: entry.id })
      }
      webhooks.push({ id: entry.id, name, provider: entry.provider, enabled: entry.enabled !== false })
    }
  }

  return { workspaceIds, events, webhooks }
}

/**
 * Validate and normalize one provider webhook URL. Restricting hosts prevents the settings
 * endpoint from becoming an arbitrary HTTP client on the user's machine.
 * @param {'feishu' | 'wecom'} provider - Target provider.
 * @param {unknown} value - User-entered URL.
 * @returns {string} The normalized URL to store as a credential.
 */
export function validateWebhookUrl(provider, value) {
  if (typeof value !== 'string') throw settingsError('invalid-webhook-url')
  const text = value.trim()
  if (text.length === 0 || text.length > MAX_URL_LENGTH) throw settingsError('invalid-webhook-url')
  let url
  try {
    url = new URL(text)
  } catch {
    throw settingsError('invalid-webhook-url')
  }
  if (url.protocol !== 'https:' || url.username !== '' || url.password !== '' || url.hash !== '') {
    throw settingsError('invalid-webhook-url')
  }
  if (provider === 'feishu') {
    if (!FEISHU_HOSTS.has(url.hostname)
      || !url.pathname.startsWith(FEISHU_PREFIX)
      || url.pathname.length === FEISHU_PREFIX.length) {
      throw settingsError('invalid-webhook-url')
    }
  } else if (provider === 'wecom') {
    if (url.hostname !== 'qyapi.weixin.qq.com'
      || url.pathname !== '/cgi-bin/webhook/send'
      || (url.searchParams.get('key') ?? '').trim() === '') {
      throw settingsError('invalid-webhook-url')
    }
  } else {
    throw settingsError('invalid-webhook-provider')
  }
  return url.toString()
}
