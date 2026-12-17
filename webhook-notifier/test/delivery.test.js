import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import {
  buildFeishuRequest,
  feishuSignature,
  sendWebhook,
} from '../lib/delivery.js'

const notification = {
  type: 'completed',
  sessionTitle: '测试会话',
  workspaceTitle: '测试工作区',
  time: 1765961235000,
  outputText: '最新输出内容',
}

function fetchReturning(body, status = 200) {
  const calls = []
  const fetchImpl = async (url, init) => {
    calls.push({ url, init, body: JSON.parse(init.body) })
    return new Response(JSON.stringify(body), {
      status,
      headers: { 'content-type': 'application/json' },
    })
  }
  return { calls, fetchImpl }
}

test('Feishu signature key is timestamp newline secret over an empty payload', () => {
  const timestamp = '1599360473'
  const secret = 'my-secret'
  const expected = createHmac('sha256', `${timestamp}\n${secret}`).update('').digest('base64')
  assert.equal(feishuSignature(timestamp, secret), expected)

  const request = buildFeishuRequest(notification, secret, 1599360473)
  assert.equal(request.timestamp, timestamp)
  assert.equal(request.sign, expected)
  assert.equal(request.msg_type, 'interactive')
  assert.equal(Object.hasOwn(request, 'sign'), true)

  const unsigned = buildFeishuRequest(notification, '', 1599360473)
  assert.equal(Object.hasOwn(unsigned, 'sign'), false)
  assert.equal(Object.hasOwn(unsigned, 'timestamp'), false)
})

test('sendWebhook posts signed Feishu requests and accepts a code-zero response', async () => {
  const { calls, fetchImpl } = fetchReturning({ code: 0, msg: 'success' })
  const result = await sendWebhook('feishu', {
    url: 'https://open.feishu.cn/open-apis/bot/v2/hook/test',
    secret: 'secret',
  }, notification, { fetchImpl, nowSeconds: 1700000000 })
  assert.deepEqual(result, { ok: true })
  assert.equal(calls.length, 1)
  assert.equal(calls[0].init.method, 'POST')
  assert.equal(calls[0].body.msg_type, 'interactive')
  assert.equal(calls[0].body.timestamp, '1700000000')
  assert.equal(calls[0].body.sign, feishuSignature('1700000000', 'secret'))
  assert.match(JSON.stringify(calls[0].body), /最新输出内容/)
})

test('sendWebhook posts WeCom markdown and recognizes errcode', async () => {
  const { calls, fetchImpl } = fetchReturning({ errcode: 0, errmsg: 'ok' })
  const result = await sendWebhook('wecom', {
    url: 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=test',
  }, notification, { fetchImpl })
  assert.deepEqual(result, { ok: true })
  assert.equal(calls.length, 1)
  assert.equal(calls[0].body.msgtype, 'markdown')
  assert.match(calls[0].body.markdown.content, /测试会话/)
})

test('sendWebhook reports upstream failures, redacts secrets, and never throws', async () => {
  const url = 'https://open.feishu.cn/open-apis/bot/v2/hook/secret-url'
  const { fetchImpl } = fetchReturning({
    code: 19021,
    msg: `sign match fail for ${url} and my-secret`,
  }, 200)
  const result = await sendWebhook('feishu', { url, secret: 'my-secret' }, notification, { fetchImpl })
  assert.equal(result.ok, false)
  assert.equal(result.code, 'delivery-failed')
  assert.equal(result.status, 200)
  assert.equal(JSON.stringify(result).includes('secret-url'), false)
  assert.equal(JSON.stringify(result).includes('my-secret'), false)
  assert.match(result.detail, /\[webhook\]/)
  assert.match(result.detail, /\[secret\]/)

  const httpFailure = await sendWebhook('wecom', {
    url: 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=test',
  }, notification, { fetchImpl: async () => new Response('bad gateway', { status: 502 }) })
  assert.equal(httpFailure.ok, false)
  assert.equal(httpFailure.code, 'http-error')
  assert.equal(httpFailure.status, 502)

  const networkFailure = await sendWebhook('wecom', {
    url: 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=test',
  }, notification, { fetchImpl: async () => { throw new Error('socket closed') } })
  assert.equal(networkFailure.ok, false)
  assert.equal(networkFailure.code, 'network-error')
  assert.equal(networkFailure.detail, 'socket closed')
})

test('unexpected success bodies and unconfigured credentials are explicit failures', async () => {
  const unexpected = await sendWebhook('wecom', {
    url: 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=test',
  }, notification, { fetchImpl: async () => new Response('not json', { status: 200 }) })
  assert.equal(unexpected.ok, false)
  assert.equal(unexpected.code, 'unexpected-response')

  const missing = await sendWebhook('feishu', {}, notification, {})
  assert.deepEqual(missing, { ok: false, code: 'webhook-not-configured' })
  const invalid = await sendWebhook('slack', { url: 'https://example.test' }, notification, {})
  assert.deepEqual(invalid, { ok: false, code: 'invalid-provider' })
})
