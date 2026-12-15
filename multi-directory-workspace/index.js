/** Host half: persists additional directories associated with DSH Workspaces. */

import { execFile } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, realpath, rename, rm, stat, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, dirname, isAbsolute, join, resolve } from 'node:path'

export const name = 'multi-directory-workspace'
export const inject = ['webServer', 'workspaceRegistry']

/** Exact Host route used by the Client half. */
export const ROUTE_PATH = '/local-plugin/multi-directory-workspace'

const MAX_BODY_BYTES = 64 * 1024
const MAX_PATHS = 100
const MAX_PATH_LENGTH = 4096

let writeTail = Promise.resolve()

/** @returns {string} The durable state path under the resolved DSH home. */
function statePath() {
  const home = process.env.DSH_HOME?.trim() || join(homedir(), '.dsh')
  return join(home, 'data', 'multi-directory-workspace', 'state.json')
}

/** @returns {string} Per-Session extra worktree mapping path. */
function sessionWorktreesPath() {
  const home = process.env.DSH_HOME?.trim() || join(homedir(), '.dsh')
  return join(home, 'data', 'multi-directory-workspace', 'session-worktrees.json')
}

/** @returns {{ version: number, sessions: Record<string, unknown> }} Empty per-Session mapping. */
function emptySessionWorktrees() {
  return { version: 1, sessions: {} }
}

/** @returns {Promise<{ version: number, sessions: Record<string, unknown> }>} Loaded per-Session worktree mapping. */
async function readSessionWorktrees() {
  let text
  try {
    text = await readFile(sessionWorktreesPath(), 'utf8')
  } catch (error) {
    if (error !== null && typeof error === 'object' && 'code' in error
      && (error.code === 'ENOENT' || error.code === 'ENOTDIR')) return emptySessionWorktrees()
    throw error
  }
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error('invalid multi-directory session worktree file')
  }
  if (parsed === null || typeof parsed !== 'object' || parsed.version !== 1
    || parsed.sessions === null || typeof parsed.sessions !== 'object' || Array.isArray(parsed.sessions)) {
    throw new Error('invalid multi-directory session worktree file')
  }
  return { version: 1, sessions: { ...parsed.sessions } }
}

/** @param {{ version: number, sessions: Record<string, unknown> }} state - Mapping to persist. @returns {Promise<void>} */
async function persistSessionWorktrees(state) {
  const file = sessionWorktreesPath()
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

/**
 * Run a Git command in a directory.
 * @param {string[]} args - Git arguments after `-C <directory>`.
 * @param {string} cwd - Directory to run in.
 * @returns {Promise<string>} Trimmed stdout.
 */
function runGit(args, cwd) {
  return new Promise((resolvePromise, reject) => {
    execFile('git', ['-C', cwd, ...args], {
      timeout: 120_000,
      maxBuffer: 16 * 1024 * 1024,
      windowsHide: true,
    }, (error, stdout, stderr) => {
      if (error !== null) {
        const detail = String(stderr || stdout || error.message).trim()
        reject(new Error(detail || 'git command failed'))
        return
      }
      resolvePromise(String(stdout).trim())
    })
  })
}

/** @param {string} dir - Directory to inspect. @returns {Promise<boolean>} Whether it is a linked worktree. */
async function isLinkedWorktree(dir) {
  try {
    const gitDir = await runGit(['rev-parse', '--git-dir'], dir)
    const commonDir = await runGit(['rev-parse', '--git-common-dir'], dir)
    return resolve(dir, gitDir) !== resolve(dir, commonDir)
  } catch {
    return false
  }
}

/** @param {string} dir - Directory to inspect. @returns {Promise<boolean>} Whether the directory itself is a Git checkout root. */
async function isGitCheckout(dir) {
  try {
    const top = await runGit(['rev-parse', '--show-toplevel'], dir)
    const canonicalDir = await realpath(dir)
    const canonicalTop = await realpath(top)
    return canonicalDir === canonicalTop
  } catch {
    return false
  }
}

/** @param {unknown[]} messages - Pre-step user messages. @returns {string} Plain message text. */
function messagesText(messages) {
  if (!Array.isArray(messages)) return ''
  const parts = []
  for (const message of messages) {
    if (message === null || typeof message !== 'object') continue
    const content = message.content
    if (typeof content === 'string') {
      parts.push(content)
      continue
    }
    if (!Array.isArray(content)) continue
    for (const block of content) {
      if (block === null || typeof block !== 'object') continue
      if (typeof block.text === 'string') parts.push(block.text)
      else if (typeof block.name === 'string') parts.push(block.name)
    }
  }
  return parts.join('\n')
}

/**
 * Whether a prompt mentions an extra workspace directory by name or remote repository name.
 * @param {string} text - Prompt text.
 * @param {string} directory - Extra workspace directory.
 * @returns {Promise<boolean>} Whether the directory is referenced.
 */
async function mentionedDirectory(text, directory) {
  const names = new Set([basename(directory)])
  try {
    const remote = await runGit(['remote', 'get-url', 'origin'], directory)
    const name = basename(remote.replace(/\/+$/u, '')).replace(/\.git$/u, '')
    if (name.length > 0) names.add(name)
  } catch {
    // A local repository without an origin is matched by directory name.
  }
  const lower = text.toLowerCase()
  for (const name of names) {
    if (name.length < 3) continue
    const escaped = name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')
    if (new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'u').test(lower)) return true
  }
  return false
}

/**
 * Create or reuse an independent worktree for an extra directory.
 * @param {string} directory - Original Git checkout root.
 * @param {string} branch - Branch name shared with the primary checkout.
 * @returns {Promise<{ path: string, reused: boolean }>} Created worktree directory.
 */
async function ensureExtraWorktree(directory, branch) {
  const target = join(directory, '.agents', 'worktrees', ...branch.split('/'))
  let targetInfo
  try {
    targetInfo = await stat(target)
  } catch (error) {
    if (!(error !== null && typeof error === 'object' && 'code' in error
      && (error.code === 'ENOENT' || error.code === 'ENOTDIR'))) throw error
  }
  if (targetInfo !== undefined) {
    if (!targetInfo.isDirectory()) throw new Error(`worktree path is not a directory: ${target}`)
    const current = await runGit(['rev-parse', '--abbrev-ref', 'HEAD'], target)
    if (current === branch) return { path: target, reused: true }
    throw new Error(`worktree path already holds branch ${current}: ${target}`)
  }
  await mkdir(dirname(target), { recursive: true })
  try {
    await runGit(['worktree', 'add', '-b', branch, target, 'HEAD'], directory)
  } catch (firstError) {
    try {
      await runGit(['worktree', 'add', target, branch], directory)
    } catch (secondError) {
      throw new Error(`${firstError instanceof Error ? firstError.message : String(firstError)}; ${secondError instanceof Error ? secondError.message : String(secondError)}`)
    }
  }
  return { path: target, reused: false }
}

/**
 * Prepare per-Session extra worktrees after the primary worktree exists.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context.
 * @param {any} agent - Agent whose session is starting.
 * @param {unknown[]} messages - First user messages of the session.
 * @returns {Promise<{ notice: string } | undefined>} Directory notice when the session has extra directories.
 */
async function prepareWorktreeDirectories(ctx, agent, messages) {
  const sessionId = String(agent.session.id)
  const workingDirectory = ctx.get('workingDirectory')
  if (workingDirectory === undefined) return undefined
  const cwd = workingDirectory.get(agent.session)
  if (typeof cwd !== 'string' || cwd.length === 0) return undefined
  const workspace = ctx.workspaceRegistry.list().find(item =>
    Array.isArray(item.sessionIds) && item.sessionIds.includes(sessionId))
  if (workspace === undefined) return undefined
  if (resolve(cwd) === resolve(workspace.path)) return undefined
  if (!(await isLinkedWorktree(cwd))) return undefined
  const state = await readState()
  const extraDirectories = state.workspaces[workspace.id]?.extraDirectories ?? []
  if (extraDirectories.length === 0) return undefined
  const sessions = await readSessionWorktrees()
  if (sessions.sessions[sessionId] !== undefined) return undefined
  let branch
  try {
    branch = await runGit(['symbolic-ref', '--short', 'HEAD'], cwd)
  } catch {
    branch = `dsh-${sessionId.replace(/^session-/u, '').slice(0, 8)}`
  }
  if (branch.length === 0) branch = `dsh-${sessionId.slice(0, 8)}`
  const text = messagesText(messages).toLowerCase()
  const extraWorktrees = {}
  const lines = [
    'Multi-directory workspace for this session (use these paths; each matched repository has its own worktree):',
    `- primary: ${cwd} (branch: ${branch})`,
  ]
  for (const original of extraDirectories) {
    if (!(await isGitCheckout(original))) {
      lines.push(`- additional: ${original} (not a Git checkout; original path)`)
      continue
    }
    if (!(await mentionedDirectory(text, original))) {
      lines.push(`- additional: ${original} (original path; no independent worktree created)`)
      continue
    }
    try {
      const created = await ensureExtraWorktree(original, branch)
      extraWorktrees[original] = { path: created.path, branch }
      lines.push(`- additional: ${created.path} (branch: ${branch}; original: ${original})`)
    } catch (error) {
      console.warn('multi-directory-workspace: cannot create extra worktree', original, error)
      lines.push(`- additional: ${original} (original path; worktree creation failed: ${error instanceof Error ? error.message : String(error)})`)
    }
  }
  const entry = { branch, primaryWorktree: cwd, extraWorktrees }
  await serialized(async () => {
    const current = await readSessionWorktrees()
    current.sessions[sessionId] = entry
    await persistSessionWorktrees(current)
  })
  return { notice: lines.join('\n') }
}

/** @returns {Promise<{ version: number, workspaces: Record<string, { extraDirectories: string[] }> }>} Loaded state. */
async function readState() {
  let text
  try {
    text = await readFile(statePath(), 'utf8')
  } catch (error) {
    if (error !== null && typeof error === 'object' && 'code' in error
      && (error.code === 'ENOENT' || error.code === 'ENOTDIR')) return { version: 1, workspaces: {} }
    throw Object.assign(new Error('cannot read multi-directory state', { cause: error }), { status: 500, code: 'state-read-failed' })
  }
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    throw Object.assign(new Error('invalid multi-directory state file'), { status: 500, code: 'state-read-failed' })
  }
  if (parsed === null || typeof parsed !== 'object' || parsed.version !== 1
    || parsed.workspaces === null || typeof parsed.workspaces !== 'object' || Array.isArray(parsed.workspaces)) {
    throw Object.assign(new Error('invalid multi-directory state file'), { status: 500, code: 'state-read-failed' })
  }
  const workspaces = {}
  for (const [id, entry] of Object.entries(parsed.workspaces)) {
    const directories = entry !== null && typeof entry === 'object' ? entry.extraDirectories : undefined
    if (!Array.isArray(directories)) {
      throw Object.assign(new Error('invalid multi-directory state entry'), { status: 500, code: 'state-read-failed' })
    }
    workspaces[id] = {
      extraDirectories: [...new Set(directories.filter(item => typeof item === 'string' && item.length > 0))],
    }
  }
  return { version: 1, workspaces }
}

/** @param {unknown} state - State to persist. @returns {Promise<void>} */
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

/** @param {import('node:http').ServerResponse} res - Response. @param {number} status - Status. @param {unknown} payload - JSON body. */
function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(payload))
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

/** @param {import('@deepseek-ai/cordis').Context} ctx - Host context. @param {unknown} workspaceId - Requested id. */
function requireWorkspace(ctx, workspaceId) {
  if (typeof workspaceId !== 'string' || workspaceId.length === 0 || workspaceId.length > 200) {
    throw Object.assign(new Error('invalid workspace id'), { status: 400, code: 'invalid-workspace-id' })
  }
  const workspace = ctx.workspaceRegistry.get(workspaceId)
  if (workspace === undefined) {
    throw Object.assign(new Error('unknown workspace'), { status: 404, code: 'unknown-workspace' })
  }
  return workspace
}

/** @param {unknown} paths - Candidate added paths. @returns {Promise<string[]>} Canonical directory paths. */
async function canonicalDirectories(paths) {
  if (!Array.isArray(paths) || paths.length === 0 || paths.length > MAX_PATHS) {
    throw Object.assign(new Error('invalid paths'), { status: 400, code: 'invalid-paths' })
  }
  const result = []
  for (const value of paths) {
    if (typeof value !== 'string' || value.length === 0 || value.length > MAX_PATH_LENGTH || !isAbsolute(value)) {
      throw Object.assign(new Error('invalid directory'), { status: 400, code: 'invalid-directory' })
    }
    let canonical
    try {
      canonical = await realpath(value)
    } catch {
      throw Object.assign(new Error('directory does not exist'), { status: 400, code: 'invalid-directory' })
    }
    let info
    try {
      info = await stat(canonical)
    } catch {
      throw Object.assign(new Error('directory does not exist'), { status: 400, code: 'invalid-directory' })
    }
    if (!info.isDirectory()) {
      throw Object.assign(new Error('path is not a directory'), { status: 400, code: 'invalid-directory' })
    }
    result.push(canonical)
  }
  return result
}

/** @param {import('@deepseek-ai/cordis').Context} ctx - Host context. @param {string} workspaceId - Workspace id. */
async function directoriesOf(ctx, workspaceId) {
  const workspace = requireWorkspace(ctx, workspaceId)
  const state = await readState()
  const extraDirectories = state.workspaces[workspaceId]?.extraDirectories ?? []
  return { primary: workspace.path, extraDirectories }
}

/** @param {import('@deepseek-ai/cordis').Context} ctx - Host context. @param {unknown} body - Request body. */
async function mutate(ctx, body) {
  if (body === null || typeof body !== 'object') {
    throw Object.assign(new Error('invalid request'), { status: 400, code: 'invalid-request' })
  }
  const { workspaceId, action } = body
  const workspace = requireWorkspace(ctx, workspaceId)
  if (action === 'add') {
    const additions = await canonicalDirectories(body.paths)
    return await serialized(async () => {
      const state = await readState()
      const existing = state.workspaces[workspaceId]?.extraDirectories ?? []
      const merged = [...existing]
      for (const directory of additions) {
        if (directory === workspace.path || merged.includes(directory)) continue
        merged.push(directory)
      }
      if (merged.length === existing.length) return { primary: workspace.path, extraDirectories: existing }
      if (merged.length === 0) delete state.workspaces[workspaceId]
      else state.workspaces[workspaceId] = { extraDirectories: merged }
      await persistState(state)
      return { primary: workspace.path, extraDirectories: merged }
    })
  }
  if (action === 'remove') {
    const { path } = body
    if (typeof path !== 'string' || path.length === 0 || path.length > MAX_PATH_LENGTH || !isAbsolute(path)) {
      throw Object.assign(new Error('invalid directory'), { status: 400, code: 'invalid-directory' })
    }
    const target = resolve(path)
    return await serialized(async () => {
      const state = await readState()
      const existing = state.workspaces[workspaceId]?.extraDirectories ?? []
      const remaining = existing.filter(item => item !== target && item !== path)
      if (remaining.length === existing.length) return { primary: workspace.path, extraDirectories: existing }
      if (remaining.length === 0) delete state.workspaces[workspaceId]
      else state.workspaces[workspaceId] = { extraDirectories: remaining }
      await persistState(state)
      return { primary: workspace.path, extraDirectories: remaining }
    })
  }
  throw Object.assign(new Error('invalid action'), { status: 400, code: 'invalid-action' })
}

/**
 * Register the owner-only read/update route for workspace directory associations.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context carrying WebServer and Workspace registry.
 */
export function apply(ctx) {
  ctx.on('agent/pre-step', async (payload, next) => {
    const decision = await next()
    if (decision.kind !== 'enter' || payload.step !== 1 || payload.turn !== 1) return decision
    try {
      const prepared = await prepareWorktreeDirectories(ctx, payload.agent, payload.messages)
      if (prepared === undefined) return decision
      const text = prepared.notice
      const message = {
        id: randomUUID(),
        role: 'user',
        content: [{ type: 'text', text }],
        source: {
          kind: 'multi-directory-workspace',
          form: 'snapshot',
          sections: [{ name: 'multi-directory-workspace', text }],
        },
      }
      return { ...decision, messages: [message, ...decision.messages] }
    } catch (error) {
      console.warn('multi-directory-workspace: pre-step worktree preparation failed', error)
      return decision
    }
  })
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
          const workspaceId = new URL(String(req.url ?? '/'), 'http://localhost').searchParams.get('workspaceId')
          sendJson(res, 200, await directoriesOf(ctx, workspaceId))
          return
        }
        if (req.method === 'POST') {
          sendJson(res, 200, await mutate(ctx, await readJsonBody(req)))
          return
        }
        res.setHeader('allow', 'GET, POST')
        sendJson(res, 405, { error: 'method-not-allowed' })
      } catch (error) {
        const status = error !== null && typeof error === 'object' && typeof error.status === 'number' ? error.status : 500
        const code = error !== null && typeof error === 'object' && typeof error.code === 'string' ? error.code : 'internal'
        if (status === 500) console.warn('multi-directory-workspace: request failed', error)
        sendJson(res, status, { error: code })
      }
    },
  }), `multi-directory-workspace: GET/POST ${ROUTE_PATH}`)
}
