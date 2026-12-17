/** Credential-record helpers. Webhook URLs and signing secrets never enter plugin config. */

/** Credential key prefix; must be a valid lowercase-hyphenated scope segment. */
export const CREDENTIAL_SCOPE = 'webhook-notifier'

/**
 * Address the credential record owned by one configured webhook.
 * @param {string} webhookId - Validated webhook id.
 * @returns {string} Credential key in `<scope>/<id>` form.
 */
export function credentialKeyFor(webhookId) {
  return `${CREDENTIAL_SCOPE}/${webhookId}`
}

/**
 * Read a stored secret payload without trusting the record shape.
 * @param {unknown} record - Value returned by `ctx.credentials.readRecord`.
 * @returns {{ url: string, secret: string } | undefined} Credential payload when complete.
 */
export function credentialFromRecord(record) {
  if (record === null || typeof record !== 'object' || record.kind !== 'grant') return undefined
  const payload = record.payload
  if (payload === null || typeof payload !== 'object') return undefined
  if (typeof payload.url !== 'string' || payload.url.length === 0) return undefined
  return {
    url: payload.url,
    secret: typeof payload.secret === 'string' ? payload.secret : '',
  }
}

/**
 * Build the stored grant-shaped record for one webhook.
 * @param {{ url: string, secret?: string }} credential - Validated credential payload.
 * @returns {{ kind: 'grant', payload: { version: 1, url: string, secret?: string } }} Credential record.
 */
export function recordFromCredential(credential) {
  const payload = { version: 1, url: credential.url }
  if (typeof credential.secret === 'string' && credential.secret !== '') payload.secret = credential.secret
  return { kind: 'grant', payload }
}
