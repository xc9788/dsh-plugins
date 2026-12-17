import test from 'node:test'
import assert from 'node:assert/strict'
import { parseSettings, validateWebhookUrl, DEFAULT_EVENTS } from '../lib/settings.js'
import {
  credentialFromRecord,
  credentialKeyFor,
  recordFromCredential,
} from '../lib/records.js'

test('parseSettings uses safe defaults and normalizes valid settings', () => {
  assert.deepEqual(parseSettings(undefined), {
    workspaceIds: [],
    events: DEFAULT_EVENTS,
    webhooks: [],
  })

  const parsed = parseSettings({
    workspaceIds: ['ws-a', 'ws-a', 'ws-b'],
    events: { completed: false, approval: true },
    webhooks: [
      { id: 'w-feishu', name: '  Team bot  ', provider: 'feishu', enabled: false, configured: true, url: 'ignored' },
      { id: 'w-wecom', name: 'Delivery', provider: 'wecom' },
    ],
  })
  assert.deepEqual(parsed.workspaceIds, ['ws-a', 'ws-b'])
  assert.deepEqual(parsed.events, {
    completed: false,
    approval: true,
    question: true,
    planReview: true,
  })
  assert.deepEqual(parsed.webhooks, [
    { id: 'w-feishu', name: 'Team bot', provider: 'feishu', enabled: false },
    { id: 'w-wecom', name: 'Delivery', provider: 'wecom', enabled: true },
  ])
})

test('parseSettings rejects malformed values', () => {
  assert.throws(() => parseSettings([]), { code: 'invalid-settings' })
  assert.throws(() => parseSettings({ workspaceIds: 'ws-a' }), { code: 'invalid-workspace-ids' })
  assert.throws(() => parseSettings({ workspaceIds: [''] }), { code: 'invalid-workspace-ids' })
  assert.throws(() => parseSettings({ events: { completed: 'yes' } }), { code: 'invalid-events' })
  assert.throws(() => parseSettings({ webhooks: {} }), { code: 'invalid-webhooks' })
  assert.throws(() => parseSettings({ webhooks: [{ id: 'Bad ID', name: 'x', provider: 'feishu' }] }),
    { code: 'invalid-webhook' })
  assert.throws(() => parseSettings({
    webhooks: [
      { id: 'w-same', name: 'One', provider: 'feishu' },
      { id: 'w-same', name: 'Two', provider: 'wecom' },
    ],
  }), { code: 'duplicate-webhook-id' })
  assert.throws(() => parseSettings({
    webhooks: [{ id: 'w-bot', name: '   ', provider: 'feishu' }],
  }), { code: 'invalid-webhook-name' })
  assert.throws(() => parseSettings({
    webhooks: [{ id: 'w-bot', name: 'Bot', provider: 'slack' }],
  }), { code: 'invalid-webhook-provider' })
})

test('validateWebhookUrl accepts only matching official custom-bot URLs', () => {
  assert.equal(
    validateWebhookUrl('feishu', 'https://open.feishu.cn/open-apis/bot/v2/hook/abc-123'),
    'https://open.feishu.cn/open-apis/bot/v2/hook/abc-123',
  )
  assert.equal(
    validateWebhookUrl('feishu', 'https://open.larksuite.com/open-apis/bot/v2/hook/abc'),
    'https://open.larksuite.com/open-apis/bot/v2/hook/abc',
  )
  assert.equal(
    validateWebhookUrl('wecom', 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=abc-123'),
    'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=abc-123',
  )

  for (const provider of ['feishu', 'wecom']) {
    assert.throws(() => validateWebhookUrl(provider, 'http://open.feishu.cn/open-apis/bot/v2/hook/x'),
      { code: 'invalid-webhook-url' })
    assert.throws(() => validateWebhookUrl(provider, 'https://evil.example/open-apis/bot/v2/hook/x'),
      { code: 'invalid-webhook-url' })
    assert.throws(() => validateWebhookUrl(provider, 'not a url'), { code: 'invalid-webhook-url' })
    assert.throws(() => validateWebhookUrl(provider, ''), { code: 'invalid-webhook-url' })
  }
  assert.throws(() => validateWebhookUrl('feishu', 'https://open.feishu.cn/open-apis/bot/v2/hook/'),
    { code: 'invalid-webhook-url' })
  assert.throws(() => validateWebhookUrl('wecom', 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send'),
    { code: 'invalid-webhook-url' })
  assert.throws(() => validateWebhookUrl('wecom', 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key='),
    { code: 'invalid-webhook-url' })
  assert.throws(() => validateWebhookUrl('feishu',
    'https://user:pass@open.feishu.cn/open-apis/bot/v2/hook/x'), { code: 'invalid-webhook-url' })
  assert.throws(() => validateWebhookUrl('other', 'https://open.feishu.cn/open-apis/bot/v2/hook/x'),
    { code: 'invalid-webhook-provider' })
})

test('credential records stay round-trippable and never require empty secrets', () => {
  assert.equal(credentialKeyFor('w-feishu'), 'webhook-notifier/w-feishu')
  const withSecret = recordFromCredential({ url: 'https://example.test/hook', secret: 's3cr3t' })
  assert.deepEqual(withSecret, {
    kind: 'grant',
    payload: { version: 1, url: 'https://example.test/hook', secret: 's3cr3t' },
  })
  assert.deepEqual(credentialFromRecord(withSecret), {
    url: 'https://example.test/hook',
    secret: 's3cr3t',
  })

  const withoutSecret = recordFromCredential({ url: 'https://example.test/hook', secret: '' })
  assert.equal(Object.hasOwn(withoutSecret.payload, 'secret'), false)
  assert.deepEqual(credentialFromRecord(withoutSecret), {
    url: 'https://example.test/hook',
    secret: '',
  })
  assert.equal(credentialFromRecord(undefined), undefined)
  assert.equal(credentialFromRecord({ kind: 'api-key', key: 'x' }), undefined)
  assert.equal(credentialFromRecord({ kind: 'grant', payload: { secret: 'no-url' } }), undefined)
})
