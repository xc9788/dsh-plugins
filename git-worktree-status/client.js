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
      'others': '其他目录',
      'othersHint': '点击查看其他目录（{count}）',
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
      'others': 'Other directories',
      'othersHint': 'Show other directories ({count})',
      'tooltip': '{directory} · {branch} · {worktree}\nDirectory path: {path}\nRepository root: {repositoryRoot}',
    }

    const STYLE = `
      .dsh-gws-root { display: inline-flex; align-items: center; min-width: 0; max-width: 100%;
        font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px);
        line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px)); }
      .dsh-gws-pill { display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box;
        min-width: 0; max-width: 100%; padding: 1px 8px; border: none; border-radius: var(--dsw-radius-sm);
        background: transparent; color: var(--dsw-alias-label-tertiary); font: inherit;
        font-variant-numeric: tabular-nums; line-height: inherit; white-space: nowrap; }
      .dsh-gws-button { cursor: pointer; }
      .dsh-gws-button[aria-expanded='true'] { background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-secondary); }
      @media (hover: hover) { .dsh-gws-button:hover { background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-secondary); } }
      .dsh-gws-button:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: -2px; }
      .dsh-gws-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
      .dsh-gws-sep { color: var(--dsw-alias-separator-primary); margin: 0 6px; }
      .dsh-gws-panel { position: fixed; z-index: 1100; box-sizing: border-box; display: flex;
        flex-direction: column; overflow-x: hidden; overflow-y: auto; padding: 6px;
        border: 0; border-radius: var(--dsw-radius-lg); background: var(--dsw-specific-menu);
        backdrop-filter: var(--dsw-menu-backdrop-filter);
        --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
        box-shadow: var(--dsw-elevation-prominent); font-size: 12px; line-height: 18px;
        color: var(--dsw-alias-label-secondary);
        --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
        --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2); }
      .dsh-gws-row { display: flex; align-items: center; gap: 6px; min-width: 0; padding: 4px 6px;
        border-radius: var(--dsw-radius-sm); white-space: nowrap; }
      .dsh-gws-row + .dsh-gws-row { border-top: 0.5px solid var(--dsw-alias-border-l2); }
    `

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

    function EntryText({ copy }) {
      return h(React.Fragment, null,
        h('span', { className: 'dsh-gws-label' }, copy.directoryText),
        h('span', { className: 'dsh-gws-sep', 'aria-hidden': true }, '·'),
        h('span', { className: 'dsh-gws-label' }, copy.branchText),
        h('span', { className: 'dsh-gws-sep', 'aria-hidden': true }, '·'),
        h('span', { className: 'dsh-gws-label' }, copy.worktreeText))
    }

    function GitWorktreeStatus({ sessionId, useProjection, useDocumentPortal, t }) {
      const cwd = useProjection('workingDirectory')
      const Portal = useDocumentPortal()
      const [state, setState] = React.useState({ kind: 'hidden' })
      const [open, setOpen] = React.useState(false)
      const [anchor, setAnchor] = React.useState(null)
      const buttonRef = React.useRef(null)
      const menuRef = React.useRef(null)

      React.useEffect(() => {
        setState({ kind: 'hidden' })
        setOpen(false)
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

      React.useEffect(() => {
        if (!open) return undefined
        const onPointerDown = (event) => {
          if (!(event.target instanceof Node)) return
          if (menuRef.current?.contains(event.target) || buttonRef.current?.contains(event.target)) return
          setOpen(false)
        }
        const onScroll = (event) => {
          if (event.target instanceof Node && menuRef.current?.contains(event.target)) return
          setOpen(false)
        }
        const close = () => { setOpen(false) }
        document.addEventListener('pointerdown', onPointerDown, true)
        window.addEventListener('resize', close)
        window.addEventListener('scroll', onScroll, true)
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true)
          window.removeEventListener('resize', close)
          window.removeEventListener('scroll', onScroll, true)
        }
      }, [open])

      if (state.kind === 'hidden') return null
      if (state.kind === 'unavailable') {
        const text = t('unavailable')
        return h(React.Fragment, null,
          h('style', null, STYLE),
          h('span', {
            title: text,
            'data-composer-stat': 'git-worktree-status',
            'data-git-worktree-status': '',
            className: 'dsh-gws-root',
          }, h('span', { className: 'dsh-gws-pill', 'aria-label': text, tabIndex: 0 },
            h('span', { className: 'dsh-gws-label' }, text))))
      }

      const primary = state.entries.find(entry => entry.primary === true) ?? state.entries[0]
      const others = state.entries.filter(entry => entry !== primary)
      const primaryCopy = entryCopy(primary, t)
      const ariaLabel = others.length > 0
        ? `${primaryCopy.label} · ${t('othersHint', { count: others.length })}`
        : primaryCopy.label
      const toggle = (event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        setAnchor({ left: rect.left, top: rect.top, bottom: rect.bottom })
        setOpen(value => !value)
      }
      const openMenu = open && others.length > 0
      const viewportWidth = typeof window === 'undefined' ? 1024 : window.innerWidth
      const viewportHeight = typeof window === 'undefined' ? 768 : window.innerHeight
      const panelWidth = Math.min(360, Math.max(200, viewportWidth - 24))
      const left = anchor === null ? 8 : Math.max(8, Math.min(anchor.left, viewportWidth - panelWidth - 8))
      const estimatedHeight = Math.min(320, Math.max(56, others.length * 34 + 12))
      const spaceBelow = anchor === null ? viewportHeight : viewportHeight - anchor.bottom - 8
      const spaceAbove = anchor === null ? 0 : anchor.top - 8
      const openUp = spaceBelow < estimatedHeight && spaceAbove > spaceBelow
      const panelMaxHeight = Math.max(56, Math.min(320, openUp ? spaceAbove : spaceBelow))
      const menu = openMenu ? h(Portal, {
        onKeyDown: (event) => {
          if (event.key !== 'Escape') return
          event.preventDefault()
          setOpen(false)
          buttonRef.current?.focus()
        },
      }, h('style', null, STYLE), h('div', {
        ref: menuRef,
        role: 'dialog',
        'aria-label': t('others'),
        'data-git-worktree-menu': '',
        className: 'dsh-gws-panel',
        style: {
          left: `${Math.round(left)}px`,
          ...(openUp
            ? { bottom: `${Math.round(viewportHeight - anchor.top + 8)}px` }
            : { top: `${Math.round(anchor.bottom + 8)}px` }),
          width: 'max-content',
          minWidth: `min(220px, calc(100vw - 24px))`,
          maxWidth: `${Math.round(panelWidth)}px`,
          maxHeight: `${Math.round(panelMaxHeight)}px`,
        },
      }, others.map((entry, index) => {
        const copy = entryCopy(entry, t)
        return h('div', {
          key: entry.checkout ?? `${entry.directory}-${String(index)}`,
          title: copy.tooltip,
          'data-git-worktree-entry': '',
          className: 'dsh-gws-row',
        }, h('span', { 'aria-label': copy.label },
          h('span', null, copy.directoryText),
          h('span', { className: 'dsh-gws-sep', 'aria-hidden': true }, '·'),
          h('span', null, copy.branchText),
          h('span', { className: 'dsh-gws-sep', 'aria-hidden': true }, '·'),
          h('span', null, copy.worktreeText)))
      }))) : null

      return h(React.Fragment, null,
        h('style', null, STYLE),
        h('span', {
          'data-composer-stat': 'git-worktree-status',
          'data-git-worktree-status': '',
          className: 'dsh-gws-root',
        }, others.length > 0 ? h('button', {
          ref: buttonRef,
          type: 'button',
          title: primaryCopy.tooltip,
          className: 'dsh-gws-pill dsh-gws-button',
          'aria-label': ariaLabel,
          'aria-haspopup': 'dialog',
          'aria-expanded': open,
          onClick: toggle,
        }, h(EntryText, { copy: primaryCopy })) : h('span', {
          title: primaryCopy.tooltip,
          className: 'dsh-gws-pill',
          'aria-label': primaryCopy.label,
          tabIndex: 0,
        }, h(EntryText, { copy: primaryCopy }))),
        menu)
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
