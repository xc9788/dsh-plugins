/** Host half: reads local Git metadata for a Session working directory on request. */

import { readFile, stat } from 'node:fs/promises'
import { basename, dirname, isAbsolute, join, resolve } from 'node:path'

export const name = 'git-worktree-status'
export const inject = ['webServer']

/** Exact Host route queried by the Client half. */
export const ROUTE_PATH = '/local-plugin/git-worktree-status'

const MAX_CWD_LENGTH = 4096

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
 * @param {string} path - Candidate `.git` entry.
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
 * Describe the Git checkout containing `cwd`, including linked-worktree mode.
 * @param {string} cwd - Absolute Session working directory.
 * @returns {Promise<Record<string, unknown>>} Git facts, or `{ git: false }` outside a checkout.
 */
export async function readGitStatus(cwd) {
  let checkout = resolve(cwd)
  while (true) {
    const dotgit = join(checkout, '.git')
    const kind = await entryKind(dotgit)
    if (kind === 'directory') {
      const head = await readHead(dotgit)
      return {
        git: true,
        ...head,
        worktree: false,
        worktreeName: null,
        checkout,
        repositoryRoot: checkout,
      }
    }
    if (kind === 'file') {
      const pointer = await readOptional(dotgit)
      const gitDirLine = pointer?.match(/^gitdir:\s*(.+?)\s*$/mu)?.[1]
      if (gitDirLine !== undefined) {
        const gitDir = resolve(checkout, gitDirLine)
        const common = (await readOptional(join(gitDir, 'commondir')))?.trim()
        const linked = common !== undefined && common !== ''
        const commonDir = linked ? resolve(gitDir, common) : gitDir
        const head = await readHead(gitDir)
        const repositoryRoot = linked
          ? (basename(commonDir) === '.git' ? dirname(commonDir) : commonDir)
          : checkout
        return {
          git: true,
          ...head,
          worktree: linked,
          worktreeName: linked ? basename(gitDir) : null,
          checkout,
          repositoryRoot,
        }
      }
    }
    const parent = dirname(checkout)
    if (parent === checkout) break
    checkout = parent
  }
  return { git: false }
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
      const cwd = new URL(String(req.url ?? '/'), 'http://localhost').searchParams.get('cwd')
      if (cwd === null || cwd.length === 0 || cwd.length > MAX_CWD_LENGTH || !isAbsolute(cwd)) {
        sendJson(res, 400, { error: 'invalid-cwd' })
        return
      }
      try {
        sendJson(res, 200, await readGitStatus(cwd))
      } catch (error) {
        console.warn('git-worktree-status: failed to read Git status', error)
        sendJson(res, 500, { error: 'read-failed' })
      }
    },
  }), `git-worktree-status: GET ${ROUTE_PATH}`)
}
