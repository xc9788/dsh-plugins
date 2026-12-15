/** Host half: reads local Git metadata for the directories of a Session Workspace. */

import { readdir, readFile, realpath, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, dirname, isAbsolute, join, resolve, sep } from 'node:path'

export const name = 'git-worktree-status'
export const inject = ['webServer', 'workspaceRegistry']

/** Exact Host route queried by the Client half. */
export const ROUTE_PATH = '/local-plugin/git-worktree-status'

const MAX_CWD_LENGTH = 4096
const MAX_CHILD_ENTRIES = 512

/**
 * @returns {string} The shared multi-directory workspace state path.
 */
function multiDirectoryStatePath() {
  const home = process.env.DSH_HOME?.trim() || join(homedir(), '.dsh')
  return join(home, 'data', 'multi-directory-workspace', 'state.json')
}

/** @returns {string} Per-Session extra worktree mapping path. */
function sessionWorktreesPath() {
  const home = process.env.DSH_HOME?.trim() || join(homedir(), '.dsh')
  return join(home, 'data', 'multi-directory-workspace', 'session-worktrees.json')
}

/**
 * @param {string} sessionId - Session whose extra worktrees are requested.
 * @returns {Promise<Record<string, unknown> | undefined>} Stored mapping when readable.
 */
async function readSessionWorktrees(sessionId) {
  if (typeof sessionId !== 'string' || sessionId.length === 0) return undefined
  try {
    const content = await readFile(sessionWorktreesPath(), 'utf8')
    const parsed = JSON.parse(content)
    const sessions = parsed !== null && typeof parsed === 'object' ? parsed.sessions : undefined
    const entry = sessions !== null && typeof sessions === 'object' && !Array.isArray(sessions)
      ? sessions[sessionId] : undefined
    if (entry === null || typeof entry !== 'object' || Array.isArray(entry)) return undefined
    return entry
  } catch (error) {
    if (error !== null && typeof error === 'object' && 'code' in error
      && (error.code === 'ENOENT' || error.code === 'ENOTDIR')) return undefined
    console.warn('git-worktree-status: cannot read session worktree state', error)
    return undefined
  }
}

/**
 * @param {string} workspaceId - Workspace whose extra directories are requested.
 * @returns {Promise<string[]>} Stored extra directories, or an empty list when unavailable.
 */
async function readExtraDirectories(workspaceId) {
  try {
    const content = await readFile(multiDirectoryStatePath(), 'utf8')
    const parsed = JSON.parse(content)
    const workspaces = parsed !== null && typeof parsed === 'object' ? parsed.workspaces : undefined
    const value = workspaces !== null && typeof workspaces === 'object'
      ? workspaces[workspaceId]?.extraDirectories : undefined
    if (!Array.isArray(value)) return []
    return value.filter(item => typeof item === 'string' && item.length > 0)
  } catch (error) {
    if (error !== null && typeof error === 'object' && 'code' in error
      && (error.code === 'ENOENT' || error.code === 'ENOTDIR')) return []
    console.warn('git-worktree-status: cannot read multi-directory state', error)
    return []
  }
}

/**
 * @param {string} path - File whose contents should be read.
 * @returns {Promise<string | undefined>} UTF-8 contents, or undefined when unreadable.
 */
async function readOptional(path) {
  try {
    return await readFile(path, 'utf8')
  } catch (error) {
    if (error !== null && typeof error === 'object' && 'code' in error
      && (error.code === 'ENOENT' || error.code === 'ENOTDIR' || error.code === 'EACCES'
        || error.code === 'EPERM')) return undefined
    throw error
  }
}

/**
 * @param {string} path - Candidate filesystem entry.
 * @returns {Promise<'file' | 'directory' | undefined>} Entry kind, or undefined when absent.
 */
async function entryKind(path) {
  try {
    const info = await stat(path)
    if (info.isDirectory()) return 'directory'
    if (info.isFile()) return 'file'
    return undefined
  } catch (error) {
    if (error !== null && typeof error === 'object' && 'code' in error
      && (error.code === 'ENOENT' || error.code === 'ENOTDIR' || error.code === 'EACCES'
        || error.code === 'EPERM')) return undefined
    throw error
  }
}

/**
 * @param {string} gitDir - Checkout administrative directory.
 * @returns {Promise<{ branch: string | null, detached: boolean, commit: string | null }>} HEAD facts.
 */
async function readHead(gitDir) {
  const head = (await readOptional(join(gitDir, 'HEAD')))?.trim()
  if (head === undefined || head === '') return { branch: null, detached: false, commit: null }
  if (head.startsWith('ref: refs/heads/')) {
    return { branch: head.slice('ref: refs/heads/'.length), detached: false, commit: null }
  }
  if (head.startsWith('ref: ')) return { branch: head.slice('ref: '.length), detached: false, commit: null }
  if (/^[0-9a-f]{4,}$/iu.test(head)) return { branch: null, detached: true, commit: head.slice(0, 7) }
  return { branch: null, detached: false, commit: null }
}

/**
 * @param {string} checkout - Checkout directory containing the `.git` entry.
 * @param {string} dotgit - `.git` file or directory path.
 * @param {'file' | 'directory'} kind - Entry kind of `dotgit`.
 * @returns {Promise<Record<string, unknown> | undefined>} Checkout facts, or undefined when unreadable.
 */
async function readCheckout(checkout, dotgit, kind) {
  if (kind === 'directory') {
    const head = await readHead(dotgit)
    return {
      ...head,
      worktree: false,
      worktreeName: null,
      checkout,
      repositoryRoot: checkout,
    }
  }
  const pointer = await readOptional(dotgit)
  const gitDirLine = pointer?.match(/^gitdir:\s*(.+?)\s*$/mu)?.[1]
  if (gitDirLine === undefined) return undefined
  const gitDir = resolve(checkout, gitDirLine)
  const common = (await readOptional(join(gitDir, 'commondir')))?.trim()
  const linked = common !== undefined && common !== ''
  const commonDir = linked ? resolve(gitDir, common) : gitDir
  const head = await readHead(gitDir)
  const repositoryRoot = linked
    ? (basename(commonDir) === '.git' ? dirname(commonDir) : commonDir)
    : checkout
  return {
    ...head,
    worktree: linked,
    worktreeName: linked ? basename(gitDir) : null,
    checkout,
    repositoryRoot,
  }
}

/**
 * @param {string} directory - Directory whose immediate `.git` entry identifies a checkout.
 * @returns {Promise<Record<string, unknown> | undefined>} Checkout facts.
 */
async function directCheckout(directory) {
  const dotgit = join(directory, '.git')
  const kind = await entryKind(dotgit)
  if (kind === undefined) return undefined
  return await readCheckout(directory, dotgit, kind)
}

/**
 * @param {string} directory - Directory to inspect and its ancestors.
 * @returns {Promise<Record<string, unknown> | undefined>} Nearest enclosing checkout.
 */
async function nearestCheckout(directory) {
  let current = resolve(directory)
  while (true) {
    const info = await directCheckout(current)
    if (info !== undefined) return info
    const parent = dirname(current)
    if (parent === current) return undefined
    current = parent
  }
}

/**
 * Read Git facts for one workspace directory and immediate child checkouts.
 * @param {string} directory - Workspace directory.
 * @param {(entry: Record<string, unknown>) => void} add - Collector deduplicating checkouts.
 */
async function scanDirectory(directory, add) {
  const self = await nearestCheckout(directory)
  if (self !== undefined) {
    add({ directory: basename(directory), path: directory, ...self })
  }
  let children
  try {
    children = await readdir(directory, { withFileTypes: true })
  } catch (error) {
    if (error !== null && typeof error === 'object' && 'code' in error
      && (error.code === 'ENOENT' || error.code === 'ENOTDIR' || error.code === 'EACCES'
        || error.code === 'EPERM')) return
    throw error
  }
  children.sort((left, right) => left.name.localeCompare(right.name))
  let inspected = 0
  for (const child of children) {
    if (inspected >= MAX_CHILD_ENTRIES) break
    if (!child.isDirectory() && !child.isSymbolicLink()) continue
    inspected++
    const childPath = join(directory, child.name)
    const info = await directCheckout(childPath)
    if (info !== undefined) add({ directory: child.name, path: childPath, ...info })
  }
}

/**
 * Describe Git checkouts for a Session workspace and its stored extra directories.
 * Only immediate child directories are inspected; deeper descendants are ignored.
 * @param {string} cwd - Absolute Session working directory.
 * @param {string[]} extraDirectories - Additional workspace directories.
 * @returns {Promise<{ git: boolean, entries: Record<string, unknown>[] }>} Git facts.
 */
export async function readGitStatus(cwd, extraDirectories = [], primary = cwd) {
  const directories = []
  const seenDirectories = new Set()
  for (const directory of [cwd, ...extraDirectories]) {
    if (typeof directory !== 'string' || directory.length === 0 || !isAbsolute(directory)) continue
    const resolved = resolve(directory)
    if (seenDirectories.has(resolved)) continue
    seenDirectories.add(resolved)
    try {
      if (!(await stat(resolved)).isDirectory()) continue
    } catch {
      continue
    }
    directories.push(resolved)
  }
  const entries = []
  const seenCheckouts = new Set()
  const primaryPath = resolve(primary)
  const add = (entry) => {
    const key = String(entry.checkout)
    if (seenCheckouts.has(key)) return
    seenCheckouts.add(key)
    entries.push({ ...entry, primary: resolve(String(entry.path)) === primaryPath })
  }
  for (const directory of directories) await scanDirectory(directory, add)
  return { git: entries.length > 0, entries }
}

/**
 * @param {import('node:http').ServerResponse} res - Route response.
 * @param {number} status - HTTP status.
 * @param {unknown} payload - JSON body.
 */
function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(payload))
}

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context carrying WebServer and Workspace registry.
 * @param {string} cwd - Session working directory.
 * @returns {Promise<string[]>} Workspace directories to inspect.
 */
async function workspaceDirectories(ctx, cwd, sessionId) {
  try {
    const canonical = await realpath(cwd)
    const workspaces = ctx.workspaceRegistry.list()
    let workspace = typeof sessionId === 'string' && sessionId.length > 0
      ? workspaces.find(item => Array.isArray(item.sessionIds) && item.sessionIds.includes(sessionId))
      : undefined
    if (workspace === undefined) {
      let longest = -1
      for (const item of workspaces) {
        if (canonical !== item.path && !canonical.startsWith(`${item.path}${sep}`)) continue
        if (item.path.length > longest) {
          longest = item.path.length
          workspace = item
        }
      }
    }
    if (workspace === undefined) return { primary: cwd, directories: [cwd] }
    const extras = await readExtraDirectories(workspace.id)
    const session = await readSessionWorktrees(sessionId)
    if (session !== undefined) {
      const primary = typeof session.primaryWorktree === 'string' && session.primaryWorktree.length > 0
        ? session.primaryWorktree : workspace.path
      const extraWorktrees = session.extraWorktrees !== null
        && typeof session.extraWorktrees === 'object' && !Array.isArray(session.extraWorktrees)
        ? session.extraWorktrees : {}
      const labels = {}
      labels[resolve(primary)] = basename(workspace.path)
      const directories = [primary, ...extras.map((original) => {
        const mapped = extraWorktrees[original]
        const directory = mapped !== null && typeof mapped === 'object' && typeof mapped.path === 'string'
          && mapped.path.length > 0 ? mapped.path : original
        labels[resolve(directory)] = basename(original)
        return directory
      }), cwd]
      return { primary, directories, labels }
    }
    return {
      primary: workspace.path,
      directories: [workspace.path, ...extras, cwd],
      labels: { [resolve(workspace.path)]: basename(workspace.path) },
    }
  } catch {
    return { primary: cwd, directories: [cwd] }
  }
}

/**
 * Register the owner-only read route used by the composer indicator.
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context carrying WebServer.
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
      if (req.method !== 'GET') {
        res.setHeader('allow', 'GET')
        sendJson(res, 405, { error: 'method-not-allowed' })
        return
      }
      const params = new URL(String(req.url ?? '/'), 'http://localhost').searchParams
      const cwd = params.get('cwd')
      const sessionId = params.get('sessionId')
      if (cwd === null || cwd.length === 0 || cwd.length > MAX_CWD_LENGTH || !isAbsolute(cwd)) {
        sendJson(res, 400, { error: 'invalid-cwd' })
        return
      }
      try {
        const scope = await workspaceDirectories(ctx, cwd, sessionId)
        const result = await readGitStatus(cwd, scope.directories, scope.primary)
        if (scope.labels !== null && typeof scope.labels === 'object') {
          for (const entry of result.entries) {
            const label = scope.labels[resolve(String(entry.path))]
            if (typeof label === 'string' && label.length > 0) entry.directory = label
          }
        }
        sendJson(res, 200, result)
      } catch (error) {
        console.warn('git-worktree-status: failed to read Git status', error)
        sendJson(res, 500, { error: 'read-failed' })
      }
    },
  }), `git-worktree-status: GET ${ROUTE_PATH}`)
}
