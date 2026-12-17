window.__ModuleLoader__.load({
  id: '@local/webhook-notifier',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'webhookNotifier'
    const PANEL_ID = 'webhook-notifier'
    const ROUTE_PATH = '/local-plugin/webhook-notifier'
    const EVENT_KEYS = ['completed', 'approval', 'question', 'planReview']
    const DEFAULT_EVENTS = { completed: true, approval: true, question: true, planReview: true }

    const zh = {
      'panel': 'Webhook 通知',
      'title': 'Webhook 通知',
      'subtitle': '在会话完成或需要你处理时，通过飞书、企业微信机器人发送提醒。',
      'loading': '正在读取 Webhook 通知设置…',
      'loadFailed': '无法读取 Webhook 通知设置。',
      'retry': '重试',
      'save': '保存设置',
      'saving': '正在保存…',
      'saved': '设置已保存，新产生的会话事件会按当前配置发送。',
      'savedReloadFailed': '设置已保存，但刷新页面数据失败，请重新加载。',
      'unsaved': '有未保存的更改',
      'discard': '放弃更改',
      'discardConfirm': '确定要放弃这些尚未保存的更改吗？',
      'reload': '重新加载',
      'dismiss': '关闭',
      'capabilitiesMissing': '当前环境缺少配置保存或本机凭据服务，无法在此页面保存设置。',
      'workspaces.title': '关联工作区',
      'workspaces.desc': '只有这里选中的工作区里，新的会话事件才会触发通知。',
      'workspaces.search': '搜索工作区名称或路径',
      'workspaces.selectAll': '全选匹配项',
      'workspaces.clear': '清空已选',
      'workspaces.noMatch': '没有匹配的工作区。',
      'workspaces.empty': '还没有可关联的工作区。请先在左侧边栏创建工作区。',
      'workspaces.noneSelected': '还没有选择任何工作区，不会发送通知。',
      'workspaces.selectedCount': '已选 {count} 个工作区',
      'workspaces.sessionCount': '{count} 个会话',
      'events.title': '通知节点',
      'events.desc': '选择需要发送通知的流程节点。',
      'events.completed': '会话完成',
      'events.completedDesc': '推送会话标题与最新输出回答。',
      'events.approval': '需要授权',
      'events.approvalDesc': '工具调用或应用访问等待授权时，推送工具名、授权对象与原因。',
      'events.question': '对话问答与选择',
      'events.questionDesc': '会话提出选择题或等待回答时，推送需要确认的操作。',
      'events.planReview': '计划确认',
      'events.planReviewDesc': '代理提交计划等待确认时，推送计划内容摘要。',
      'events.none': '尚未启用任何通知节点，不会发送通知。',
      'webhooks.title': 'Webhook 通道',
      'webhooks.desc': '可以添加多个群机器人。所有启用的通道都会收到上方所选节点的通知。',
      'webhooks.addFeishu': '添加飞书机器人',
      'webhooks.addWecom': '添加企业微信机器人',
      'webhooks.empty': '还没有 Webhook 通道。添加飞书或企业微信机器人后即可发送通知。',
      'webhooks.emptyHint': '使用上方按钮添加一个机器人。',
      'webhooks.noneEnabled': '所有 Webhook 通道都已停用，不会发送通知。',
      'webhooks.securityNote': 'Webhook 地址和签名密钥只保存在本机凭据中，保存后页面不会回显。',
      'webhooks.replayNote': '通知只会在设置保存后新发生的节点事件上触发，不会补发历史消息。',
      'webhooks.testScopeNote': '“发送测试”只验证已保存通道的连通性，不会模拟工作区或通知节点规则。',
      'webhooks.name': '通道名称',
      'webhooks.namePlaceholder': '例如：研发群通知',
      'webhooks.url': 'Webhook 地址',
      'webhooks.urlPlaceholderFeishu': 'https://open.feishu.cn/open-apis/bot/v2/hook/…',
      'webhooks.urlPlaceholderWecom': 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=…',
      'webhooks.urlKept': '已保存，留空则保持不变',
      'webhooks.urlHelpFeishu': '在飞书群中添加“自定义机器人”后，复制它的 Webhook 地址（支持飞书与 Lark 开放平台地址）。',
      'webhooks.urlHelpWecom': '在企业微信群中添加“消息推送”机器人后，复制它的 Webhook 地址。',
      'webhooks.secret': '签名密钥（可选）',
      'webhooks.secretPlaceholder': '粘贴自定义机器人的签名密钥',
      'webhooks.secretKept': '已保存，留空则保持现有密钥',
      'webhooks.secretHelp': '飞书自定义机器人开启“签名校验”后需要填写。密钥只保存在本机凭据中，不会回显。',
      'webhooks.clearSecret': '清除已保存的签名密钥',
      'webhooks.enabled': '启用',
      'webhooks.configured': '凭据已保存',
      'webhooks.notConfigured': '尚未保存凭据',
      'webhooks.untitled': '未命名通道',
      'webhooks.remove': '移除',
      'webhooks.test': '发送测试',
      'webhooks.testing': '正在发送…',
      'webhooks.testSuccess': '测试发送成功，机器人已接受消息。',
      'webhooks.testFailed': '测试发送失败',
      'webhooks.testDisabledUnsaved': '请先保存对这个通道的修改，再发送测试。',
      'webhooks.testDisabledUnconfigured': '保存 Webhook 地址后才能发送测试。',
      'webhooks.testDisabledUnavailable': '本机凭据服务不可用，无法发送测试。',
      'webhooks.fixErrors': '请先修正标记出的字段，再保存设置。',
      'webhooks.defaultFeishuName': '飞书机器人 {count}',
      'webhooks.defaultWecomName': '企业微信机器人 {count}',
      'provider.feishu': '飞书机器人',
      'provider.wecom': '企业微信机器人',
      'error.unknown': '操作失败，请重试。',
      'error.fetch-failed': '无法连接 Harness 后台服务。',
      'error.http-error': '服务返回了错误状态。',
      'error.invalid-json': '请求格式无效。',
      'error.request-too-large': '请求内容过大。',
      'error.invalid-request': '请求无效。',
      'error.invalid-action': '不支持的操作。',
      'error.invalid-settings': '设置内容无效。',
      'error.invalid-workspace-ids': '工作区选择无效。',
      'error.invalid-events': '通知节点选择无效。',
      'error.invalid-webhooks': 'Webhook 列表无效。',
      'error.invalid-webhook': 'Webhook 配置无效。',
      'error.duplicate-webhook-id': '存在重复的 Webhook。',
      'error.invalid-webhook-name': '请填写 Webhook 名称。',
      'error.invalid-webhook-provider': '不支持的 Webhook 类型。',
      'error.credentials-unavailable': '本机凭据服务不可用，无法读取或保存 Webhook 地址。',
      'error.config-editor-unavailable': '配置保存服务不可用，请确认 DSH 版本与当前配置。',
      'error.invalid-credentials': 'Webhook 凭据更新无效。',
      'error.webhook-url-required': '请填写 Webhook 地址。',
      'error.invalid-webhook-url': 'Webhook 地址格式不正确，请粘贴对应机器人的完整地址。',
      'error.invalid-webhook-secret': '签名密钥无效。',
      'error.save-failed': '保存设置失败。',
      'error.webhook-not-found': '找不到这个 Webhook，请重新加载。',
      'error.credentials-read-failed': '读取 Webhook 凭据失败。',
      'error.workspace-service-unavailable': '工作区服务不可用，暂时无法选择关联工作区。',
      'error.workspace-list-failed': '读取工作区列表失败，请稍后重试。',
      'error.delivery-failed': 'Webhook 投递失败。',
      'error.webhook-not-configured': '这个 Webhook 尚未配置地址。',
      'error.network-error': '网络错误，请稍后重试。',
      'error.forbidden': '没有权限执行此操作。',
      'error.method-not-allowed': '不支持的请求方法。',
    }

    const en = {
      'panel': 'Webhook notifications',
      'title': 'Webhook notifications',
      'subtitle': 'Send a Feishu or WeCom bot message when a conversation completes or needs your attention.',
      'loading': 'Loading webhook notification settings…',
      'loadFailed': 'Could not load webhook notification settings.',
      'retry': 'Retry',
      'save': 'Save settings',
      'saving': 'Saving…',
      'saved': 'Settings saved. New conversation events will use the current settings.',
      'savedReloadFailed': 'Settings were saved, but refreshing the page failed. Reload to view the latest state.',
      'unsaved': 'Unsaved changes',
      'discard': 'Discard changes',
      'discardConfirm': 'Discard these unsaved changes?',
      'reload': 'Reload',
      'dismiss': 'Close',
      'capabilitiesMissing': 'This environment is missing the configuration-save or local credential service, so settings cannot be saved here.',
      'workspaces.title': 'Associated workspaces',
      'workspaces.desc': 'Notifications only fire for new conversation events in the workspaces selected here.',
      'workspaces.search': 'Search workspace name or path',
      'workspaces.selectAll': 'Select matching',
      'workspaces.clear': 'Clear selected',
      'workspaces.noMatch': 'No workspaces match this search.',
      'workspaces.empty': 'There are no workspaces to associate yet. Create one in the sidebar first.',
      'workspaces.noneSelected': 'No workspace is selected, so nothing will be sent.',
      'workspaces.selectedCount': '{count} workspaces selected',
      'workspaces.sessionCount': '{count} conversations',
      'events.title': 'Notification nodes',
      'events.desc': 'Choose which workflow nodes should send a notification.',
      'events.completed': 'Conversation completed',
      'events.completedDesc': 'Send the conversation title and latest answer.',
      'events.approval': 'Approval needed',
      'events.approvalDesc': 'Send the tool or access request details when an approval is required.',
      'events.question': 'Questions and choices',
      'events.questionDesc': 'Send the choices or prompt when a conversation waits for an answer.',
      'events.planReview': 'Plan review',
      'events.planReviewDesc': 'Send a plan summary when the agent submits a plan for confirmation.',
      'events.none': 'No notification nodes are enabled, so nothing will be sent.',
      'webhooks.title': 'Webhook channels',
      'webhooks.desc': 'Add one or more group-bot webhooks. Every enabled channel receives the notification nodes selected above.',
      'webhooks.addFeishu': 'Add Feishu bot',
      'webhooks.addWecom': 'Add WeCom bot',
      'webhooks.empty': 'No webhook channels yet. Add a Feishu or WeCom bot to start sending notifications.',
      'webhooks.emptyHint': 'Use the buttons above to add one.',
      'webhooks.noneEnabled': 'All webhook channels are disabled, so nothing will be sent.',
      'webhooks.securityNote': 'Webhook URLs and signing secrets are stored only in local credentials and are not shown again after saving.',
      'webhooks.replayNote': 'Notifications fire only for node events that happen after settings are saved; earlier messages are not replayed.',
      'webhooks.testScopeNote': '“Send test” only verifies connectivity of the saved channel; it does not simulate workspace or node rules.',
      'webhooks.name': 'Channel name',
      'webhooks.namePlaceholder': 'For example: Engineering notifications',
      'webhooks.url': 'Webhook URL',
      'webhooks.urlPlaceholderFeishu': 'https://open.feishu.cn/open-apis/bot/v2/hook/…',
      'webhooks.urlPlaceholderWecom': 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=…',
      'webhooks.urlKept': 'Saved. Leave blank to keep it unchanged.',
      'webhooks.urlHelpFeishu': 'In a Feishu group, add a Custom Bot and copy its webhook URL (Feishu or Lark open-platform addresses are accepted).',
      'webhooks.urlHelpWecom': 'In a WeCom group, add a Message Push bot and copy its webhook URL.',
      'webhooks.secret': 'Signing secret (optional)',
      'webhooks.secretPlaceholder': 'Paste the custom bot signing secret',
      'webhooks.secretKept': 'Saved. Leave blank to keep the existing secret.',
      'webhooks.secretHelp': 'Fill this when the Feishu custom bot has signature verification enabled. The secret stays in local credentials and is never shown again.',
      'webhooks.clearSecret': 'Clear the saved signing secret',
      'webhooks.enabled': 'Enabled',
      'webhooks.configured': 'Credentials saved',
      'webhooks.notConfigured': 'Credentials not saved',
      'webhooks.untitled': 'Untitled channel',
      'webhooks.remove': 'Remove',
      'webhooks.test': 'Send test',
      'webhooks.testing': 'Sending…',
      'webhooks.testSuccess': 'Test sent. The bot accepted the message.',
      'webhooks.testFailed': 'Test failed',
      'webhooks.testDisabledUnsaved': 'Save changes to this channel before sending a test.',
      'webhooks.testDisabledUnconfigured': 'Save a webhook URL before sending a test.',
      'webhooks.testDisabledUnavailable': 'The local credential service is unavailable, so a test cannot be sent.',
      'webhooks.fixErrors': 'Fix the highlighted fields before saving.',
      'webhooks.defaultFeishuName': 'Feishu bot {count}',
      'webhooks.defaultWecomName': 'WeCom bot {count}',
      'provider.feishu': 'Feishu bot',
      'provider.wecom': 'WeCom bot',
      'error.unknown': 'Something went wrong. Try again.',
      'error.fetch-failed': 'Could not reach the Harness background service.',
      'error.http-error': 'The service returned an error status.',
      'error.invalid-json': 'The request format is invalid.',
      'error.request-too-large': 'The request is too large.',
      'error.invalid-request': 'The request is invalid.',
      'error.invalid-action': 'This action is not supported.',
      'error.invalid-settings': 'The settings are invalid.',
      'error.invalid-workspace-ids': 'The workspace selection is invalid.',
      'error.invalid-events': 'The notification-node selection is invalid.',
      'error.invalid-webhooks': 'The webhook list is invalid.',
      'error.invalid-webhook': 'The webhook configuration is invalid.',
      'error.duplicate-webhook-id': 'A webhook appears more than once.',
      'error.invalid-webhook-name': 'Enter a webhook name.',
      'error.invalid-webhook-provider': 'This webhook provider is not supported.',
      'error.credentials-unavailable': 'The local credential service is unavailable, so webhook URLs cannot be read or saved.',
      'error.config-editor-unavailable': 'The configuration-save service is unavailable. Check the DSH version and current configuration.',
      'error.invalid-credentials': 'The webhook credential update is invalid.',
      'error.webhook-url-required': 'Enter a webhook URL.',
      'error.invalid-webhook-url': 'The webhook URL is not valid. Paste the complete URL for this bot.',
      'error.invalid-webhook-secret': 'The signing secret is invalid.',
      'error.save-failed': 'Could not save settings.',
      'error.webhook-not-found': 'That webhook no longer exists. Reload the page.',
      'error.credentials-read-failed': 'Could not read the webhook credential.',
      'error.workspace-service-unavailable': 'The workspace service is unavailable, so associated workspaces cannot be selected right now.',
      'error.workspace-list-failed': 'Could not read the workspace list. Try again later.',
      'error.delivery-failed': 'The webhook delivery failed.',
      'error.webhook-not-configured': 'This webhook has no URL yet.',
      'error.network-error': 'Network error. Try again later.',
      'error.forbidden': 'You do not have permission to do that.',
      'error.method-not-allowed': 'That request method is not supported.',
    }

    const STYLE = `
      .dsh-wn-page { display: flex; flex-direction: column; width: 100%; height: 100%; min-width: 0; min-height: 0;
        overflow: hidden; box-sizing: border-box; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        font-size: 14px; line-height: 1.6; }
      .dsh-wn-content { display: flex; flex-direction: column; flex: 1; width: 100%; max-width: 1040px; min-width: 0;
        min-height: 0; margin: 0 auto; padding: 0 28px 8px 20px; box-sizing: border-box; }
      .dsh-wn-heading { display: flex; flex: none; flex-wrap: wrap; align-items: flex-start; justify-content: space-between;
        gap: 16px; padding-top: 10px; margin-bottom: 16px;
        padding-left: max(0px, calc(var(--dsh-frame-leading-clearance, 0px) - 20px)); }
      .dsh-wn-heading-title { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
      .dsh-wn-title-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 32px;
        height: 32px; margin-top: 2px; border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-secondary); }
      .dsh-wn-heading-text { min-width: 0; }
      .dsh-wn-heading-text h1 { margin: 0; font-size: 20px; line-height: 28px; font-weight: 500; }
      .dsh-wn-heading-text p { margin: 4px 0 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-tertiary); }
      .dsh-wn-heading-actions { display: flex; flex: none; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; }
      .dsh-wn-unsaved { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: var(--dsw-radius-sm);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
        color: var(--dsw-alias-state-warn-label); font-size: 11px; line-height: 16px; white-space: nowrap; }
      .dsh-wn-scroll { flex: 1; min-height: 0; overflow-y: auto; padding: 0 4px 28px 0; box-sizing: border-box;
        scrollbar-gutter: stable; overscroll-behavior: contain; }
      .dsh-wn-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 32px;
        padding: 4px 12px; box-sizing: border-box; border-radius: var(--dsw-radius-md); font: inherit; font-size: 13px;
        line-height: 20px; white-space: nowrap; cursor: pointer; }
      .dsh-wn-btn:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-wn-btn:disabled { opacity: 0.42; cursor: not-allowed; }
      .dsh-wn-btn.primary { border: none; background: var(--dsw-alias-state-business-primary);
        color: var(--dsw-alias-label-primary-foreground); }
      .dsh-wn-btn.primary:hover:not(:disabled) { opacity: 0.9; }
      .dsh-wn-btn.secondary { border: 0.5px solid var(--dsw-alias-border-l2); background: transparent;
        color: var(--dsw-alias-label-primary); }
      .dsh-wn-btn.secondary:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-wn-btn.danger { border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 32%, transparent);
        background: transparent; color: var(--dsw-alias-state-error-primary); }
      .dsh-wn-btn.danger:hover:not(:disabled) {
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
      .dsh-wn-notice { display: flex; align-items: flex-start; gap: 10px; padding: 9px 12px; margin-bottom: 12px;
        border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
      .dsh-wn-notice[data-kind='success'] { border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 36%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 8%, transparent); }
      .dsh-wn-notice[data-kind='error'] { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 36%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent); }
      .dsh-wn-notice-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
      .dsh-wn-notice-close { flex: none; padding: 0 3px; border: 0; background: transparent; color: var(--dsw-alias-label-secondary);
        font: inherit; font-size: 12px; line-height: 18px; cursor: pointer; }
      .dsh-wn-notice-close:hover { color: var(--dsw-alias-label-primary); text-decoration: underline; }
      .dsh-wn-card { padding: 16px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-lg);
        background: var(--dsw-alias-bg-layer-1); box-sizing: border-box; }
      .dsh-wn-card + .dsh-wn-card { margin-top: 14px; }
      .dsh-wn-section-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between;
        gap: 12px; margin-bottom: 12px; }
      .dsh-wn-section-copy { flex: 1 1 260px; min-width: 0; }
      .dsh-wn-section-copy h2 { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; }
      .dsh-wn-section-copy p { margin: 4px 0 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
      .dsh-wn-section-actions { display: flex; flex: none; flex-wrap: wrap; gap: 8px; align-items: center; }
      .dsh-wn-count { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
      .dsh-wn-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 8px; }
      .dsh-wn-input { width: 100%; height: 32px; box-sizing: border-box; padding: 0 10px; border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 13px; line-height: 20px; outline: none; }
      .dsh-wn-input::placeholder { color: var(--dsw-alias-label-tertiary); opacity: 1; }
      .dsh-wn-input:focus-visible { border-color: var(--dsw-alias-state-business-primary);
        box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary); }
      .dsh-wn-input[aria-invalid='true'] { border-color: var(--dsw-alias-state-error-primary); }
      .dsh-wn-input:disabled { opacity: 0.55; cursor: not-allowed; }
      .dsh-wn-search { flex: 1 1 220px; min-width: 0; }
      .dsh-wn-url { font-family: var(--dsw-font-mono, monospace); font-size: 12px; }
      .dsh-wn-ws-list { max-height: 280px; overflow-y: auto; border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-base); }
      .dsh-wn-ws-row { display: flex; align-items: flex-start; gap: 10px; padding: 9px 12px; cursor: pointer; }
      .dsh-wn-ws-row + .dsh-wn-ws-row { border-top: 0.5px solid var(--dsw-alias-border-l1); }
      .dsh-wn-ws-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-wn-ws-row.is-selected { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 7%, transparent); }
      .dsh-wn-page input[type='checkbox'] { flex: none; width: 15px; height: 15px; margin: 2px 0 0; padding: 0;
        accent-color: var(--dsw-alias-state-business-primary); cursor: pointer; }
      .dsh-wn-page input[type='checkbox']:disabled { cursor: not-allowed; }
      .dsh-wn-page input[type='checkbox']:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-wn-ws-main { display: flex; flex: 1; flex-direction: column; gap: 1px; min-width: 0; }
      .dsh-wn-ws-name { font-size: 13px; line-height: 20px; font-weight: 500; overflow-wrap: anywhere; }
      .dsh-wn-ws-path { font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere; }
      .dsh-wn-ws-count { flex: none; padding-top: 2px; font-size: 11px; line-height: 16px;
        color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
      .dsh-wn-empty { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 20px 14px;
        border: 0.5px dashed var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        color: var(--dsw-alias-label-tertiary); text-align: center; font-size: 13px; line-height: 20px; }
      .dsh-wn-empty-hint { font-size: 12px; line-height: 18px; }
      .dsh-wn-event-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
      .dsh-wn-event { display: flex; align-items: flex-start; gap: 10px; padding: 12px; box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-base); cursor: pointer; }
      .dsh-wn-event:hover { border-color: var(--dsw-alias-border-l3); }
      .dsh-wn-event.is-on { border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 42%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 5%, transparent); }
      .dsh-wn-event-text { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
      .dsh-wn-event-title { font-size: 13px; line-height: 20px; font-weight: 500; }
      .dsh-wn-event-desc { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
      .dsh-wn-inline-note { margin: 8px 0 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-state-warn-label); }
      .dsh-wn-webhooks { display: flex; flex-direction: column; gap: 12px; }
      .dsh-wn-webhook { padding: 14px; box-sizing: border-box; border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-base); }
      .dsh-wn-webhook-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
        gap: 10px; margin-bottom: 12px; }
      .dsh-wn-webhook-identity { display: flex; flex: 1 1 240px; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
      .dsh-wn-webhook-actions { display: flex; flex: none; flex-wrap: wrap; align-items: center; gap: 8px; }
      .dsh-wn-provider-badge { display: inline-flex; align-items: center; gap: 5px; padding: 2px 8px;
        border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-sm);
        font-size: 12px; line-height: 18px; white-space: nowrap; }
      .dsh-wn-provider-badge[data-provider='feishu'] {
        border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 30%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
        color: var(--dsw-alias-state-business-primary); }
      .dsh-wn-provider-badge[data-provider='wecom'] {
        border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 30%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent);
        color: var(--dsw-alias-state-success-primary); }
      .dsh-wn-config-state { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; line-height: 16px;
        color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
      .dsh-wn-config-state[data-ok='true'] { color: var(--dsw-alias-state-success-primary); }
      .dsh-wn-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
      .dsh-wn-check-inline { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; line-height: 18px;
        color: var(--dsw-alias-label-secondary); cursor: pointer; }
      .dsh-wn-check-inline input[type='checkbox'] { margin-top: 0; }
      .dsh-wn-form-grid { display: grid; grid-template-columns: minmax(150px, 0.7fr) minmax(240px, 1.45fr);
        gap: 12px; align-items: start; }
      .dsh-wn-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
      .dsh-wn-label { font-size: 12px; line-height: 18px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
      .dsh-wn-field-help { margin: 6px 0 0; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
      .dsh-wn-field-error { margin-top: 8px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-state-error-primary); }
      .dsh-wn-secret-block { display: flex; flex-direction: column; gap: 6px; margin-top: 12px; }
      .dsh-wn-secret-block .dsh-wn-field-help { margin-top: 0; }
      .dsh-wn-webhook-footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
        gap: 10px; margin-top: 12px; padding-top: 10px; border-top: 0.5px solid var(--dsw-alias-border-l1); }
      .dsh-wn-test-result { flex: 1 1 160px; min-width: 0; font-size: 12px; line-height: 18px;
        color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere; }
      .dsh-wn-test-result[data-state='ok'] { color: var(--dsw-alias-state-success-primary); }
      .dsh-wn-test-result[data-state='error'] { color: var(--dsw-alias-state-error-primary); }
      .dsh-wn-test-result[data-state='testing'] { color: var(--dsw-alias-label-secondary); }
      .dsh-wn-footnotes { display: flex; flex-direction: column; gap: 4px; margin-top: 12px; }
      .dsh-wn-footnote { margin: 0; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
      .dsh-wn-state { display: flex; flex: 1; flex-direction: column; align-items: center; justify-content: center;
        gap: 12px; min-height: 240px; padding: 32px 16px; box-sizing: border-box; }
      .dsh-wn-state p { max-width: 520px; margin: 0; font-size: 13px; line-height: 20px;
        color: var(--dsw-alias-label-secondary); text-align: center; overflow-wrap: anywhere; }
      .dsh-wn-loading-row { display: inline-flex; align-items: center; gap: 9px; color: var(--dsw-alias-label-secondary);
        font-size: 13px; line-height: 20px; }
      .dsh-wn-spinner { width: 16px; height: 16px; box-sizing: border-box; border: 2px solid var(--dsw-alias-border-l2);
        border-top-color: var(--dsw-alias-state-business-primary); border-radius: 50%; animation: dsh-wn-spin 0.8s linear infinite; }
      @keyframes dsh-wn-spin { to { transform: rotate(360deg); } }
      @media (prefers-reduced-motion: reduce) { .dsh-wn-spinner { animation: none; } }
      @media (max-width: 760px) {
        .dsh-wn-content { padding: 0 16px 8px; }
        .dsh-wn-heading { gap: 10px; padding-top: 8px; margin-bottom: 12px; }
        .dsh-wn-heading-text h1 { font-size: 18px; line-height: 26px; }
        .dsh-wn-card { padding: 14px; }
        .dsh-wn-webhook { padding: 12px; }
        .dsh-wn-event-grid, .dsh-wn-form-grid { grid-template-columns: minmax(0, 1fr); }
        .dsh-wn-toolbar .dsh-wn-search { flex-basis: 100%; }
      }
    `

    function WebhookGlyph(props) {
      const size = props.size ?? 18
      return h('svg', {
        width: size, height: size, viewBox: '0 0 36 36', fill: 'none', 'aria-hidden': 'true',
        className: props.className,
      },
      h('path', {
        d: 'M18 5.8c-5.2 0-8.6 4.1-8.6 9.1v4.3c0 1.8-.9 3.2-2.4 4.6-.5.5-.1 1.4.6 1.4h20.8c.7 0 1.1-.9.6-1.4-1.5-1.4-2.4-2.8-2.4-4.6v-4.3c0-5-3.4-9.1-8.6-9.1Z',
        fill: 'currentColor',
      }),
      h('path', {
        d: 'M14.9 25.1c.3 1.8 1.5 3.2 3.1 3.2s2.8-1.4 3.1-3.2', fill: 'none', stroke: 'currentColor',
        strokeWidth: 2.1, strokeLinecap: 'round', opacity: 0.72,
      }),
      h('circle', { cx: 27.4, cy: 9.1, r: 4, fill: 'var(--dsw-alias-state-success-primary)', stroke: 'var(--dsw-alias-bg-base)', strokeWidth: 1.3 }),
      h('path', {
        d: 'M25.9 9.1l1 1.1 1.9-2.1', fill: 'none', stroke: 'var(--dsw-alias-label-primary-foreground)',
        strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round',
      }))
    }

    function MessageGlyph(props) {
      return h('svg', {
        width: props.size ?? 14, height: props.size ?? 14, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true',
      },
      h('path', {
        d: 'M2.2 3.1h11.6v7.3H7.3L4.1 12.8v-2.4H2.2V3.1Z', stroke: 'currentColor', strokeWidth: 1.3,
        strokeLinejoin: 'round',
      }))
    }

    function WebhookPanelIcon(props) {
      return h(WebhookGlyph, { size: props?.size ?? 16, className: props?.className })
    }

    function cloneEvents(events) {
      const result = { ...DEFAULT_EVENTS }
      if (events !== null && typeof events === 'object') {
        for (const key of EVENT_KEYS) {
          if (typeof events[key] === 'boolean') result[key] = events[key]
        }
      }
      return result
    }

    function settingsToForm(settings) {
      const source = settings !== null && typeof settings === 'object' ? settings : {}
      const webhooks = Array.isArray(source.webhooks) ? source.webhooks : []
      return {
        workspaceIds: Array.isArray(source.workspaceIds) ? source.workspaceIds.filter(id => typeof id === 'string') : [],
        events: cloneEvents(source.events),
        webhooks: webhooks.filter(webhook => webhook !== null && typeof webhook === 'object' && typeof webhook.id === 'string')
          .map(webhook => ({
            id: webhook.id,
            name: typeof webhook.name === 'string' ? webhook.name : '',
            provider: webhook.provider === 'wecom' ? 'wecom' : 'feishu',
            enabled: webhook.enabled !== false,
            configured: webhook.configured === true,
            secretConfigured: webhook.secretConfigured === true,
            url: '',
            secret: '',
            clearSecret: false,
          })),
      }
    }

    function settingsToBaseline(settings) {
      const source = settings !== null && typeof settings === 'object' ? settings : {}
      const webhooks = Array.isArray(source.webhooks) ? source.webhooks : []
      return {
        workspaceIds: Array.isArray(source.workspaceIds) ? [...source.workspaceIds] : [],
        events: cloneEvents(source.events),
        webhooks: webhooks.filter(webhook => webhook !== null && typeof webhook === 'object' && typeof webhook.id === 'string')
          .map(webhook => ({ ...webhook })),
      }
    }

    function emptyForm() {
      return { workspaceIds: [], events: { ...DEFAULT_EVENTS }, webhooks: [] }
    }

    function newWebhookId() {
      let random = ''
      try {
        if (globalThis.crypto !== undefined && typeof globalThis.crypto.randomUUID === 'function') {
          random = globalThis.crypto.randomUUID().replace(/-/gu, '').slice(0, 12)
        }
      } catch {
        random = ''
      }
      if (random === '') random = Math.random().toString(36).slice(2, 12)
      return 'w-' + random.toLowerCase().replace(/[^a-z0-9]/gu, '0').slice(0, 12)
    }

    function isValidProviderUrl(provider, raw) {
      let url
      try {
        url = new URL(raw)
      } catch {
        return false
      }
      if (url.protocol !== 'https:' || url.username !== '' || url.password !== '' || url.hash !== '') return false
      if (provider === 'feishu') {
        const hostOk = url.hostname === 'open.feishu.cn' || url.hostname === 'open.larksuite.com'
        return hostOk && url.pathname.startsWith('/open-apis/bot/v2/hook/')
          && url.pathname.length > '/open-apis/bot/v2/hook/'.length
      }
      if (provider === 'wecom') {
        return url.hostname === 'qyapi.weixin.qq.com'
          && url.pathname === '/cgi-bin/webhook/send'
          && (url.searchParams.get('key') ?? '').trim() !== ''
      }
      return false
    }

    function webhookSavedForTest(webhook, baseline) {
      if (!webhook.configured || baseline === null) return false
      const saved = (baseline.webhooks ?? []).find(item => item.id === webhook.id)
      if (saved === undefined) return false
      return saved.provider === webhook.provider
        && saved.enabled === webhook.enabled
        && saved.name === webhook.name.trim()
        && webhook.url.trim() === ''
        && webhook.secret.trim() === ''
        && webhook.clearSecret === false
    }

    function errorMessage(t, payload) {
      const code = payload !== null && typeof payload === 'object'
        ? (typeof payload.error === 'string' ? payload.error
          : typeof payload.code === 'string' ? payload.code : 'unknown')
        : 'unknown'
      const key = 'error.' + code
      let text = t(key)
      if (typeof text !== 'string' || text === '' || text === key) {
        text = t('error.unknown') + (code !== 'unknown' ? ' (' + code + ')' : '')
      }
      if (payload !== null && typeof payload === 'object'
        && typeof payload.detail === 'string' && payload.detail.trim() !== '') {
        text += ' ' + payload.detail.trim()
      }
      return text
    }

    function responseError(data, status) {
      const error = new Error(typeof data?.error === 'string' ? data.error : 'http-error')
      error.code = typeof data?.error === 'string' ? data.error : 'http-error'
      error.status = status
      if (typeof data?.detail === 'string') error.detail = data.detail
      if (typeof data?.webhookId === 'string') error.webhookId = data.webhookId
      if (typeof data?.code === 'string') error.upstreamCode = data.code
      return error
    }

    function pathNameOfWorkspace(workspace) {
      return workspace.title || workspace.path || workspace.id
    }

    function errorFieldOf(fieldError) {
      if (typeof fieldError !== 'string' || fieldError === '') return null
      if (fieldError === 'error.invalid-webhook-name') return 'name'
      if (fieldError === 'error.invalid-webhook-secret') return 'secret'
      return 'url'
    }

    function invalidMarker(fieldError, field) {
      return errorFieldOf(fieldError) === field ? 'true' : undefined
    }

    function WebhookPage(props) {
      const t = props.t
      const [phase, setPhase] = React.useState('loading')
      const [reloadToken, setReloadToken] = React.useState(0)
      const [workspaces, setWorkspaces] = React.useState([])
      const [capabilities, setCapabilities] = React.useState({ configEditor: false, credentials: false, workspaces: false })
      const [form, setForm] = React.useState(emptyForm)
      const [baseline, setBaseline] = React.useState(null)
      const [dirty, setDirty] = React.useState(false)
      const [saving, setSaving] = React.useState(false)
      const [notice, setNotice] = React.useState(null)
      const [loadError, setLoadError] = React.useState(null)
      const [fieldErrors, setFieldErrors] = React.useState({})
      const [tests, setTests] = React.useState({})
      const [wsQuery, setWsQuery] = React.useState('')
      const [workspaceError, setWorkspaceError] = React.useState(null)
      const aliveRef = React.useRef(true)
      const testTokens = React.useRef(new Map())
      const testSequence = React.useRef(0)

      React.useEffect(() => {
        aliveRef.current = true
        return () => {
          aliveRef.current = false
        }
      }, [])

      const fetchState = async () => {
        let response
        try {
          response = await fetch(ROUTE_PATH, {
            method: 'GET',
            credentials: 'same-origin',
            headers: { accept: 'application/json' },
            cache: 'no-store',
          })
        } catch {
          throw responseError({ error: 'network-error' }, 0)
        }
        let data = null
        try {
          data = await response.json()
        } catch {
          data = null
        }
        if (!response.ok) throw responseError(data, response.status)
        if (data === null || typeof data !== 'object' || data.settings === null || typeof data.settings !== 'object') {
          throw responseError({ error: 'fetch-failed' }, response.status)
        }
        return data
      }

      const applyState = (data) => {
        const nextForm = settingsToForm(data.settings)
        const nextWorkspaceError = typeof data.workspaceError === 'string' && data.workspaceError !== ''
          ? data.workspaceError
          : data.capabilities?.workspaces === true ? null : 'workspace-service-unavailable'
        testTokens.current.clear()
        setWorkspaces(Array.isArray(data.workspaces) ? data.workspaces.filter(item => item !== null
          && typeof item === 'object' && typeof item.id === 'string') : [])
        setCapabilities({
          configEditor: data.capabilities?.configEditor === true,
          credentials: data.capabilities?.credentials === true,
          workspaces: data.capabilities?.workspaces === true && nextWorkspaceError === null,
        })
        setWorkspaceError(nextWorkspaceError)
        setForm(nextForm)
        setBaseline(settingsToBaseline(data.settings))
        setFieldErrors({})
        setTests({})
        setDirty(false)
        setNotice(null)
        setLoadError(null)
      }

      React.useEffect(() => {
        let cancelled = false
        setPhase('loading')
        setLoadError(null)
        void fetchState().then((data) => {
          if (cancelled || !aliveRef.current) return
          applyState(data)
          setPhase('ready')
        }, (error) => {
          if (cancelled) return
          setLoadError(error)
          setPhase('error')
        })
        return () => {
          cancelled = true
        }
      }, [reloadToken])

      React.useEffect(() => {
        if (!dirty) return undefined
        const beforeUnload = (event) => {
          event.preventDefault()
          event.returnValue = ''
        }
        window.addEventListener('beforeunload', beforeUnload)
        return () => { window.removeEventListener('beforeunload', beforeUnload) }
      }, [dirty])

      const selectedIds = React.useMemo(() => new Set(form.workspaceIds), [form.workspaceIds])
      const selectedCount = form.workspaceIds.length
      const filteredWorkspaces = React.useMemo(() => {
        const query = wsQuery.trim().toLowerCase()
        if (query === '') return workspaces
        return workspaces.filter(workspace => {
          const title = String(workspace.title ?? '').toLowerCase()
          const path = String(workspace.path ?? '').toLowerCase()
          return title.includes(query) || path.includes(query) || workspace.id.toLowerCase().includes(query)
        })
      }, [workspaces, wsQuery])
      const allFilteredSelected = filteredWorkspaces.length > 0
        && filteredWorkspaces.every(workspace => selectedIds.has(workspace.id))
      const canSave = capabilities.configEditor && capabilities.credentials && workspaceError === null

      const clearTransientFor = (id) => {
        testTokens.current.delete(id)
        setFieldErrors((previous) => {
          if (previous[id] === undefined) return previous
          const next = { ...previous }
          delete next[id]
          return next
        })
        setTests((previous) => {
          if (previous[id] === undefined) return previous
          const next = { ...previous }
          delete next[id]
          return next
        })
      }

      const markDirty = () => {
        setDirty(true)
        setNotice(null)
      }

      const toggleWorkspace = (id) => {
        setForm((previous) => {
          const present = previous.workspaceIds.includes(id)
          return {
            ...previous,
            workspaceIds: present
              ? previous.workspaceIds.filter(item => item !== id)
              : [...previous.workspaceIds, id],
          }
        })
        markDirty()
      }

      const selectFiltered = () => {
        const additions = filteredWorkspaces.map(workspace => workspace.id)
          .filter(id => !selectedIds.has(id))
        if (additions.length === 0) return
        setForm((previous) => ({ ...previous, workspaceIds: [...previous.workspaceIds, ...additions] }))
        markDirty()
      }

      const clearWorkspaces = () => {
        if (selectedCount === 0) return
        setForm((previous) => ({ ...previous, workspaceIds: [] }))
        markDirty()
      }

      const toggleEvent = (key) => {
        setForm((previous) => ({
          ...previous,
          events: { ...previous.events, [key]: previous.events[key] === false },
        }))
        markDirty()
      }

      const addWebhook = (provider) => {
        if (saving || !canSave) return
        let id = newWebhookId()
        let guard = 0
        while (form.webhooks.some(webhook => webhook.id === id) && guard < 20) {
          id = newWebhookId()
          guard += 1
        }
        if (form.webhooks.some(webhook => webhook.id === id)) id = newWebhookId() + Date.now().toString(36).slice(-4)
        const count = form.webhooks.filter(webhook => webhook.provider === provider).length + 1
        const name = provider === 'feishu'
          ? t('webhooks.defaultFeishuName', { count })
          : t('webhooks.defaultWecomName', { count })
        setForm((previous) => ({
          ...previous,
          webhooks: [...previous.webhooks, {
            id,
            name,
            provider,
            enabled: true,
            configured: false,
            secretConfigured: false,
            url: '',
            secret: '',
            clearSecret: false,
          }],
        }))
        markDirty()
        setTimeout(() => {
          const input = document.getElementById('wh-name-' + id)
          if (input !== null) input.focus()
        }, 0)
      }

      const updateWebhook = (id, patch) => {
        testTokens.current.delete(id)
        setForm((previous) => ({
          ...previous,
          webhooks: previous.webhooks.map(webhook => webhook.id === id ? { ...webhook, ...patch } : webhook),
        }))
        setFieldErrors((previous) => {
          if (previous[id] === undefined) return previous
          const next = { ...previous }
          delete next[id]
          return next
        })
        setTests((previous) => {
          if (previous[id] === undefined) return previous
          const next = { ...previous }
          delete next[id]
          return next
        })
        markDirty()
      }

      const removeWebhook = (id) => {
        setForm((previous) => ({
          ...previous,
          webhooks: previous.webhooks.filter(webhook => webhook.id !== id),
        }))
        clearTransientFor(id)
        markDirty()
      }

      const focusFirstError = (errors) => {
        const firstId = Object.keys(errors)[0]
        if (firstId === undefined) return
        setTimeout(() => {
          const card = document.getElementById('wh-card-' + firstId)
          if (card === null) return
          const invalid = card.querySelector('[aria-invalid="true"]')
          const target = invalid !== null ? invalid : card.querySelector('input, button')
          if (target !== null && typeof target.focus === 'function') target.focus()
        }, 0)
      }

      const handleSave = async () => {
        if (saving || phase !== 'ready' || !canSave) return
        const errors = {}
        for (const webhook of form.webhooks) {
          if (webhook.name.trim() === '') {
            errors[webhook.id] = 'error.invalid-webhook-name'
            continue
          }
          if (!webhook.configured && webhook.url.trim() === '') {
            errors[webhook.id] = 'error.webhook-url-required'
            continue
          }
          if (webhook.url.trim() !== '' && !isValidProviderUrl(webhook.provider, webhook.url.trim())) {
            errors[webhook.id] = 'error.invalid-webhook-url'
            continue
          }
          if (webhook.provider === 'feishu' && webhook.secret.trim().length > 1000) {
            errors[webhook.id] = 'error.invalid-webhook-secret'
          }
        }
        if (Object.keys(errors).length > 0) {
          setFieldErrors(errors)
          setNotice({ kind: 'error', text: t('webhooks.fixErrors') })
          focusFirstError(errors)
          return
        }

        const credentials = {}
        for (const webhook of form.webhooks) {
          const update = {}
          if (webhook.url.trim() !== '') update.url = webhook.url.trim()
          if (webhook.provider === 'feishu' && webhook.secret.trim() !== '') update.secret = webhook.secret.trim()
          if (webhook.provider === 'feishu' && webhook.clearSecret === true) update.clearSecret = true
          credentials[webhook.id] = update
        }
        const payload = {
          action: 'save',
          settings: {
            workspaceIds: form.workspaceIds,
            events: form.events,
            webhooks: form.webhooks.map(webhook => ({
              id: webhook.id,
              name: webhook.name.trim(),
              provider: webhook.provider,
              enabled: webhook.enabled,
            })),
          },
          credentials,
        }

        setSaving(true)
        setNotice(null)
        setFieldErrors({})
        try {
          let response
          try {
            response = await fetch(ROUTE_PATH, {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'content-type': 'application/json', accept: 'application/json' },
              body: JSON.stringify(payload),
            })
          } catch {
            throw responseError({ error: 'network-error' }, 0)
          }
          let data = null
          try {
            data = await response.json()
          } catch {
            data = null
          }
          if (!response.ok || data?.ok !== true) {
            const error = responseError(data, response.status)
            if (typeof error.webhookId === 'string') {
              setFieldErrors({ [error.webhookId]: 'error.' + error.code })
              focusFirstError({ [error.webhookId]: 'error.' + error.code })
            }
            throw error
          }

          // Keep the page consistent with the successful save even if the follow-up
          // refresh fails: clear transient secrets and mark the saved values as clean.
          const savedWebhooks = form.webhooks.map(webhook => {
            const configured = webhook.configured || webhook.url.trim() !== ''
            let secretConfigured = false
            if (webhook.provider === 'feishu') {
              if (webhook.secret.trim() !== '') secretConfigured = true
              else if (webhook.clearSecret === true) secretConfigured = false
              else secretConfigured = webhook.secretConfigured
            }
            return {
              id: webhook.id,
              name: webhook.name.trim(),
              provider: webhook.provider,
              enabled: webhook.enabled,
              configured,
              secretConfigured,
            }
          })
          const savedSettings = {
            workspaceIds: [...form.workspaceIds],
            events: cloneEvents(form.events),
            webhooks: savedWebhooks,
          }
          setForm(settingsToForm(savedSettings))
          setBaseline(settingsToBaseline(savedSettings))
          setDirty(false)
          setFieldErrors({})
          setTests({})
          testTokens.current.clear()

          try {
            const fresh = await fetchState()
            applyState(fresh)
            setNotice({ kind: 'success', text: t('saved') })
          } catch {
            setNotice({ kind: 'success', text: t('savedReloadFailed'), action: 'reload' })
          }
        } catch (error) {
          setNotice({ kind: 'error', text: errorMessage(t, error) })
        } finally {
          if (aliveRef.current) setSaving(false)
        }
      }

      const handleTest = async (id) => {
        const webhook = form.webhooks.find(item => item.id === id)
        if (webhook === undefined || saving || !webhookSavedForTest(webhook, baseline)) return
        const token = ++testSequence.current
        testTokens.current.set(id, token)
        const stillCurrent = () => aliveRef.current && testTokens.current.get(id) === token
        setTests((previous) => ({ ...previous, [id]: { state: 'testing' } }))
        try {
          let response
          try {
            response = await fetch(ROUTE_PATH, {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'content-type': 'application/json', accept: 'application/json' },
              body: JSON.stringify({ action: 'test', id }),
            })
          } catch {
            throw responseError({ error: 'network-error' }, 0)
          }
          let data = null
          try {
            data = await response.json()
          } catch {
            data = null
          }
          if (!response.ok) throw responseError(data, response.status)
          if (data?.ok === true) {
            if (stillCurrent()) setTests((previous) => ({ ...previous, [id]: { state: 'ok' } }))
          } else {
            if (stillCurrent()) setTests((previous) => ({
              ...previous,
              [id]: { state: 'error', message: errorMessage(t, data) },
            }))
          }
        } catch (error) {
          if (stillCurrent()) setTests((previous) => ({
            ...previous,
            [id]: { state: 'error', message: errorMessage(t, error) },
          }))
        }
      }

      const renderHeading = () => h('div', { className: 'dsh-wn-heading', 'data-window-drag': '' },
        h('div', { className: 'dsh-wn-heading-title' },
          h('span', { className: 'dsh-wn-title-icon', 'aria-hidden': true }, h(WebhookGlyph, { size: 18 })),
          h('div', { className: 'dsh-wn-heading-text' },
            h('h1', null, t('title')),
            h('p', null, t('subtitle')))),
        h('div', { className: 'dsh-wn-heading-actions' },
          dirty && phase === 'ready' && !saving
            ? h('span', { className: 'dsh-wn-unsaved' }, t('unsaved'))
            : null,
          dirty && phase === 'ready' && !saving
            ? h('button', {
              type: 'button', className: 'dsh-wn-btn secondary',
              onClick: () => {
                if (typeof window !== 'undefined' && typeof window.confirm === 'function'
                  && !window.confirm(t('discardConfirm'))) return
                setReloadToken(value => value + 1)
              },
            }, t('discard'))
            : null,
          phase === 'ready'
            ? h('button', {
              type: 'button', className: 'dsh-wn-btn primary',
              disabled: !canSave || !dirty || saving,
              'aria-busy': saving,
              onClick: () => { void handleSave() },
            }, saving ? t('saving') : t('save'))
            : null))

      const renderNotice = () => notice === null ? null : h('div', {
        className: 'dsh-wn-notice', 'data-kind': notice.kind,
        role: notice.kind === 'error' ? 'alert' : 'status',
      },
      h('span', { className: 'dsh-wn-notice-text' }, notice.text),
      notice.action === 'reload'
        ? h('button', {
          type: 'button', className: 'dsh-wn-notice-close',
          onClick: () => {
            setNotice(null)
            setReloadToken(value => value + 1)
          },
        }, t('reload'))
        : null,
      h('button', {
        type: 'button', className: 'dsh-wn-notice-close',
        onClick: () => { setNotice(null) },
      }, t('dismiss')))

      const renderWorkspaces = () => h('section', { className: 'dsh-wn-card', 'aria-labelledby': 'dsh-wn-workspaces-title' },
        h('div', { className: 'dsh-wn-section-head' },
          h('div', { className: 'dsh-wn-section-copy' },
            h('h2', { id: 'dsh-wn-workspaces-title' }, t('workspaces.title')),
            h('p', null, t('workspaces.desc'))),
          h('div', { className: 'dsh-wn-section-actions' },
            h('span', { className: 'dsh-wn-count' }, t('workspaces.selectedCount', { count: selectedCount })))),
        workspaceError !== null
          ? h('div', { className: 'dsh-wn-empty', role: 'alert' },
            h('span', null, errorMessage(t, { error: workspaceError })))
          : workspaces.length === 0
            ? h('div', { className: 'dsh-wn-empty' }, h('span', null, t('workspaces.empty')))
            : h(React.Fragment, null,
              h('div', { className: 'dsh-wn-toolbar' },
                h('input', {
                  className: 'dsh-wn-input dsh-wn-search', type: 'search', value: wsQuery,
                  placeholder: t('workspaces.search'), 'aria-label': t('workspaces.search'),
                  disabled: saving,
                  onChange: (event) => { setWsQuery(event.target.value) },
                }),
                h('button', {
                  type: 'button', className: 'dsh-wn-btn secondary',
                  disabled: saving || filteredWorkspaces.length === 0 || allFilteredSelected,
                  onClick: selectFiltered,
                }, t('workspaces.selectAll')),
                h('button', {
                  type: 'button', className: 'dsh-wn-btn secondary',
                  disabled: saving || selectedCount === 0,
                  onClick: clearWorkspaces,
                }, t('workspaces.clear'))),
              filteredWorkspaces.length === 0
                ? h('div', { className: 'dsh-wn-empty' }, h('span', null, t('workspaces.noMatch')))
                : h('div', { className: 'dsh-wn-ws-list', role: 'group', 'aria-label': t('workspaces.title') },
                  filteredWorkspaces.map(workspace => {
                    const selected = selectedIds.has(workspace.id)
                    const count = Number.isFinite(workspace.sessionCount) ? workspace.sessionCount : 0
                    return h('label', {
                      key: workspace.id,
                      className: 'dsh-wn-ws-row' + (selected ? ' is-selected' : ''),
                    },
                    h('input', {
                      type: 'checkbox', checked: selected, disabled: saving,
                      onChange: () => { toggleWorkspace(workspace.id) },
                    }),
                    h('span', { className: 'dsh-wn-ws-main' },
                      h('span', { className: 'dsh-wn-ws-name' }, pathNameOfWorkspace(workspace)),
                      h('span', { className: 'dsh-wn-ws-path' }, workspace.path || workspace.id)),
                    h('span', { className: 'dsh-wn-ws-count' }, t('workspaces.sessionCount', { count })))
                  })),
              selectedCount === 0
                ? h('p', { className: 'dsh-wn-inline-note', role: 'status' }, t('workspaces.noneSelected'))
                : null))

      const renderEvents = () => h('section', { className: 'dsh-wn-card', 'aria-labelledby': 'dsh-wn-events-title' },
        h('div', { className: 'dsh-wn-section-head' },
          h('div', { className: 'dsh-wn-section-copy' },
            h('h2', { id: 'dsh-wn-events-title' }, t('events.title')),
            h('p', null, t('events.desc')))),
        h('div', { className: 'dsh-wn-event-grid' },
          EVENT_KEYS.map(key => {
            const on = form.events[key] !== false
            return h('label', { key, className: 'dsh-wn-event' + (on ? ' is-on' : '') },
              h('input', {
                type: 'checkbox', checked: on, disabled: saving,
                onChange: () => { toggleEvent(key) },
              }),
              h('span', { className: 'dsh-wn-event-text' },
                h('span', { className: 'dsh-wn-event-title' }, t('events.' + key)),
                h('span', { className: 'dsh-wn-event-desc' }, t('events.' + key + 'Desc'))))
          })),
        EVENT_KEYS.every(key => form.events[key] === false)
          ? h('p', { className: 'dsh-wn-inline-note', role: 'status' }, t('events.none'))
          : null)

      const renderWebhook = (webhook) => {
        const fieldError = fieldErrors[webhook.id]
        const testState = tests[webhook.id]
        const savedForTest = webhookSavedForTest(webhook, baseline)
        const testDisabled = saving || !savedForTest || !capabilities.credentials
        const testHint = !capabilities.credentials
          ? t('webhooks.testDisabledUnavailable')
          : !webhook.configured
            ? t('webhooks.testDisabledUnconfigured')
            : !savedForTest ? t('webhooks.testDisabledUnsaved') : ''
        const testTitle = testHint !== '' ? testHint : undefined
        const placeholderUrl = webhook.configured
          ? t('webhooks.urlKept')
          : webhook.provider === 'feishu' ? t('webhooks.urlPlaceholderFeishu') : t('webhooks.urlPlaceholderWecom')
        const errorId = 'wh-error-' + webhook.id
        const urlHelpId = 'wh-url-help-' + webhook.id
        const secretHelpId = 'wh-secret-help-' + webhook.id
        const testResultId = 'wh-test-result-' + webhook.id
        const errorField = errorFieldOf(fieldError)
        const nameDescribedBy = errorField === 'name' ? errorId : undefined
        const urlDescribedBy = urlHelpId + (errorField === 'url' ? ' ' + errorId : '')
        const secretDescribedBy = secretHelpId + (errorField === 'secret' ? ' ' + errorId : '')
        const inputInvalid = (field) => invalidMarker(fieldError, field)
        const webhookLabel = webhook.name.trim() || t('webhooks.untitled')
        const testText = testState?.state === 'testing'
          ? t('webhooks.testing')
          : testState?.state === 'ok'
            ? t('webhooks.testSuccess')
            : testState?.state === 'error'
              ? t('webhooks.testFailed') + '：' + (testState.message ?? '')
              : testHint
        return h('article', {
          key: webhook.id, id: 'wh-card-' + webhook.id, className: 'dsh-wn-webhook',
          'data-provider': webhook.provider, 'data-webhook-id': webhook.id,
          'aria-label': webhookLabel + ' · ' + t('provider.' + webhook.provider),
        },
        h('div', { className: 'dsh-wn-webhook-head' },
          h('div', { className: 'dsh-wn-webhook-identity' },
            h('span', { className: 'dsh-wn-provider-badge', 'data-provider': webhook.provider },
              h(MessageGlyph, { size: 14 }),
              h('span', null, t('provider.' + webhook.provider))),
            h('span', { className: 'dsh-wn-config-state', 'data-ok': webhook.configured ? 'true' : 'false' },
              h('span', { className: 'dsh-wn-dot', 'aria-hidden': true }),
              h('span', null, webhook.configured ? t('webhooks.configured') : t('webhooks.notConfigured')))),
          h('div', { className: 'dsh-wn-webhook-actions' },
            h('label', { className: 'dsh-wn-check-inline' },
              h('input', {
                type: 'checkbox', checked: webhook.enabled, disabled: saving,
                'aria-label': t('webhooks.enabled') + ' ' + webhookLabel,
                onChange: (event) => { updateWebhook(webhook.id, { enabled: event.target.checked }) },
              }),
              h('span', null, t('webhooks.enabled'))),
            h('button', {
              type: 'button', className: 'dsh-wn-btn danger', disabled: saving,
              'aria-label': t('webhooks.remove') + ' ' + webhookLabel,
              onClick: () => { removeWebhook(webhook.id) },
            }, t('webhooks.remove')))),
        h('div', { className: 'dsh-wn-form-grid' },
          h('label', { className: 'dsh-wn-field' },
            h('span', { className: 'dsh-wn-label' }, t('webhooks.name')),
            h('input', {
              id: 'wh-name-' + webhook.id, className: 'dsh-wn-input', type: 'text',
              value: webhook.name, placeholder: t('webhooks.namePlaceholder'), disabled: saving,
              'aria-invalid': inputInvalid('name'), 'aria-describedby': nameDescribedBy,
              onChange: (event) => { updateWebhook(webhook.id, { name: event.target.value }) },
            })),
          h('label', { className: 'dsh-wn-field' },
            h('span', { className: 'dsh-wn-label' }, t('webhooks.url')),
            h('input', {
              id: 'wh-url-' + webhook.id, className: 'dsh-wn-input dsh-wn-url', type: 'url',
              value: webhook.url, placeholder: placeholderUrl, disabled: saving,
              'aria-invalid': inputInvalid('url'), 'aria-describedby': urlDescribedBy,
              autoComplete: 'off', spellCheck: false,
              onChange: (event) => { updateWebhook(webhook.id, { url: event.target.value }) },
            }))),
        h('p', { className: 'dsh-wn-field-help', id: urlHelpId },
          webhook.provider === 'feishu' ? t('webhooks.urlHelpFeishu') : t('webhooks.urlHelpWecom')),
        webhook.provider === 'feishu'
          ? h('div', { className: 'dsh-wn-secret-block' },
            h('label', { className: 'dsh-wn-field' },
              h('span', { className: 'dsh-wn-label' }, t('webhooks.secret')),
              h('input', {
                id: 'wh-secret-' + webhook.id, className: 'dsh-wn-input', type: 'password',
                value: webhook.secret,
                placeholder: webhook.secretConfigured ? t('webhooks.secretKept') : t('webhooks.secretPlaceholder'),
                disabled: saving, autoComplete: 'off', spellCheck: false,
                'aria-invalid': inputInvalid('secret'), 'aria-describedby': secretDescribedBy,
                onChange: (event) => {
                  const nextSecret = event.target.value
                  updateWebhook(webhook.id, { secret: nextSecret, ...(nextSecret !== '' ? { clearSecret: false } : {}) })
                },
              })),
            h('p', { className: 'dsh-wn-field-help', id: secretHelpId }, t('webhooks.secretHelp')),
            webhook.secretConfigured
              ? h('label', { className: 'dsh-wn-check-inline' },
                h('input', {
                  type: 'checkbox', checked: webhook.clearSecret, disabled: saving,
                  onChange: (event) => {
                    updateWebhook(webhook.id, event.target.checked
                      ? { clearSecret: true, secret: '' }
                      : { clearSecret: false })
                  },
                }),
                h('span', null, t('webhooks.clearSecret')))
              : null)
          : null,
        fieldError !== undefined
          ? h('div', { className: 'dsh-wn-field-error', id: errorId, role: 'alert' }, t(fieldError))
          : null,
        h('div', { className: 'dsh-wn-webhook-footer' },
          h('div', {
            className: 'dsh-wn-test-result', 'data-state': testState?.state,
            id: testResultId,
            role: testState?.state === 'error' ? 'alert' : testState?.state === 'ok' ? 'status' : undefined,
          }, testText),
          h('button', {
            type: 'button', className: 'dsh-wn-btn secondary',
            disabled: testDisabled || testState?.state === 'testing',
            title: testDisabled ? testTitle : undefined,
            'aria-label': t('webhooks.test') + ' ' + webhookLabel,
            'aria-describedby': testResultId,
            onClick: () => { void handleTest(webhook.id) },
          }, testState?.state === 'testing' ? t('webhooks.testing') : t('webhooks.test'))))
      }

      const renderWebhooksSection = () => h('section', { className: 'dsh-wn-card', 'aria-labelledby': 'dsh-wn-webhooks-title' },
        h('div', { className: 'dsh-wn-section-head' },
          h('div', { className: 'dsh-wn-section-copy' },
            h('h2', { id: 'dsh-wn-webhooks-title' }, t('webhooks.title')),
            h('p', null, t('webhooks.desc'))),
          h('div', { className: 'dsh-wn-section-actions' },
            h('button', {
              type: 'button', className: 'dsh-wn-btn secondary', disabled: saving || !canSave,
              onClick: () => { addWebhook('feishu') },
            }, '+ ' + t('webhooks.addFeishu')),
            h('button', {
              type: 'button', className: 'dsh-wn-btn secondary', disabled: saving || !canSave,
              onClick: () => { addWebhook('wecom') },
            }, '+ ' + t('webhooks.addWecom')))),
        form.webhooks.length === 0
          ? h('div', { className: 'dsh-wn-empty' },
            h('span', null, t('webhooks.empty')),
            h('span', { className: 'dsh-wn-empty-hint' }, t('webhooks.emptyHint')))
          : h('div', { className: 'dsh-wn-webhooks' }, form.webhooks.map(renderWebhook)),
        form.webhooks.length > 0 && form.webhooks.every(webhook => !webhook.enabled)
          ? h('p', { className: 'dsh-wn-inline-note', role: 'status' }, t('webhooks.noneEnabled'))
          : null,
        h('div', { className: 'dsh-wn-footnotes' },
          h('p', { className: 'dsh-wn-footnote' }, t('webhooks.securityNote')),
          h('p', { className: 'dsh-wn-footnote' }, t('webhooks.replayNote')),
          h('p', { className: 'dsh-wn-footnote' }, t('webhooks.testScopeNote'))))

      let body
      if (phase === 'loading') {
        body = h('div', { className: 'dsh-wn-state', role: 'status' },
          h('span', { className: 'dsh-wn-loading-row' },
            h('span', { className: 'dsh-wn-spinner', 'aria-hidden': true }),
            h('span', null, t('loading'))))
      } else if (phase === 'error') {
        body = h('div', { className: 'dsh-wn-state' },
          h('p', { role: 'alert' }, t('loadFailed') + ' ' + errorMessage(t, loadError)),
          h('button', {
            type: 'button', className: 'dsh-wn-btn secondary',
            onClick: () => { setReloadToken(value => value + 1) },
          }, t('retry')))
      } else {
        body = h(React.Fragment, null,
          !capabilities.configEditor || !capabilities.credentials
            ? h('div', { className: 'dsh-wn-notice', 'data-kind': 'error', role: 'alert' },
              h('span', { className: 'dsh-wn-notice-text' }, t('capabilitiesMissing')))
            : null,
          renderNotice(),
          renderWorkspaces(),
          renderEvents(),
          renderWebhooksSection())
      }

      return h(React.Fragment, null,
        h('style', null, STYLE),
        h('div', { className: 'dsh-wn-page', 'aria-busy': saving || phase === 'loading' },
          h('div', { className: 'dsh-wn-content' },
            renderHeading(),
            phase === 'ready'
              ? h('div', { className: 'dsh-wn-scroll' }, body)
              : body)))
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const t = ctx.locale.bind(NS)
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'webhook-notifier: locale')
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: -3,
          label: () => t('panel'),
          locale: NS,
        }, WebhookPanelIcon))
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
        }, WebhookPage))
      },
    }
  },
})
