/** Delivery of rendered notifications to Feishu and WeCom custom bots. */

import { createHmac } from 'node:crypto'
import { buildFeishuPayload, buildProviderPayload } from './messages.js'

/**
 * Compute the Feishu custom-bot signature for one timestamp.
 * The HMAC key is `${timestamp}\n${secret}` and the signed message is empty.
 * @param {string} timestamp - Unix timestamp in seconds, as a decimal string.
 * @param {string} secret - Custom-bot signing secret.
 * @returns {string} Base64 HMAC-SHA256 signature.
 */
export function feishuSignature(timestamp, secret) {
  return createHmac('sha256', `${timestamp}\n${secret}`).update('').digest('base64')
}

/**
 * Add Feishu signature fields to a card payload when a secret is configured.
 * @param {Record<string, any>} notification - Notification payload.
 * @param {string} [secret] - Optional signing secret.
 * @param {number} [nowSeconds] - Current Unix time in seconds.
 * @returns {Record<string, any>} Final Feishu request body.
 */
export function buildFeishuRequest(notification, secret = '', nowSeconds = Math.floor(Date.now() / 1000)) {
  const body = buildFeishuPayload(notification)
  if (typeof secret === 'string' && secret !== '') {
    const timestamp = String(nowSeconds)
    body.timestamp = timestamp
    body.sign = feishuSignature(timestamp, secret)
  }
  return body
}

/**
 * Remove a webhook's URL and secret from a diagnostic before it reaches the UI or logs.
 * @param {unknown} value - Diagnostic text.
 * @param {{ url?: string, secret?: string }} credential - Credential material to redact.
 * @returns {string} Bounded, single-line diagnostic text.
 */
function safeDetail(value, credential = {}) {
  let text = String(value ?? '').replace(/\s+/gu, ' ').trim()
  if (credential.url) text = text.split(credential.url).join('[webhook]')
  if (credential.secret) text = text.split(credential.secret).join('[secret]')
  return text.slice(0, 300)
}

/**
 * Parse a JSON response body without allowing malformed output to hide the HTTP result.
 * @param {Response} response - Fetch response.
 * @returns {Promise<Record<string, any> | undefined>} Parsed JSON object when available.
 */
async function responseJson(response) {
  let text = ''
  try {
    text = await response.text()
    if (text.trim() === '') return undefined
    const parsed = JSON.parse(text)
    return parsed !== null && typeof parsed === 'object' ? parsed : undefined
  } catch {
    return undefined
  }
}

/**
 * Send one notification through a provider's custom-bot webhook.
 * Never throws for a network or upstream failure; callers receive a structured result.
 * @param {'feishu' | 'wecom'} provider - Target provider.
 * @param {{ url: string, secret?: string }} credential - Resolved webhook credential.
 * @param {Record<string, any>} notification - Notification payload.
 * @param {{ fetchImpl?: typeof fetch, timeoutMs?: number, nowSeconds?: number }} [options] - Test seams.
 * @returns {Promise<{ ok: true } | { ok: false, code: string, status?: number, detail?: string }>} Delivery result.
 */
export async function sendWebhook(provider, credential, notification, options = {}) {
  if (provider !== 'feishu' && provider !== 'wecom') {
    return { ok: false, code: 'invalid-provider' }
  }
  if (credential === null || typeof credential !== 'object'
    || typeof credential.url !== 'string' || credential.url.length === 0) {
    return { ok: false, code: 'webhook-not-configured' }
  }
  const fetchImpl = options.fetchImpl ?? globalThis.fetch
  if (typeof fetchImpl !== 'function') return { ok: false, code: 'fetch-unavailable' }

  let body
  try {
    body = provider === 'feishu'
      ? buildFeishuRequest(notification, credential.secret, options.nowSeconds)
      : buildProviderPayload(provider, notification)
  } catch (error) {
    return { ok: false, code: 'message-build-failed', detail: safeDetail(error?.message, credential) }
  }

  const timeoutMs = Number.isFinite(options.timeoutMs) && options.timeoutMs > 0 ? options.timeoutMs : 10_000
  let signal
  try {
    signal = AbortSignal.timeout(timeoutMs)
  } catch {
    signal = undefined
  }
  let response
  try {
    response = await fetchImpl(credential.url, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8', accept: 'application/json' },
      body: JSON.stringify(body),
      signal,
    })
  } catch (error) {
    return { ok: false, code: 'network-error', detail: safeDetail(error?.message, credential) }
  }

  const json = await responseJson(response)
  const status = typeof response.status === 'number' ? response.status : response.ok ? 200 : 0
  const upstream = json === undefined
    ? undefined
    : safeDetail(json.msg ?? json.errmsg ?? json.message ?? json.StatusMessage ?? '', credential)

  let success = false
  let code = 'delivery-failed'
  if (provider === 'feishu') {
    const resultCode = typeof json?.code === 'number'
      ? json.code
      : typeof json?.StatusCode === 'number' ? json.StatusCode : undefined
    success = response.ok === true && resultCode === 0
    if (resultCode === undefined && response.ok === true) code = 'unexpected-response'
  } else {
    success = response.ok === true && json?.errcode === 0
    if (json?.errcode === undefined && response.ok === true) code = 'unexpected-response'
  }
  if (success) return { ok: true }
  if (!response.ok) code = 'http-error'
  return {
    ok: false,
    code,
    ...(Number.isFinite(status) && status > 0 ? { status } : {}),
    ...(upstream ? { detail: upstream } : {}),
  }
}
