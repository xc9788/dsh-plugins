/** Pure readers for the Session events that drive workflow notifications. */

const MAX_QUESTIONS = 20
const MAX_OPTIONS = 20
const MAX_QUESTION_TEXT = 1200
const MAX_OPTION_TEXT = 220
const MAX_PLAN_TEXT = 6000

/**
 * Extract the visible assistant text from one `assistant/message` event.
 * @param {Record<string, any>} event - Session event.
 * @returns {string} Joined text blocks, or an empty string.
 */
export function assistantTextFromEvent(event) {
  const content = event?.data?.message?.content ?? event?.data?.content
  if (!Array.isArray(content)) return ''
  return content
    .filter(block => block !== null && typeof block === 'object'
      && block.type === 'text' && typeof block.text === 'string')
    .map(block => block.text)
    .join('\n')
    .trim()
}

/**
 * Find the last non-empty assistant answer, optionally restricted to one turn.
 * @param {readonly Record<string, any>[]} events - Session events in append order.
 * @param {number | undefined} turn - Turn to inspect; all turns when omitted.
 * @returns {string} Latest answer text, or an empty string.
 */
export function latestAssistantText(events, turn) {
  if (!Array.isArray(events)) return ''
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index]
    if (event?.type !== 'assistant/message') continue
    if (typeof turn === 'number' && typeof event.data?.turn === 'number' && event.data.turn !== turn) continue
    const text = assistantTextFromEvent(event)
    if (text.length > 0) return text
  }
  return ''
}

/**
 * Parse the model arguments of one `ask_user_question` tool call.
 * @param {unknown} raw - JSON text recorded on the `tool/call` event.
 * @returns {Array<{ id: string, question: string, header?: string, options?: Array<{ label: string, description?: string }>, multiSelect?: boolean }>} Normalized questions, or an empty list when unreadable.
 */
export function parseQuestionArguments(raw) {
  let parsed
  try {
    parsed = JSON.parse(String(raw ?? ''))
  } catch {
    return []
  }
  if (parsed === null || typeof parsed !== 'object' || !Array.isArray(parsed.questions)) return []
  const questions = []
  for (const item of parsed.questions.slice(0, MAX_QUESTIONS)) {
    if (item === null || typeof item !== 'object') continue
    const question = typeof item.question === 'string' ? item.question.slice(0, MAX_QUESTION_TEXT) : ''
    if (question.trim().length === 0) continue
    const normalized = {
      id: typeof item.id === 'string' ? item.id : String(questions.length),
      question,
    }
    if (typeof item.header === 'string' && item.header.trim() !== '') {
      normalized.header = item.header.slice(0, MAX_OPTION_TEXT)
    }
    if (Array.isArray(item.options)) {
      const options = []
      for (const option of item.options.slice(0, MAX_OPTIONS)) {
        if (option === null || typeof option !== 'object' || typeof option.label !== 'string') continue
        const label = option.label.trim().slice(0, MAX_OPTION_TEXT)
        if (label.length === 0) continue
        options.push({
          label,
          ...(typeof option.description === 'string' && option.description.trim() !== ''
            ? { description: option.description.slice(0, MAX_OPTION_TEXT) }
            : {}),
        })
      }
      if (options.length > 0) normalized.options = options
    }
    if (item.multi_select === true || item.multiSelect === true) normalized.multiSelect = true
    questions.push(normalized)
  }
  return questions
}

/**
 * Read the markdown plan from an `exit_plan_mode` tool-call argument.
 * @param {unknown} raw - JSON text recorded on the `tool/call` event.
 * @returns {string} Plan markdown, or an empty string when unreadable.
 */
export function parsePlanArguments(raw) {
  let parsed
  try {
    parsed = JSON.parse(String(raw ?? ''))
  } catch {
    return ''
  }
  if (parsed === null || typeof parsed !== 'object' || typeof parsed.plan !== 'string') return ''
  return parsed.plan.trim().slice(0, MAX_PLAN_TEXT)
}

/**
 * Whether an `ask_user_question` tool result means the timed question is still answerable.
 * @param {Record<string, any>} event - `tool/result` Session event.
 * @returns {boolean} True for the timed "pending" tool result or an unknown-outcome repair.
 */
export function toolResultIsPending(event) {
  if (event?.data?.error?.code === 'TOOL_OUTCOME_UNKNOWN') return true
  const content = event?.data?.message?.content
  if (!Array.isArray(content)) return false
  for (const block of content) {
    if (block?.type !== 'text' || typeof block.text !== 'string') continue
    try {
      const parsed = JSON.parse(block.text)
      if (parsed !== null && typeof parsed === 'object' && parsed.pending === true) return true
    } catch {
      // A non-JSON tool result is a failure or an answer, never a pending marker.
    }
  }
  return false
}

/**
 * Find the latest title recorded in a Session log.
 * @param {readonly Record<string, any>[]} events - Session events in append order.
 * @returns {string} Latest non-empty title, or an empty string.
 */
export function latestTitle(events) {
  if (!Array.isArray(events)) return ''
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index]
    if (event?.type !== 'session/title') continue
    const title = typeof event.data?.title === 'string' ? event.data.title.trim() : ''
    if (title.length > 0) return title
  }
  return ''
}
