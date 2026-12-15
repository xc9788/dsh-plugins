window.__ModuleLoader__.load({
  id: '@local/git-worktree-status',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'gitWorktreeStatus'
    const ROUTE_PATH = '/local-plugin/git-worktree-status'
    const WORKSPACES_CHANGED_EVENT = 'dsh:workspace-directories-changed'

    const zh = {
      'directory': '目录：{directory}',
      'branch': '分支：{branch}',
      'worktree': '工作树：{value}',
      'unknownBranch': '未知分支',
      'detached': '游离 HEAD（{commit}）',
      'worktreeYes': '是（{name}）',
      'worktreeYesUnnamed': '是',
      'worktreeNo': '否',
      'unavailable': 'Git 状态不可用',
      'tooltip': '{directory} · {branch} · {worktree}\n目录路径：{path}\n仓库根：{repositoryRoot}',
    }
    const en = {
      'directory': 'Directory: {directory}',
      'branch': 'Branch: {branch}',
      'worktree': 'Worktree: {value}',
      'unknownBranch': 'Unknown branch',
      'detached': 'Detached HEAD ({commit})',
      'worktreeYes': 'Yes ({name})',
      'worktreeYesUnnamed': 'Yes',
      'worktreeNo': 'No',
      'unavailable': 'Git status unavailable',
      'tooltip': '{directory} · {branch} · {worktree}\nDirectory path: {path}\nRepository root: {repositoryRoot}',
    }

    const containerStyle = {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2px 10px',
      minWidth: 0,
      maxWidth: '100%',
      fontSize: 'calc(var(--dsh-content-font-size-secondary, 13px) - 1px)',
      lineHeight: 'calc(20px + var(--dsh-content-font-delta-secondary, 0px))',
    }
    const anchorStyle = { display: 'inline-flex', minWidth: 0, maxWidth: '100%' }
    const pillStyle = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      boxSizing: 'border-box',
      minWidth: 0,
      maxWidth: '100%',
      padding: '1px 8px',
      borderRadius: 'var(--dsw-radius-sm)',
      color: 'var(--dsw-alias-label-tertiary)',
      whiteSpace: 'nowrap',
    }
    const labelStyle = {
      minWidth: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    }
    const sepStyle = { color: 'var(--dsw-alias-separator-primary)', margin: '0 6px' }

    function entryCopy(entry, t) {
      const branch = entry.branch ?? (entry.detached
        ? t('detached', { commit: entry.commit ?? '' })
        : t('unknownBranch'))
      const worktree = entry.worktree
        ? (entry.worktreeName ? t('worktreeYes', { name: entry.worktreeName }) : t('worktreeYesUnnamed'))
        : t('worktreeNo')
      const directoryText = t('directory', { directory: entry.directory })
      const branchText = t('branch', { branch })
      const worktreeText = t('worktree', { value: worktree })
      return {
        directoryText,
        branchText,
        worktreeText,
        label: `${directoryText} · ${branchText} · ${worktreeText}`,
        tooltip: t('tooltip', {
          directory: directoryText,
          branch: branchText,
          worktree: worktreeText,
          path: entry.path ?? entry.checkout,
          repositoryRoot: entry.repositoryRoot,
        }),
      }
    }

    function GitWorktreeStatus({ sessionId, useProjection, t }) {
      const cwd = useProjection('workingDirectory')
      const [state, setState] = React.useState({ kind: 'hidden' })

      React.useEffect(() => {
        setState({ kind: 'hidden' })
        if (typeof cwd !== 'string' || cwd.length === 0) return undefined
        let disposed = false
        let sequence = 0
        const load = () => {
          const current = ++sequence
          const session = typeof sessionId === 'string' && sessionId.length > 0
            ? `&sessionId=${encodeURIComponent(sessionId)}` : ''
          fetch(`${ROUTE_PATH}?cwd=${encodeURIComponent(cwd)}${session}`, {
            method: 'GET',
            credentials: 'same-origin',
            headers: { accept: 'application/json' },
            cache: 'no-store',
          })
            .then((response) => {
              if (!response.ok) throw new Error(`Git status request failed: ${response.status}`)
              return response.json()
            })
            .then((next) => {
              if (disposed || current !== sequence) return
              const entries = next !== null && typeof next === 'object' && Array.isArray(next.entries)
                ? next.entries.filter(entry => entry !== null && typeof entry === 'object'
                  && typeof entry.directory === 'string')
                : []
              setState(entries.length > 0 ? { kind: 'git', entries } : { kind: 'hidden' })
            })
            .catch(() => {
              if (disposed || current !== sequence) return
              setState({ kind: 'unavailable' })
            })
        }
        load()
        const onVisibilityChange = () => {
          if (document.visibilityState === 'visible') load()
        }
        window.addEventListener('focus', load)
        window.addEventListener(WORKSPACES_CHANGED_EVENT, load)
        document.addEventListener('visibilitychange', onVisibilityChange)
        return () => {
          disposed = true
          window.removeEventListener('focus', load)
          window.removeEventListener(WORKSPACES_CHANGED_EVENT, load)
          document.removeEventListener('visibilitychange', onVisibilityChange)
        }
      }, [cwd, sessionId])

      if (state.kind === 'hidden') return null
      if (state.kind === 'unavailable') {
        const text = t('unavailable')
        return h('span', {
          title: text,
          'data-composer-stat': 'git-worktree-status',
          'data-git-worktree-status': '',
          style: containerStyle,
        }, h('span', { style: anchorStyle },
          h('span', { style: pillStyle, 'aria-label': text, tabIndex: 0 }, h('span', { style: labelStyle }, text))))
      }
      return h('span', {
        'data-composer-stat': 'git-worktree-status',
        'data-git-worktree-status': '',
        style: containerStyle,
      }, state.entries.map((entry, index) => {
        const copy = entryCopy(entry, t)
        return h('span', { key: entry.checkout ?? `${entry.directory}-${String(index)}`, title: copy.tooltip, style: anchorStyle },
          h('span', { style: pillStyle, 'aria-label': copy.label, tabIndex: 0 },
            h('span', { style: labelStyle }, copy.directoryText),
            h('span', { style: sepStyle, 'aria-hidden': true }, '·'),
            h('span', { style: labelStyle }, copy.branchText),
            h('span', { style: sepStyle, 'aria-hidden': true }, '·'),
            h('span', { style: labelStyle }, copy.worktreeText)))
      }))
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'git-worktree-status: locale')
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'git-worktree-status',
          order: 3,
          locale: NS,
        }, GitWorktreeStatus))
        ctx.slots.inject('conversation.hero.options', () => ctx.slots.register({
          name: 'conversation.hero.options',
          id: 'git-worktree-status',
          order: 1,
          locale: NS,
        }, GitWorktreeStatus))
      },
    }
  },
})
