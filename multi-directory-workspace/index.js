/** Host half: persists additional directories associated with DSH Workspaces. */

import { mkdir, readFile, realpath, rename, rm, stat, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, resolve } from 'node:path'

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
