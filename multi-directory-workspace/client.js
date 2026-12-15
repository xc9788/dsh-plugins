window.__ModuleLoader__.load({
  id: '@local/multi-directory-workspace',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'multiDirectoryWorkspace'
    const ROUTE_PATH = '/local-plugin/multi-directory-workspace'
    const WORKSPACES_CHANGED_EVENT = 'dsh:workspace-directories-changed'
    const OPEN_DIRECTORIES_EVENT = 'dsh:multi-directory-workspace-open-directories'

    const zh = {
      'meta.title': '多目录工作区',
      'meta.description': '新增工作区时可一次选择多个目录；首个目录作为 DSH 工作区主目录，其余目录与工作区关联并可在输入框下方“工作区目录”入口中增减。关联只记录目录路径，不移动或删除文件；会话仍以主目录为工作目录。',
      'directoriesControl': '工作区目录：{count}',
      'managerTitle': '工作区目录',
      'directoryCount': '共 {count} 个目录',
      'primaryHint': '首个选中的目录将成为工作区主目录，其余作为附加目录。',
      'primary': '工作区主目录',
      'extra': '附加目录',
      'remove': '移除',
      'addDirectory': '添加目录',
      'manageMenu': '工作区目录…',
      'close': '关闭',
      'loading': '正在读取目录…',
      'pickerTitle': '选择目录（可多选）',
      'confirm': '添加',
      'cancel': '取消',
      'up': '上一级',
      'home': '用户主目录',
      'retry': '重试',
      'errorInvalidDirectory': '所选路径不是有效目录。',
      'errorInvalidPaths': '请至少选择一个目录。',
      'errorUnknownWorkspace': '当前工作区不存在。',
      'errorForbidden': '没有权限执行该操作。',
      'errorInvalidAction': '不支持的操作。',
      'errorStateRead': '无法读取工作区目录配置，请检查配置文件权限或格式。',
      'selectCurrent': '选择当前目录',
      'unselectCurrent': '取消选择当前目录',
      'alreadyAdded': '已添加',
      'selectedCount': '已选择 {count} 个目录',
      'showHidden': '显示隐藏目录',
      'empty': '此目录下没有子目录',
      'truncated': '目录过多，仅显示前一部分',
      'newFolder': '新建文件夹',
      'nativeHint': '当前使用系统文件夹选择对话框，可多次点击“选择目录”添加多个目录。',
      'chooseDirectory': '选择目录…',
      'errorAlreadyAdded': '该目录已在列表中。',
      'folderName': '文件夹名称',
      'create': '创建',
      'error': '操作失败：{message}',
      'noWorkspace': '未找到当前工作区',
    }
    const en = {
      'meta.title': 'Multi-directory workspaces',
      'meta.description': 'Select multiple directories when adding a workspace. The first directory becomes the DSH workspace primary directory; remaining directories are associated with the workspace and can be added or removed from the Workspace directories control below the composer. Associations only record directory paths and never move or delete files; sessions still run in the primary directory.',
      'directoriesControl': 'Workspace directories: {count}',
      'managerTitle': 'Workspace directories',
      'directoryCount': '{count} directories',
      'primaryHint': 'The first selected directory becomes the workspace primary directory; the rest are added as additional directories.',
      'primary': 'Workspace primary',
      'extra': 'Additional',
      'remove': 'Remove',
      'addDirectory': 'Add directories',
      'manageMenu': 'Workspace directories…',
      'close': 'Close',
      'loading': 'Loading directories…',
      'pickerTitle': 'Select directories (multiple)',
      'confirm': 'Add',
      'cancel': 'Cancel',
      'up': 'Up',
      'home': 'Home',
      'retry': 'Retry',
      'errorInvalidDirectory': 'The selected path is not a valid directory.',
      'errorInvalidPaths': 'Select at least one directory.',
      'errorUnknownWorkspace': 'The current workspace no longer exists.',
      'errorForbidden': 'You do not have permission to perform this action.',
      'errorInvalidAction': 'Unsupported operation.',
      'errorStateRead': 'Cannot read the workspace directory configuration. Check the file permissions and format.',
      'selectCurrent': 'Select current directory',
      'unselectCurrent': 'Unselect current directory',
      'alreadyAdded': 'Already added',
      'selectedCount': '{count} selected',
      'showHidden': 'Show hidden directories',
      'empty': 'No child directories',
      'truncated': 'Directory list is truncated',
      'newFolder': 'New folder',
      'nativeHint': 'The system folder picker is in use. Choose a directory, then choose again to add more.',
      'chooseDirectory': 'Choose directory…',
      'errorAlreadyAdded': 'That directory is already in the list.',
      'folderName': 'Folder name',
      'create': 'Create',
      'error': 'Operation failed: {message}',
      'noWorkspace': 'Current workspace was not found',
    }

    const STYLE = `
      .dsh-mdw-control { display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box;
        min-width: 0; max-width: 100%; padding: 1px 8px; border: none; border-radius: var(--dsw-radius-sm);
        background: transparent; color: var(--dsw-alias-label-tertiary); font: inherit;
        font-variant-numeric: tabular-nums; line-height: inherit; white-space: nowrap; cursor: pointer; }
      .dsh-mdw-control[aria-expanded='true'] { background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-secondary); }
      @media (hover: hover) { .dsh-mdw-control:hover { background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-secondary); } }
      .dsh-mdw-control:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: -2px; }
      .dsh-mdw-control-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
      .dsh-mdw-menu-item { display: flex; align-items: center; gap: 6px; width: 100%; min-height: 34px;
        box-sizing: border-box; padding: 6px 8px; border: none; border-radius: var(--dsw-radius-md);
        background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px;
        line-height: 20px; text-align: left; cursor: pointer; }
      .dsh-mdw-menu-item:hover, .dsh-mdw-menu-item:focus-visible { background: var(--dsw-alias-interactive-bg-hover); outline: none; }
      .dsh-mdw-menu-icon { display: inline-flex; align-items: center; justify-content: center; flex: none;
        width: 14px; height: 14px; color: var(--dsw-alias-menu-icon); }
      .dsh-mdw-menu-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    `

    const overlayStyle = {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'max(24px, var(--dsh-frame-overlay-top, 24px)) 24px',
      background: 'var(--dsw-alias-bg-mask-1)',
    }
    const pickerOverlayStyle = { ...overlayStyle, zIndex: 1100 }
    const dialogStyle = {
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      width: 'min(620px, 100%)',
      maxHeight: '100%',
      padding: '20px 24px 20px',
      overflow: 'hidden',
      borderRadius: 'var(--dsw-radius-panel)',
      background: 'var(--dsw-alias-bg-layer-2)',
      color: 'var(--dsw-alias-label-primary)',
      boxShadow: 'var(--dsw-elevation-prominent)',
      outline: 'none',
    }
    const headerStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }
    const titleStyle = { margin: 0, fontSize: '16px', lineHeight: '24px', fontWeight: 500 }
    const closeStyle = {
      flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: '28px', height: '28px', padding: 0, border: 'none', borderRadius: 'var(--dsw-radius-sm)',
      background: 'transparent', color: 'var(--dsw-alias-label-secondary)', cursor: 'pointer', fontSize: '18px',
    }
    const bodyStyle = { display: 'flex', flexDirection: 'column', gap: '10px', minHeight: 0, overflow: 'auto' }
    const pathRowStyle = { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px', fontSize: '13px' }
    const crumbStyle = {
      border: 'none', background: 'transparent', padding: '2px 4px', borderRadius: 'var(--dsw-radius-sm)',
      color: 'var(--dsw-alias-label-secondary)', cursor: 'pointer', font: 'inherit',
    }
    const rowStyle = {
      display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 8px', borderRadius: 'var(--dsw-radius-sm)',
      background: 'var(--dsw-alias-bg-layer-1)',
    }
    const rowNameStyle = {
      flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
      border: 'none', background: 'transparent', padding: 0, textAlign: 'left', color: 'var(--dsw-alias-label-primary)',
      cursor: 'pointer', font: 'inherit',
    }
    const badgeStyle = {
      flex: 'none', fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)', whiteSpace: 'nowrap',
    }
    const buttonStyle = {
      border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-1)',
      color: 'var(--dsw-alias-label-primary)', borderRadius: 'var(--dsw-radius-sm)', padding: '5px 10px',
      cursor: 'pointer', font: 'inherit', fontSize: '13px',
    }
    const primaryButtonStyle = {
      ...buttonStyle, background: 'var(--dsw-alias-state-business-primary)',
      borderColor: 'var(--dsw-alias-state-business-primary)', color: 'var(--dsw-alias-label-on-business)',
    }
    const dangerButtonStyle = { ...buttonStyle, color: 'var(--dsw-alias-state-error-primary)' }
    const footerStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }
    const mutedStyle = { color: 'var(--dsw-alias-label-tertiary)', fontSize: '13px' }
    const errorStyle = { color: 'var(--dsw-alias-state-error-primary)', fontSize: '13px' }
    const listStyle = { display: 'flex', flexDirection: 'column', gap: '4px', minHeight: 0, overflow: 'auto' }
    const emptyStyle = { ...mutedStyle, padding: '12px 0' }
    const inputStyle = {
      boxSizing: 'border-box', flex: 1, minWidth: 0, border: '1px solid var(--dsw-alias-border-l2)',
      borderRadius: 'var(--dsw-radius-sm)', background: 'var(--dsw-alias-bg-layer-1)',
      color: 'var(--dsw-alias-label-primary)', padding: '5px 8px', font: 'inherit', fontSize: '13px',
    }

    function errorMessage(error) {
      return error instanceof Error ? error.message : String(error)
    }

    function isBrowseUnavailable(error) {
      const code = error?.rpcError?.code ?? error?.code
      const message = errorMessage(error)
      return code === 'directory-picker/unavailable'
        || message.includes('directory-picker/unavailable')
        || message.includes('needs the browse capability')
    }

    function displayError(error, t) {
      const code = errorMessage(error)
      const keys = {
        'invalid-directory': 'errorInvalidDirectory',
        'invalid-paths': 'errorInvalidPaths',
        'unknown-workspace': 'errorUnknownWorkspace',
        'forbidden': 'errorForbidden',
        'invalid-action': 'errorInvalidAction',
        'state-read-failed': 'errorStateRead',
      }
      const key = keys[code]
      return key === undefined ? t('error', { message: code }) : t(key)
    }

    async function requestJson(query, init) {
      const response = await fetch(`${ROUTE_PATH}${query}`, {
        credentials: 'same-origin',
        cache: 'no-store',
        ...init,
        headers: {
          accept: 'application/json',
          ...(init?.body === undefined ? {} : { 'content-type': 'application/json' }),
          ...(init?.headers ?? {}),
        },
      })
      let payload
      try { payload = await response.json() } catch { payload = undefined }
      if (!response.ok) {
        const code = payload !== null && typeof payload === 'object' && typeof payload.error === 'string'
          ? payload.error : `request failed (${String(response.status)})`
        throw new Error(code)
      }
      return payload
    }

    function fetchDirectories(workspaceId) {
      return requestJson(`?workspaceId=${encodeURIComponent(workspaceId)}`)
    }

    function updateDirectories(workspaceId, action, value) {
      const body = action === 'add'
        ? { workspaceId, action, paths: value }
        : { workspaceId, action, path: value }
      return requestJson('', { method: 'POST', body: JSON.stringify(body) })
    }

    function notifyWorkspaceDirectoriesChanged() {
      window.dispatchEvent(new CustomEvent(WORKSPACES_CHANGED_EVENT))
    }

    function ModalFrame({ title, overlay, busy, t, Portal, onCancel, children, footer }) {
      const dialogRef = React.useRef(null)
      React.useEffect(() => {
        const previous = document.activeElement
        dialogRef.current?.focus()
        return () => { if (previous instanceof HTMLElement && previous.isConnected) previous.focus() }
      }, [])
      const close = () => { if (!busy) onCancel() }
      return h(Portal, {
        onKeyDown: (event) => {
          if (event.isComposing) return
          if (event.key === 'Escape') {
            event.preventDefault()
            close()
            return
          }
          if (event.key !== 'Tab') return
          const dialog = dialogRef.current
          if (dialog === null) return
          const focusable = [...dialog.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          )].filter(element => element instanceof HTMLElement && element.getClientRects().length > 0)
          if (focusable.length === 0) {
            event.preventDefault()
            dialog.focus()
            return
          }
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          const active = document.activeElement
          if (event.shiftKey) {
            if (active === first || !dialog.contains(active)) {
              event.preventDefault()
              last.focus()
            }
          } else if (active === last || !dialog.contains(active)) {
            event.preventDefault()
            first.focus()
          }
        },
      }, h('div', {
        style: overlay,
        onMouseDown: (event) => { if (event.target === event.currentTarget) close() },
      }, h('div', {
        ref: dialogRef,
        role: 'dialog',
        'aria-modal': true,
        'aria-label': title,
        tabIndex: -1,
        style: dialogStyle,
      }, h('div', { style: headerStyle },
        h('h2', { style: titleStyle }, title),
        h('button', { type: 'button', style: closeStyle, 'aria-label': t('close'), disabled: busy, onClick: close }, '×')),
        h('div', { style: bodyStyle }, children),
        h('div', { style: footerStyle }, footer))))
    }

    function MultiDirectoryPicker({ title, hint, initialPath, existing, busy, t, Portal, listDirectory, createDirectory, pickDirectory, onConfirm, onCancel }) {
      const [path, setPath] = React.useState(initialPath)
      const [reload, setReload] = React.useState(0)
      const [listing, setListing] = React.useState(null)
      const [loading, setLoading] = React.useState(true)
      const [error, setError] = React.useState(null)
      const [selected, setSelected] = React.useState([])
      const [showHidden, setShowHidden] = React.useState(false)
      const [submitting, setSubmitting] = React.useState(false)
      const [folderName, setFolderName] = React.useState('')
      const [creating, setCreating] = React.useState(false)
      const [mode, setMode] = React.useState('browse')
      const [picking, setPicking] = React.useState(false)
      const listDirectoryRef = React.useRef(listDirectory)
      listDirectoryRef.current = listDirectory
      const pickDirectoryRef = React.useRef(pickDirectory)
      pickDirectoryRef.current = pickDirectory

      React.useEffect(() => {
        if (mode === 'native') {
          setListing(null)
          setLoading(false)
          setError(null)
          return undefined
        }
        let cancelled = false
        const controller = new AbortController()
        setLoading(true)
        setError(null)
        Promise.resolve().then(() => listDirectoryRef.current(path, controller.signal)).then((next) => {
          if (cancelled) return
          setListing(next)
          setLoading(false)
        }).catch((reason) => {
          if (cancelled || reason?.name === 'AbortError') return
          if (isBrowseUnavailable(reason)) {
            setMode('native')
            setLoading(false)
            return
          }
          setError(displayError(reason, t))
          setLoading(false)
        })
        return () => { cancelled = true; controller.abort() }
      }, [path, reload, mode])

      const existingSet = React.useMemo(() => new Set(existing), [existing])
      const busyNow = busy || submitting || picking
      const toggle = (value) => {
        setSelected(previous => previous.includes(value)
          ? previous.filter(item => item !== value)
          : [...previous, value])
      }
      const navigate = (nextPath) => { setPath(nextPath); setError(null) }
      const confirm = async () => {
        if (selected.length === 0 || busyNow) return
        setSubmitting(true)
        setError(null)
        try {
          await onConfirm(selected)
        } catch (reason) {
          setError(displayError(reason, t))
        } finally {
          setSubmitting(false)
        }
      }
      const createFolder = async () => {
        const name = folderName.trim()
        if (name === '' || listing === null || creating) return
        setCreating(true)
        setError(null)
        try {
          const created = await createDirectory(listing.path, name)
          setFolderName('')
          setPath(created)
        } catch (reason) {
          setError(displayError(reason, t))
        } finally {
          setCreating(false)
        }
      }

      const pickNative = async () => {
        if (busyNow) return
        setPicking(true)
        setError(null)
        try {
          const picked = await pickDirectoryRef.current()
          if (typeof picked === 'string' && picked.length > 0) {
            if (existingSet.has(picked) || selected.includes(picked)) {
              setError(t('errorAlreadyAdded'))
            } else {
              setSelected(previous => [...previous, picked])
            }
          }
        } catch (reason) {
          setError(displayError(reason, t))
        } finally {
          setPicking(false)
        }
      }

      const entries = listing === null ? [] : listing.entries.filter(entry =>
        showHidden || !entry.hidden || selected.includes(entry.path) || existingSet.has(entry.path))
      const crumbs = listing === null ? [] : listing.crumbs
      const parent = crumbs.length > 1 ? crumbs[crumbs.length - 2].path : undefined
      const canSelectCurrent = listing !== null && !existingSet.has(listing.path)
      const currentSelected = listing !== null && selected.includes(listing.path)

      return h(ModalFrame, {
        title, overlay: pickerOverlayStyle, busy: busyNow, t, Portal,
        onCancel: () => { if (!busyNow) onCancel() },
        footer: h(React.Fragment, null,
          h('span', { style: mutedStyle }, t('selectedCount', { count: selected.length })),
          h('div', { style: { display: 'flex', gap: '8px' } },
            h('button', { type: 'button', style: buttonStyle, disabled: busyNow, onClick: onCancel }, t('cancel')),
            h('button', {
              type: 'button',
              style: busyNow || selected.length === 0 ? { ...primaryButtonStyle, opacity: 0.5, cursor: 'default' } : primaryButtonStyle,
              disabled: busyNow || selected.length === 0,
              onClick: () => { void confirm() },
            }, t('confirm')))),
      },
      hint === undefined ? null : h('div', { style: mutedStyle }, hint),
      error !== null ? h('div', { role: 'alert', style: errorStyle, display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' },
        h('span', null, error),
        h('button', { type: 'button', style: buttonStyle, disabled: busyNow, onClick: () => { setReload(value => value + 1) } }, t('retry'))) : null,
      mode === 'native' ? h(React.Fragment, null,
        h('div', { style: mutedStyle }, t('nativeHint')),
        h('div', null,
          h('button', { type: 'button', style: buttonStyle, disabled: busyNow, onClick: () => { void pickNative() } }, t('chooseDirectory'))))
        : h(React.Fragment, null,
          h('div', { style: pathRowStyle },
            h('button', { type: 'button', style: crumbStyle, disabled: busyNow, onClick: () => { navigate(undefined) } }, t('home')),
            parent === undefined ? null : h('button', { type: 'button', style: crumbStyle, disabled: busyNow, onClick: () => { navigate(parent) } }, `← ${t('up')}`),
            ...crumbs.map(crumb => h('button', {
              key: crumb.path,
              type: 'button',
              style: { ...crumbStyle, maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
              title: crumb.path,
              disabled: busyNow,
              onClick: () => { navigate(crumb.path) },
            }, crumb.name))),
          listing === null ? (loading ? h('div', { style: emptyStyle }, t('loading')) : null) : h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
            h('button', {
              type: 'button',
              style: buttonStyle,
              disabled: busyNow || !canSelectCurrent,
              onClick: () => { if (listing !== null) toggle(listing.path) },
            }, currentSelected ? t('unselectCurrent') : t('selectCurrent')),
            h('label', { style: { ...mutedStyle, display: 'inline-flex', alignItems: 'center', gap: '4px' } },
              h('input', { type: 'checkbox', checked: showHidden, onChange: (event) => { setShowHidden(event.target.checked) } }),
              t('showHidden')),
            listing.truncated ? h('span', { style: badgeStyle }, t('truncated')) : null),
          h('div', { style: listStyle }, entries.length === 0
            ? h('div', { style: emptyStyle }, t('empty'))
            : entries.map(entry => {
              const isExisting = existingSet.has(entry.path)
              const isSelected = selected.includes(entry.path)
              return h('div', { key: entry.path, style: rowStyle },
                h('input', {
                  type: 'checkbox',
                  checked: isSelected || isExisting,
                  disabled: busyNow || isExisting,
                  'aria-label': entry.name,
                  onChange: () => { if (!isExisting) toggle(entry.path) },
                }),
                h('button', {
                  type: 'button',
                  style: rowNameStyle,
                  title: entry.path,
                  disabled: busyNow,
                  onClick: () => { navigate(entry.path) },
                }, `${entry.name}`),
                isExisting ? h('span', { style: badgeStyle }, t('alreadyAdded')) : null)
            }))),
      selected.length === 0 ? null : h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '4px' } },
        selected.map(value => h('span', {
          key: value,
          style: { ...badgeStyle, display: 'inline-flex', alignItems: 'center', gap: '4px', maxWidth: '100%' },
          title: value,
        }, h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, value),
        h('button', {
          type: 'button', style: { ...crumbStyle, padding: '0 2px' }, disabled: busyNow,
          'aria-label': `${t('remove')} ${value}`,
          onClick: () => { toggle(value) },
        }, '×')))),
      mode === 'browse' && listing !== null ? h('div', { style: { display: 'flex', gap: '8px' } },
        h('input', {
          style: inputStyle,
          value: folderName,
          placeholder: t('folderName'),
          'aria-label': t('folderName'),
          disabled: busyNow || creating,
          onChange: (event) => { setFolderName(event.target.value) },
          onKeyDown: (event) => { if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); void createFolder() } },
        }),
        h('button', { type: 'button', style: buttonStyle, disabled: busyNow || creating || folderName.trim() === '', onClick: () => { void createFolder() } }, t('create'))) : null)
    }

    function WorkspaceDirectoryManager({ workspaceId, data, busy, error, t, Portal, listDirectory, createDirectory, pickDirectory, onAdd, onRemove, onClose, onRetry }) {
      const [pickerOpen, setPickerOpen] = React.useState(false)
      const [removeError, setRemoveError] = React.useState(null)
      const [removing, setRemoving] = React.useState(null)
      const extra = data === null ? [] : data.extraDirectories
      const remove = async (path) => {
        setRemoving(path)
        setRemoveError(null)
        try {
          await onRemove(path)
        } catch (reason) {
          setRemoveError(displayError(reason, t))
        } finally {
          setRemoving(null)
        }
      }
      const add = async (paths) => {
        await onAdd(paths)
        setPickerOpen(false)
      }
      const busyNow = busy || removing !== null
      const picker = pickerOpen ? h(MultiDirectoryPicker, {
        title: t('pickerTitle'),
        initialPath: data?.primary,
        existing: data === null ? [] : [data.primary, ...extra],
        busy: false,
        t,
        Portal,
        listDirectory,
        createDirectory,
        pickDirectory,
        onConfirm: add,
        onCancel: () => { setPickerOpen(false) },
      }) : null
      const modal = h(ModalFrame, {
        title: t('managerTitle'),
        overlay: overlayStyle,
        busy: busyNow || pickerOpen,
        t,
        Portal,
        onCancel: onClose,
        footer: h(React.Fragment, null,
          h('span', { style: mutedStyle }, t('directoryCount', { count: data === null ? 0 : 1 + extra.length })),
          h('div', { style: { display: 'flex', gap: '8px' } },
            h('button', { type: 'button', style: buttonStyle, disabled: busyNow || data === null, onClick: () => { setPickerOpen(true) } }, t('addDirectory')),
            h('button', { type: 'button', style: buttonStyle, disabled: busyNow, onClick: onClose }, t('close')))),
      },
      error !== null ? h('div', { role: 'alert', style: errorStyle }, error) : null,
      removeError !== null ? h('div', { role: 'alert', style: errorStyle }, removeError) : null,
      data === null ? h('div', { style: emptyStyle, display: 'flex', alignItems: 'center', gap: '8px' },
        h('span', null, t('loading')),
        h('button', { type: 'button', style: buttonStyle, disabled: busyNow, onClick: onRetry }, t('retry')))
        : h('div', { style: listStyle },
          h('div', { style: rowStyle },
            h('span', { style: { ...rowNameStyle, cursor: 'default' }, title: data.primary, tabIndex: 0 }, data.primary),
            h('span', { style: badgeStyle }, t('primary'))),
          extra.map(path => h('div', { key: path, style: rowStyle },
            h('span', { style: { ...rowNameStyle, cursor: 'default' }, title: path, tabIndex: 0 }, path),
            h('span', { style: badgeStyle }, t('extra')),
            h('button', {
              type: 'button', style: dangerButtonStyle, disabled: busyNow,
              'aria-label': `${t('remove')} ${path}`,
              onClick: () => { void remove(path) },
            }, t('remove'))))))
      return picker === null ? modal : picker
    }

    function WorkspaceDirectoriesControlImpl({ sessionId, useWorkspaces, useProjection, useDocumentPortal, listDirectory, createDirectory, pickDirectory, t }) {
      const workspaces = useWorkspaces(state => state.items)
      const cwd = useProjection('workingDirectory')
      const workspace = workspaces.find(item => Array.isArray(item.sessionIds) && item.sessionIds.includes(sessionId))
        ?? (typeof cwd === 'string' ? workspaces.find(item => item.path === cwd) : undefined)
      const workspaceId = workspace?.workspaceId
      const [data, setData] = React.useState(null)
      const [error, setError] = React.useState(null)
      const [managerOpen, setManagerOpen] = React.useState(false)
      const [busy, setBusy] = React.useState(false)
      const [reloadToken, setReloadToken] = React.useState(0)
      const workspaceIdRef = React.useRef(workspaceId)
      workspaceIdRef.current = workspaceId
      const Portal = useDocumentPortal()

      React.useEffect(() => {
        setData(null)
        setError(null)
        if (typeof workspaceId !== 'string' || workspaceId.length === 0) return undefined
        let disposed = false
        let sequence = 0
        const load = () => {
          const current = ++sequence
          fetchDirectories(workspaceId).then((next) => {
            if (disposed || current !== sequence) return
            setData(next)
            setError(null)
          }).catch((reason) => {
            if (disposed || current !== sequence) return
            setError(displayError(reason, t))
          })
        }
        load()
        const onVisibilityChange = () => { if (document.visibilityState === 'visible') load() }
        window.addEventListener('focus', load)
        window.addEventListener(WORKSPACES_CHANGED_EVENT, load)
        document.addEventListener('visibilitychange', onVisibilityChange)
        return () => {
          disposed = true
          window.removeEventListener('focus', load)
          window.removeEventListener(WORKSPACES_CHANGED_EVENT, load)
          document.removeEventListener('visibilitychange', onVisibilityChange)
        }
      }, [workspaceId, t, reloadToken])

      if (typeof workspaceId !== 'string' || workspaceId.length === 0) return null
      const count = data === null ? '…' : 1 + data.extraDirectories.length
      const update = async (action, value) => {
        const targetWorkspaceId = workspaceId
        setBusy(true)
        try {
          const next = await updateDirectories(targetWorkspaceId, action, value)
          if (workspaceIdRef.current === targetWorkspaceId) {
            setData(next)
            setError(null)
          }
          notifyWorkspaceDirectoriesChanged()
          return next
        } finally {
          setBusy(false)
        }
      }

      return h(React.Fragment, null,
        h('style', null, STYLE),
        h('span', {
          style: {
            display: 'inline-flex', alignItems: 'center', minWidth: 0, maxWidth: '100%',
            fontSize: 'calc(var(--dsh-content-font-size-secondary, 13px) - 1px)',
            lineHeight: 'calc(20px + var(--dsh-content-font-delta-secondary, 0px))',
          },
          'data-workspace-directories': '',
        },
        h('button', {
          type: 'button',
          className: 'dsh-mdw-control',
          'aria-label': t('directoriesControl', { count }),
          'aria-haspopup': 'dialog',
          'aria-expanded': managerOpen,
          onClick: () => { setManagerOpen(true) },
        }, h('span', { className: 'dsh-mdw-control-label' }, t('directoriesControl', { count })))),
        managerOpen ? h(WorkspaceDirectoryManager, {
          workspaceId,
          data,
          busy,
          error,
          t,
          Portal,
          listDirectory,
          createDirectory,
          pickDirectory,
          onAdd: async (paths) => { await update('add', paths) },
          onRemove: async (path) => { await update('remove', path) },
          onClose: () => { setManagerOpen(false) },
          onRetry: () => { setReloadToken(value => value + 1) },
        }) : null)
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'multi-directory-workspace: locale')
        const listDirectory = (path, signal) => {
          const uiWorkspace = ctx.get('uiWorkspace')
          if (uiWorkspace === undefined) throw new Error('workspace directory service unavailable')
          return uiWorkspace.listDirectory(path, signal)
        }
        const createDirectory = (path, name) => {
          const uiWorkspace = ctx.get('uiWorkspace')
          if (uiWorkspace === undefined) throw new Error('workspace directory service unavailable')
          return uiWorkspace.createDirectory(path, name)
        }
        const pickDirectory = () => {
          const uiWorkspace = ctx.get('uiWorkspace')
          if (uiWorkspace === undefined) throw new Error('workspace directory service unavailable')
          return uiWorkspace.pickDirectory()
        }
        const WorkspaceDirectoriesControl = (props) => h(WorkspaceDirectoriesControlImpl, {
          ...props, listDirectory, createDirectory, pickDirectory,
        })

        const WorkspaceDirectoryOverlay = (props) => {
          const { t, useDocumentPortal } = props
          const Portal = useDocumentPortal()
          const [workspaceId, setWorkspaceId] = React.useState(null)
          const [data, setData] = React.useState(null)
          const [error, setError] = React.useState(null)
          const [busy, setBusy] = React.useState(false)
          const [reloadToken, setReloadToken] = React.useState(0)

          React.useEffect(() => {
            const onOpen = (event) => {
              const id = event?.detail?.workspaceId
              if (typeof id !== 'string' || id.length === 0) return
              setWorkspaceId(id)
              setData(null)
              setError(null)
              setBusy(false)
              setReloadToken(value => value + 1)
            }
            window.addEventListener(OPEN_DIRECTORIES_EVENT, onOpen)
            return () => window.removeEventListener(OPEN_DIRECTORIES_EVENT, onOpen)
          }, [])

          React.useEffect(() => {
            setData(null)
            setError(null)
            if (workspaceId === null) return undefined
            let disposed = false
            fetchDirectories(workspaceId).then((next) => {
              if (disposed) return
              setData(next)
              setError(null)
            }).catch((reason) => {
              if (disposed) return
              setError(displayError(reason, t))
            })
            return () => { disposed = true }
          }, [workspaceId, t, reloadToken])

          if (workspaceId === null) return null
          const update = async (action, value) => {
            setBusy(true)
            try {
              const next = await updateDirectories(workspaceId, action, value)
              setData(next)
              setError(null)
              notifyWorkspaceDirectoriesChanged()
              return next
            } finally {
              setBusy(false)
            }
          }
          return h(React.Fragment, null,
            h('style', null, STYLE),
            h(WorkspaceDirectoryManager, {
              workspaceId,
              data,
              busy,
              error,
              t,
              Portal,
              listDirectory,
              createDirectory,
              pickDirectory,
              onAdd: async (paths) => { await update('add', paths) },
              onRemove: async (path) => { await update('remove', path) },
              onClose: () => { setWorkspaceId(null); setData(null); setError(null) },
              onRetry: () => { setReloadToken(value => value + 1) },
            }))
        }

        const WorkspaceDirectoryMenuEntry = (props) => {
          const { sessionId, useMenuOpenState, useWorkspaces, t } = props
          const workspaces = useWorkspaces(state => state.items)
          const workspace = workspaces.find(item => Array.isArray(item.sessionIds) && item.sessionIds.includes(sessionId))
          const [, setMenuOpen] = useMenuOpenState()
          if (workspace === undefined) return null
          return h(React.Fragment, null,
            h('style', null, STYLE),
            h('button', {
              type: 'button',
              role: 'menuitem',
              className: 'dsh-mdw-menu-item',
              onClick: () => {
                setMenuOpen(false)
                window.dispatchEvent(new CustomEvent(OPEN_DIRECTORIES_EVENT, {
                  detail: { workspaceId: workspace.workspaceId },
                }))
              },
            },
            h('span', { className: 'dsh-mdw-menu-icon', 'aria-hidden': true },
              h('svg', {
                width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
                strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round',
              }, h('path', { d: 'M3.5 7.5A1.5 1.5 0 0 1 5 6h4.6l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 19 18H5a1.5 1.5 0 0 1-1.5-1.5z' }))),
            h('span', { className: 'dsh-mdw-menu-label' }, t('manageMenu'))))
        }

        const DirectoryFlow = (props) => {
          const Portal = props.useDocumentPortal()
          const [submitting, setSubmitting] = React.useState(false)
          const busy = props.busy || submitting
          const confirm = async (paths) => {
            setSubmitting(true)
            try {
              const workspaces = ctx.get('workspaces')
              if (workspaces === undefined) throw new Error('workspace service unavailable')
              const workspace = await workspaces.create({ path: paths[0] })
              if (paths.length > 1) await updateDirectories(workspace.workspaceId, 'add', paths.slice(1))
              notifyWorkspaceDirectoriesChanged()
              props.onPicked(paths[0])
            } finally {
              setSubmitting(false)
            }
          }
          if (!props.open) return null
          return h(MultiDirectoryPicker, {
            title: props.t('pickerTitle'),
            hint: props.t('primaryHint'),
            initialPath: undefined,
            existing: [],
            busy,
            t: props.t,
            Portal,
            listDirectory,
            createDirectory,
            pickDirectory,
            onConfirm: confirm,
            onCancel: () => { if (!busy) props.onCancel() },
          })
        }

        for (const name of [
          'conversation.hero.workspace.directoryFlow',
          'sidebar.workspaces.directoryFlow',
          'workspace.picker.directoryFlow',
        ]) {
          ctx.slots.inject(name, () => ctx.slots.register({ name, locale: NS, priority: -1 }, DirectoryFlow))
        }
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'multi-directory-workspace',
          order: 2,
          locale: NS,
        }, WorkspaceDirectoriesControl))
        ctx.slots.inject('conversation.hero.options', () => ctx.slots.register({
          name: 'conversation.hero.options',
          id: 'multi-directory-workspace',
          order: 0,
          locale: NS,
        }, WorkspaceDirectoriesControl))
        ctx.slots.inject('sidebar.workspaces.session.menu.item', () => ctx.slots.register({
          name: 'sidebar.workspaces.session.menu.item',
          id: 'multi-directory-workspace',
          order: 500,
          locale: NS,
        }, WorkspaceDirectoryMenuEntry))
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'multi-directory-workspace-manager',
          order: 10,
          locale: NS,
        }, WorkspaceDirectoryOverlay))
      },
    }
  },
})
