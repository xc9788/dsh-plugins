import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildFeishuPayload,
  buildWeComPayload,
  describeNotification,
  testNotification,
  truncateText,
  truncateUtf8,
} from '../lib/messages.js'

const base = {
  sessionTitle: '季度复盘会议纪要',
  workspaceTitle: '产品工作区',
  time: 1765961235000,
}

test('completion card contains the title, node label, and latest answer', () => {
  const payload = buildFeishuPayload({
    ...base,
    type: 'completed',
    outputText: '## 结论\n\n本周完成 3 项，下一步补齐回归测试。',
  })
  assert.equal(payload.msg_type, 'interactive')
  assert.equal(payload.card.header.title.content, '✅ 会话已完成')
  assert.equal(payload.card.header.template, 'green')
  const serialized = JSON.stringify(payload)
  assert.match(serialized, /季度复盘会议纪要/)
  assert.match(serialized, /产品工作区/)
  assert.match(serialized, /已完成，有最新输出回答/)
  assert.match(serialized, /最新输出回答/)
  assert.match(serialized, /本周完成 3 项/)
})

test('approval, question, plan review, and test cards describe their required action', () => {
  const approval = buildFeishuPayload({
    ...base, type: 'approval', toolName: 'bash', reason: '需要安装依赖并运行构建脚本',
  })
  assert.equal(approval.card.header.title.content, '🔐 需要授权')
  assert.match(JSON.stringify(approval), /需要授权/)
  assert.match(JSON.stringify(approval), /bash/)
  assert.match(JSON.stringify(approval), /安装依赖/)

  const question = buildFeishuPayload({
    ...base,
    type: 'question',
    questions: [{
      question: '发布到哪个环境？',
      header: '发布范围',
      options: [{ label: '测试环境' }, { label: '生产环境' }],
    }],
  })
  assert.equal(question.card.header.title.content, '💬 需要确认的操作')
  assert.match(JSON.stringify(question), /有对话问答选择，需要确认操作/)
  assert.match(JSON.stringify(question), /测试环境 \/ 生产环境/)

  const plan = buildFeishuPayload({
    ...base, type: 'planReview', planText: '# 迁移计划\n\n1. 备份\n2. 切换\n3. 验证',
  })
  assert.equal(plan.card.header.title.content, '📋 等待确认计划')
  assert.match(JSON.stringify(plan), /有需要确认的计划/)
  assert.match(JSON.stringify(plan), /迁移计划/)

  const testCard = buildFeishuPayload(testNotification(1765961235000))
  assert.equal(testCard.card.header.title.content, '🔔 通知测试')
  assert.match(JSON.stringify(testCard), /Webhook 连接正常/)
})

test('WeCom markdown stays inside the byte limit and includes the same facts', () => {
  const payload = buildWeComPayload({
    ...base,
    type: 'completed',
    outputText: '输出内容\n'.repeat(1500),
  })
  assert.equal(payload.msgtype, 'markdown')
  assert.ok(Buffer.byteLength(payload.markdown.content, 'utf8') <= 3900)
  assert.match(payload.markdown.content, /季度复盘会议纪要/)
  assert.match(payload.markdown.content, /最新输出回答/)
  assert.match(payload.markdown.content, /✅ 会话已完成/)
})

test('truncation respects Unicode code points and UTF-8 byte budgets', () => {
  const text = '😀'.repeat(10)
  const truncated = truncateText(text, 6)
  assert.equal(truncated.truncated, true)
  assert.equal(Array.from(truncated.text).length, 6)
  assert.ok(truncated.text.endsWith('…'))

  const bytes = truncateUtf8('汉字😀'.repeat(20), 31)
  assert.ok(Buffer.byteLength(bytes, 'utf8') <= 31)
  assert.ok(bytes.endsWith('…'))
  assert.equal(Buffer.from(bytes).toString('utf8').includes('\uFFFD'), false)
})

test('notification descriptions normalize unknown input safely', () => {
  const message = describeNotification({ type: 'completed', sessionTitle: 'A\nB', workspaceTitle: '' })
  assert.equal(message.sessionTitle, 'A B')
  assert.equal(message.workspaceTitle, '未知工作区')
  assert.equal(message.headline, '会话已完成')
  assert.equal(message.fields[0].label, '最新输出回答')
})
