window.__ModuleLoader__.load({
  id: '@local/git-worktree-status',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'gitWorktreeStatus'
    const ROUTE_PATH = '/local-plugin/git-worktree-status'

    const zh = {
      'branch': '分支：{branch}',
      'worktree': '工作树：{value}',
      'unknownBranch': '未知分支',
      'detached': '游离 HEAD（{commit}）',
      'worktreeYes': '是（{name}）',
      'worktreeYesUnnamed': '是',
      'worktreeNo': '否',
      'unavailable': 'Git 状态不可用',
      'tooltip': '{branch} · {worktree}\n工作区：{checkout}\n仓库根：{repositoryRoot}',
    }
    const en = {
      'branch': 'Branch: {branch}',
      'worktree': 'Worktree: {value}',
      'unknownBranch': 'Unknown branch',
      'detached': 'Detached HEAD ({commit})',
      'worktreeYes': 'Yes ({name})',
      'worktreeYesUnnamed': 'Yes',
      'worktreeNo': 'No',
      'unavailable': 'Git status unavailable',
      'tooltip': '{branch} · {worktree}\nWorkspace: {checkout}\nRepository root: {repositoryRoot}',
    }

    const anchorStyle = {
      display: 'inline-flex',
      minWidth: 0,
      maxWidth: '100%',
      fontSize: 'calc(var(--dsh-content-font-size-secondary, 13px) - 1px)',
      lineHeight: 'calc(20px + var(--dsh-content-font-delta-secondary, 0px))',
    }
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

    function GitWorktreeStatus({ useProjection, t }) {
      const cwd = useProjection('workingDirectory')
      const [state, setState] = React.useState({ kind: 'hidden' })

      React.useEffect(() => {
        setState({ kind: 'hidden' })
        if (typeof cwd !== 'string' || cwd.length === 0) return undefined
        let disposed = false
        let sequence = 0
        const load = () => {
          const current = ++sequence
          fetch(`${ROUTE_PATH}?cwd=${encodeURIComponent(cwd)}`, {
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
              setState(next !== null && typeof next === 'object' && next.git === true
                ? { kind: 'git', info: next }
                : { kind: 'hidden' })
            })
            .catch(() => {
              if (disposed || current !== sequence) return
              setState(previous => previous.kind === 'git' ? previous : { kind: 'unavailable' })
            })
        }
        load()
        const onVisibilityChange = () => {
          if (document.visibilityState === 'visible') load()
        }
        window.addEventListener('focus', load)
        document.addEventListener('visibilitychange', onVisibilityChange)
        return () => {
          disposed = true
          window.removeEventListener('focus', load)
          document.removeEventListener('visibilitychange', onVisibilityChange)
        }
      }, [cwd])

      if (state.kind === 'hidden') return null
      if (state.kind === 'unavailable') {
        const text = t('unavailable')
        return h('span', {
          title: text,
          'data-composer-stat': 'git-worktree-status',
          'data-git-worktree-status': '',
          style: anchorStyle,
        }, h('span', { style: pillStyle, 'aria-label': text }, h('span', { style: labelStyle }, text)))
      }
      const { info } = state
      const branch = info.branch ?? (info.detached
        ? t('detached', { commit: info.commit ?? '' })
        : t('unknownBranch'))
      const worktree = info.worktree
        ? (info.worktreeName ? t('worktreeYes', { name: info.worktreeName }) : t('worktreeYesUnnamed'))
        : t('worktreeNo')
      const branchText = t('branch', { branch })
      const worktreeText = t('worktree', { value: worktree })
      const tooltip = t('tooltip', {
        branch: branchText,
        worktree: worktreeText,
        checkout: info.checkout,
        repositoryRoot: info.repositoryRoot,
      })
      return h('span', {
        title: tooltip,
        'data-composer-stat': 'git-worktree-status',
        'data-git-worktree-status': '',
        style: anchorStyle,
      }, h('span', { style: pillStyle, 'aria-label': `${branchText} · ${worktreeText}` },
        h('span', { style: labelStyle }, branchText),
        h('span', { style: sepStyle, 'aria-hidden': true }, '·'),
        h('span', { style: labelStyle }, worktreeText)))
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'git-worktree-status: locale')
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'git-worktree-status',
          order: 2,
          locale: NS,
        }, GitWorktreeStatus))
      },
    }
  },
})
