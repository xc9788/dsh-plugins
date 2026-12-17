/** Provider-specific message rendering for workflow notifications. */

const MAX_OUTPUT_CHARS = 800
const MAX_DETAIL_CHARS = 500
const MAX_QUESTION_CHARS = 1400
const WECOM_MAX_BYTES = 3900

const COPY = {
  completed: {
    icon: '✅',
    headline: '会话已完成',
    tone: 'green',
    status: '已完成，有最新输出回答',
  },
  approval: {
    icon: '🔐',
    headline: '需要授权',
    tone: 'orange',
    status: '需要授权',
    hint: '请前往 DeepSeek Harness 完成授权后继续。',
  },
  question: {
    icon: '💬',
    headline: '需要确认的操作',
    tone: 'blue',
    status: '有对话问答选择，需要确认操作',
    hint: '请前往 DeepSeek Harness 选择或输入回答后继续。',
  },
  planReview: {
    icon: '📋',
    headline: '等待确认计划',
    tone: 'purple',
    status: '有需要确认的计划',
    hint: '请前往 DeepSeek Harness 确认计划后继续。',
  },
  test: {
    icon: '🔔',
    headline: '通知测试',
    tone: 'blue',
    status: '连接正常',
    hint: '这是一条由 DeepSeek Harness 发送的测试通知。',
  },
}

/**
 * Collapse a dynamic value to one trimmed line so it cannot break a provider's markup.
 * @param {unknown} value - Input value.
 * @returns {string} Single-line text.
 */
function singleLine(value) {
  return String(value ?? '').replace(/\s+/gu, ' ').trim()
}

/**
 * Limit text by Unicode code points without splitting a surrogate pair.
 * @param {unknown} value - Input text.
 * @param {number} max - Maximum code points kept.
 * @returns {{ text: string, truncated: boolean }} Trimmed result and whether it was shortened.
 */
export function truncateText(value, max) {
  const normalized = String(value ?? '').trim()
  const points = Array.from(normalized)
  if (points.length <= max) return { text: normalized, truncated: false }
  return { text: `${points.slice(0, Math.max(0, max - 1)).join('')}…`, truncated: true }
}

/**
 * Limit a UTF-8 string by encoded bytes, as required by the WeCom markdown message API.
 * @param {string} value - Input text.
 * @param {number} maxBytes - Byte budget.
 * @returns {string} Text whose UTF-8 encoding fits the budget.
 */
export function truncateUtf8(value, maxBytes) {
  const text = String(value ?? '')
  if (Buffer.byteLength(text, 'utf8') <= maxBytes) return text
  const suffix = '…'
  const budget = Math.max(0, maxBytes - Buffer.byteLength(suffix, 'utf8'))
  let bytes = 0
  let points = ''
  for (const point of text) {
    const size = Buffer.byteLength(point, 'utf8')
    if (bytes + size > budget) break
    points += point
    bytes += size
  }
  return points + suffix
}

/**
 * Format a millisecond timestamp in the Host's local time.
 * @param {unknown} time - Milliseconds since the Unix epoch.
 * @returns {string} `YYYY-MM-DD HH:mm:ss` local time.
 */
export function formatTimestamp(time) {
  const date = new Date(typeof time === 'number' && Number.isFinite(time) ? time : Date.now())
  const pad = value => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} `
    + `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

/**
 * Normalize one workflow event into the shared message model.
 * @param {Record<string, any>} notification - Notification payload assembled by the Host engine.
 * @returns {{ type: string, icon: string, headline: string, tone: string, sessionTitle: string,
 *   workspaceTitle: string, status: string, fields: Array<{ label: string, text: string }>,
 *   hint: string, footer: string }} A plain rendering model shared by Feishu and WeCom.
 */
export function describeNotification(notification) {
  const type = Object.hasOwn(COPY, notification?.type) ? notification.type : 'test'
  const copy = COPY[type]
  const sessionTitle = singleLine(notification?.sessionTitle) || '未命名会话'
  const workspaceTitle = singleLine(notification?.workspaceTitle) || '未知工作区'
  const fields = []
  const addField = (label, value, max = MAX_DETAIL_CHARS) => {
    const rendered = truncateText(value, max).text
    if (rendered.length > 0) fields.push({ label, text: rendered })
  }

  if (type === 'completed') {
    addField('最新输出回答', notification.outputText || '（本轮没有文本输出）', MAX_OUTPUT_CHARS)
  } else if (type === 'approval') {
    const toolName = singleLine(notification.toolName)
    const reason = singleLine(notification.reason)
    const lines = []
    if (toolName) lines.push(`工具：${toolName}`)
    if (reason) lines.push(`${toolName ? '原因' : '说明'}：${reason}`)
    addField('需要授权', lines.join('\n') || '（等待用户授权）', MAX_DETAIL_CHARS)
  } else if (type === 'question') {
    const questions = Array.isArray(notification.questions) ? notification.questions : []
    const lines = []
    for (let index = 0; index < questions.length && index < 8; index += 1) {
      const question = questions[index]
      const heading = singleLine(question?.header)
      const prompt = singleLine(question?.question) || '（未提供问题文本）'
      const labels = Array.isArray(question?.options)
        ? question.options.map(option => singleLine(option?.label)).filter(Boolean)
        : []
      lines.push(heading ? `${index + 1}. ${heading}：${prompt}` : `${index + 1}. ${prompt}`)
      if (labels.length > 0) {
        lines.push(`   选项：${labels.join(' / ')}${question?.multiSelect === true ? '（可多选）' : ''}`)
      }
    }
    if (questions.length > 8) lines.push(`……另有 ${questions.length - 8} 个问题`)
    addField('需要确认的操作', lines.join('\n') || '（未提供问题文本）', MAX_QUESTION_CHARS)
  } else if (type === 'planReview') {
    addField('等待确认计划', notification.planText || '（未提供计划内容）', MAX_DETAIL_CHARS)
  } else {
    addField('测试内容', 'Webhook 连接正常，可以接收会话通知。')
  }

  return {
    type,
    icon: copy.icon,
    headline: copy.headline,
    tone: copy.tone,
    sessionTitle,
    workspaceTitle,
    status: copy.status,
    fields,
    hint: copy.hint ?? '',
    footer: `DSH · ${formatTimestamp(notification?.time)}`,
  }
}

/**
 * Build a Feishu custom-bot interactive card payload (without signature fields).
 * @param {Record<string, any>} notification - Notification payload.
 * @returns {Record<string, any>} JSON request body.
 */
export function buildFeishuPayload(notification) {
  const message = describeNotification(notification)
  const elements = [
    {
      tag: 'div',
      text: {
        tag: 'plain_text',
        content: `会话标题：${message.sessionTitle}\n工作区：${message.workspaceTitle}\n状态：${message.status}`,
      },
    },
    { tag: 'hr' },
  ]
  for (const field of message.fields) {
    elements.push({ tag: 'div', text: { tag: 'lark_md', content: `**${field.label}**` } })
    elements.push({ tag: 'div', text: { tag: 'plain_text', content: field.text } })
  }
  if (message.hint) elements.push({ tag: 'div', text: { tag: 'plain_text', content: message.hint } })
  elements.push({ tag: 'note', elements: [{ tag: 'plain_text', content: message.footer }] })
  return {
    msg_type: 'interactive',
    card: {
      config: { wide_screen_mode: true },
      header: {
        template: message.tone,
        title: { tag: 'plain_text', content: `${message.icon} ${message.headline}` },
      },
      elements,
    },
  }
}

/**
 * Build a WeCom group-bot markdown payload.
 * @param {Record<string, any>} notification - Notification payload.
 * @returns {{ msgtype: 'markdown', markdown: { content: string } }} JSON request body.
 */
export function buildWeComPayload(notification) {
  const message = describeNotification(notification)
  const sections = [
    `### ${message.icon} ${message.headline}`,
    `**会话标题**：${message.sessionTitle}`,
    `**工作区**：${message.workspaceTitle}`,
    `<font color="comment">状态：${message.status}</font>`,
  ]
  for (const field of message.fields) {
    sections.push(`**${field.label}**\n${field.text}`)
  }
  if (message.hint) sections.push(`<font color="warning">${message.hint}</font>`)
  sections.push(`<font color="comment">${message.footer}</font>`)
  return {
    msgtype: 'markdown',
    markdown: { content: truncateUtf8(sections.join('\n\n'), WECOM_MAX_BYTES) },
  }
}

/**
 * Build the payload sent by a provider.
 * @param {'feishu' | 'wecom'} provider - Target provider.
 * @param {Record<string, any>} notification - Notification payload.
 * @returns {Record<string, any>} JSON request body.
 */
export function buildProviderPayload(provider, notification) {
  if (provider === 'feishu') return buildFeishuPayload(notification)
  if (provider === 'wecom') return buildWeComPayload(notification)
  throw new Error(`unsupported webhook provider: ${String(provider)}`)
}

/**
 * Build the notification sent by the "send test" action.
 * @param {number} [time] - Timestamp used in the message. Defaults to now.
 * @returns {Record<string, any>} Notification payload.
 */
export function testNotification(time = Date.now()) {
  return {
    type: 'test',
    sessionTitle: 'Webhook 通知测试',
    workspaceTitle: 'DeepSeek Harness',
    time,
  }
}
