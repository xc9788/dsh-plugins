import test from 'node:test'
import assert from 'node:assert/strict'
import { apply, ROUTE_PATH } from '../index.js'

function createHarness(initialConfig, workspaceRegistry, options = {}) {
  const records = new Map()
  const handlers = new Map()
  const cleanups = []
  let route
  let config = structuredClone(initialConfig)
  const entry = { options: { id: 'webhook-notifier', name: '@local/webhook-notifier' } }
  const credentials = {
    async readRecord(key) {
      return records.get(key)
    },
    async modifyRecord(key, mutate) {
      const current = records.get(key)
      const next = await mutate(current)
      if (next !== undefined) records.set(key, next)
      return next ?? current
    },
    async deleteRecord(key) {
      records.delete(key)
    },
  }
  const editor = {
    edit: async (_entry, change) => {
      config = change(config, {})
    },
    entries: () => [entry],
  }
  const registryService = options.workspaceService === undefined
    ? { list: () => workspaceRegistry }
    : options.workspaceService
  const services = new Map([
    ['webServer', {
      register(value) {
        route = value
        return () => { route = undefined }
      },
    }],
    ['configEditor', editor],
    ['credentials', credentials],
    ['sessionTitle', {
      get(session) {
        const title = [...session.events].reverse().find(event => event.type === 'session/title')?.data?.title
        return typeof title === 'string' && title !== '' ? { title } : undefined
      },
    }],
  ])
  if (registryService !== null) services.set('workspaceRegistry', registryService)
  const ctx = {
    fiber: { entry },
    webServer: services.get('webServer'),
    get(name) {
      return services.get(name)
    },
    on(name, handler) {
      handlers.set(name, handler)
      const dispose = () => { if (handlers.get(name) === handler) handlers.delete(name) }
      cleanups.push(dispose)
      return dispose
    },
    effect(run) {
      const cleanup = run()
      if (typeof cleanup === 'function') cleanups.push(cleanup)
      return cleanup
    },
  }
  apply(ctx, initialConfig)

  return {
    records,
    editor,
    workspaceService: registryService,
    get route() { return route },
    getConfig: () => config,
    emit(name, ...args) {
      const handler = handlers.get(name)
      assert.equal(typeof handler, 'function', `listener missing for ${name}`)
      return handler(...args)
    },
    cleanup() {
      for (const cleanup of cleanups.splice(0).reverse()) {
        try { cleanup() } catch {}
      }
    },
  }
}

function createRequest(method, body) {
  return {
    method,
    async *[Symbol.asyncIterator]() {
      if (body !== undefined) yield Buffer.from(JSON.stringify(body))
    },
  }
}

function createResponse() {
  let settle
  const done = new Promise((resolve) => { settle = resolve })
  const response = {
    statusCode: 0,
    headers: {},
    text: '',
    setHeader(name, value) {
      this.headers[name.toLowerCase()] = String(value)
    },
    end(text) {
      this.text = String(text ?? '')
      settle(this)
    },
  }
  return { response, done }
}

async function callRoute(harness, method, body) {
  const { response, done } = createResponse()
  await harness.route.handler(createRequest(method, body), response, { principal: { kind: 'owner' } })
  await done
  return {
    status: response.statusCode,
    headers: response.headers,
    text: response.text,
    body: response.text === '' ? null : JSON.parse(response.text),
  }
}

const delay = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds))

const workspaces = [
  { id: 'ws-a', title: '工作区 A', path: '/tmp/ws-a', sessionIds: ['s-1'] },
  { id: 'ws-b', title: '工作区 B', path: '/tmp/ws-b', sessionIds: ['s-2'] },
]

function makeSession(id, origin) {
  const session = {
    id,
    header: origin === undefined ? {} : { origin },
    events: [],
  }
  session.snapshotEvents = () => session.events
  return session
}

function responseFor(url) {
  if (url.includes('open.feishu.cn') || url.includes('open.larksuite.com')) {
    return new Response(JSON.stringify({ code: 0, msg: 'success' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }
  return new Response(JSON.stringify({ errcode: 0, errmsg: 'ok' }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  })
}

test('settings route saves credentials separately and supports test, keep, and removal', async () => {
  const harness = createHarness({}, workspaces)
  const originalFetch = globalThis.fetch
  const requests = []
  globalThis.fetch = async (url, init) => {
    requests.push({ url, init, body: JSON.parse(init.body) })
    return responseFor(url)
  }
  try {
    let result = await callRoute(harness, 'GET')
    assert.equal(result.status, 200)
    assert.deepEqual(result.body.workspaces.map(workspace => workspace.id), ['ws-a', 'ws-b'])
    assert.deepEqual(result.body.capabilities, { configEditor: true, credentials: true, workspaces: true })
    assert.deepEqual(result.body.settings, {
      workspaceIds: [],
      events: { completed: true, approval: true, question: true, planReview: true },
      webhooks: [],
    })

    result = await callRoute(harness, 'POST', {
      action: 'save',
      settings: {
        workspaceIds: ['ws-a'],
        events: { completed: true, approval: true, question: true, planReview: true },
        webhooks: [
          { id: 'w-feishu', name: '研发群', provider: 'feishu', enabled: true },
          { id: 'w-wecom', name: '运营群', provider: 'wecom', enabled: true },
        ],
      },
      credentials: {
        'w-feishu': { url: 'https://evil.example/open-apis/bot/v2/hook/not-allowed' },
        'w-wecom': { url: 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=ok' },
      },
    })
    assert.equal(result.status, 400)
    assert.equal(result.body.error, 'invalid-webhook-url')
    assert.equal(result.body.webhookId, 'w-feishu')
    assert.deepEqual(harness.getConfig(), {})
    assert.equal(harness.records.size, 0)

    result = await callRoute(harness, 'POST', {
      action: 'save',
      settings: {
        workspaceIds: ['ws-a'],
        events: { completed: true, approval: true, question: true, planReview: true },
        webhooks: [
          { id: 'w-feishu', name: '研发群', provider: 'feishu', enabled: true },
          { id: 'w-wecom', name: '运营群', provider: 'wecom', enabled: true },
        ],
      },
      credentials: {
        'w-feishu': {
          url: 'https://open.feishu.cn/open-apis/bot/v2/hook/test-token',
          secret: 'signing-secret',
        },
        'w-wecom': { url: 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=test-key' },
      },
    })
    assert.equal(result.status, 200)
    assert.deepEqual(result.body, { ok: true })
    assert.deepEqual(harness.getConfig().workspaceIds, ['ws-a'])
    assert.equal(harness.getConfig().webhooks.length, 2)
    assert.equal(JSON.stringify(harness.getConfig()).includes('test-token'), false)
    assert.equal(JSON.stringify(harness.getConfig()).includes('signing-secret'), false)
    assert.equal(JSON.stringify(harness.getConfig()).includes('test-key'), false)
    assert.deepEqual(harness.records.get('webhook-notifier/w-feishu'), {
      kind: 'grant',
      payload: {
        version: 1,
        url: 'https://open.feishu.cn/open-apis/bot/v2/hook/test-token',
        secret: 'signing-secret',
      },
    })
    assert.deepEqual(harness.records.get('webhook-notifier/w-wecom'), {
      kind: 'grant',
      payload: {
        version: 1,
        url: 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=test-key',
      },
    })

    result = await callRoute(harness, 'GET')
    assert.equal(result.status, 200)
    assert.equal(result.text.includes('test-token'), false)
    assert.equal(result.text.includes('signing-secret'), false)
    assert.equal(result.text.includes('test-key'), false)
    assert.deepEqual(result.body.settings.webhooks, [
      { id: 'w-feishu', name: '研发群', provider: 'feishu', enabled: true, configured: true, secretConfigured: true },
      { id: 'w-wecom', name: '运营群', provider: 'wecom', enabled: true, configured: true, secretConfigured: false },
    ])

    assert.equal(requests.length, 0)
    result = await callRoute(harness, 'POST', { action: 'test', id: 'w-feishu' })
    assert.deepEqual(result.body, { ok: true })
    assert.equal(requests.length, 1)
    assert.equal(requests[0].body.msg_type, 'interactive')
    assert.match(requests[0].body.timestamp, /^\d+$/)
    assert.equal(typeof requests[0].body.sign, 'string')
    assert.match(JSON.stringify(requests[0].body), /通知测试/)
    assert.equal(requests[0].init.headers['content-type'], 'application/json; charset=utf-8')

    result = await callRoute(harness, 'POST', { action: 'test', id: 'w-wecom' })
    assert.deepEqual(result.body, { ok: true })
    assert.equal(requests[1].body.msgtype, 'markdown')
    assert.match(requests[1].body.markdown.content, /通知测试/)

    result = await callRoute(harness, 'POST', {
      action: 'save',
      settings: {
        workspaceIds: ['ws-a', 'ws-b'],
        events: { completed: true, approval: false, question: true, planReview: false },
        webhooks: [{ id: 'w-feishu', name: '研发群', provider: 'feishu', enabled: true }],
      },
      credentials: { 'w-feishu': {} },
    })
    assert.equal(result.status, 200)
    assert.equal(harness.getConfig().webhooks.length, 1)
    assert.deepEqual(harness.getConfig().events, {
      completed: true,
      approval: false,
      question: true,
      planReview: false,
    })
    assert.equal(harness.records.has('webhook-notifier/w-wecom'), false)
    assert.deepEqual(harness.records.get('webhook-notifier/w-feishu').payload, {
      version: 1,
      url: 'https://open.feishu.cn/open-apis/bot/v2/hook/test-token',
      secret: 'signing-secret',
    })

    result = await callRoute(harness, 'GET')
    assert.equal(result.body.settings.webhooks.length, 1)
    assert.equal(result.body.settings.webhooks[0].configured, true)
    assert.equal(result.body.settings.webhooks[0].secretConfigured, true)

    result = await callRoute(harness, 'POST', {
      action: 'save',
      settings: {
        workspaceIds: ['ws-a'],
        events: { completed: true, approval: false, question: true, planReview: false },
        webhooks: [{ id: 'w-feishu', name: '研发群', provider: 'feishu', enabled: true }],
      },
      credentials: { 'w-feishu': { clearSecret: true } },
    })
    assert.equal(result.status, 200)
    assert.equal(Object.hasOwn(harness.records.get('webhook-notifier/w-feishu').payload, 'secret'), false)

    const beforeRollback = structuredClone(harness.records.get('webhook-notifier/w-feishu'))
    const beforeConfig = structuredClone(harness.getConfig())
    const originalEdit = harness.editor.edit
    harness.editor.edit = async () => { throw new Error('profile write failed') }
    result = await callRoute(harness, 'POST', {
      action: 'save',
      settings: {
        workspaceIds: ['ws-b'],
        events: { completed: true, approval: true, question: true, planReview: true },
        webhooks: [
          { id: 'w-feishu', name: '新名字', provider: 'feishu', enabled: true },
          { id: 'w-new', name: '新通道', provider: 'wecom', enabled: true },
        ],
      },
      credentials: {
        'w-feishu': { url: 'https://open.feishu.cn/open-apis/bot/v2/hook/replacement', secret: 'new-secret' },
        'w-new': { url: 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=new-key' },
      },
    })
    assert.equal(result.status, 500)
    assert.equal(result.body.error, 'save-failed')
    assert.match(result.body.detail, /profile write failed/)
    assert.deepEqual(harness.records.get('webhook-notifier/w-feishu'), beforeRollback)
    assert.equal(harness.records.has('webhook-notifier/w-new'), false)
    assert.deepEqual(harness.getConfig(), beforeConfig)
    harness.editor.edit = originalEdit

    result = await callRoute(harness, 'POST', { action: 'unknown' })
    assert.equal(result.status, 400)
    assert.equal(result.body.error, 'invalid-action')
    result = await callRoute(harness, 'POST', { action: 'test', id: 'w-missing' })
    assert.equal(result.status, 404)
    assert.equal(result.body.error, 'webhook-not-found')
  } finally {
    globalThis.fetch = originalFetch
    harness.cleanup()
  }
})

test('workspace registry failures are reported instead of looking like an empty list', async () => {
  const throwing = createHarness({}, [], {
    workspaceService: { list() { throw new Error('registry unavailable') } },
  })
  const missing = createHarness({}, [], { workspaceService: null })
  try {
    let result = await callRoute(throwing, 'GET')
    assert.equal(result.status, 200)
    assert.deepEqual(result.body.workspaces, [])
    assert.equal(result.body.workspaceError, 'workspace-list-failed')
    assert.equal(result.body.capabilities.workspaces, false)

    result = await callRoute(missing, 'GET')
    assert.equal(result.status, 200)
    assert.deepEqual(result.body.workspaces, [])
    assert.equal(result.body.workspaceError, 'workspace-service-unavailable')
    assert.equal(result.body.capabilities.workspaces, false)
  } finally {
    throwing.cleanup()
    missing.cleanup()
  }
})

test('session events notify associated workspaces for completed, approval, question, and plan nodes', async () => {
  const harness = createHarness({
    workspaceIds: ['ws-a'],
    events: { completed: true, approval: true, question: true, planReview: true },
    webhooks: [
      { id: 'w-feishu', name: '研发群', provider: 'feishu', enabled: true },
      { id: 'w-wecom', name: '运营群', provider: 'wecom', enabled: true },
    ],
  }, workspaces)
  harness.records.set('webhook-notifier/w-feishu', {
    kind: 'grant',
    payload: {
      version: 1,
      url: 'https://open.feishu.cn/open-apis/bot/v2/hook/abc',
      secret: 'secret',
    },
  })
  harness.records.set('webhook-notifier/w-wecom', {
    kind: 'grant',
    payload: { version: 1, url: 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=abc' },
  })
  const originalFetch = globalThis.fetch
  const requests = []
  globalThis.fetch = async (url, init) => {
    requests.push({ url, body: JSON.parse(init.body) })
    return responseFor(url)
  }

  try {
    const session = makeSession('s-1')
    const time = 1765961235000
    session.events = [
      { type: 'session/title', seq: 1, time, data: { title: '测试会话标题', messageSeqs: [0], source: { kind: 'user' } } },
      {
        type: 'assistant/message', seq: 2, time, data: {
          turn: 1, step: 1, message: {
            role: 'assistant',
            content: [
              { type: 'reasoning', text: '不应出现在通知里' },
              { type: 'text', text: '第一段回答' },
              { type: 'text', text: '第二段回答' },
            ],
          },
        },
      },
      { type: 'turn/end', seq: 3, time, data: { turn: 1, reason: { kind: 'completed' } } },
    ]
    harness.emit('session/event', session, session.events[2])
    await delay(120)
    assert.equal(requests.length, 2)
    const feishu = requests.find(request => request.url.includes('open.feishu.cn'))
    const wecom = requests.find(request => request.url.includes('qyapi.weixin.qq.com'))
    assert.ok(feishu !== undefined)
    assert.ok(wecom !== undefined)
    assert.equal(feishu.body.card.header.title.content, '✅ 会话已完成')
    assert.match(JSON.stringify(feishu.body), /测试会话标题/)
    assert.match(JSON.stringify(feishu.body), /第一段回答\\n第二段回答/)
    assert.equal(JSON.stringify(feishu.body).includes('不应出现在通知里'), false)
    assert.equal(typeof feishu.body.timestamp, 'string')
    assert.equal(typeof feishu.body.sign, 'string')
    assert.match(wecom.body.markdown.content, /测试会话标题/)
    assert.match(wecom.body.markdown.content, /最新输出回答/)

    harness.emit('session/event', session, session.events[2])
    await delay(80)
    assert.equal(requests.length, 2, 'the same completed event is not sent twice')

    const otherSession = makeSession('s-2')
    otherSession.events = [
      { type: 'session/title', seq: 1, time, data: { title: '未关联会话', messageSeqs: [], source: { kind: 'user' } } },
      { type: 'assistant/message', seq: 2, time, data: { turn: 1, message: { role: 'assistant', content: [{ type: 'text', text: '不发送' }] } } },
      { type: 'turn/end', seq: 3, time, data: { turn: 1, reason: { kind: 'completed' } } },
    ]
    harness.emit('session/event', otherSession, otherSession.events[2])
    const subagent = makeSession('s-1', 'subagent')
    subagent.events = session.events
    harness.emit('session/event', subagent, session.events[2])
    await delay(80)
    assert.equal(requests.length, 2, 'other workspaces and subagent sessions are ignored')

    const asked = { type: 'approval/asked', seq: 4, time, data: { id: 'a-1', toolName: 'bash', reason: '需要运行脚本' } }
    harness.emit('session/event', session, asked)
    await delay(80)
    harness.emit('session/event', session, { type: 'approval/decided', seq: 5, time, data: { id: 'a-1', outcome: 'rejected' } })
    await delay(520)
    assert.equal(requests.length, 2, 'an approval answered quickly does not notify')

    const askedAgain = {
      type: 'approval/asked', seq: 6, time, data: { id: 'a-2', toolName: 'bash', reason: '需要写入文件' },
    }
    harness.emit('session/event', session, askedAgain)
    await delay(620)
    assert.equal(requests.length, 4)
    const approvalFeishu = requests.find(request => request.url.includes('open.feishu.cn') && request.body.card?.header?.title?.content === '🔐 需要授权')
    assert.ok(approvalFeishu !== undefined)
    assert.match(JSON.stringify(approvalFeishu.body), /需要授权/)
    assert.match(JSON.stringify(approvalFeishu.body), /bash/)
    assert.match(JSON.stringify(approvalFeishu.body), /需要写入文件/)
    const approvalWecom = requests.find(request => request.url.includes('qyapi.weixin.qq.com')
      && request.body.markdown?.content.includes('需要授权'))
    assert.ok(approvalWecom !== undefined)
    assert.match(approvalWecom.body.markdown.content, /需要授权/)

    const questionArgs = JSON.stringify({
      questions: [{
        id: 'q1', header: '发布范围', question: '发布到哪个环境？', multi_select: false,
        options: [{ label: '测试环境' }, { label: '生产环境' }],
      }],
    })
    const questionCall = {
      type: 'tool/call', seq: 7, time, data: { turn: 2, step: 1, callId: 'call-q1', name: 'ask_user_question', arguments: questionArgs },
    }
    harness.emit('session/event', session, questionCall)
    await delay(620)
    assert.equal(requests.length, 6)
    const questionFeishu = requests.find(request => request.body.card?.header?.title?.content === '💬 需要确认的操作')
    assert.ok(questionFeishu !== undefined)
    assert.match(JSON.stringify(questionFeishu.body), /有对话问答选择，需要确认操作/)
    assert.match(JSON.stringify(questionFeishu.body), /发布到哪个环境/)
    assert.match(JSON.stringify(questionFeishu.body), /测试环境/)
    assert.match(JSON.stringify(questionFeishu.body), /生产环境/)

    const canceledCall = {
      type: 'tool/call', seq: 8, time, data: { turn: 2, step: 2, callId: 'call-q2', name: 'ask_user_question', arguments: questionArgs },
    }
    harness.emit('session/event', session, canceledCall)
    await delay(70)
    harness.emit('session/event', session, {
      type: 'tool/result', seq: 9, time, data: {
        turn: 2, step: 2,
        message: { role: 'tool', toolCallId: 'call-q2', content: [{ type: 'text', text: '{"answers":[]}' }] },
      },
    })
    await delay(550)
    assert.equal(requests.length, 6, 'an answered question cancels its delayed notification')

    const planCall = {
      type: 'tool/call', seq: 10, time, data: {
        turn: 3, step: 1, callId: 'call-plan', name: 'exit_plan_mode',
        arguments: JSON.stringify({ plan: '# 发布计划\n\n1. 构建\n2. 灰度发布' }),
      },
    }
    harness.emit('session/event', session, planCall)
    await delay(620)
    assert.equal(requests.length, 8)
    const planFeishu = requests.find(request => request.body.card?.header?.title?.content === '📋 等待确认计划')
    assert.ok(planFeishu !== undefined)
    assert.match(JSON.stringify(planFeishu.body), /有需要确认的计划/)
    assert.match(JSON.stringify(planFeishu.body), /发布计划/)
    assert.match(JSON.stringify(planFeishu.body), /灰度发布/)

    const approvalIntent = {
      agent: { id: 's-1', session },
      questions: [{
        id: 'cua-app-access',
        question: 'Allow computer use to read and control Safari?',
        intent: { kind: 'approval', subject: { name: 'Safari' }, approve: 'Allow', reject: 'Deny' },
      }],
    }
    const answerLater = new Promise(() => {})
    harness.emit('user-questions/request', approvalIntent, () => answerLater)
    await delay(620)
    assert.equal(requests.length, 10)
    const directApproval = requests.find(request => request.body.card?.header?.title?.content === '🔐 需要授权'
      && JSON.stringify(request.body).includes('Safari'))
    assert.ok(directApproval !== undefined)
    assert.match(JSON.stringify(directApproval.body), /Allow computer use/)
    assert.equal(JSON.stringify(directApproval.body).includes('工具：'), false)
    assert.match(JSON.stringify(directApproval.body), /说明：Safari：Allow computer use/)

    const answeredQuickly = {
      ...approvalIntent,
      questions: [{ ...approvalIntent.questions[0], id: 'quick-approval' }],
    }
    harness.emit('user-questions/request', answeredQuickly, () => Promise.resolve({ answers: [] }))
    await delay(580)
    assert.equal(requests.length, 10, 'an approval-intent question answered quickly does not notify')
  } finally {
    globalThis.fetch = originalFetch
    harness.cleanup()
  }
})
