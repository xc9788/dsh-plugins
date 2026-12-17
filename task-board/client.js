window.__ModuleLoader__.load({
  id: '@local/task-board',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'taskBoard'
    const PANEL_ID = 'task-board'
    const OFFICE_PANEL_ID = 'task-board-office'
    const ROUTE_PATH = '/local-plugin/task-board'
    const HOST_API_HEADER = 'x-task-board-api'
    const HOST_API_REVISION = '3'
    const STATUSES = ['todo', 'doing', 'done', 'paused']

    const zh = {
      'panel': '任务看板',
      'title': '任务看板',
      'subtitle': '按状态查看所有会话任务，拖拽卡片可切换状态',
      'allWorkspaces': '全部工作区',
      'workspaceFilter': '筛选工作区',
      'searchPlaceholder': '搜索会话标题或工作区',
      'loading': '正在读取任务看板…',
      'retry': '重试',
      'dismiss': '关闭',
      'loadError': '无法读取任务状态，当前显示自动推断的状态',
      'saveError': '状态保存失败，请重试',
      'archiveError': '归档操作失败；如果会话仍在运行，请先停止或使用侧栏归档',
      'archiveAction': '归档',
      'deleteAction': '删除',
      'deleteError': '删除失败，请重试',
      'deleteHostOutdated': '删除失败：任务看板后台尚未更新，请完全退出并重新打开客户端后重试',
      'draftBadge': '输入中',
      'draftActionHint': '点击继续会话',
      'processingBadge': '处理中',
      'unreadBadge': '未读',
      'unreadHint': '完成后尚未打开查看',
      'unreadActionHint': '点击查看完整输出',
      'fullOutput': '完整输出',
      'pinAction': '在当前栏置顶',
      'unpinAction': '取消置顶',
      'pinned': '已置顶',
      'renameAction': '重命名会话',
      'markUnreadAction': '标记未读',
      'markReadAction': '标记已读',
      'copySessionId': '复制 Session ID',
      'renameTitle': '重命名会话',
      'renamePlaceholder': '输入会话标题',
      'save': '保存',
      'cancel': '取消',
      'close': '关闭',
      'renameError': '重命名失败，请重试',
      'pinError': '置顶操作失败，请重试',
      'markError': '标记未读失败，请重试',
      'copyFailed': '复制 Session ID 失败',
      'duration.hours': '{count} 小时',
      'duration.minutes': '{count} 分',
      'duration.seconds': '{count} 秒',
      'output.runningNoDuration': '深度求索中 ···',
      'output.running': '深度求索中，用时 {duration} ···',
      'output.completed': '已完成',
      'output.completedFor': '已完成，用时 {duration}',
      'output.stopped': '已停止',
      'output.stoppedFor': '已停止，用时 {duration}',
      'output.failed': '处理失败',
      'output.failedFor': '处理失败，用时 {duration}',
      'copyOutput': '复制',
      'copied': '已复制',
      'thinkingChain': '思考链路',
      'openConversation': '查看会话',
      'openSessionAction': '打开会话',
      'process.tool': '执行工具：{name}',
      'quick.approval': '授权',
      'quick.question': '回答',
      'quick.planReview': '确认计划',
      'approvalTitle': '授权请求',
      'approvalTool': '工具：{tool}',
      'approvalAllow': '允许一次',
      'approvalReject': '拒绝',
      'approvalError': '授权操作失败，请重试',
      'questionTitle': '会话询问',
      'planReviewTitle': '确认计划',
      'questionCustomPlaceholder': '输入自定义回答（可选）',
      'questionSubmit': '提交回答',
      'questionRequired': '请为每个问题选择选项或填写自定义回答',
      'questionError': '提交回答失败，请重试',
      'continueInput': '继续会话',
      'continueTitle': '继续会话',
      'continuePlaceholder': '输入会话内容',
      'continueSubmit': '提交会话',
      'continueQueue': '排队发送',
      'continueSave': '临时保存',
      'continueClear': '清空',
      'continueEmpty': '请输入会话内容',
      'previewImage': '点击放大预览',
      'imagePreviewDialog': '图片预览',
      'imagePreviewClose': '关闭图片预览',
      'continueError': '追加输入失败，请重试',
      'continueSubmitError': '提交会话失败，请重试',
      'continueHint': '支持直接粘贴或拖入图片、文件',
      'continueHistoryTitle': '历史输入',
      'continueHistoryNavHint': '↑↓ 切换 · 点击填入',
      'continueHistoryHelp': '输入内容可自动匹配历史输入，↑↓ 选择',
      'continueRunningHint': '会话处理中，提交会话将插话发送',
      'continueApprovalHint': '会话正在等待授权，请先允许或拒绝授权请求',
      'continuePendingHint': '会话正在等待你的处理，请先完成当前请求后再继续',
      'fileFallback': '文件',
      'removeFile': '移除文件',
      'pending.approval': '需要授权',
      'pending.question': '等待回答',
      'pending.planReview': '等待确认计划',
      'pending.generic': '等待交互',
      'unarchiveAction': '取消归档',
      'changeStatus': '更改任务状态',
      'emptyColumn': '暂无会话',
      'blankTitle': '新会话',
      'unnamed': '未命名会话',
      'ungrouped': '未分组',
      'archived': '已归档',
      'running': '运行中',
      'time.justNow': '刚刚',
      'time.completedJustNow': '刚刚完成',
      'time.seconds': '{count} 秒前',
      'time.completedSeconds': '{count} 秒前完成',
      'time.minutes': '{count} 分钟前',
      'time.completedMinutes': '{count} 分钟前完成',
      'time.hours': '{count} 小时前',
      'time.completedHours': '{count} 小时前完成',
      'time.days': '{count} 天前',
      'time.completedDays': '{count} 天前完成',
      'time.completedDate': '{date} 完成',
      'lastOutput': '最后输出',
      'lastSent': '最后发送',
      'lastSentAttachments': '附带 {count} 个附件',
      'loadingOutput': '正在读取最后输出…',
      'noOutput': '暂无输出内容',
      'previewError': '无法读取最后输出',
      'status.todo': '待办',
      'status.doing': '进行中',
      'status.done': '已完成',
      'status.paused': '已暂停',
      'quickCreate': '快速创建会话',
      'quickCreate.title': '快速创建会话',
      'quickCreate.workspace': '工作区',
      'quickCreate.workspacePlaceholder': '选择工作区',
      'quickCreate.newWorkspace': '新建工作区…',
      'quickCreate.workspaceFilterPlaceholder': '输入关键字筛选工作区',
      'quickCreate.workspaceNoMatch': '没有匹配的工作区',
      'quickCreate.worktree': '创建工作树模式',
      'quickCreate.worktreeHint': '在独立工作树中创建新分支运行，修改不会影响当前工作区目录',
      'quickCreate.name': '会话名称（可选）',
      'quickCreate.namePlaceholder': '留空将根据首条消息自动生成标题',
      'quickCreate.renameError': '设置会话名称失败，请重试',
      'quickCreate.placeholder': '输入要发送给新会话的内容',
      'quickCreate.submit': '发起会话',
      'quickCreate.empty': '请输入内容或添加附件',
      'quickCreate.workspaceRequired': '请先选择或新建工作区',
      'quickCreate.workspaceError': '创建工作区失败，请重试',
      'quickCreate.error': '创建会话失败，请重试',
      'quickCreate.modelError': '切换模型失败，请重试',
      'quickCreate.worktreeUnavailable': '当前环境不支持工作树模式',
      'quickCreate.worktreeError': '创建工作树失败，请重试',
      'quickCreate.hostOutdated': '任务看板后台尚未更新，请完全退出并重新打开客户端后重试',
      'office.open': '打开像素办公室',
      'office.button': '像素办公室',
      'office.title': '像素办公室',
      'office.subtitle': '按任务状态固定四列办公区与总裁办公室；当前看板会话对应像素员工；拖拽员工到其它办公区可切换状态；点击秘书让对应会话冒泡，右击员工或秘书打开菜单；点击空工位快速创建会话',
      'office.summary': '实时 · {count} 位员工在岗',
      'office.close': '关闭像素办公室',
      'office.compressed': '压缩区 · 还有 {count} 位',
      'office.compressedExpandHint': '点击展开全部工位',
      'office.compressedCollapse': '收起压缩区',
      'office.compressedCollapseHint': '点击收起压缩区',
      'office.hover.lastActivity': '最后活动：{time}',
      'office.hover.completedAt': '完成时间：{time}',
      'office.hover.workspace': '工作区：{name}',
      'office.presidentOffice': '总裁办公室',
      'office.presidentRole': '总裁',
      'office.president': '梁文锋',
      'office.secretaries': '秘书 {count}',
      'office.secretarySessionHint': '点击让对应会话冒泡：{title}（{time}）',
      'office.secretaryNoSession': '暂无对应会话',
      'office.modelsLoading': '正在读取可用模型…',
      'office.modelsError': '模型列表暂时不可用',
      'office.modelsEmpty': '暂无可用模型',
      'office.quickInfo': '快速信息检索',
      'office.quickInfoShort': '检索',
      'office.quickInfoHeading': '{target} · 最近 10 条',
      'office.quickInfoEmpty': '暂无最近信息',
      'office.quickInfoFilterPlaceholder': '输入会话标题关键字筛选',
      'office.quickInfoNoMatch': '没有匹配的会话',
      'office.quickInfoOpen': '打开会话弹窗',
      'office.spotlightKicker': '对应会话',
      'office.spotlightCompressed': '该会话在压缩区，未显示在当前 {count} 个工位中',
      'office.spotlightHidden': '当前看板筛选未显示该会话',
      'office.quotes': '深度求索中，勿扰|让我先捋一捋|这个 bug 有点意思|正在翻代码…|先跑个测试看看|灵感正在加载中|咖啡续命中…|键盘都快冒烟了|再检查一遍边界情况|需求我懂了…大概|这波应该稳了|别急，马上就好|又发现一个新问题…|方案 A 还是方案 B？|今天也要努力搬砖|摸鱼？不存在的|脑子转得飞快|让我查查日志|嗯…有点意思|再给我十秒钟|这次一定行|稳扎稳打，逐步推进|灵感 + 咖啡 = 代码|正在和编译器谈心|代码能跑，先别动|好像快找到原因了|认真思考中…|马上就有结果了|交给我，放心吧|让我先深呼吸一下',
      'office.walkMove.todo': '先去待办区排个队，马上回来～',
      'office.walkMove.doing': '开工啦，让一让～',
      'office.walkMove.done': '收工！去完成区领个小奖章～',
      'office.walkMove.paused': '去暂停区喝口茶，摸会儿鱼～',
      'office.walkQuotes': '借过借过，搬工位啦～|新办公室，我来啦！|带着我的小键盘一起搬家～|让一让，别踩到我的桌角！|换了个工位，灵感会不会变多？|搬家中，请勿投喂～|工位千千万，换个地方接着干！|抱紧显示器，出发！|走快点，新工位的咖啡要凉了～|这次搬家，能涨薪吗？|老板看不到，我先溜达两步～|工位搬家，全程带薪！|新环境，新气象，新 bug～|路过一下，顺便看看大家在忙啥～|搬个家而已，气场不能输！|我的绿植和键盘，一个都不能少～',
      'trigger.command': '指令',
      'trigger.skill': '技能',
      'trigger.reference': '引用',
      'trigger.plugin': '插件',
      'trigger.loading': '正在加载…',
      'trigger.menuLabel': '快捷输入建议',
      'batchAction': '批量操作',
      'batchDone': '完成批量',
      'batchSelected': '已选择 {count} 个会话',
      'batchArchive': '批量归档',
      'batchDelete': '批量删除',
      'batchDeleteArchivedOnly': '只能删除已归档的会话，请先归档',
      'batchArchiveError': '批量归档失败，请重试',
      'batchDeleteError': '批量删除失败，请重试',
      'selectSession': '选择会话',
    }
    const en = {
      'panel': 'Task board',
      'title': 'Task board',
      'subtitle': 'All session tasks grouped by status; drag a card to change its status',
      'allWorkspaces': 'All workspaces',
      'workspaceFilter': 'Filter by workspace',
      'searchPlaceholder': 'Search session title or workspace',
      'loading': 'Loading task board…',
      'retry': 'Retry',
      'dismiss': 'Dismiss',
      'loadError': 'Cannot read task statuses; showing inferred statuses',
      'saveError': 'Could not save the status. Try again.',
      'archiveError': 'Could not archive the session; stop it first or use the sidebar archive action if it is still running',
      'archiveAction': 'Archive',
      'deleteAction': 'Delete',
      'deleteError': 'Could not delete the session. Try again.',
      'deleteHostOutdated': 'Could not delete: the task board host is outdated. Quit and reopen the app, then try again.',
      'draftBadge': 'Draft',
      'draftActionHint': 'Continue conversation',
      'processingBadge': 'Working',
      'unreadBadge': 'Unread',
      'unreadHint': 'Completed and not opened yet',
      'unreadActionHint': 'Open full output',
      'fullOutput': 'Full output',
      'pinAction': 'Pin to top of this column',
      'unpinAction': 'Unpin',
      'pinned': 'Pinned',
      'renameAction': 'Rename session',
      'markUnreadAction': 'Mark as unread',
      'markReadAction': 'Mark as read',
      'copySessionId': 'Copy Session ID',
      'renameTitle': 'Rename session',
      'renamePlaceholder': 'Session title',
      'save': 'Save',
      'cancel': 'Cancel',
      'close': 'Close',
      'renameError': 'Could not rename the session. Try again.',
      'pinError': 'Could not change the pin state. Try again.',
      'markError': 'Could not change the read state. Try again.',
      'copyFailed': 'Could not copy the Session ID',
      'duration.hours': '{count}h',
      'duration.minutes': '{count}m',
      'duration.seconds': '{count}s',
      'output.runningNoDuration': 'Thinking…',
      'output.running': 'Thinking for {duration}…',
      'output.completed': 'Completed',
      'output.completedFor': 'Completed in {duration}',
      'output.stopped': 'Stopped',
      'output.stoppedFor': 'Stopped after {duration}',
      'output.failed': 'Failed',
      'output.failedFor': 'Failed after {duration}',
      'copyOutput': 'Copy',
      'copied': 'Copied',
      'thinkingChain': 'Thinking chain',
      'openConversation': 'Open conversation',
      'openSessionAction': 'Open session',
      'process.tool': 'Tool: {name}',
      'quick.approval': 'Approve',
      'quick.question': 'Answer',
      'quick.planReview': 'Review plan',
      'approvalTitle': 'Approval request',
      'approvalTool': 'Tool: {tool}',
      'approvalAllow': 'Allow once',
      'approvalReject': 'Reject',
      'approvalError': 'Could not answer the approval request. Try again.',
      'questionTitle': 'Session question',
      'planReviewTitle': 'Review plan',
      'questionCustomPlaceholder': 'Custom answer (optional)',
      'questionSubmit': 'Submit answer',
      'questionRequired': 'Choose an option or enter a custom answer for every question',
      'questionError': 'Could not submit the answer. Try again.',
      'continueInput': 'Continue conversation',
      'continueTitle': 'Continue conversation',
      'continuePlaceholder': 'Session content',
      'continueSubmit': 'Submit',
      'continueQueue': 'Queue message',
      'continueSave': 'Save draft',
      'continueClear': 'Clear',
      'continueEmpty': 'Enter session content',
      'previewImage': 'Click to preview larger',
      'imagePreviewDialog': 'Image preview',
      'imagePreviewClose': 'Close image preview',
      'continueError': 'Could not append the input. Try again.',
      'continueSubmitError': 'Could not submit the message. Try again.',
      'continueHint': 'Paste or drop images and files here',
      'continueHistoryTitle': 'Input history',
      'continueHistoryNavHint': '↑↓ to browse · click to fill',
      'continueHistoryHelp': 'Typing matches past inputs; use ↑↓ to select',
      'continueRunningHint': 'The session is running; Submit steers the current turn',
      'continueApprovalHint': 'The session is waiting for approval. Allow or reject the request first.',
      'continuePendingHint': 'The session is waiting for your input. Handle the current request before continuing.',
      'fileFallback': 'File',
      'removeFile': 'Remove file',
      'pending.approval': 'Approval needed',
      'pending.question': 'Answer needed',
      'pending.planReview': 'Plan review',
      'pending.generic': 'Input needed',
      'unarchiveAction': 'Unarchive',
      'changeStatus': 'Change task status',
      'emptyColumn': 'No sessions',
      'blankTitle': 'New session',
      'unnamed': 'Untitled session',
      'ungrouped': 'Ungrouped',
      'archived': 'Archived',
      'running': 'Running',
      'time.justNow': 'just now',
      'time.completedJustNow': 'completed just now',
      'time.seconds': '{count}s ago',
      'time.completedSeconds': 'completed {count}s ago',
      'time.minutes': '{count}m ago',
      'time.completedMinutes': 'completed {count}m ago',
      'time.hours': '{count}h ago',
      'time.completedHours': 'completed {count}h ago',
      'time.days': '{count}d ago',
      'time.completedDays': 'completed {count}d ago',
      'time.completedDate': 'completed {date}',
      'lastOutput': 'Last output',
      'lastSent': 'Last sent',
      'lastSentAttachments': '{count} attachment(s)',
      'loadingOutput': 'Loading last output…',
      'noOutput': 'No output yet',
      'previewError': 'Could not read the last output',
      'status.todo': 'To do',
      'status.doing': 'In progress',
      'status.done': 'Done',
      'status.paused': 'Paused',
      'quickCreate': 'Quick create session',
      'quickCreate.title': 'Quick create session',
      'quickCreate.workspace': 'Workspace',
      'quickCreate.workspacePlaceholder': 'Select a workspace',
      'quickCreate.newWorkspace': 'New workspace…',
      'quickCreate.workspaceFilterPlaceholder': 'Filter workspaces by keyword',
      'quickCreate.workspaceNoMatch': 'No matching workspaces',
      'quickCreate.worktree': 'Create in worktree mode',
      'quickCreate.worktreeHint': 'Create a branch in an independent worktree; changes stay out of the workspace directory',
      'quickCreate.name': 'Session name (optional)',
      'quickCreate.namePlaceholder': 'Leave empty to generate a title from the first message',
      'quickCreate.renameError': 'Could not set the session name. Try again.',
      'quickCreate.placeholder': 'Message for the new session',
      'quickCreate.submit': 'Start session',
      'quickCreate.empty': 'Enter a message or add attachments',
      'quickCreate.workspaceRequired': 'Select or create a workspace first',
      'quickCreate.workspaceError': 'Could not create the workspace. Try again.',
      'quickCreate.error': 'Could not create the session. Try again.',
      'quickCreate.modelError': 'Could not switch the model. Try again.',
      'quickCreate.worktreeUnavailable': 'Worktree mode is not available in this environment',
      'quickCreate.worktreeError': 'Could not create the worktree. Try again.',
      'quickCreate.hostOutdated': 'The task board host is outdated. Quit and reopen the app, then try again.',
      'office.open': 'Open the pixel office',
      'office.button': 'Pixel office',
      'office.title': 'Pixel office',
      'office.subtitle': 'Four fixed status columns plus the executive office; every board session is a pixel worker; drag a worker to another zone to change its status; click a secretary to bubble its session, right-click for actions, or click an empty workstation to create a session',
      'office.summary': 'Live · {count} workers on duty',
      'office.close': 'Close the pixel office',
      'office.compressed': 'Compressed · {count} more',
      'office.compressedExpandHint': 'Click to show all workstations',
      'office.compressedCollapse': 'Collapse compressed area',
      'office.compressedCollapseHint': 'Click to collapse the compressed area',
      'office.hover.lastActivity': 'Last activity: {time}',
      'office.hover.completedAt': 'Completed: {time}',
      'office.hover.workspace': 'Workspace: {name}',
      'office.presidentOffice': 'Executive office',
      'office.presidentRole': 'President',
      'office.president': 'Liang Wenfeng',
      'office.secretaries': 'Secretaries {count}',
      'office.secretarySessionHint': 'Click to bubble the matching session: {title} ({time})',
      'office.secretaryNoSession': 'No matching session yet',
      'office.modelsLoading': 'Loading available models…',
      'office.modelsError': 'Model list is temporarily unavailable',
      'office.modelsEmpty': 'No models available',
      'office.quickInfo': 'Quick info',
      'office.quickInfoShort': 'Info',
      'office.quickInfoHeading': '{target} · latest 10',
      'office.quickInfoEmpty': 'No recent items',
      'office.quickInfoFilterPlaceholder': 'Filter sessions by title',
      'office.quickInfoNoMatch': 'No matching sessions',
      'office.quickInfoOpen': 'Open session dialog',
      'office.spotlightKicker': 'Matching session',
      'office.spotlightCompressed': 'In the compressed area, outside the {count} shown workstations',
      'office.spotlightHidden': 'The current board filter hides this session',
      'office.quotes': 'Deep in thought…|Let me trace this…|This bug is interesting|Reading the code…|Let us run the tests|Inspiration loading…|Coffee refill in progress…|Keys are on fire|Checking edge cases again|I think I get it… mostly|This should work|Almost there, hold on|Found another issue…|Plan A or plan B?|Another day, another task|Slacking? Never|Brain at full speed|Let me check the logs|Hmm, interesting|Give me ten seconds|This time for sure|Steady steps forward|Coffee plus code|Talking to the compiler|It runs, do not touch it|I think I am close|Thinking hard…|Result coming up|Leave it to me|Deep breath first',
      'office.walkMove.todo': 'Off to To do to queue up — back soon!',
      'office.walkMove.doing': 'Starting work — make way!',
      'office.walkMove.done': 'Done! Off to the Finished zone for a little trophy.',
      'office.walkMove.paused': 'Off to Paused for tea and a short break.',
      'office.walkQuotes': 'Coming through — desk move in progress!|New desk, who dis?|Moving my keyboard and my dreams.|Make way — don’t trip over my desk!|A change of seat, a change of ideas?|Moving desks. Please do not feed the worker.|So many desks, so little time.|Hugging my monitor, heading out!|Hurry, the coffee at the new desk is getting cold.|Maybe this move comes with a raise?|Just a little stretch — nobody tell the boss.|Desk relocation, fully paid!|New desk, new vibe, new bugs.|Passing by to see what everyone’s working on.|It is just a desk move — keep the swagger.|My plant and keyboard come with me.',
      'trigger.command': 'Commands',
      'trigger.skill': 'Skills',
      'trigger.reference': 'References',
      'trigger.plugin': 'Plugins',
      'trigger.loading': 'Loading…',
      'trigger.menuLabel': 'Quick input suggestions',
      'batchAction': 'Batch actions',
      'batchDone': 'Done',
      'batchSelected': '{count} selected',
      'batchArchive': 'Archive selected',
      'batchDelete': 'Delete selected',
      'batchDeleteArchivedOnly': 'Only archived sessions can be deleted; archive them first',
      'batchArchiveError': 'Could not archive the selected sessions. Try again.',
      'batchDeleteError': 'Could not delete the selected sessions. Try again.',
      'selectSession': 'Select session',
    }

    const STYLE = `
      .dsh-tb-page { display: flex; flex-direction: column; width: 100%; height: 100%; min-width: 0; min-height: 0;
        overflow: hidden; box-sizing: border-box; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        font-size: 14px; line-height: 1.6; }
      .dsh-tb-content { display: flex; flex-direction: column; flex: 1; min-width: 0; min-height: 0;
        padding: 0 28px 8px 20px; box-sizing: border-box; }
      .dsh-tb-heading { display: flex; flex: none; flex-wrap: wrap; align-items: flex-start; justify-content: space-between;
        gap: 16px; padding-top: 10px; margin-bottom: 16px;
        padding-left: max(0px, calc(var(--dsh-frame-leading-clearance, 0px) - 20px)); }
      .dsh-tb-heading-title { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
      .dsh-tb-title-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 32px; height: 32px;
        margin-top: 2px; border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-module-platform);
        color: var(--dsw-alias-label-secondary); }
      .dsh-tb-heading-text { min-width: 0; }
      .dsh-tb-heading h1 { margin: 0; font-size: 20px; line-height: 28px; font-weight: 500; }
      .dsh-tb-heading p { margin: 4px 0 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-tools { display: flex; flex: none; flex-wrap: wrap; align-items: center; gap: 8px; }
      .dsh-tb-new-button { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px; border: none;
        border-radius: var(--dsw-radius-md); background: var(--dsw-alias-state-business-primary);
        color: var(--dsw-alias-label-primary-foreground); font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; }
      .dsh-tb-new-button:hover { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 86%, black); }
      .dsh-tb-new-button:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-tb-modal.dsh-tb-quick { width: min(640px, 100%); max-height: calc(100dvh - 32px); display: flex;
        flex-direction: column; overflow: hidden; }
      .dsh-tb-quick .dsh-tb-textarea { min-height: 150px; }
      .dsh-tb-quick-row { display: flex; align-items: center; gap: 8px; }
      .dsh-tb-select { flex: 1; min-width: 0; height: 32px; box-sizing: border-box; padding: 0 10px;
        border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; outline: none; }
      .dsh-tb-select:focus-visible { border-color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-quick-new { flex: none; height: 32px; }
      .dsh-tb-quick-workspace-filter { margin-bottom: 8px; }
      .dsh-tb-quick-check { display: flex; align-items: center; gap: 8px; color: var(--dsw-alias-label-primary);
        font-size: 13px; line-height: 20px; cursor: pointer; }
      .dsh-tb-quick-check input { flex: none; width: 14px; height: 14px; margin: 0; padding: 0; accent-color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-tool-wrap, .dsh-tb-search-wrap { position: relative; display: inline-flex; align-items: center; }
      .dsh-tb-search-wrap { width: min(250px, 32vw); min-width: 160px; }
      .dsh-tb-filter, .dsh-tb-search { height: 32px; box-sizing: border-box; padding: 0 10px; border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 13px; line-height: 20px; outline: none; }
      .dsh-tb-filter { min-width: 140px; padding-left: 30px; }
      .dsh-tb-search { width: 100%; min-width: 0; padding-left: 30px; }
      .dsh-tb-tool-icon { position: absolute; left: 10px; display: inline-flex; align-items: center; justify-content: center;
        color: var(--dsw-alias-label-tertiary); pointer-events: none; }
      .dsh-tb-filter:focus-visible, .dsh-tb-search:focus-visible { border-color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-search::placeholder { color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-notice { display: flex; flex: none; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; padding: 8px 10px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, transparent);
        border-radius: var(--dsw-radius-md); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
        color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
      .dsh-tb-notice span { min-width: 0; flex: 1; }
      .dsh-tb-link-button { border: 0; padding: 0 4px; background: transparent; color: var(--dsw-alias-state-business-primary);
        font: inherit; font-size: 12px; line-height: 18px; cursor: pointer; }
      .dsh-tb-link-button:hover { text-decoration: underline; }
      .dsh-tb-board { display: grid; flex: 1; min-height: 0; grid-template-columns: repeat(4, minmax(240px, 1fr)); gap: 12px;
        overflow-x: auto; padding-bottom: 6px; --dsh-scrollbar-width: 9px; --dsh-scrollbar-thumb-border: 2px; }
      .dsh-tb-column { display: flex; flex-direction: column; min-width: 0; min-height: 0; overflow: hidden;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-lg); background: var(--dsw-alias-bg-module-platform); }
      .dsh-tb-column.is-over { border-color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-column-head { display: flex; flex: none; align-items: center; justify-content: space-between; gap: 8px;
        padding: 10px 12px; border-bottom: 0.5px solid var(--dsw-alias-border-l2); font-size: 13px; line-height: 20px; font-weight: 500; }
      .dsh-tb-column-title { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }
      .dsh-tb-column-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 22px; height: 22px;
        border-radius: var(--dsw-radius-sm); background: color-mix(in srgb, currentColor 10%, transparent);
        color: var(--dsw-alias-label-secondary); }
      .dsh-tb-column-icon[data-status='todo'] { color: var(--dsw-alias-state-warn-label); }
      .dsh-tb-column-icon[data-status='doing'] { color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-column-icon[data-status='done'] { color: var(--dsw-alias-state-success-primary); }
      .dsh-tb-column-icon[data-status='paused'] { color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-count { display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; padding: 0 5px;
        box-sizing: border-box; border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-tertiary); font-size: 11px; line-height: 16px; font-weight: 400; font-variant-numeric: tabular-nums; }
      .dsh-tb-list { display: flex; flex: 1; flex-direction: column; gap: 8px; min-height: 0; padding: 10px; overflow-y: auto;
        --dsh-scrollbar-width: 8px; --dsh-scrollbar-thumb-border: 2px; }
      .dsh-tb-card { display: flex; flex: none; flex-direction: column; gap: 6px; padding: 10px; box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-base);
        cursor: grab; }
      .dsh-tb-card:hover { border-color: var(--dsw-alias-border-l3); }
      .dsh-tb-card.is-dragging { opacity: 0.45; }
      .dsh-tb-card-main { display: flex; align-items: flex-start; gap: 6px; width: 100%; min-width: 0; margin: 0; padding: 0;
        border: 0; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
      .dsh-tb-card-main:disabled { cursor: default; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-card-main:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px;
        border-radius: var(--dsw-radius-sm); }
      .dsh-tb-title { display: -webkit-box; min-width: 0; overflow: hidden; font-size: 13px; line-height: 20px; font-weight: 500;
        overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
      .dsh-tb-hints { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-width: 0; }
      .dsh-tb-badge { display: inline-flex; align-items: center; flex: none; padding: 1px 6px; border-radius: var(--dsw-radius-sm);
        background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-tertiary);
        font-size: 11px; line-height: 16px; white-space: nowrap; }
      .dsh-tb-badge.is-warning { background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
        color: var(--dsw-alias-state-warn-label); }
      .dsh-tb-badge.is-draft { background: color-mix(in srgb, var(--dsw-alias-state-done-primary) 13%, transparent);
        color: var(--dsw-alias-state-done-primary); }
      .dsh-tb-draft-button { border: 0; font: inherit; font-size: 11px; line-height: 16px; cursor: pointer; }
      .dsh-tb-draft-button:hover { background: color-mix(in srgb, var(--dsw-alias-state-done-primary) 22%, transparent); }
      .dsh-tb-draft-button:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
      .dsh-tb-badge.is-processing { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 13%, transparent);
        color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-badge.is-unread { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 13%, transparent);
        color: var(--dsw-alias-state-success-primary); }
      .dsh-tb-unread-button { border: 0; font: inherit; font-size: 11px; line-height: 16px; cursor: pointer; }
      .dsh-tb-unread-button:hover { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 22%, transparent); }
      .dsh-tb-unread-button:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
      .dsh-tb-preview { position: fixed; z-index: 1200; box-sizing: border-box; padding: 10px 12px;
        border: 0; border-radius: var(--dsw-radius-lg); background: var(--dsw-specific-menu);
        backdrop-filter: var(--dsw-menu-backdrop-filter);
        --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
        box-shadow: var(--dsw-elevation-prominent); color: var(--dsw-alias-label-secondary);
        font-size: 12px; line-height: 18px; pointer-events: none; }
      .dsh-tb-preview-title { margin-bottom: 4px; color: var(--dsw-alias-label-tertiary);
        font-size: 11px; line-height: 16px; }
      .dsh-tb-preview-text { display: -webkit-box; overflow: hidden; white-space: pre-wrap;
        overflow-wrap: anywhere; -webkit-box-orient: vertical; -webkit-line-clamp: 14; }
      .dsh-tb-preview-empty { color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-pin { display: inline-flex; align-items: center; justify-content: center; flex: none;
        width: 12px; height: 12px; margin-top: 4px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-context-menu { position: fixed; z-index: 1450; display: flex; flex-direction: column; box-sizing: border-box;
        min-width: 180px; max-width: min(280px, calc(100vw - 16px)); padding: 4px; border-radius: var(--dsw-radius-lg);
        background: var(--dsw-specific-menu); backdrop-filter: var(--dsw-menu-backdrop-filter);
        --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
        box-shadow: var(--dsw-elevation-prominent); font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary); }
      .dsh-tb-menu-item { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 34px; box-sizing: border-box;
        padding: 6px 8px; border: none; border-radius: var(--dsw-radius-md); background: transparent;
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 20px; text-align: left; cursor: pointer; }
      .dsh-tb-menu-item:hover:not(:disabled), .dsh-tb-menu-item:focus-visible:not(:disabled) {
        background: var(--dsw-alias-interactive-bg-hover); outline: none; }
      .dsh-tb-menu-item:disabled { opacity: 0.4; cursor: default; }
      .dsh-tb-menu-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 14px; height: 14px;
        color: var(--dsw-alias-menu-icon); }
      .dsh-tb-menu-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-pending-button { display: inline-flex; align-items: center; flex: none; padding: 1px 8px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent);
        border-radius: var(--dsw-radius-sm); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
        color: var(--dsw-alias-state-warn-label); font: inherit; font-size: 11px; line-height: 16px; white-space: nowrap;
        cursor: pointer; }
      .dsh-tb-pending-button:hover { background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 24%, transparent); }
      .dsh-tb-pending-button:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
      .dsh-tb-modal-mask { position: fixed; inset: 0; z-index: 1460; display: flex; align-items: center; justify-content: center;
        padding: 8px; background: var(--dsw-alias-bg-mask-1); }
      .dsh-tb-modal { width: min(360px, 100%); box-sizing: border-box; padding: 20px; border-radius: var(--dsw-radius-lg);
        background: var(--dsw-alias-bg-layer-2); box-shadow: var(--dsw-elevation-prominent); color: var(--dsw-alias-label-primary); }
      .dsh-tb-modal h2 { margin: 0 0 12px; font-size: 16px; line-height: 24px; font-weight: 500; }
      .dsh-tb-modal input { width: 100%; height: 34px; box-sizing: border-box; padding: 0 10px;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; outline: none; }
      .dsh-tb-modal input:focus { border-color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-modal-error { margin-top: 8px; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
      .dsh-tb-modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 16px; }
      .dsh-tb-modal-button { height: 32px; padding: 0 12px; border: none; border-radius: var(--dsw-radius-md);
        font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; }
      .dsh-tb-modal-button.secondary { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary); }
      .dsh-tb-modal-button.primary { background: var(--dsw-alias-state-business-primary); color: var(--dsw-alias-label-primary-foreground); }
      .dsh-tb-modal-button:disabled { opacity: 0.5; cursor: default; }
      .dsh-tb-modal.dsh-tb-interaction { width: min(540px, 100%); max-height: calc(100dvh - 16px); display: flex;
        flex-direction: column; overflow: hidden; }
      .dsh-tb-interaction-body { display: flex; flex-direction: column; gap: 14px; min-height: 0; flex: 1;
        overflow-y: auto; padding-right: 2px; }
      .dsh-tb-field-label { margin-bottom: 5px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-detail { white-space: pre-wrap; overflow-wrap: anywhere; padding: 8px 10px; border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-secondary);
        font-size: 12px; line-height: 18px; max-height: 200px; overflow: auto; }
      .dsh-tb-question { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
      .dsh-tb-question-text { font-size: 13px; line-height: 20px; font-weight: 500; color: var(--dsw-alias-label-primary);
        white-space: pre-wrap; overflow-wrap: anywhere; }
      .dsh-tb-options { display: flex; flex-direction: column; gap: 6px; }
      .dsh-tb-option { display: flex; align-items: flex-start; gap: 8px; padding: 7px 9px; box-sizing: border-box;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 20px;
        cursor: pointer; }
      .dsh-tb-option:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-tb-option input { flex: none; margin: 3px 0 0; accent-color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-option-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .dsh-tb-option-desc { font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-custom-input { width: 100%; height: 34px; box-sizing: border-box; padding: 0 10px;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; outline: none; }
      .dsh-tb-custom-input:focus { border-color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-textarea { width: 100%; min-height: 104px; box-sizing: border-box; padding: 8px 10px; resize: vertical;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px;
        line-height: 20px; outline: none; }
      .dsh-tb-textarea:focus { border-color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-file-list { display: flex; flex-wrap: wrap; gap: 8px; }
      .dsh-tb-file-item { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; padding: 4px 6px;
        box-sizing: border-box; border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
      .dsh-tb-file-thumb { width: 40px; height: 40px; flex: none; object-fit: cover; border-radius: var(--dsw-radius-sm);
        background: var(--dsw-alias-bg-module-platform); }
      .dsh-tb-file-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 40px; height: 40px;
        border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-secondary); }
      .dsh-tb-file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-file-remove { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 18px; height: 18px;
        margin: 0; padding: 0; border: 0; border-radius: var(--dsw-radius-sm); background: transparent;
        color: var(--dsw-alias-label-tertiary); font: inherit; font-size: 13px; line-height: 16px; cursor: pointer; }
      .dsh-tb-file-remove:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary); }
      .dsh-tb-modal-hint { font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-rich-content { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
      .dsh-tb-rich-text { white-space: pre-wrap; overflow-wrap: anywhere; color: var(--dsw-alias-label-secondary);
        font-size: 12px; line-height: 18px; }
      .dsh-tb-rich-code { margin: 0; padding: 8px 10px; max-height: 260px; overflow: auto; box-sizing: border-box;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-primary);
        font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
        font-size: 12px; line-height: 18px; white-space: pre-wrap; overflow-wrap: anywhere; }
      .dsh-tb-modal.dsh-tb-continue { width: min(960px, 100%); height: min(1200px, calc(100dvh - 16px));
        max-height: calc(100dvh - 16px); }
      .dsh-tb-continue .dsh-tb-textarea { min-height: 84px; }
      .dsh-tb-continue .dsh-tb-process-list { max-height: 64px; }
      .dsh-tb-continue .dsh-tb-output-main { flex: 1 1 0; min-height: 160px; }
      .dsh-tb-continue .dsh-tb-output-main .dsh-tb-output-box { flex: 1 1 auto; min-height: 100px; max-height: none; }
      .dsh-tb-continue .dsh-tb-modal-actions { align-items: center; flex-wrap: wrap; row-gap: 8px; }
      .dsh-tb-continue-model { position: relative; flex: 0 1 auto; min-width: 0; margin-right: auto; max-width: min(360px, 55vw); }
      .dsh-tb-continue-pending { display: flex; flex-direction: column; gap: 8px; flex: none; box-sizing: border-box;
        padding: 10px 12px; border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 35%, transparent);
        border-radius: var(--dsw-radius-md);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, var(--dsw-alias-bg-base)); }
      .dsh-tb-continue-pending-head { display: flex; align-items: center; gap: 8px; min-width: 0; }
      .dsh-tb-continue-pending-title { min-width: 0; font-size: 12px; line-height: 18px; font-weight: 500;
        color: var(--dsw-alias-label-secondary); }
      .dsh-tb-continue-pending-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px;
        flex-wrap: wrap; }
      .dsh-tb-title-button { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-width: 0;
        margin: 0; padding: 0; border: 0; border-radius: var(--dsw-radius-sm); background: transparent; color: inherit;
        font: inherit; text-align: left; cursor: pointer; }
      .dsh-tb-title-button:hover:not(:disabled) .dsh-tb-title-text { text-decoration: underline; }
      .dsh-tb-title-button:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-tb-title-button:disabled { cursor: default; }
      .dsh-tb-title-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-title-icon { display: inline-flex; align-items: center; justify-content: center; flex: none;
        color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-model-trigger { display: inline-flex; align-items: center; gap: 4px; min-width: 0; max-width: 100%; height: 28px;
        box-sizing: border-box; padding: 0 4px 0 8px; border: none; border-radius: var(--dsw-radius-sm); outline: none;
        background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 13px; line-height: 20px;
        font-weight: 400; cursor: pointer; }
      .dsh-tb-model-trigger:hover:not(:disabled), .dsh-tb-model-trigger[aria-expanded="true"] {
        background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-tb-model-trigger:focus-visible { box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); }
      .dsh-tb-model-trigger:disabled { color: var(--dsw-alias-label-dimmed, var(--dsw-alias-label-tertiary)); cursor: default; }
      .dsh-tb-model-trigger-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-model-trigger-effort { flex-shrink: 1000; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary)); }
      .dsh-tb-model-trigger-chevron { flex: none; display: inline-flex; color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary));
        transition: transform 120ms ease; }
      .dsh-tb-model-trigger-chevron.is-open { transform: rotate(180deg); }
      .dsh-tb-model-spinner { flex: none; display: inline-block; width: 12px; height: 12px; box-sizing: border-box; border-radius: 50%;
        border: 2px solid color-mix(in srgb, var(--dsw-alias-label-tertiary) 35%, transparent);
        border-top-color: var(--dsw-alias-label-secondary); animation: dsh-tb-model-spin 0.8s linear infinite; }
      .dsh-tb-model-menu { position: absolute; left: 0; bottom: calc(100% + 8px); z-index: 30; display: flex; flex-direction: column;
        box-sizing: border-box; width: 260px; max-width: calc(100vw - 56px); max-height: min(380px, calc(100dvh - 90px));
        overflow: hidden; padding: 4px; border-radius: var(--dsw-radius-lg); background: var(--dsw-specific-menu);
        backdrop-filter: var(--dsw-menu-backdrop-filter, none); --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
        box-shadow: var(--dsw-elevation-prominent); color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 20px;
        outline: none; }
      .dsh-tb-model-menu.is-model { width: 320px; }
      .dsh-tb-model-menu.is-effort { width: 240px; }
      .dsh-tb-model-menu-status { padding: 8px; color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; }
      .dsh-tb-model-menu-error, .dsh-tb-model-menu-warning { display: flex; align-items: flex-start; justify-content: space-between;
        gap: 6px; flex: none; margin-bottom: 3px; padding: 6px 7px; border-radius: var(--dsw-radius-md);
        font-size: 11px; line-height: 16px; overflow-wrap: anywhere; }
      .dsh-tb-model-menu-error { background: var(--dsw-alias-interactive-bg-hover-danger, var(--dsw-alias-interactive-bg-hover));
        color: var(--dsw-alias-state-error-primary); }
      .dsh-tb-model-menu-warning { background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-state-warn-label); }
      .dsh-tb-model-retry { flex: none; padding: 0; border: none; background: transparent; color: inherit; font: inherit;
        font-weight: 500; cursor: pointer; }
      .dsh-tb-model-search { flex: none; margin: 2px 0 3px; }
      .dsh-tb-model-search-input { width: 100%; height: 30px; box-sizing: border-box; padding: 0 8px; border: 0;
        border-radius: var(--dsw-radius-md); background: transparent; color: var(--dsw-alias-label-primary); font: inherit;
        font-size: 13px; line-height: 20px; outline: none; }
      .dsh-tb-model-search-input:focus { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-tb-model-search-input::placeholder { color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-model-menu-list { display: flex; flex-direction: column; gap: 1px; min-height: 0; flex: 1 1 auto; overflow-y: auto; }
      .dsh-tb-model-group-label { flex: none; padding: 6px 8px 2px; font-size: 11px; line-height: 16px;
        color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-model-row, .dsh-tb-model-root-row { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 34px;
        flex: none; box-sizing: border-box; padding: 6px 8px; border: none; border-radius: var(--dsw-radius-md);
        background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 20px;
        text-align: left; cursor: pointer; }
      .dsh-tb-model-row:hover:not(:disabled), .dsh-tb-model-row:focus-visible:not(:disabled),
      .dsh-tb-model-root-row:hover:not(:disabled), .dsh-tb-model-root-row:focus-visible:not(:disabled) {
        background: var(--dsw-alias-interactive-bg-hover); outline: none; }
      .dsh-tb-model-row:focus-visible:not(:disabled), .dsh-tb-model-root-row:focus-visible:not(:disabled) {
        box-shadow: inset 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); }
      .dsh-tb-model-row:disabled, .dsh-tb-model-root-row:disabled { opacity: 0.45; cursor: default; }
      .dsh-tb-model-row-copy { display: flex; flex-direction: column; gap: 1px; min-width: 0; flex: 1 1 auto; }
      .dsh-tb-model-row-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-model-row-check { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 16px;
        height: 16px; color: var(--dsw-alias-label-secondary); }
      .dsh-tb-model-root-label { flex: none; }
      .dsh-tb-model-root-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        color: var(--dsw-alias-label-tertiary); text-align: right; }
      .dsh-tb-model-root-chevron { flex: none; display: inline-flex; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-model-menu-empty { padding: 8px; color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; }
      @keyframes dsh-tb-model-spin { to { transform: rotate(360deg); } }
      @media (prefers-reduced-motion: reduce) {
        .dsh-tb-model-spinner { animation: none; }
        .dsh-tb-model-trigger-chevron { transition: none; }
      }
      .dsh-tb-modal-session { margin: -8px 0 12px; color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-last-sent-box { box-sizing: border-box; max-height: 90px; overflow-y: auto; padding: 8px 12px;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary);
        font-size: 12px; line-height: 18px; white-space: pre-wrap; overflow-wrap: anywhere; }
      .dsh-tb-last-sent-attachments { margin-top: 4px; color: var(--dsw-alias-label-tertiary); font-size: 11px; line-height: 16px; }
      .dsh-tb-output-section { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
      .dsh-tb-output-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
      .dsh-tb-output-title { font-size: 12px; line-height: 18px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
      .dsh-tb-output-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .dsh-tb-output-timing { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-output-timing.is-running { color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-runtime-status { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-runtime-status.is-running { color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-copy-button { display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 8px;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-sm); background: transparent;
        color: var(--dsw-alias-label-tertiary); font: inherit; font-size: 11px; line-height: 16px; cursor: pointer; }
      .dsh-tb-copy-button:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary); }
      .dsh-tb-copy-button:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
      .dsh-tb-output-box { display: flex; flex-direction: column; gap: 8px; box-sizing: border-box; padding: 12px 14px;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-lg);
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        font-size: 13px; line-height: 20px; overflow-wrap: anywhere; }
      .dsh-tb-continue .dsh-tb-output-box { max-height: 240px; overflow-y: auto; }
      .dsh-tb-output-status { color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; }
      .dsh-tb-process-list { display: flex; flex-direction: column; gap: 5px; max-height: 108px; overflow-y: auto;
        box-sizing: border-box; padding: 8px 10px; border: 1px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-base); }
      .dsh-tb-process-item { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px;
        white-space: pre-wrap; overflow-wrap: anywhere; }
      .dsh-tb-process-item.is-tool { color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-md-paragraph { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
      .dsh-tb-md-heading { margin: 2px 0; font-weight: 600; line-height: 20px; }
      .dsh-tb-md-heading.is-1 { font-size: 16px; }
      .dsh-tb-md-heading.is-2 { font-size: 15px; }
      .dsh-tb-md-heading.is-3 { font-size: 14px; }
      .dsh-tb-md-heading.is-4 { font-size: 13px; }
      .dsh-tb-md-list { display: flex; flex-direction: column; gap: 3px; margin: 0; padding-left: 20px; }
      .dsh-tb-md-list li { white-space: pre-wrap; overflow-wrap: anywhere; }
      .dsh-tb-md-table-wrap { max-width: 100%; overflow-x: auto; }
      .dsh-tb-md-table { width: 100%; border-collapse: collapse; font-size: 12px; line-height: 18px; }
      .dsh-tb-md-table th, .dsh-tb-md-table td { padding: 5px 8px; border: 1px solid var(--dsw-alias-border-l2);
        text-align: left; vertical-align: top; white-space: pre-wrap; overflow-wrap: anywhere; }
      .dsh-tb-md-table th { background: var(--dsw-alias-bg-module-platform); font-weight: 500; }
      .dsh-tb-md-inline-code { padding: 1px 4px; border-radius: var(--dsw-radius-sm);
        background: var(--dsw-alias-bg-module-platform);
        font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); font-size: 12px; }
      .dsh-tb-md-code { margin: 0; padding: 10px 12px; max-height: 260px; overflow: auto; box-sizing: border-box;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-primary);
        font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
        font-size: 12px; line-height: 18px; white-space: pre-wrap; overflow-wrap: anywhere; }
      .dsh-tb-file-thumb-button { flex: none; width: 40px; height: 40px; margin: 0; padding: 0; overflow: hidden;
        border: 0; border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-bg-module-platform); cursor: zoom-in; }
      .dsh-tb-file-thumb-button:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
      .dsh-tb-file-thumb-button .dsh-tb-file-thumb { display: block; width: 100%; height: 100%; }
      .dsh-tb-lightbox { position: fixed; inset: 0; z-index: 1500; }
      .dsh-tb-lightbox-stage { position: absolute; inset: var(--dsh-frame-chrome-top, 0px) 0 0; display: flex;
        align-items: center; justify-content: center; padding: 40px; }
      .dsh-tb-lightbox-mask { position: absolute; inset: 0; background: var(--dsw-alias-bg-mask-1);
        backdrop-filter: var(--dsw-mask-blur); }
      .dsh-tb-lightbox-image { position: relative; max-width: min(100%, 1600px); max-height: 100%; object-fit: contain;
        border: 0; border-radius: var(--dsw-radius-lg); background: var(--dsw-specific-input-major);
        box-shadow: var(--dsw-elevation-prominent); }
      .dsh-tb-lightbox-close { position: absolute; top: 20px; right: 20px; z-index: 1; display: grid; place-items: center;
        width: 36px; height: 36px; border: 0.5px solid var(--dsw-alias-border-l2-darkmode-thin); border-radius: 999px;
        background: var(--dsw-specific-input-major); color: var(--dsw-alias-label-primary); cursor: pointer; }
      .dsh-tb-lightbox-close:focus-visible { outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
        outline-offset: 3px; }
      .dsh-tb-card-meta { display: flex; align-items: center; gap: 6px; min-width: 0; font-size: 11px; line-height: 16px;
        color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-workspace { display: inline-flex; align-items: center; gap: 4px; flex: 1; min-width: 0; white-space: nowrap; }
      .dsh-tb-workspace > svg { flex: none; color: var(--dsw-alias-label-caption); }
      .dsh-tb-workspace-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
      .dsh-tb-time { display: inline-flex; align-items: center; gap: 3px; flex: none; white-space: nowrap;
        font-variant-numeric: tabular-nums; }
      .dsh-tb-time > svg { flex: none; color: var(--dsw-alias-label-caption); }
      .dsh-tb-card-action { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 22px; height: 22px;
        margin: 0; padding: 0; border: 0; border-radius: var(--dsw-radius-sm); background: transparent;
        color: var(--dsw-alias-label-tertiary); cursor: pointer; }
      .dsh-tb-card-action:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-secondary); }
      .dsh-tb-card-action.is-delete:hover:not(:disabled) { color: var(--dsw-alias-state-error-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
      .dsh-tb-card-action:disabled { cursor: default; opacity: 0.5; }
      .dsh-tb-card-action:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
      .dsh-tb-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
        padding: 28px 8px; text-align: center; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-empty-icon { display: inline-flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-caption);
        opacity: 0.7; }
      .dsh-tb-loading { display: flex; flex: 1; align-items: center; justify-content: center; gap: 8px;
        color: var(--dsw-alias-label-tertiary); font-size: 13px; line-height: 20px; }
      .dsh-tb-spinner { width: 14px; height: 14px; box-sizing: border-box; border: 2px solid var(--dsw-alias-border-l3);
        border-top-color: var(--dsw-alias-state-business-primary); border-radius: 50%; animation: dsh-tb-spin 1s linear infinite; }
      @keyframes dsh-tb-spin { to { transform: rotate(360deg); } }
      .dsh-tb-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0);
        white-space: nowrap; border: 0; }
      .dsh-tb-batch-toggle { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 10px;
        border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary); font: inherit; font-size: 13px; cursor: pointer; }
      .dsh-tb-batch-toggle:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
      .dsh-tb-batch-toggle.is-active { border-color: var(--dsw-alias-state-business-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 8%, var(--dsw-alias-bg-base));
        color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-batch-toggle:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-tb-batch-bar { display: flex; flex: none; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px;
        padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
      .dsh-tb-batch-count { color: var(--dsw-alias-label-primary); font-weight: 500; }
      .dsh-tb-batch-spacer { flex: 1; min-width: 0; }
      .dsh-tb-batch-action { height: 28px; padding: 0 10px; border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px; line-height: 18px; cursor: pointer; }
      .dsh-tb-batch-action:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-tb-batch-action.is-danger { color: var(--dsw-alias-state-error-primary);
        border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent); }
      .dsh-tb-batch-action:disabled { cursor: default; opacity: 0.45; }
      .dsh-tb-batch-action:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
      .dsh-tb-card.is-selected { border-color: var(--dsw-alias-state-business-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 5%, var(--dsw-alias-bg-base)); }
      .dsh-tb-card-head { display: flex; align-items: flex-start; gap: 8px; width: 100%; min-width: 0; }
      .dsh-tb-card-head .dsh-tb-card-main { flex: 1; width: auto; min-width: 0; }
      .dsh-tb-card-checkbox { flex: none; margin: 2px 0 0; }
      .dsh-tb-modal .dsh-tb-quick-check input[type='checkbox'],
      .dsh-tb-card-checkbox { appearance: none; -webkit-appearance: none; display: inline-block; flex: none; width: 16px; height: 16px;
        box-sizing: border-box; margin: 0; padding: 0; border: 1px solid var(--dsw-alias-border-l3); border-radius: 4px;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; cursor: pointer; position: relative; }
      .dsh-tb-modal .dsh-tb-quick-check input[type='checkbox']:checked,
      .dsh-tb-card-checkbox:checked { border-color: var(--dsw-alias-state-business-primary);
        background: var(--dsw-alias-state-business-primary); }
      .dsh-tb-modal .dsh-tb-quick-check input[type='checkbox']::after,
      .dsh-tb-card-checkbox::after { content: ''; position: absolute; left: 4px; top: 1px; width: 5px; height: 9px;
        border: solid var(--dsw-alias-label-primary-foreground); border-width: 0 2px 2px 0; transform: rotate(45deg); opacity: 0; }
      .dsh-tb-modal .dsh-tb-quick-check input[type='checkbox']:checked::after,
      .dsh-tb-card-checkbox:checked::after { opacity: 1; }
      .dsh-tb-modal .dsh-tb-quick-check input[type='checkbox']:focus-visible,
      .dsh-tb-card-checkbox:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-tb-modal .dsh-tb-quick-check { min-height: 16px; }
      .dsh-tb-modal.dsh-tb-quick { width: min(640px, 100%); }
      .dsh-tb-quick .dsh-tb-modal-actions { align-items: center; flex-wrap: wrap; row-gap: 8px; }
      .dsh-tb-modal.dsh-tb-quick .dsh-tb-interaction-body { flex: 0 1 auto; }
      .dsh-tb-trigger-menu { display: flex; flex-direction: column; gap: 2px; max-height: 256px; overflow-y: auto;
        padding: 6px; border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-specific-menu); box-shadow: var(--dsw-elevation-prominent); }
      .dsh-tb-trigger-group-title, .dsh-tb-trigger-section-title { padding: 4px 8px 2px; font-size: 11px; line-height: 16px;
        color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-trigger-loading { padding: 6px 8px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-trigger-item { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 34px; box-sizing: border-box;
        padding: 6px 8px; border: none; border-radius: var(--dsw-radius-md); background: transparent;
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 20px; text-align: left; cursor: pointer; }
      .dsh-tb-trigger-item:hover, .dsh-tb-trigger-item.is-active { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-tb-trigger-item:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: -2px; }
      .dsh-tb-trigger-item-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 14px; height: 14px;
        color: var(--dsw-alias-menu-icon); }
      .dsh-tb-trigger-item-name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-trigger-item-alias { flex: none; margin-left: -4px; font-size: 11px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-trigger-item-description { flex: 0 1 55%; min-width: 0; margin-left: auto; overflow: hidden;
        text-overflow: ellipsis; white-space: nowrap; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-continue-input { position: relative; }
      .dsh-tb-history-panel { position: absolute; left: 0; right: 0; bottom: calc(100% + 6px); z-index: 6; display: flex;
        flex-direction: column; gap: 2px; max-height: 240px; overflow-y: auto; box-sizing: border-box; padding: 6px;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-specific-menu); box-shadow: var(--dsw-elevation-prominent); }
      .dsh-tb-history-head { display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 2px 6px 4px; color: var(--dsw-alias-label-tertiary); font-size: 11px; line-height: 16px; }
      .dsh-tb-history-title { color: var(--dsw-alias-label-secondary); font-weight: 500; }
      .dsh-tb-history-nav-hint { flex: none; }
      .dsh-tb-history-list { display: flex; flex-direction: column; gap: 1px; }
      .dsh-tb-history-item { display: flex; width: 100%; align-items: flex-start; box-sizing: border-box; padding: 6px 8px;
        border: 0; border-radius: var(--dsw-radius-sm); background: transparent; color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px; line-height: 18px; text-align: left; cursor: pointer; }
      .dsh-tb-history-item:hover:not(:disabled), .dsh-tb-history-item.is-active { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-tb-history-item:disabled { opacity: 0.5; cursor: default; }
      .dsh-tb-history-item-text { display: -webkit-box; overflow: hidden; white-space: pre-wrap; overflow-wrap: anywhere;
        -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
      .dsh-tb-office-button { display: inline-flex; align-items: center; align-self: center; gap: 6px; height: 30px; padding: 0 10px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 30%, var(--dsw-alias-border-l2));
        border-radius: var(--dsw-radius-md); background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 9%, var(--dsw-alias-bg-base));
        color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 18px; white-space: nowrap; cursor: pointer; }
      .dsh-tb-office-button:hover { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, var(--dsw-alias-bg-base));
        color: var(--dsw-alias-label-primary); }
      .dsh-tb-office-button:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-tb-modal-mask.dsh-tb-office-mask { z-index: 1290; padding: 4px; }
      /* Size by viewport height: on tall screens fit the full scene; on short screens keep every seat of the active layout visible and let the floor scroll to the compressed strip. */
      .dsh-tb-modal.dsh-tb-office { width: min(1920px, 100%, max(calc((100dvh - 230px) * 1.75 + 124px), min(1240px, calc((100dvh - 230px) * 2.05 + 124px)))); max-height: calc(100dvh - 8px);
        display: flex; flex-direction: column;
        padding: 0; overflow: hidden; background: var(--dsw-alias-bg-layer-2); }
      .dsh-tb-office-page { padding: 0 28px 8px 20px; }
      .dsh-tb-office-page .dsh-tb-office { flex: 1 1 0%; width: 100%; max-width: none; max-height: none; min-height: 0;
        margin: 0; border-radius: 0; box-shadow: none; background: var(--dsw-alias-bg-base); }
      .dsh-tb-office-page .dsh-tb-office-head { padding: 10px 0 6px;
        padding-left: max(0px, calc(var(--dsh-frame-leading-clearance, 0px) - 20px)); }
      .dsh-tb-office-page .dsh-tb-office-floor { margin: 0; }
      .dsh-tb-office-page .dsh-tb-office-labels { flex: none; }
      .dsh-tb-office-page .dsh-tb-office-scenes { flex: 1 1 auto; min-height: 0; grid-auto-rows: minmax(0, 1fr); }
      .dsh-tb-office-page .dsh-tb-office-column { min-height: 0; }
      .dsh-tb-office-page .dsh-tb-office-column > svg { height: 100%; }
      .dsh-tb-office-head { display: grid; flex: none; grid-template-columns: auto minmax(0, 1fr) auto; grid-template-rows: auto auto;
        align-items: center; column-gap: 10px; row-gap: 2px; padding: 8px 16px 6px; box-sizing: border-box; }
      .dsh-tb-office-heading { display: contents; }
      .dsh-tb-office-logo { display: inline-flex; grid-column: 1; grid-row: 1 / span 2; align-self: center; align-items: center;
        justify-content: center; flex: none; width: 32px; height: 32px;
        border-radius: var(--dsw-radius-md); background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
        color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-office-heading-text { display: contents; }
      .dsh-tb-office-heading h2 { grid-column: 2; grid-row: 1; align-self: center; min-width: 0; margin: 0; overflow: hidden;
        text-overflow: ellipsis; white-space: nowrap; font-size: 16px; line-height: 24px; font-weight: 500; }
      .dsh-tb-office-heading p { grid-column: 2 / span 2; grid-row: 2; min-width: 0; margin: 0; overflow: hidden; text-overflow: ellipsis;
        white-space: nowrap; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-office-head-actions { display: flex; grid-column: 3; grid-row: 1; align-self: center; align-items: center; gap: 8px;
        flex: none; flex-wrap: nowrap; justify-content: flex-end; min-width: 0; }
      @media (max-width: 680px) {
        .dsh-tb-office-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
          padding: 10px 16px 8px; }
        .dsh-tb-office-heading { display: flex; align-items: center; gap: 10px; min-width: 0; max-width: 100%; }
        .dsh-tb-office-logo { grid-column: auto; grid-row: auto; align-self: auto; width: 36px; height: 36px; }
        .dsh-tb-office-heading-text { display: block; min-width: 0; }
        .dsh-tb-office-heading h2, .dsh-tb-office-heading p { grid-column: auto; grid-row: auto; overflow: visible; text-overflow: clip;
          white-space: normal; }
        .dsh-tb-office-heading p { margin: 2px 0 0; }
        .dsh-tb-office-head-actions { grid-column: auto; grid-row: auto; align-self: auto; flex: 1 1 auto; flex-wrap: wrap; min-width: 0;
          max-width: 100%; }
      }
      .dsh-tb-office-live { display: inline-flex; align-items: center; gap: 6px; color: var(--dsw-alias-label-tertiary);
        font-size: 11px; line-height: 16px; white-space: nowrap; }
      .dsh-tb-office-live-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-state-success-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 16%, transparent); }
      .dsh-tb-office-summary { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; justify-content: flex-end; }
      .dsh-tb-office-summary-chip { display: inline-flex; align-items: center; gap: 4px; height: 22px; padding: 0 7px;
        box-sizing: border-box; border-radius: 999px; background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; white-space: nowrap; }
      .dsh-tb-office-summary-chip-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none; }
      .dsh-tb-office-summary-chip strong { font-weight: 500; font-variant-numeric: tabular-nums; }
      .dsh-tb-office-summary-chip.is-todo { color: var(--dsw-alias-state-warn-label);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 13%, transparent); }
      .dsh-tb-office-summary-chip.is-doing { color: var(--dsw-alias-state-business-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 11%, transparent); }
      .dsh-tb-office-summary-chip.is-done { color: var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent); }
      .dsh-tb-office-summary-chip.is-paused { color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-office-close { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 30px; height: 30px;
        margin: 0; padding: 0; border: 0; border-radius: var(--dsw-radius-md); background: transparent;
        color: var(--dsw-alias-label-tertiary); cursor: pointer; }
      .dsh-tb-office-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
      .dsh-tb-office-close:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-tb-office-floor { display: flex; flex: 1; flex-direction: column; gap: 4px; min-height: 0; margin: 0 12px 4px;
        padding: 5px 8px; box-sizing: border-box; overflow: auto; border-radius: var(--dsw-radius-lg); background: #2f3545; }
      .dsh-tb-office-labels, .dsh-tb-office-scenes { display: grid; min-width: 900px;
        grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr) 28px minmax(0, 1fr) 28px minmax(0, 1fr); }
      .dsh-tb-office-labels { align-items: stretch; }
      .dsh-tb-office-scenes { align-items: stretch; }
      .dsh-tb-office-column-label { display: flex; align-items: center; gap: 6px; min-width: 0; padding: 4px 10px; box-sizing: border-box;
        border-radius: var(--dsw-radius-md); background: rgba(255, 255, 255, .08); color: #f4efe6;
        font-size: 13px; line-height: 19px; font-weight: 500; }
      .dsh-tb-office-column-label.is-todo { background: rgba(232, 166, 58, .18); box-shadow: inset 0 -2px 0 #e8a63a; }
      .dsh-tb-office-column-label.is-doing { background: rgba(93, 169, 232, .18); box-shadow: inset 0 -2px 0 #5da9e8; }
      .dsh-tb-office-column-label.is-done { background: rgba(88, 179, 124, .18); box-shadow: inset 0 -2px 0 #58b37c; }
      .dsh-tb-office-column-label.is-paused { background: rgba(168, 149, 214, .18); box-shadow: inset 0 -2px 0 #a895d6; }
      .dsh-tb-office-label-aisle { min-width: 0; }
      .dsh-tb-office-zone-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 24px; height: 24px;
        border-radius: var(--dsw-radius-sm); background: color-mix(in srgb, currentColor 16%, transparent); color: #f4efe6; }
      .dsh-tb-office-column-label.is-todo .dsh-tb-office-zone-icon { color: #ffd166; }
      .dsh-tb-office-column-label.is-doing .dsh-tb-office-zone-icon { color: #8dccff; }
      .dsh-tb-office-column-label.is-done .dsh-tb-office-zone-icon { color: #9ce3b0; }
      .dsh-tb-office-column-label.is-paused .dsh-tb-office-zone-icon { color: #c9b8ef; }
      .dsh-tb-office-column-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-office-zone-count { display: inline-flex; align-items: center; justify-content: center; min-width: 22px; height: 20px;
        margin-left: auto; padding: 0 6px; box-sizing: border-box; border-radius: var(--dsw-radius-sm);
        background: rgba(255, 255, 255, .12); color: #f4efe6;
        font-size: 12px; line-height: 17px; font-weight: 500; font-variant-numeric: tabular-nums; }
      .dsh-tb-office-zone-overflow { display: inline-flex; align-items: center; justify-content: center; flex: none; height: 20px;
        padding: 0 6px; box-sizing: border-box; border-radius: 999px; background: rgba(255, 255, 255, .08);
        color: #ded8ca; font-size: 11px; line-height: 16px; font-weight: 500; font-variant-numeric: tabular-nums; white-space: nowrap; }
      @media (max-width: 1100px) { .dsh-tb-office-zone-overflow { display: none; } }
      .dsh-tb-office-quick { display: inline-flex; align-items: center; justify-content: center; gap: 3px; flex: none; height: 22px;
        margin: 0; padding: 0 6px; box-sizing: border-box; border: 1px solid rgba(255, 255, 255, .16);
        border-radius: var(--dsw-radius-sm); background: rgba(255, 255, 255, .08); color: #f4efe6;
        font: inherit; font-size: 11px; line-height: 16px; white-space: nowrap; cursor: pointer; }
      .dsh-tb-office-quick:hover { background: rgba(255, 255, 255, .2); border-color: rgba(255, 255, 255, .32); }
      .dsh-tb-office-quick:focus-visible { outline: 2px solid #f4efe6; outline-offset: 2px; }
      .dsh-tb-office-quick-label { pointer-events: none; }
      .dsh-tb-office-column { display: flex; min-width: 0; overflow: hidden; border-radius: var(--dsw-radius-md);
        box-shadow: 0 0 0 1px rgba(255, 255, 255, .12); }
      .dsh-tb-office-column-label.is-drag-over, .dsh-tb-office-column.is-drag-over,
      .dsh-tb-office-column-label.is-walk-target, .dsh-tb-office-column.is-walk-target {
        outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-tb-office-column-label.is-drag-over, .dsh-tb-office-column.is-drag-over {
        animation: dsh-tb-office-target-pulse 1.05s ease-in-out infinite; }
      .dsh-tb-office-column-label.is-walk-target, .dsh-tb-office-column.is-walk-target {
        outline-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 68%, transparent); }
      @keyframes dsh-tb-office-target-pulse {
        0%, 100% { filter: drop-shadow(0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 38%, transparent)); }
        50% { filter: drop-shadow(0 0 8px color-mix(in srgb, var(--dsw-alias-state-business-primary) 82%, transparent)); }
      }
      .dsh-tb-office.is-dragging { cursor: grabbing; user-select: none; -webkit-user-select: none; }
      .dsh-tb-office.is-dragging .dsh-tb-office-worker, .dsh-tb-office.is-dragging .dsh-tb-office-column-label,
      .dsh-tb-office.is-dragging .dsh-tb-office-workstations, .dsh-tb-office.is-dragging .dsh-tb-office-empty {
        cursor: grabbing; }
      .dsh-tb-office-workstations.is-draggable { cursor: grab; }
      .dsh-tb-office-column svg { display: block; width: 100%; height: auto; }
      .dsh-tb-office-aisle { position: relative; min-width: 0; margin: 4px 0; overflow: hidden; border-radius: 6px;
        background-color: #e9e2d2;
        background-image:
          linear-gradient(45deg, rgba(255, 255, 255, .28) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, .28) 75%),
          linear-gradient(45deg, rgba(255, 255, 255, .28) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, .28) 75%);
        background-size: 18px 18px; background-position: 0 0, 9px 9px;
        box-shadow: inset 0 0 0 1px rgba(51, 42, 61, .22); }
      .dsh-tb-office-aisle::after { content: ''; position: absolute; left: 50%; top: 10px; bottom: 10px; width: 2px;
        transform: translateX(-1px);
        background: repeating-linear-gradient(180deg, rgba(51, 42, 61, .42) 0 8px, transparent 8px 16px); }
      .dsh-tb-office-exec { position: relative; flex: none; min-width: 900px; height: 104px; overflow: hidden; border-radius: var(--dsw-radius-md);
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .12); color: #f7eddc; }
      .dsh-tb-office-exec-bg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
      .dsh-tb-office-exec-head { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between;
        gap: 8px; height: 26px; padding: 4px 10px 0; box-sizing: border-box; }
      .dsh-tb-office-exec-title { display: flex; align-items: center; gap: 6px; min-width: 0; }
      .dsh-tb-office-exec-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 18px; height: 18px;
        border-radius: 50%; background: rgba(255, 215, 120, .16); color: #ffd166; }
      .dsh-tb-office-exec-title strong { font-size: 13px; line-height: 18px; font-weight: 500; color: #fff4dc;
        text-shadow: 0 1px 2px rgba(0, 0, 0, .6); white-space: nowrap; }
      .dsh-tb-office-exec-pill { display: inline-flex; align-items: center; height: 18px; padding: 0 6px; box-sizing: border-box;
        border-radius: 999px; background: rgba(255, 215, 120, .14); color: #ffe9b8; font-size: 10px; line-height: 14px; white-space: nowrap; }
      .dsh-tb-office-exec .dsh-tb-office-quick { background: rgba(20, 16, 15, .55); border-color: rgba(255, 215, 120, .35); color: #f9edcf; }
      .dsh-tb-office-exec .dsh-tb-office-quick:hover { background: rgba(42, 33, 27, .8); border-color: rgba(255, 215, 120, .68); }
      .dsh-tb-office-exec-body { position: relative; z-index: 1; display: flex; align-items: flex-end; gap: 10px;
        height: calc(104px - 26px); padding: 0 10px 8px; box-sizing: border-box; }
      .dsh-tb-office-exec-president { display: flex; align-items: center; gap: 8px; flex: none; height: 100%; padding-bottom: 2px;
        box-sizing: border-box; }
      .dsh-tb-office-exec-avatar { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 58px; height: 58px;
        overflow: hidden; border-radius: 50%; background: radial-gradient(circle at 50% 35%, #f3d58d, #7a532e 74%);
        border: 2px solid rgba(255, 215, 120, .65); box-shadow: 0 2px 10px rgba(0, 0, 0, .35); }
      .dsh-tb-office-exec-avatar svg { display: block; width: 100%; height: 100%; }
      .dsh-tb-office-exec-meta { display: flex; flex-direction: column; gap: 1px; min-width: 0; padding: 4px 8px; box-sizing: border-box;
        border-radius: var(--dsw-radius-sm); background: rgba(22, 17, 16, .58); border: 1px solid rgba(255, 215, 120, .28); }
      .dsh-tb-office-exec-role { font-size: 10px; line-height: 14px; color: #ffd98a; }
      .dsh-tb-office-exec-name { font-size: 14px; line-height: 19px; font-weight: 500; color: #fff6e2; white-space: nowrap; }
      .dsh-tb-office-exec-secretaries { display: flex; align-items: flex-end; gap: 6px; flex: 1; min-width: 0; height: 100%;
        padding: 0 2px 2px; box-sizing: border-box; overflow-x: auto; overflow-y: hidden;
        scrollbar-width: thin; scrollbar-color: rgba(255, 215, 120, .35) transparent; }
      .dsh-tb-office-exec-empty { display: flex; align-items: center; height: 100%; padding: 0 8px; color: #f0dfc0;
        font-size: 12px; line-height: 18px; opacity: .86; }
      .dsh-tb-office-secretary { position: relative; display: flex; flex-direction: column; align-items: center;
        justify-content: flex-end; gap: 2px; flex: none; width: 108px; height: 70px; padding: 5px 4px 4px; box-sizing: border-box;
        border: 1px solid rgba(255, 215, 120, .28); border-radius: 8px; background: rgba(20, 17, 22, .62);
        color: #f7f0e2; font: inherit; cursor: pointer; text-shadow: 0 1px 1px rgba(0, 0, 0, .5); }
      .dsh-tb-office-secretary:hover:not(:disabled) { background: rgba(48, 37, 30, .85); border-color: rgba(255, 215, 120, .68); }
      .dsh-tb-office-secretary:focus-visible { outline: 2px solid #ffd166; outline-offset: 2px; }
      .dsh-tb-office-secretary:disabled { cursor: default; opacity: .52; }
      .dsh-tb-office-secretary-avatar { position: relative; display: inline-flex; align-items: center; justify-content: center; flex: none;
        width: 34px; height: 34px; overflow: hidden; border-radius: 50%; background: linear-gradient(180deg, #2c3548, #191f2c);
        border: 1px solid rgba(255, 255, 255, .28); }
      .dsh-tb-office-secretary.is-linked .dsh-tb-office-secretary-avatar { border-color: rgba(132, 231, 170, .7);
        box-shadow: 0 0 0 2px rgba(132, 231, 170, .12); }
      .dsh-tb-office-secretary-avatar svg { display: block; width: 100%; height: 100%; }
      .dsh-tb-office-secretary-name { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-size: 11px; line-height: 15px; font-weight: 500; }
      .dsh-tb-office-quickpop { position: fixed; z-index: 1400; width: 332px; max-height: min(560px, calc(100dvh - 16px));
        overflow-y: auto; box-sizing: border-box; padding: 10px; border: 1px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-md); background: var(--dsw-specific-menu); color: var(--dsw-alias-label-primary);
        box-shadow: var(--dsw-elevation-prominent); font-size: 12px; line-height: 18px; }
      .dsh-tb-office-quickpop-head { margin-bottom: 6px; padding: 0 2px; font-size: 12px; line-height: 18px; font-weight: 500; }
      .dsh-tb-office-quickpop-filter { width: 100%; height: 28px; box-sizing: border-box; margin-bottom: 6px; padding: 0 8px;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-sm);
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px;
        line-height: 18px; outline: none; }
      .dsh-tb-office-quickpop-filter:focus { border-color: var(--dsw-alias-state-business-primary); }
      .dsh-tb-office-quickpop-list { display: flex; flex-direction: column; gap: 2px; }
      .dsh-tb-office-quickpop-empty { padding: 14px 4px; text-align: center; color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-office-quickpop-item { display: flex; align-items: flex-start; gap: 8px; width: 100%; box-sizing: border-box; padding: 6px;
        border: 0; border-radius: var(--dsw-radius-sm); background: transparent; color: var(--dsw-alias-label-primary);
        font: inherit; text-align: left; cursor: pointer; }
      .dsh-tb-office-quickpop-item:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-tb-office-quickpop-item:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: -2px; }
      .dsh-tb-office-quickpop-item.is-disabled { cursor: default; opacity: .72; }
      .dsh-tb-office-quickpop-item.is-disabled:hover { background: transparent; }
      .dsh-tb-office-quickpop-dot { flex: none; width: 7px; height: 7px; margin-top: 5px; border-radius: 50%;
        background: var(--dsw-alias-label-tertiary); }
      .dsh-tb-office-quickpop-dot.is-todo { background: var(--dsw-alias-state-warn-primary); }
      .dsh-tb-office-quickpop-dot.is-doing { background: var(--dsw-alias-state-business-primary); }
      .dsh-tb-office-quickpop-dot.is-done { background: var(--dsw-alias-state-success-primary); }
      .dsh-tb-office-quickpop-dot.is-paused { background: var(--dsw-alias-label-tertiary); }
      .dsh-tb-office-quickpop-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
      .dsh-tb-office-quickpop-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
      .dsh-tb-office-quickpop-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 4px;
        color: var(--dsw-alias-label-tertiary); font-size: 11px; line-height: 16px; }
      .dsh-tb-office-quickpop-ws { max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-office-quickpop-tag { display: inline-flex; align-items: center; height: 16px; padding: 0 5px; box-sizing: border-box;
        border-radius: 999px; background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary);
        font-size: 10px; line-height: 14px; white-space: nowrap; }
      .dsh-tb-office-quickpop-tag.is-todo { color: var(--dsw-alias-state-warn-label);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 13%, transparent); }
      .dsh-tb-office-quickpop-tag.is-doing { color: var(--dsw-alias-state-business-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 11%, transparent); }
      .dsh-tb-office-quickpop-tag.is-done { color: var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent); }
      .dsh-tb-office-quickpop-tag.is-paused { color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-office-quickpop-tag.is-pending { color: var(--dsw-alias-state-warn-label);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 18%, transparent); }
      .dsh-tb-office-quickpop-tag.is-running { color: var(--dsw-alias-state-business-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent); }
      .dsh-tb-office-quickpop-tag.is-draft { color: var(--dsw-alias-state-done-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-done-primary) 14%, transparent); }
      .dsh-tb-office-quickpop-tag.is-unread { color: var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent); }
      .dsh-tb-office-quickpop-tag.is-archived { color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-office-worker { transform-box: fill-box; transform-origin: 50% 100%; cursor: default;
        user-select: none; -webkit-user-select: none; }
      .dsh-tb-office-worker.is-draggable { cursor: grab; }
      .dsh-tb-office-worker.is-dragging { opacity: .36; animation-play-state: paused; filter: saturate(.72); }
      .dsh-tb-office-worker.is-walking-away { opacity: 0; pointer-events: none; animation-play-state: paused; }
      .dsh-tb-office-worker.is-idle { animation: dsh-tb-office-idle 2.8s ease-in-out infinite;
        animation-delay: var(--dsh-office-delay, 0ms); }
      .dsh-tb-office-worker.is-doing { animation: dsh-tb-office-bob .9s ease-in-out infinite;
        animation-delay: var(--dsh-office-delay, 0ms); }
      .dsh-tb-office-worker.is-done { animation: dsh-tb-office-happy 2.4s ease-in-out infinite;
        animation-delay: var(--dsh-office-delay, 0ms); }
      .dsh-tb-office-worker.is-paused { animation: dsh-tb-office-sleep 3.4s ease-in-out infinite;
        animation-delay: var(--dsh-office-delay, 0ms); }
      .dsh-tb-office-worker.is-alert { animation: dsh-tb-office-alert .72s steps(2, end) infinite;
        animation-delay: var(--dsh-office-delay, 0ms); }
      .dsh-tb-office-worker.is-spotlight { filter: drop-shadow(0 0 4px rgba(255, 209, 102, .95)); }
      .dsh-tb-office-worker.is-arriving { animation: dsh-tb-office-arrive .38s cubic-bezier(.2, .8, .3, 1); }
      @keyframes dsh-tb-office-arrive {
        0% { opacity: .15; transform: translateY(5px) scale(.9); }
        62% { opacity: 1; transform: translateY(-2px) scale(1.03); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      .dsh-tb-office-compressed.is-spotlight { filter: drop-shadow(0 0 4px rgba(255, 209, 102, .95)); }
      .dsh-tb-office-compressed { cursor: pointer; }
      .dsh-tb-office-compressed:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-tb-office-column.is-expanded { position: relative; min-height: 0; }
      .dsh-tb-office-column-expanded { position: absolute; inset: 0; display: flex; flex-direction: column; min-height: 0; }
      .dsh-tb-office-column-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; overflow-x: hidden; }
      .dsh-tb-office-column-scroll > svg { display: block; width: 100%; height: auto; }
      .dsh-tb-office-column-footer { flex: none; }
      .dsh-tb-office-column-footer > svg { display: block; width: 100%; height: auto; }
      .dsh-tb-office-nameplate.is-walking-away { opacity: 0; }
      .dsh-tb-office-nameplate.is-arriving { animation: dsh-tb-office-nameplate-in .34s ease-out; }
      @keyframes dsh-tb-office-nameplate-in { from { opacity: 0; } to { opacity: 1; } }
      .dsh-tb-office-nameplate-shadow { fill: rgba(24, 18, 28, 0.28); }
      .dsh-tb-office-nameplate-bg { fill: #332a3d; stroke: rgba(255, 220, 160, 0.6); stroke-width: 0.9; }
      .dsh-tb-office-nameplate-text { fill: #ffedc9; font-family: inherit; font-weight: 600; user-select: none; -webkit-user-select: none; }
      .dsh-tb-office-empty { cursor: pointer; }
      .dsh-tb-office-empty-hit { fill: transparent; stroke: transparent; stroke-width: 0.8;
        transition: fill 120ms ease, stroke 120ms ease; }
      .dsh-tb-office-empty-plus { opacity: 0; pointer-events: none; transition: opacity 120ms ease; }
      .dsh-tb-office-empty:hover .dsh-tb-office-empty-hit { fill: rgba(255, 255, 255, 0.12);
        stroke: rgba(255, 255, 255, 0.42); }
      .dsh-tb-office-empty:hover .dsh-tb-office-empty-plus { opacity: 1; }
      .dsh-tb-office-worker, .dsh-tb-office-workstations { cursor: pointer; }
      .dsh-tb-office-arm { transform-box: fill-box; transform-origin: 50% 0%; }
      .dsh-tb-office-worker.is-doing .dsh-tb-office-arm.is-left { animation: dsh-tb-office-type .44s steps(2, end) infinite alternate;
        animation-delay: var(--dsh-office-delay, 0ms); }
      .dsh-tb-office-worker.is-doing .dsh-tb-office-arm.is-right { animation: dsh-tb-office-type .44s steps(2, end) infinite alternate;
        animation-delay: calc(var(--dsh-office-delay, 0ms) - 220ms); }
      .dsh-tb-office-worker.is-alert .dsh-tb-office-arm.is-left { animation: dsh-tb-office-wave .5s ease-in-out infinite alternate;
        animation-delay: var(--dsh-office-delay, 0ms); }
      .dsh-tb-office-worker.is-alert .dsh-tb-office-arm.is-right { animation: dsh-tb-office-wave .5s ease-in-out infinite alternate-reverse;
        animation-delay: var(--dsh-office-delay, 0ms); }
      .dsh-tb-office-bubble { transform-box: fill-box; transform-origin: 50% 100%;
        animation: dsh-tb-office-pop 1.2s steps(2, end) infinite; animation-delay: var(--dsh-office-delay, 0ms); }
      .dsh-tb-office-zzz { animation: dsh-tb-office-float 2.6s ease-in-out infinite;
        animation-delay: var(--dsh-office-delay, 0ms); }
      .dsh-tb-office-hit { pointer-events: all; }
      .dsh-tb-office-screen.is-lit { animation: dsh-tb-office-flicker 2.6s steps(2, end) infinite; }
      .dsh-tb-office-led { animation: dsh-tb-office-blink 1.4s steps(2, end) infinite; }
      .dsh-tb-office-live-dot { animation: dsh-tb-office-pulse 1.8s ease-in-out infinite; }
      .dsh-tb-office-spotlight { position: fixed; z-index: 1400; box-sizing: border-box; width: 276px; padding: 9px 11px;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-specific-menu); box-shadow: var(--dsw-elevation-prominent);
        color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 18px; pointer-events: none;
        animation: dsh-tb-office-spotlight-in 160ms ease-out; }
      .dsh-tb-office-spotlight.is-below::after { top: -6px; bottom: auto; border-top: none;
        border-bottom: 6px solid var(--dsw-specific-menu); }
      .dsh-tb-office-spotlight::after { content: ''; position: absolute; left: var(--dsh-spotlight-tail, 50%); bottom: -6px;
        transform: translateX(-50%); width: 0; height: 0; border-left: 6px solid transparent;
        border-right: 6px solid transparent; border-top: 6px solid var(--dsw-specific-menu); }
      .dsh-tb-office-spotlight-head { display: flex; align-items: center; gap: 6px; margin-bottom: 3px; }
      .dsh-tb-office-spotlight-kicker { color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
      .dsh-tb-office-spotlight-title { margin-bottom: 2px; overflow: hidden; text-overflow: ellipsis;
        white-space: nowrap; font-weight: 500; font-size: 13px; line-height: 19px; }
      .dsh-tb-office-spotlight-meta { color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-office-spotlight-note { margin-top: 3px; color: var(--dsw-alias-label-tertiary); font-size: 11px;
        line-height: 16px; }
      .dsh-tb-office-quote { position: fixed; z-index: 1390; box-sizing: border-box; width: 178px; min-height: 44px;
        display: flex; align-items: center; padding: 6px 10px; border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 11px; background: var(--dsw-specific-menu); color: var(--dsw-alias-label-primary);
        box-shadow: var(--dsw-elevation-prominent); font-size: 11px; line-height: 16px; font-weight: 500;
        pointer-events: none; animation: dsh-tb-office-spotlight-in 160ms ease-out; }
      .dsh-tb-office-quote::after { content: ''; position: absolute; left: var(--dsh-quote-tail, 50%); bottom: -6px;
        transform: translateX(-50%); width: 0; height: 0; border-left: 5px solid transparent;
        border-right: 5px solid transparent; border-top: 6px solid var(--dsw-specific-menu); }
      .dsh-tb-office-drag-ghost { position: fixed; z-index: 1500; left: 0; top: 0; display: flex; flex-direction: column; align-items: center;
        gap: 4px; max-width: min(280px, calc(100vw - 24px)); pointer-events: none; transform-origin: 50% 100%;
        transition: transform 90ms cubic-bezier(.2, .75, .3, 1); will-change: transform; animation: dsh-tb-office-ghost-in 160ms ease-out; }
      @keyframes dsh-tb-office-ghost-in { from { opacity: 0; } to { opacity: 1; } }
      .dsh-tb-office-drag-ghost .dsh-tb-office-drag-ghost-tag { max-width: min(280px, calc(100vw - 24px)); padding: 6px 11px; gap: 8px;
        font-size: 14px; line-height: 21px; border-radius: 9px; }
      .dsh-tb-office-drag-ghost .dsh-tb-office-drag-ghost-tag .dsh-tb-office-target-chip { height: 24px; padding: 0 9px;
        font-size: 13px; line-height: 20px; }
      .dsh-tb-office-drag-ghost .dsh-tb-office-walker-figure { width: 66px; height: 86px;
        filter: drop-shadow(0 8px 10px rgba(0, 0, 0, .35)); }
      .dsh-tb-office-target-chip { flex: none; display: inline-flex; align-items: center; gap: 4px; height: 20px;
        padding: 0 7px; box-sizing: border-box; border-radius: 999px; background: rgba(255, 255, 255, .12);
        font-size: 11px; line-height: 16px; color: #f4efe6; white-space: nowrap; }
      .dsh-tb-office-target-chip::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none; }
      .dsh-tb-office-target-chip.is-todo { color: #ffd166; }
      .dsh-tb-office-target-chip.is-doing { color: #8dccff; }
      .dsh-tb-office-target-chip.is-done { color: #9ce3b0; }
      .dsh-tb-office-target-chip.is-paused { color: #c9b8ef; }
      .dsh-tb-office-walker { position: fixed; z-index: 1500; display: flex; flex-direction: column; align-items: center; gap: 3px;
        pointer-events: none; transform: translate(-50%, -100%); will-change: left, top; }
      .dsh-tb-office-walker-figure { display: block; width: 46px; height: 60px; overflow: visible;
        animation: dsh-tb-office-walk-bob 1.92s ease-in-out infinite; transform-origin: 50% 100%; }
      .dsh-tb-office-walker-leg, .dsh-tb-office-walker-arm { transform-box: fill-box; transform-origin: 50% 0%; }
      .dsh-tb-office-walker-leg.is-left { animation: dsh-tb-office-walk-leg-left 1.92s ease-in-out infinite; }
      .dsh-tb-office-walker-leg.is-right { animation: dsh-tb-office-walk-leg-right 1.92s ease-in-out infinite; }
      .dsh-tb-office-walker-arm.is-left { animation: dsh-tb-office-walk-arm-left 1.92s ease-in-out infinite; }
      .dsh-tb-office-walker-arm.is-right { animation: dsh-tb-office-walk-arm-right 1.92s ease-in-out infinite; }
      .dsh-tb-office-walker-tag { display: inline-flex; align-items: center; gap: 6px; max-width: 220px; padding: 4px 8px;
        box-sizing: border-box; border-radius: 7px; background: #332a3d; border: 1px solid rgba(255, 220, 160, .68);
        box-shadow: 0 8px 22px rgba(0, 0, 0, .38); color: #ffedc9; font-size: 12px; line-height: 18px; font-weight: 500; white-space: nowrap; }
      .dsh-tb-office-walker-tag-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .dsh-tb-office-walker-bubble { position: relative; max-width: 240px; padding: 6px 10px; box-sizing: border-box; border-radius: 11px;
        background: #fff7e6; border: 1px solid rgba(255, 220, 160, .88); color: #3a2f2a;
        box-shadow: 0 8px 20px rgba(0, 0, 0, .32); font-size: 12px; line-height: 17px; font-weight: 500; text-align: center;
        animation: dsh-tb-office-walk-bubble-in 220ms cubic-bezier(.2, .8, .3, 1); }
      .dsh-tb-office-walker-bubble::after { content: ''; position: absolute; left: 50%; bottom: -6px; transform: translateX(-50%);
        width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 6px solid #fff7e6; }
      @keyframes dsh-tb-office-walk-bubble-in {
        0% { opacity: 0; transform: translateY(4px) scale(.9); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      .dsh-tb-office-walk-marker { position: fixed; z-index: 1490; width: 34px; height: 34px; margin: -17px 0 0 -17px; box-sizing: border-box;
        border: 2px solid var(--dsw-alias-state-business-primary); border-radius: 50%; pointer-events: none;
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--dsw-alias-state-business-primary) 18%, transparent);
        animation: dsh-tb-office-walk-marker 1s ease-in-out infinite; }
      @keyframes dsh-tb-office-walk-bob { 0%, 100% { transform: translateY(0) rotate(-1.2deg); } 50% { transform: translateY(-2.5px) rotate(1.2deg); } }
      @keyframes dsh-tb-office-walk-leg-left { 0%, 100% { transform: rotate(16deg); } 50% { transform: rotate(-18deg); } }
      @keyframes dsh-tb-office-walk-leg-right { 0%, 100% { transform: rotate(-16deg); } 50% { transform: rotate(18deg); } }
      @keyframes dsh-tb-office-walk-arm-left { 0%, 100% { transform: rotate(-14deg); } 50% { transform: rotate(16deg); } }
      @keyframes dsh-tb-office-walk-arm-right { 0%, 100% { transform: rotate(14deg); } 50% { transform: rotate(-16deg); } }
      @keyframes dsh-tb-office-walk-marker {
        0%, 100% { transform: scale(.92); opacity: .72; }
        50% { transform: scale(1.08); opacity: 1; }
      }
      @media (prefers-reduced-motion: reduce) {
        .dsh-tb-office-column-label.is-drag-over, .dsh-tb-office-column.is-drag-over, .dsh-tb-office-drag-ghost,
        .dsh-tb-office-walker-figure, .dsh-tb-office-walker-leg, .dsh-tb-office-walker-arm,
        .dsh-tb-office-walk-marker, .dsh-tb-office-walker-bubble, .dsh-tb-office-worker.is-arriving, .dsh-tb-office-nameplate.is-arriving { animation: none; }
        .dsh-tb-office-drag-ghost { transition: none; }
      }
      .dsh-tb-office-notice { display: flex; flex: none; align-items: center; gap: 8px; margin: 0 12px 4px; padding: 6px 10px;
        box-sizing: border-box; border-radius: var(--dsw-radius-md); font-size: 12px; line-height: 18px;
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, var(--dsw-alias-bg-layer-2));
        color: var(--dsw-alias-state-error-primary); }
      .dsh-tb-office-notice-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
      .dsh-tb-office-notice-dismiss { flex: none; height: 24px; padding: 0 8px; box-sizing: border-box; border: 1px solid currentColor;
        border-radius: var(--dsw-radius-sm); background: transparent; color: inherit; font: inherit; cursor: pointer; }
      .dsh-tb-office-notice-dismiss:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-tb-office-notice-dismiss:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
      .dsh-tb-office-tooltip { position: fixed; z-index: 1400; box-sizing: border-box; pointer-events: none; padding: 10px 12px;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
        background: var(--dsw-specific-menu); box-shadow: var(--dsw-elevation-prominent); color: var(--dsw-alias-label-primary);
        font-size: 12px; line-height: 18px; }
      .dsh-tb-office-tooltip-title { margin-bottom: 6px; font-weight: 500; overflow-wrap: anywhere; }
      .dsh-tb-office-tooltip-chips { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 6px; }
      .dsh-tb-office-chip { display: inline-flex; align-items: center; height: 20px; padding: 0 7px; box-sizing: border-box;
        border-radius: 999px; background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary);
        font-size: 11px; line-height: 16px; white-space: nowrap; }
      .dsh-tb-office-chip.is-todo { color: var(--dsw-alias-state-warn-label);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 13%, transparent); }
      .dsh-tb-office-chip.is-doing { color: var(--dsw-alias-state-business-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 11%, transparent); }
      .dsh-tb-office-chip.is-done { color: var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent); }
      .dsh-tb-office-chip.is-paused { color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-office-chip.is-pending { color: var(--dsw-alias-state-warn-label);
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 18%, transparent); }
      .dsh-tb-office-chip.is-running { color: var(--dsw-alias-state-business-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent); }
      .dsh-tb-office-chip.is-draft { color: var(--dsw-alias-state-done-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-done-primary) 14%, transparent); }
      .dsh-tb-office-chip.is-unread { color: var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent); }
      .dsh-tb-office-chip.is-archived { color: var(--dsw-alias-label-tertiary); }
      .dsh-tb-office-tooltip-row { color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
      @keyframes dsh-tb-office-idle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.4px); } }
      @keyframes dsh-tb-office-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-0.8px); } }
      @keyframes dsh-tb-office-happy { 0%, 100% { transform: translateY(0) scaleY(1); } 35% { transform: translateY(-1.8px) scaleY(1.04); }
        55% { transform: translateY(0) scaleY(.97); } }
      @keyframes dsh-tb-office-sleep { 0%, 100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(.6px) scaleY(1.015); } }
      @keyframes dsh-tb-office-alert { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
      @keyframes dsh-tb-office-type { from { transform: translateY(0); } to { transform: translateY(-1.4px); } }
      @keyframes dsh-tb-office-wave { from { transform: translateY(0); } to { transform: translateY(-2px); } }
      @keyframes dsh-tb-office-pop { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.4px); } }
      @keyframes dsh-tb-office-float { 0% { transform: translate(0, 0); opacity: .5; } 40% { opacity: 1; }
        100% { transform: translate(2.5px, -7px); opacity: 0; } }
      @keyframes dsh-tb-office-blink { 0%, 55% { opacity: 1; } 56%, 100% { opacity: .25; } }
      @keyframes dsh-tb-office-flicker { 0%, 70% { opacity: 1; } 71%, 80% { opacity: .55; } 81%, 100% { opacity: 1; } }
      @keyframes dsh-tb-office-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .4; transform: scale(.75); } }
      @keyframes dsh-tb-office-spotlight-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
      @media (prefers-reduced-motion: reduce) {
        .dsh-tb-office-worker, .dsh-tb-office-arm, .dsh-tb-office-bubble, .dsh-tb-office-zzz,
        .dsh-tb-office-screen, .dsh-tb-office-led, .dsh-tb-office-live-dot,
        .dsh-tb-office-spotlight, .dsh-tb-office-quote { animation: none !important; }
        .dsh-tb-office-empty-hit, .dsh-tb-office-empty-plus { transition: none !important; }
      }
      @media (max-width: 1180px) { .dsh-tb-board { grid-template-columns: repeat(4, minmax(260px, 1fr)); } }
      @media (max-width: 767px) { .dsh-tb-content, .dsh-tb-office-page { padding-inline: 20px; }
        .dsh-tb-search-wrap { width: 100%; min-width: 0; } .dsh-tb-tools { width: 100%; }
        .dsh-tb-tool-wrap { flex: 1; min-width: 0; } .dsh-tb-filter { width: 100%; flex: 1; min-width: 0; }
        .dsh-tb-office-head-actions { width: 100%; justify-content: space-between; } }
    `

    function normalizeTasks(data) {
      const tasks = data !== null && typeof data === 'object' && data.tasks !== null
        && typeof data.tasks === 'object' && !Array.isArray(data.tasks) ? data.tasks : {}
      const out = {}
      for (const [sessionId, entry] of Object.entries(tasks)) {
        if (entry === null || typeof entry !== 'object') continue
        const status = entry.status === 'planned' ? 'todo' : entry.status
        if (STATUSES.includes(status)) {
          out[sessionId] = { status, updatedAt: typeof entry.updatedAt === 'number' ? entry.updatedAt : 0 }
        }
      }
      return out
    }

    function normalizeHidden(data) {
      const hidden = data !== null && typeof data === 'object' && data.hidden !== null
        && typeof data.hidden === 'object' && !Array.isArray(data.hidden) ? data.hidden : {}
      const out = {}
      for (const [sessionId, entry] of Object.entries(hidden)) {
        if (entry === true) out[sessionId] = true
      }
      return out
    }

    function normalizePins(data) {
      const pins = data !== null && typeof data === 'object' && data.pins !== null
        && typeof data.pins === 'object' && !Array.isArray(data.pins) ? data.pins : {}
      const out = {}
      for (const [sessionId, pinned] of Object.entries(pins)) {
        if (pinned === true) out[sessionId] = true
      }
      return out
    }

    function MenuItemIcon({ kind, size = 14 }) {
      const common = {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      }
      if (kind === 'pin') {
        return h('svg', common,
          h('path', { d: 'M9 4h6l-1 6 3 3H7l3-3z' }),
          h('path', { d: 'M12 13v7' }))
      }
      if (kind === 'rename') {
        return h('svg', common,
          h('path', { d: 'M4 20h4L19 9l-4-4L4 16z' }),
          h('path', { d: 'M13.5 6.5l4 4' }))
      }
      if (kind === 'open') {
        return h('svg', common,
          h('path', { d: 'M13 5h6v6' }),
          h('path', { d: 'M19 5l-8 8' }),
          h('path', { d: 'M11 7H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-5' }))
      }
      if (kind === 'unread') {
        return h('svg', common, h('circle', { cx: 12, cy: 12, r: 4, fill: 'currentColor', stroke: 'none' }))
      }
      if (kind === 'folder') {
        return h('svg', common, h('path', { d: 'M3.5 7.5A1.5 1.5 0 0 1 5 6h4.6l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 19 18H5a1.5 1.5 0 0 1-1.5-1.5z' }))
      }
      if (kind === 'search') {
        return h('svg', common, h('circle', { cx: 11, cy: 11, r: 6 }), h('path', { d: 'M16 16l4 4' }))
      }
      if (kind === 'clock') {
        return h('svg', common, h('circle', { cx: 12, cy: 12, r: 8 }), h('path', { d: 'M12 7v5l3 2' }))
      }
      if (kind === 'archive') {
        return h('svg', common,
          h('path', { d: 'M4 7h16v3H4z' }),
          h('path', { d: 'M6 10v9h12v-9' }),
          h('path', { d: 'M10 14h4' }))
      }
      if (kind === 'unarchive') {
        return h('svg', common,
          h('path', { d: 'M4 7h16v3H4z' }),
          h('path', { d: 'M6 10v9h12v-9' }),
          h('path', { d: 'M12 15v-4' }),
          h('path', { d: 'M10 13l2-2 2 2' }))
      }
      if (kind === 'inbox') {
        return h('svg', common,
          h('path', { d: 'M4 13l2.5-7h11L20 13v5H4z' }),
          h('path', { d: 'M4 13h5l1 2h4l1-2h5' }))
      }
      if (kind === 'todo') {
        return h('svg', common, h('path', { d: 'M5 7h14' }), h('path', { d: 'M5 12h14' }), h('path', { d: 'M5 17h9' }))
      }
      if (kind === 'doing') {
        return h('svg', common, h('circle', { cx: 12, cy: 12, r: 8 }), h('path', { d: 'M10 8l6 4-6 4z' }))
      }
      if (kind === 'done') {
        return h('svg', common, h('circle', { cx: 12, cy: 12, r: 8 }), h('path', { d: 'M8.5 12.5l2.2 2.2 4.8-5.4' }))
      }
      if (kind === 'paused') {
        return h('svg', common, h('circle', { cx: 12, cy: 12, r: 8 }), h('path', { d: 'M10 9v6' }), h('path', { d: 'M14 9v6' }))
      }
      if (kind === 'input') {
        return h('svg', common,
          h('path', { d: 'M4 7h16' }),
          h('path', { d: 'M4 12h9' }),
          h('path', { d: 'M4 17h6' }),
          h('path', { d: 'M17 14v7' }),
          h('path', { d: 'M13.5 17.5h7' }))
      }
      if (kind === 'delete') {
        return h('svg', common,
          h('path', { d: 'M4 7h16' }),
          h('path', { d: 'M9 7V5h6v2' }),
          h('path', { d: 'M6 7l1 13h10l1-13' }),
          h('path', { d: 'M10 11v6' }),
          h('path', { d: 'M14 11v6' }))
      }
      if (kind === 'batch') {
        return h('svg', common,
          h('path', { d: 'M4 6h16' }),
          h('path', { d: 'M4 12h16' }),
          h('path', { d: 'M4 18h10' }))
      }
      if (kind === 'plus') {
        return h('svg', common, h('path', { d: 'M12 5v14' }), h('path', { d: 'M5 12h14' }))
      }
      if (kind === 'file') {
        return h('svg', common,
          h('path', { d: 'M6 3h8l4 4v14H6z' }),
          h('path', { d: 'M14 3v4h4' }))
      }
      if (kind === 'check') {
        return h('svg', common, h('path', { d: 'M5 12.5l4.5 4.5L19 7' }))
      }
      if (kind === 'chevronDown') {
        return h('svg', common, h('path', { d: 'M6 9l6 6 6-6' }))
      }
      if (kind === 'chevronRight') {
        return h('svg', common, h('path', { d: 'M9 6l6 6-6 6' }))
      }
      return h('svg', common,
        h('rect', { x: 9, y: 9, width: 10, height: 10, rx: 1.5 }),
        h('path', { d: 'M5 15V5h10v4' }))
    }

    function readDraftFlags(sessionIds) {
      const flags = {}
      if (typeof localStorage === 'undefined' || !Array.isArray(sessionIds)) return flags
      for (const sessionId of sessionIds) {
        try {
          const raw = localStorage.getItem(`dsh.conversation.${sessionId}`)
          if (raw === null) continue
          const stored = JSON.parse(raw)
          const draft = stored !== null && typeof stored === 'object' ? stored.draft : undefined
          let active = false
          if (typeof draft === 'string') {
            active = draft.trim().length > 0
          } else if (draft !== null && typeof draft === 'object') {
            active = (typeof draft.text === 'string' && draft.text.trim().length > 0)
              || (Array.isArray(draft.references) && draft.references.length > 0)
              || (Array.isArray(draft.quotes) && draft.quotes.length > 0)
          }
          if (active) flags[sessionId] = true
        } catch {
          // Ignore an unreadable per-session draft record.
        }
      }
      return flags
    }

    function readDraftText(sessionId) {
      if (typeof localStorage === 'undefined') return ''
      try {
        const raw = localStorage.getItem(`dsh.conversation.${sessionId}`)
        if (raw === null) return ''
        const stored = JSON.parse(raw)
        const draft = stored !== null && typeof stored === 'object' ? stored.draft : undefined
        if (typeof draft === 'string') return draft
        if (draft !== null && typeof draft === 'object' && typeof draft.text === 'string') return draft.text
      } catch {
        // An unreadable draft is treated as empty.
      }
      return ''
    }

    function writeDraftTextToStorage(sessionId, text) {
      if (typeof localStorage === 'undefined') return
      try {
        const key = `dsh.conversation.${sessionId}`
        const raw = localStorage.getItem(key)
        let stored = {}
        if (raw !== null) {
          const parsed = JSON.parse(raw)
          if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) stored = parsed
        }
        stored.draft = text
        localStorage.setItem(key, JSON.stringify(stored))
      } catch {
        // Persisting a temporary draft is best-effort when browser storage is unavailable.
      }
    }

    const CONTINUE_HISTORY_LIMIT = 50
    const CONTINUE_HISTORY_KEY_PREFIX = 'dsh.task-board.continue-history.'

    function mergeContinueHistory(...lists) {
      const out = []
      const seen = new Set()
      for (const list of lists) {
        if (!Array.isArray(list)) continue
        for (const item of list) {
          if (typeof item !== 'string' || item.trim() === '' || seen.has(item)) continue
          seen.add(item)
          out.push(item)
          if (out.length >= CONTINUE_HISTORY_LIMIT) return out
        }
      }
      return out
    }

    function sameContinueHistory(left, right) {
      return left.length === right.length && left.every((item, index) => item === right[index])
    }

    function mergeContinueHistorySources(local, server) {
      const serverSet = new Set(server)
      return mergeContinueHistory(local.filter(item => !serverSet.has(item)), server)
    }

    function readContinueHistory(sessionId) {
      if (typeof localStorage === 'undefined' || typeof sessionId !== 'string' || sessionId === '') return []
      try {
        const raw = localStorage.getItem(`${CONTINUE_HISTORY_KEY_PREFIX}${sessionId}`)
        if (raw === null) return []
        return mergeContinueHistory(JSON.parse(raw))
      } catch {
        return []
      }
    }

    function writeContinueHistory(sessionId, history) {
      if (typeof localStorage === 'undefined' || typeof sessionId !== 'string' || sessionId === '') return
      try {
        const key = `${CONTINUE_HISTORY_KEY_PREFIX}${sessionId}`
        if (history.length === 0) localStorage.removeItem(key)
        else localStorage.setItem(key, JSON.stringify(history.slice(0, CONTINUE_HISTORY_LIMIT)))
      } catch {
        // Input history is best-effort when browser storage is unavailable.
      }
    }

    function waitForDraftUploads(conversation, ids) {
      if (conversation?.fileUploads === undefined) return Promise.resolve()
      const unique = [...new Set(ids)]
      const isReady = (uploads, id) => uploads[id] === undefined || uploads[id].status === 'ready'
      const errorOf = (uploads) => {
        for (const id of unique) {
          const upload = uploads[id]
          if (upload?.status === 'error') return upload
        }
        return null
      }
      const initial = conversation.fileUploads.getSnapshot()
      const initialError = errorOf(initial)
      if (initialError !== null) return Promise.reject(new Error(initialError.reason ?? initialError.message ?? 'upload failed'))
      if (unique.every(id => isReady(initial, id))) return Promise.resolve()
      return new Promise((resolve, reject) => {
        let settled = false
        let off = null
        const check = () => {
          if (settled) return
          const uploads = conversation.fileUploads.getSnapshot()
          const error = errorOf(uploads)
          if (error !== null) {
            settled = true
            if (off !== null) off()
            reject(new Error(error.reason ?? error.message ?? 'upload failed'))
            return
          }
          if (unique.every(id => isReady(uploads, id))) {
            settled = true
            if (off !== null) off()
            resolve()
          }
        }
        off = conversation.fileUploads.subscribe(check)
        check()
      })
    }

    function submitShellAndWait(shell, mode) {
      return new Promise((resolve) => {
        let settled = false
        let started = false
        let off = null
        const initialPhase = shell.state.getSnapshot().phase
        const finish = (ok) => {
          if (settled) return
          settled = true
          if (off !== null) off()
          resolve({ ok })
        }
        const check = () => {
          if (settled) return
          const snapshot = shell.state.getSnapshot()
          if (!started) {
            if (snapshot.phase !== 'plain' && snapshot.phase !== 'claimed') started = true
            else return
          }
          if (snapshot.phase === 'plain' || snapshot.phase === 'claimed') {
            finish(snapshot.draft === '' && (snapshot.attachmentIds?.length ?? 0) === 0)
          }
        }
        off = shell.state.subscribe(check)
        shell.submit(mode, 'click')
        check()
        if (!settled && !started) {
          const after = shell.state.getSnapshot()
          if (after.phase === initialPhase) finish(false)
        }
      })
    }

    function pendingTextOf(pending, t) {
      if (pending === null || typeof pending !== 'object') return t('pending.generic')
      if (pending.kind === 'approval') return t('pending.approval')
      if (pending.kind === 'plan-review') return t('pending.planReview')
      if (pending.kind === 'question') {
        if (Array.isArray(pending.questions) && pending.questions.some(question => question?.intent?.kind === 'approval')) {
          return t('pending.approval')
        }
        return t('pending.question')
      }
      return t('pending.generic')
    }

    function quickLabelOf(pending, t) {
      if (pending === null || typeof pending !== 'object') return null
      if (pending.kind === 'approval') return t('quick.approval')
      if (pending.kind === 'plan-review') return t('quick.planReview')
      if (pending.kind === 'question' && Array.isArray(pending.questions)) {
        if (pending.questions.some(question => question?.intent?.kind === 'approval')) return t('quick.approval')
        return t('quick.question')
      }
      return null
    }

    function approvalQuestionOf(pending) {
      if (pending === null || typeof pending !== 'object' || pending.kind !== 'question') return null
      const questions = Array.isArray(pending.questions) ? pending.questions : []
      if (questions.length !== 1) return null
      const question = questions[0]
      if (question === null || typeof question !== 'object' || question.intent?.kind !== 'approval') return null
      return question
    }

    function jsonValueAt(text, start) {
      const open = text[start]
      if (open !== '{' && open !== '[') return null
      const stack = []
      let inString = false
      let escaped = false
      for (let index = start; index < text.length; index += 1) {
        const character = text[index]
        if (inString) {
          if (escaped) escaped = false
          else if (character === '\\') escaped = true
          else if (character === '"') inString = false
          continue
        }
        if (character === '"') {
          inString = true
          continue
        }
        if (character === '{' || character === '[') {
          stack.push(character)
          continue
        }
        if (character === '}' || character === ']') {
          const expected = character === '}' ? '{' : '['
          if (stack.length === 0 || stack[stack.length - 1] !== expected) return null
          stack.pop()
          if (stack.length === 0) {
            const candidate = text.slice(start, index + 1)
            try {
              const parsed = JSON.parse(candidate)
              return { end: index + 1, pretty: JSON.stringify(parsed, null, 2) }
            } catch {
              return null
            }
          }
        }
      }
      return null
    }

    function contentSegments(text) {
      const value = String(text)
      const segments = []
      let index = 0
      let proseStart = 0
      const pushProse = (end) => {
        const piece = value.slice(proseStart, end)
        if (piece.trim().length > 0) segments.push({ type: 'text', value: piece.trim() })
      }
      while (index < value.length) {
        if (value.startsWith('```', index)) {
          const lineEnd = value.indexOf('\n', index + 3)
          const close = value.indexOf('```', lineEnd === -1 ? index + 3 : lineEnd + 1)
          if (close !== -1) {
            pushProse(index)
            const contentStart = lineEnd === -1 ? index + 3 : lineEnd + 1
            segments.push({ type: 'code', value: value.slice(contentStart, close).replace(/\n$/u, '') })
            index = close + 3
            proseStart = index
            continue
          }
        }
        const character = value[index]
        if (character === '{' || character === '[') {
          const candidate = jsonValueAt(value, index)
          if (candidate !== null) {
            pushProse(index)
            segments.push({ type: 'json', value: candidate.pretty })
            index = candidate.end
            proseStart = index
            continue
          }
        }
        index += 1
      }
      const tail = value.slice(proseStart)
      if (tail.trim().length > 0) segments.push({ type: 'text', value: tail.trim() })
      return segments.length > 0 ? segments : [{ type: 'text', value: value.trim() }]
    }

    function formatDuration(ms, t) {
      const total = Math.max(0, Math.floor(ms / 1000))
      const hours = Math.floor(total / 3600)
      const minutes = Math.floor(total / 60) % 60
      const seconds = total % 60
      const parts = []
      if (hours > 0) parts.push(t('duration.hours', { count: hours }))
      if (total >= 60) parts.push(t('duration.minutes', { count: minutes }))
      parts.push(t('duration.seconds', { count: seconds }))
      return parts.join(' ')
    }

    function relativeTime(value, now, t, completed = false) {
      const elapsed = Math.max(0, now - value)
      const seconds = Math.floor(elapsed / 1000)
      if (seconds < 1) return t(completed ? 'time.completedJustNow' : 'time.justNow')
      if (seconds < 60) return t(completed ? 'time.completedSeconds' : 'time.seconds', { count: seconds })
      const minutes = Math.floor(seconds / 60)
      if (minutes < 60) return t(completed ? 'time.completedMinutes' : 'time.minutes', { count: minutes })
      const hours = Math.floor(minutes / 60)
      if (hours < 24) return t(completed ? 'time.completedHours' : 'time.hours', { count: hours })
      const days = Math.floor(hours / 24)
      if (days < 30) return t(completed ? 'time.completedDays' : 'time.days', { count: days })
      const date = new Date(value).toLocaleDateString()
      return completed ? t('time.completedDate', { date }) : date
    }

    function renderInlineMarkdown(text) {
      const parts = []
      const pattern = /(\*\*[^*]+\*\*|`[^`]+`)/g
      let last = 0
      let match
      while ((match = pattern.exec(text)) !== null) {
        if (match.index > last) parts.push(text.slice(last, match.index))
        const token = match[0]
        if (token.startsWith('**') && token.endsWith('**')) {
          parts.push(h('strong', { key: `b-${String(parts.length)}` }, token.slice(2, -2)))
        } else {
          parts.push(h('code', { key: `c-${String(parts.length)}`, className: 'dsh-tb-md-inline-code' }, token.slice(1, -1)))
        }
        last = pattern.lastIndex
      }
      if (last < text.length) parts.push(text.slice(last))
      return parts
    }

    function renderOutputMarkdown(text) {
      const lines = String(text).replace(/\r\n/gu, '\n').split('\n')
      const blocks = []
      let index = 0
      let key = 0
      const isTableSeparator = value => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/u.test(value)
      const splitRow = row => row.trim().replace(/^\|/u, '').replace(/\|$/u, '').split('|').map(cell => cell.trim())
      while (index < lines.length) {
        const line = lines[index]
        if (line.trim() === '') {
          index += 1
          continue
        }
        if (line.trim().startsWith('```')) {
          index += 1
          const code = []
          while (index < lines.length && !lines[index].trim().startsWith('```')) {
            code.push(lines[index])
            index += 1
          }
          if (index < lines.length) index += 1
          blocks.push(h('pre', { key: String(key), className: 'dsh-tb-md-code' }, code.join('\n')))
          key += 1
          continue
        }
        if (line.includes('|') && lines[index + 1] !== undefined && isTableSeparator(lines[index + 1])) {
          const header = splitRow(line)
          index += 2
          const rows = []
          while (index < lines.length && lines[index].trim() !== '' && lines[index].includes('|')) {
            rows.push(splitRow(lines[index]))
            index += 1
          }
          blocks.push(h('div', { key: String(key), className: 'dsh-tb-md-table-wrap' },
            h('table', { className: 'dsh-tb-md-table' },
              h('thead', null, h('tr', null, header.map((cell, cellIndex) => h('th', { key: String(cellIndex) }, renderInlineMarkdown(cell))))),
              h('tbody', null, rows.map((row, rowIndex) => h('tr', { key: String(rowIndex) },
                row.map((cell, cellIndex) => h('td', { key: String(cellIndex) }, renderInlineMarkdown(cell)))))))))
          key += 1
          continue
        }
        const heading = /^(#{1,4})\s+(.*)$/u.exec(line)
        if (heading !== null) {
          blocks.push(h('div', { key: String(key), className: `dsh-tb-md-heading is-${heading[1].length}` },
            renderInlineMarkdown(heading[2])))
          index += 1
          key += 1
          continue
        }
        if (/^\s*[-*]\s+/u.test(line)) {
          const items = []
          while (index < lines.length && /^\s*[-*]\s+/u.test(lines[index])) {
            items.push(lines[index].replace(/^\s*[-*]\s+/u, ''))
            index += 1
          }
          blocks.push(h('ul', { key: String(key), className: 'dsh-tb-md-list' },
            items.map((item, itemIndex) => h('li', { key: String(itemIndex) }, renderInlineMarkdown(item)))))
          key += 1
          continue
        }
        const paragraph = []
        while (index < lines.length && lines[index].trim() !== ''
          && !lines[index].trim().startsWith('```')
          && !/^(#{1,4})\s+/u.test(lines[index])
          && !/^\s*[-*]\s+/u.test(lines[index])
          && !(lines[index].includes('|') && lines[index + 1] !== undefined && isTableSeparator(lines[index + 1]))) {
          paragraph.push(lines[index])
          index += 1
        }
        if (paragraph.length === 0) {
          paragraph.push(lines[index])
          index += 1
        }
        blocks.push(h('p', { key: String(key), className: 'dsh-tb-md-paragraph' }, renderInlineMarkdown(paragraph.join('\n'))))
        key += 1
      }
      return blocks
    }

    const MODEL_MENU_OFF_HIDDEN_PROVIDERS = new Set(['deepseek-account', 'deepseek-official'])

    function orderModelProviderGroups(groups) {
      const rank = (id) => id === 'deepseek-account' ? 0 : id === 'deepseek-official' ? 1 : 2
      return groups.slice().sort((left, right) => rank(left?.id) - rank(right?.id))
    }

    function TaskBoardContinueModelPicker(props) {
      const { sessionId, modelDirectories, available, tModel, menuControlRef } = props
      const [directory, setDirectory] = React.useState(null)
      React.useEffect(() => {
        setDirectory(null)
        if (available !== true || modelDirectories === null || modelDirectories === undefined
          || typeof modelDirectories.directoryFor !== 'function') return undefined
        let cancelled = false
        let timer = null
        let attempts = 0
        const resolve = () => {
          try {
            const next = modelDirectories.directoryFor(sessionId)
            if (next === null || next === undefined || next.store === null || next.store === undefined) return false
            if (typeof next.store.getSnapshot !== 'function' || typeof next.store.subscribe !== 'function') return false
            if (!cancelled) setDirectory(next)
            return true
          } catch {
            return false
          }
        }
        if (!resolve()) {
          timer = setInterval(() => {
            attempts += 1
            if (resolve() || attempts >= 20) {
              if (timer !== null) clearInterval(timer)
              timer = null
            }
          }, 150)
        }
        return () => {
          cancelled = true
          if (timer !== null) clearInterval(timer)
        }
      }, [available, modelDirectories, sessionId])
      if (directory === null) return null
      return h(TaskBoardModelPickerControl, { ...props, directory })
    }

    function TaskBoardModelPickerControl(props) {
      const {
        directory, disabled = false, blocked = false, tModel, menuControlRef,
      } = props
      const store = directory.store
      const state = React.useSyncExternalStore(
        listener => store.subscribe(listener),
        () => store.getSnapshot(),
        () => store.getSnapshot(),
      )
      const id = React.useId()
      const menuId = `${id}-model-menu`
      const [open, setOpen] = React.useState(false)
      const [pane, setPane] = React.useState('root')
      const [query, setQuery] = React.useState('')
      const [selecting, setSelecting] = React.useState(false)
      const [localError, setLocalError] = React.useState(null)
      const [menuPosition, setMenuPosition] = React.useState(null)
      const rootRef = React.useRef(null)
      const triggerRef = React.useRef(null)
      const menuRef = React.useRef(null)
      const searchRef = React.useRef(null)
      const openRef = React.useRef(false)
      const lastActionRef = React.useRef('load')
      const rootFocusRef = React.useRef(null)
      const escapeRef = React.useRef(null)
      const dismissRef = React.useRef(null)

      const groupsSource = Array.isArray(state?.groups) ? state.groups : []
      const failures = Array.isArray(state?.failures) ? state.failures : []
      const groups = orderModelProviderGroups(groupsSource)
      const providerNameOf = (group) => group.id === 'deepseek-account' ? tModel('provider.account') : (group.name || group.id)
      const choices = []
      for (const group of groups) {
        for (const model of Array.isArray(group.models) ? group.models : []) choices.push({ group, model })
      }
      const current = state?.current ?? null
      const currentChoice = current === null
        ? undefined
        : choices.find(choice => choice.group.id === current.provider && choice.model.id === current.model)
      const reasoning = currentChoice?.model?.reasoning
      const effortLevels = reasoning !== undefined && Array.isArray(reasoning.efforts) ? reasoning.efforts : []
      const effectiveEffort = current?.reasoningEffort ?? reasoning?.defaultEffort
      const effortLabel = currentChoice === undefined
        ? undefined
        : reasoning === undefined
          ? state?.retainedEffort
          : effectiveEffort === undefined
            ? tModel('effort.providerDefault')
            : (effortLevels.find(level => level.id === effectiveEffort)?.name ?? effectiveEffort)
      const waiting = currentChoice === undefined && (state?.status === 'loading' || state?.status === 'idle')
      const modelLabel = waiting ? tModel('trigger.loading') : (currentChoice?.model?.name ?? tModel('trigger.fallback'))
      const triggerLabel = effortLabel === undefined ? modelLabel : `${modelLabel} ${effortLabel}`
      const triggerAria = waiting
        ? tModel('trigger.loading')
        : currentChoice === undefined
          ? tModel('trigger.selectAria')
          : effortLabel === undefined
            ? tModel('trigger.aria', { model: modelLabel })
            : tModel('trigger.ariaEffort', { model: modelLabel, effort: effortLabel })
      const busy = selecting || (state?.pending !== null && state?.pending !== undefined) || state?.status === 'selecting'
      const pendingSelection = state?.pending ?? null
      const hidesOff = currentChoice !== undefined && currentChoice.group !== undefined
        && MODEL_MENU_OFF_HIDDEN_PROVIDERS.has(currentChoice.group.id)
      const effortChoices = reasoning === undefined
        ? []
        : [
          ...reasoning.defaultEffort === undefined
            ? [{ key: 'provider-default', effort: undefined, label: tModel('effort.providerDefault') }]
            : [],
          ...effortLevels
            .filter(level => !hidesOff || level.id !== 'off' || level.id === reasoning.defaultEffort)
            .map(level => ({ key: `effort:${level.id}`, effort: level.id, label: level.name ?? level.id })),
        ]
      const totalModels = choices.length
      const showSearch = totalModels > 4
      const trimmedQuery = query.trim()
      const compactNeedle = trimmedQuery.toLowerCase().replace(/\s+/g, '')
      const matchesNeedle = (text) => {
        if (compactNeedle === '') return true
        const compactText = String(text ?? '').toLowerCase().replace(/\s+/g, '')
        let matched = 0
        for (let index = 0; index < compactText.length && matched < compactNeedle.length; index += 1) {
          if (compactText[index] === compactNeedle[matched]) matched += 1
        }
        return matched === compactNeedle.length
      }
      const modelMatches = (model) => {
        if (compactNeedle === '') return true
        if (matchesNeedle(model?.name) || matchesNeedle(model?.id)) return true
        return String(model?.description ?? '').toLowerCase().includes(trimmedQuery.toLowerCase())
      }
      const filteredGroups = groups
        .map(group => ({
          ...group,
          models: (Array.isArray(group.models) ? group.models : []).filter(model => !showSearch || modelMatches(model)),
        }))
        .filter(group => group.models.length > 0)
      const loading = state?.status === 'loading' || state?.status === 'idle'
      const errorMessage = localError !== null ? localError : (state?.error ?? null)
      const errorFromLoad = lastActionRef.current !== 'select'
      const errorText = errorMessage === null || errorMessage === undefined || errorMessage === ''
        ? null
        : String(errorMessage).includes('session/writer-held')
          ? tModel('error.sessionInUse')
          : tModel('error.action', { message: String(errorMessage) })
      const emptyModelMessage = state?.status === 'ready' && filteredGroups.length === 0
        ? tModel(choices.length === 0 ? 'empty.models' : 'search.empty')
        : null
      const triggerDisabled = disabled === true || busy

      const focusPaneTarget = () => {
        const menu = menuRef.current
        if (menu === null) return
        if (pane === 'model' && showSearch && searchRef.current !== null) {
          searchRef.current.focus()
          return
        }
        let target = null
        if (pane === 'root') {
          const which = rootFocusRef.current === 'effort' ? 'effort' : 'model'
          target = menu.querySelector(`[data-model-root-row="${which}"]:not([disabled])`)
        } else if (pane === 'model') {
          target = menu.querySelector('[data-model-row][aria-checked="true"]:not([disabled])')
        } else if (pane === 'effort') {
          target = menu.querySelector('[data-model-effort-row][aria-checked="true"]:not([disabled])')
        }
        if (!(target instanceof HTMLElement)) {
          const fallback = pane === 'model' ? '[data-model-row]:not([disabled])'
            : pane === 'effort' ? '[data-model-effort-row]:not([disabled])'
              : '[data-model-root-row]:not([disabled])'
          target = menu.querySelector(fallback)
        }
        if (target instanceof HTMLElement) {
          target.focus()
          target.scrollIntoView?.({ block: 'nearest' })
        } else {
          menu.focus()
        }
      }

      const reload = () => {
        lastActionRef.current = 'load'
        setLocalError(null)
        try {
          const result = directory.load()
          if (result !== null && result !== undefined && typeof result.catch === 'function') result.catch(() => {})
        } catch (error) {
          setLocalError(error instanceof Error ? error.message : String(error))
        }
      }

      const dismissMenu = (focusTrigger) => {
        openRef.current = false
        setOpen(false)
        setPane('root')
        setQuery('')
        setLocalError(null)
        if (focusTrigger === true) {
          window.setTimeout(() => {
            if (triggerRef.current !== null && triggerRef.current.isConnected) triggerRef.current.focus()
          }, 0)
        }
      }

      const openMenu = () => {
        if (disabled === true || busy || openRef.current) return
        const trigger = triggerRef.current
        if (trigger !== null) {
          const rect = trigger.getBoundingClientRect()
          const viewportWidth = window.innerWidth
          const viewportHeight = window.innerHeight
          const left = Math.max(8, Math.min(rect.left, viewportWidth - 320 - 12))
          const bottom = Math.max(8, Math.round(viewportHeight - rect.top + 8))
          const maxHeight = Math.max(120, Math.min(380, Math.round(rect.top - 16)))
          setMenuPosition({ left: Math.round(left), bottom, maxHeight })
        } else {
          setMenuPosition(null)
        }
        rootFocusRef.current = null
        setPane('root')
        setQuery('')
        setLocalError(null)
        openRef.current = true
        setOpen(true)
        lastActionRef.current = 'load'
        try {
          const result = directory.load()
          if (result !== null && result !== undefined && typeof result.catch === 'function') result.catch(() => {})
        } catch (error) {
          setLocalError(error instanceof Error ? error.message : String(error))
        }
      }

      const drill = (nextPane) => {
        rootFocusRef.current = null
        setQuery('')
        setLocalError(null)
        setPane(nextPane)
      }

      const goBack = (fromPane) => {
        rootFocusRef.current = fromPane === 'effort' ? 'effort' : 'model'
        setQuery('')
        setLocalError(null)
        setPane('root')
      }

      const handleEscape = () => {
        if (!openRef.current) return
        if (pane === 'model' && query !== '') {
          setQuery('')
          window.setTimeout(() => { searchRef.current?.focus() }, 0)
          return
        }
        if (pane !== 'root') {
          goBack(pane)
          return
        }
        dismissMenu(true)
      }

      const submitSelection = async (selection) => {
        if (busy || disabled === true) return
        lastActionRef.current = 'select'
        setLocalError(null)
        setSelecting(true)
        try {
          const result = await directory.select(selection)
          if (result !== null && result !== undefined && result.ok === true) dismissMenu(true)
        } catch (error) {
          setLocalError(error instanceof Error ? error.message : String(error))
        } finally {
          setSelecting(false)
        }
      }

      const selectModel = (group, model) => {
        if (busy || disabled === true) return
        if (current !== null && current.provider === group.id && current.model === model.id) {
          dismissMenu(true)
          return
        }
        const effort = model?.reasoning?.defaultEffort
        void submitSelection({
          provider: group.id,
          model: model.id,
          ...(effort === undefined ? {} : { reasoningEffort: effort }),
        })
      }

      const selectEffort = (effort) => {
        if (busy || disabled === true || current === null) return
        if (effectiveEffort === effort) {
          dismissMenu(true)
          return
        }
        void submitSelection({
          provider: current.provider,
          model: current.model,
          ...(effort === undefined ? {} : { reasoningEffort: effort }),
        })
      }

      const onMenuKeyDown = (event) => {
        if (event.nativeEvent?.isComposing === true) return
        const key = event.key
        if (key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          handleEscape()
          return
        }
        if (key === 'Tab') {
          event.preventDefault()
          event.stopPropagation()
          dismissMenu(true)
          return
        }
        if (key === 'Enter' && pane === 'model' && event.target === searchRef.current) {
          const rows = Array.from(menuRef.current?.querySelectorAll('[data-model-row]:not([disabled])') ?? [])
          if (rows.length > 0) {
            event.preventDefault()
            const checked = rows.find(row => row.getAttribute('aria-checked') === 'true')
            ;(checked ?? rows[0]).click()
          }
          return
        }
        if (key !== 'ArrowUp' && key !== 'ArrowDown') return
        const selector = pane === 'root'
          ? '[data-model-root-row]:not([disabled])'
          : pane === 'model'
            ? '[data-model-row]:not([disabled])'
            : '[data-model-effort-row]:not([disabled])'
        const rows = Array.from(menuRef.current?.querySelectorAll(selector) ?? [])
        if (rows.length === 0) return
        event.preventDefault()
        const activeIndex = rows.indexOf(document.activeElement)
        let target
        if (activeIndex === -1) {
          const checkedIndex = rows.findIndex(row => row.getAttribute('aria-checked') === 'true')
          if (key === 'ArrowDown') target = rows[checkedIndex >= 0 ? checkedIndex : 0]
          else target = rows[checkedIndex >= 0 ? checkedIndex : rows.length - 1]
        } else {
          const offset = key === 'ArrowDown' ? 1 : -1
          target = rows[(activeIndex + offset + rows.length) % rows.length]
        }
        if (target instanceof HTMLElement) {
          target.focus()
          target.scrollIntoView?.({ block: 'nearest' })
        }
      }

      const onTriggerKeyDown = (event) => {
        if (event.nativeEvent?.isComposing === true) return
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
        event.preventDefault()
        if (openRef.current) focusPaneTarget()
        else openMenu()
      }

      escapeRef.current = handleEscape
      dismissRef.current = dismissMenu

      React.useEffect(() => {
        lastActionRef.current = 'load'
        try {
          const result = directory.load()
          if (result !== null && result !== undefined && typeof result.catch === 'function') result.catch(() => {})
        } catch (error) {
          setLocalError(error instanceof Error ? error.message : String(error))
        }
      }, [directory])

      React.useEffect(() => {
        if (menuControlRef === null || menuControlRef === undefined) return undefined
        const controller = {
          isOpen: () => openRef.current,
          escape: () => { if (typeof escapeRef.current === 'function') escapeRef.current() },
          dismiss: (focusTrigger) => { if (typeof dismissRef.current === 'function') dismissRef.current(focusTrigger === true) },
        }
        menuControlRef.current = controller
        return () => {
          if (menuControlRef.current === controller) menuControlRef.current = null
        }
      }, [menuControlRef])

      React.useEffect(() => {
        if (!open) return undefined
        const closeOnPointerDown = (event) => {
          const target = event.target
          if (target instanceof Element && target.matches('[data-task-board-modal]')) return
          if (target instanceof Node) {
            if (rootRef.current?.contains(target) === true) return
            if (menuRef.current?.contains(target) === true) return
          }
          dismissMenu(false)
        }
        const closeOnScroll = (event) => {
          if (event.target instanceof Node && menuRef.current?.contains(event.target) === true) return
          dismissMenu(false)
        }
        const closeOnResize = () => { dismissMenu(false) }
        document.addEventListener('pointerdown', closeOnPointerDown, true)
        document.addEventListener('scroll', closeOnScroll, true)
        window.addEventListener('resize', closeOnResize)
        return () => {
          document.removeEventListener('pointerdown', closeOnPointerDown, true)
          document.removeEventListener('scroll', closeOnScroll, true)
          window.removeEventListener('resize', closeOnResize)
        }
      }, [open])

      React.useEffect(() => {
        if ((blocked === true || disabled === true) && openRef.current) dismissMenu(false)
      }, [blocked, disabled])

      React.useEffect(() => {
        if (!open || busy) return
        const menu = menuRef.current
        if (menu === null) return
        const active = document.activeElement
        if (active instanceof Node && menu.contains(active) && active !== menu) return
        focusPaneTarget()
      }, [open, pane, busy, state?.status, state?.groups, state?.failures])

      const errorView = errorText === null
        ? null
        : h('div', { className: 'dsh-tb-model-menu-error', role: 'alert' },
          h('span', { className: 'dsh-tb-model-menu-error-text' }, errorText),
          errorFromLoad
            ? h('button', {
              type: 'button', className: 'dsh-tb-model-retry', tabIndex: -1,
              onMouseDown: (event) => { event.preventDefault() },
              onClick: reload,
            }, tModel('retry'))
            : null)
      const warningViews = pane === 'model'
        ? failures.map(failure => h('div', { className: 'dsh-tb-model-menu-warning', key: `model-failure-${failure.id}` },
          h('span', null, tModel('warning.groupLoad', {
            name: failure.id === 'deepseek-account' ? tModel('provider.account') : (failure.name || failure.id),
            message: failure.message ?? '',
          })),
          h('button', {
            type: 'button', className: 'dsh-tb-model-retry', tabIndex: -1,
            onMouseDown: (event) => { event.preventDefault() },
            onClick: reload,
          }, tModel('retry'))))
        : []

      let paneContent = null
      if (pane === 'root') {
        paneContent = [
          h('button', {
            key: 'root-model', type: 'button', role: 'menuitem', className: 'dsh-tb-model-root-row',
            'data-model-root-row': 'model', disabled: busy || disabled === true,
            onClick: () => drill('model'),
          },
          h('span', { className: 'dsh-tb-model-root-label' }, tModel('menu.model')),
          h('span', { className: 'dsh-tb-model-root-value' }, modelLabel),
          h('span', { className: 'dsh-tb-model-root-chevron', 'aria-hidden': true }, h(MenuItemIcon, { kind: 'chevronRight', size: 14 }))),
          reasoning !== undefined
            ? h('button', {
              key: 'root-effort', type: 'button', role: 'menuitem', className: 'dsh-tb-model-root-row',
              'data-model-root-row': 'effort', disabled: busy || disabled === true,
              onClick: () => drill('effort'),
            },
            h('span', { className: 'dsh-tb-model-root-label' }, tModel('menu.effort')),
            h('span', { className: 'dsh-tb-model-root-value' }, effortLabel ?? ''),
            h('span', { className: 'dsh-tb-model-root-chevron', 'aria-hidden': true }, h(MenuItemIcon, { kind: 'chevronRight', size: 14 })))
            : null,
        ]
      } else if (pane === 'model') {
        paneContent = [
          showSearch
            ? h('div', { key: 'search', className: 'dsh-tb-model-search' },
              h('input', {
                ref: searchRef,
                type: 'text',
                role: 'searchbox',
                className: 'dsh-tb-model-search-input',
                placeholder: tModel('search.placeholder'),
                'aria-label': tModel('search.placeholder'),
                'aria-controls': `${menuId}-models`,
                autoComplete: 'off',
                spellCheck: false,
                value: query,
                readOnly: busy || disabled === true,
                onChange: (event) => { setQuery(event.target.value) },
              }))
            : null,
          loading ? h('div', { key: 'loading', className: 'dsh-tb-model-menu-status' }, tModel('status.loading')) : null,
          ...warningViews,
          h('div', {
            key: 'models',
            id: `${menuId}-models`,
            className: 'dsh-tb-model-menu-list',
            role: 'group',
            'aria-label': tModel('menu.model'),
          },
          filteredGroups.map(group => h(React.Fragment, { key: `group-${group.id}` },
            h('div', { className: 'dsh-tb-model-group-label' }, providerNameOf(group)),
            group.models.map(model => {
              const selected = current?.provider === group.id && current?.model === model.id
              const pendingRow = pendingSelection !== null && pendingSelection !== undefined
                && pendingSelection.provider === group.id && pendingSelection.model === model.id
              return h('button', {
                key: `${group.id}:${model.id}`,
                type: 'button',
                role: 'menuitemradio',
                'aria-checked': selected,
                'data-model-row': '',
                'data-model-id': model.id,
                'data-provider-id': group.id,
                className: `dsh-tb-model-row${selected ? ' is-selected' : ''}`,
                title: model.name,
                tabIndex: -1,
                disabled: busy || disabled === true,
                onClick: () => selectModel(group, model),
              },
              h('span', { className: 'dsh-tb-model-row-copy' },
                h('span', { className: 'dsh-tb-model-row-name' }, model.name)),
              h('span', { className: 'dsh-tb-model-row-check', 'aria-hidden': true },
                pendingRow
                  ? h('span', { className: 'dsh-tb-model-spinner' })
                  : selected ? h(MenuItemIcon, { kind: 'check', size: 14 }) : null))
            }))),
          emptyModelMessage !== null
            ? h('div', { key: 'empty', className: 'dsh-tb-model-menu-empty', role: 'status' }, emptyModelMessage)
            : null),
        ]
      } else {
        paneContent = [
          loading ? h('div', { key: 'loading', className: 'dsh-tb-model-menu-status' }, tModel('status.loading')) : null,
          h('div', { key: 'efforts', className: 'dsh-tb-model-menu-list' },
            effortChoices.length === 0
              ? h('div', { className: 'dsh-tb-model-menu-empty' }, tModel('empty.efforts'))
              : effortChoices.map(level => {
                const selected = effectiveEffort === level.effort
                const pendingRow = pendingSelection !== null && pendingSelection !== undefined
                  && current !== null && pendingSelection.provider === current.provider
                  && pendingSelection.model === current.model
                  && pendingSelection.reasoningEffort === level.effort
                return h('button', {
                  key: level.key,
                  type: 'button',
                  role: 'menuitemradio',
                  'aria-checked': selected,
                  'data-model-effort-row': '',
                  'data-effort': level.effort ?? '',
                  className: `dsh-tb-model-row${selected ? ' is-selected' : ''}`,
                  tabIndex: -1,
                  disabled: busy || disabled === true,
                  onClick: () => selectEffort(level.effort),
                },
                h('span', { className: 'dsh-tb-model-row-copy' },
                  h('span', { className: 'dsh-tb-model-row-name' }, level.label)),
                h('span', { className: 'dsh-tb-model-row-check', 'aria-hidden': true },
                  pendingRow
                    ? h('span', { className: 'dsh-tb-model-spinner' })
                    : selected ? h(MenuItemIcon, { kind: 'check', size: 14 }) : null))
              }))
        ]
      }

      return h('div', { ref: rootRef, className: 'dsh-tb-continue-model' },
        h('button', {
          ref: triggerRef,
          type: 'button',
          className: 'dsh-tb-model-trigger',
          'data-task-board-model-trigger': '',
          'aria-haspopup': 'menu',
          'aria-expanded': open,
          'aria-controls': open ? menuId : undefined,
          'aria-label': triggerAria,
          'aria-busy': busy,
          title: triggerLabel,
          disabled: triggerDisabled,
          onClick: () => {
            if (openRef.current) dismissMenu(false)
            else openMenu()
          },
          onKeyDown: onTriggerKeyDown,
        },
        h('span', { className: 'dsh-tb-model-trigger-label' }, modelLabel),
        effortLabel !== undefined ? h('span', { className: 'dsh-tb-model-trigger-effort' }, effortLabel) : null,
        busy
          ? h('span', { className: 'dsh-tb-model-spinner', 'aria-hidden': true })
          : h('span', { className: `dsh-tb-model-trigger-chevron${open ? ' is-open' : ''}`, 'aria-hidden': true },
            h(MenuItemIcon, { kind: 'chevronDown', size: 12 }))),
        open
          ? h('div', {
            ref: menuRef,
            id: menuId,
            className: `dsh-tb-model-menu is-${pane}`,
            'data-task-board-model-menu': pane,
            role: pane === 'model' ? 'group' : 'menu',
            'aria-label': pane === 'model' ? tModel('menu.model') : pane === 'effort' ? tModel('menu.effort') : tModel('menu.aria'),
            'aria-busy': busy || loading,
            tabIndex: -1,
            style: menuPosition === null || menuPosition === undefined
              ? undefined
              : { position: 'fixed', left: `${menuPosition.left}px`, bottom: `${menuPosition.bottom}px`, maxHeight: `${menuPosition.maxHeight}px` },
            onKeyDown: onMenuKeyDown,
            onMouseDown: (event) => {
              const target = event.target
              if (target instanceof Element && target.closest('button, input') === null) event.preventDefault()
            },
          },
          errorView,
          paneContent)
          : null)
    }

    function createQuickModelDirectory(modelCatalogService, selectionRef) {
      let snapshot = {
        current: null, retainedEffort: undefined, routable: null, groups: [], failures: [],
        status: 'idle', pending: null, error: null,
      }
      const listeners = new Set()
      const update = (patch) => {
        snapshot = { ...snapshot, ...patch }
        for (const listener of [...listeners]) listener()
      }
      const load = () => {
        update({ status: 'loading', error: null, pending: null })
        return Promise.resolve().then(() => {
          if (modelCatalogService === null || modelCatalogService === undefined
            || typeof modelCatalogService.catalog !== 'function') {
            throw new Error('model catalog unavailable')
          }
          return modelCatalogService.catalog()
        }).then((response) => {
          const value = response !== null && typeof response === 'object' && response.ok === true ? response.value : response
          if (value === null || typeof value !== 'object' || !Array.isArray(value.groups)) {
            throw new Error('invalid model catalog')
          }
          const previous = snapshot
          const routableSelection = (selection) => selection !== null && selection !== undefined
            && value.groups.some(group => group.id === selection.provider && Array.isArray(group.models)
              && group.models.some(model => model.id === selection.model))
          let current = previous.current
          if (current === null) {
            current = value.default !== null && value.default !== undefined && typeof value.default === 'object'
              ? { ...value.default }
              : null
            if (current !== null && routableSelection(current) && selectionRef !== null && selectionRef !== undefined) {
              selectionRef.current = { ...current }
            }
          }
          update({
            current,
            groups: value.groups,
            failures: Array.isArray(value.failures) ? value.failures : [],
            status: 'ready',
            pending: null,
            error: null,
            routable: current === null ? null : routableSelection(current),
          })
          return snapshot
        }).catch((error) => {
          update({ status: 'error', pending: null, error: error instanceof Error ? error.message : String(error) })
          throw error
        })
      }
      const select = (selection) => {
        update({ status: 'selecting', pending: selection, error: null })
        return Promise.resolve().then(() => {
          if (selectionRef !== null && selectionRef !== undefined) selectionRef.current = { ...selection }
          update({ current: { ...selection }, status: 'ready', pending: null, error: null, routable: true })
          return { ok: true, value: undefined }
        })
      }
      return {
        store: {
          getSnapshot: () => snapshot,
          subscribe: (listener) => {
            listeners.add(listener)
            return () => { listeners.delete(listener) }
          },
        },
        load,
        select,
      }
    }

    function TaskBoardQuickModelPicker(props) {
      const {
        available, modelCatalogService, selectionRef, disabled = false, blocked = false, tModel, menuControlRef,
      } = props
      const adapterRef = React.useRef(null)
      if (adapterRef.current === null && available === true
        && modelCatalogService !== null && modelCatalogService !== undefined
        && typeof modelCatalogService.catalog === 'function') {
        adapterRef.current = createQuickModelDirectory(modelCatalogService, selectionRef)
      }
      React.useEffect(() => () => {
        if (selectionRef !== null && selectionRef !== undefined) selectionRef.current = null
      }, [selectionRef])
      if (available !== true || adapterRef.current === null) return null
      return h(TaskBoardModelPickerControl, {
        directory: adapterRef.current,
        disabled,
        blocked,
        tModel,
        menuControlRef,
      })
    }

    function TaskBoardImageLightbox({ src, alt, Portal, dialogLabel, closeLabel, onClose }) {
      const closeRef = React.useRef(null)
      React.useEffect(() => {
        const restore = document.activeElement instanceof HTMLElement ? document.activeElement : null
        if (closeRef.current !== null) closeRef.current.focus()
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            onClose()
            return
          }
          if (event.key === 'Tab') {
            event.preventDefault()
            if (closeRef.current !== null) closeRef.current.focus()
          }
        }
        window.addEventListener('keydown', onKeyDown, true)
        return () => {
          window.removeEventListener('keydown', onKeyDown, true)
          if (restore !== null) restore.focus()
        }
      }, [onClose])
      return h(Portal, null, h('div', {
        className: 'dsh-tb-lightbox',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': dialogLabel,
      },
      h('div', { className: 'dsh-tb-lightbox-stage' },
        h('div', { className: 'dsh-tb-lightbox-mask', 'aria-hidden': 'true', onMouseDown: onClose }),
        h('img', { className: 'dsh-tb-lightbox-image', src, alt }),
        h('button', {
          ref: closeRef, type: 'button', className: 'dsh-tb-lightbox-close', 'aria-label': closeLabel,
          onClick: onClose,
        }, h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
          h('path', { d: 'M6 6l12 12', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
          h('path', { d: 'M18 6L6 18', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }))))))
    }

    function TaskBoardPendingQuestionPanel({ pending, busy, t, resolveText, onSubmit }) {
      const questions = Array.isArray(pending.questions) ? pending.questions : []
      const [answers, setAnswers] = React.useState(() => {
        const next = {}
        for (const question of questions) next[question.id] = { selected: [], custom: '' }
        return next
      })
      const [validationError, setValidationError] = React.useState(null)
      const updateAnswer = (questionId, patch) => {
        setValidationError(null)
        setAnswers(previous => ({
          ...previous,
          [questionId]: { ...(previous[questionId] ?? { selected: [], custom: '' }), ...patch },
        }))
      }
      const toggleOption = (question, label) => {
        setValidationError(null)
        setAnswers((previous) => {
          const current = previous[question.id] ?? { selected: [], custom: '' }
          const selected = question.multiSelect === true
            ? (current.selected.includes(label)
              ? current.selected.filter(item => item !== label)
              : [...current.selected, label])
            : [label]
          return { ...previous, [question.id]: { ...current, selected } }
        })
      }
      const submit = async () => {
        if (busy || questions.length === 0) return
        const items = []
        for (const question of questions) {
          const current = answers[question.id] ?? { selected: [], custom: '' }
          const custom = current.custom.trim()
          const selected = custom !== '' && question.multiSelect !== true ? [] : current.selected
          if (selected.length === 0 && custom === '') {
            setValidationError(t('questionRequired'))
            return
          }
          items.push({ id: question.id, selected, ...(custom === '' ? {} : { custom }) })
        }
        setValidationError(null)
        await onSubmit({ answers: items })
      }
      return h(React.Fragment, null,
        questions.map((question, index) => {
          const answer = answers[question.id] ?? { selected: [], custom: '' }
          const displayQuestion = question.intent?.kind === 'approval' && question.intent.display?.question
            ? resolveText(question.intent.display.question)
            : (question.question ?? '')
          const detail = question.intent?.kind === 'approval' && question.intent.display?.detail
            ? resolveText(question.intent.display.detail)
            : (question.detail ?? '')
          const options = Array.isArray(question.options) ? question.options : []
          const optionsView = options.length > 0
            ? h('div', { className: 'dsh-tb-options' },
              options.map(option => h('label', { key: option.label, className: 'dsh-tb-option' },
                h('input', {
                  type: question.multiSelect === true ? 'checkbox' : 'radio',
                  name: `dsh-tb-continue-question-${question.id}`,
                  checked: answer.selected.includes(option.label),
                  disabled: busy,
                  onChange: () => { toggleOption(question, option.label) },
                }),
                h('span', { className: 'dsh-tb-option-text' },
                  h('span', null, option.label),
                  option.description ? h('span', { className: 'dsh-tb-option-desc' }, option.description) : null))))
            : null
          return h('div', { key: `${question.id}-${String(index)}`, className: 'dsh-tb-question' },
            question.header ? h('div', { className: 'dsh-tb-field-label' }, question.header) : null,
            h('div', { className: 'dsh-tb-question-text' }, displayQuestion),
            detail !== '' ? h('div', { className: 'dsh-tb-detail' }, detail) : null,
            optionsView,
            h('input', {
              type: 'text',
              className: 'dsh-tb-custom-input',
              value: answer.custom,
              disabled: busy,
              placeholder: t('questionCustomPlaceholder'),
              'aria-label': t('questionCustomPlaceholder'),
              onChange: (event) => { updateAnswer(question.id, { custom: event.target.value }) },
            }))
        }),
        validationError !== null ? h('div', { className: 'dsh-tb-modal-error', role: 'alert' }, validationError) : null,
        h('div', { className: 'dsh-tb-continue-pending-actions' },
          h('button', {
            type: 'button', className: 'dsh-tb-modal-button primary', disabled: busy,
            onClick: () => { void submit() },
          }, t('questionSubmit'))))
    }

    function taskBoardModalFocusable(root) {
      if (!(root instanceof HTMLElement)) return []
      return Array.from(root.querySelectorAll(
        'button:not([disabled]):not([tabindex="-1"]), [href]:not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])',
      )).filter(element => element instanceof HTMLElement && element.getClientRects().length > 0)
    }

    function TaskBoardIcon({ size = 18, active = false }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true',
        style: { color: 'currentColor', opacity: active ? 1 : 0.9, display: 'block' },
      },
      h('rect', { x: 3, y: 4, width: 5, height: 16, rx: 1.5, stroke: 'currentColor', strokeWidth: 1.6 }),
      h('rect', { x: 9.5, y: 4, width: 5, height: 11, rx: 1.5, stroke: 'currentColor', strokeWidth: 1.6 }),
      h('rect', { x: 16, y: 4, width: 5, height: 7, rx: 1.5, stroke: 'currentColor', strokeWidth: 1.6 }))
    }

    function OfficePixelIcon({ size = 16 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true' },
        h('rect', { x: 1, y: 2, width: 14, height: 12, rx: 2, fill: 'currentColor', opacity: 0.18 }),
        h('rect', { x: 3, y: 4, width: 4, height: 4, fill: 'currentColor' }),
        h('rect', { x: 8, y: 4, width: 4, height: 4, fill: 'currentColor', opacity: 0.65 }),
        h('rect', { x: 13, y: 4, width: 1.5, height: 4, fill: 'currentColor', opacity: 0.4 }),
        h('rect', { x: 3, y: 9, width: 4, height: 3, fill: 'currentColor', opacity: 0.4 }),
        h('rect', { x: 8, y: 9, width: 4, height: 3, fill: 'currentColor', opacity: 0.65 }),
        h('rect', { x: 13, y: 9, width: 1.5, height: 3, fill: 'currentColor' }))
    }

    function TaskBoardOfficePanelIcon({ size = 18, active = false }) {
      return h('span', {
        'aria-hidden': true,
        style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          color: 'currentColor', opacity: active ? 1 : 0.9 },
      }, h(OfficePixelIcon, { size }))
    }

    const OFFICE_OUTLINE = '#332a3d'
    const OFFICE_WOOD_DARK = '#7f4f31'
    const OFFICE_DESK = '#c98a57'
    const OFFICE_DESK_DARK = '#8f5f3b'
    const OFFICE_MONITOR = '#2c3245'
    const OFFICE_MONITOR_DARK = '#1f2535'
    const OFFICE_SCREEN_OFF = '#0e1118'
    /* Large viewports keep the original 5x6 / 30-seat offices; smaller viewports use a roomier 4x4 / 16-seat layout. */
    const OFFICE_LARGE_SCREEN_MEDIA = '(min-width: 1500px) and (min-height: 900px)'
    const OFFICE_LAYOUT_WIDE = {
      id: 'wide', columns: 5, rows: 6, cap: 30, rowH: 54, walkwayH: 18, rowPairGap: 2, scale: 2.35,
      name: { limit: 12, tagWidth: 48, fontSize: 10.2, tagHeight: 12.8, tagTop: -12.6 },
    }
    const OFFICE_LAYOUT_COMPACT = {
      id: 'compact', columns: 4, rows: 4, cap: 16, rowH: 94, walkwayH: 24, rowPairGap: 2, scale: 3.4,
      name: { limit: 12, tagWidth: 60, fontSize: 14, tagHeight: 16.8, tagTop: -16.4 },
    }
    const OFFICE_THEMES = {
      todo: {
        backdrop: '#6d593d', wall: '#f5d88c', wallLow: '#e8c267', trim: '#c2933f',
        floor: '#f2d59a', floorAlt: '#e9ca8c', sky: '#c2ebff', board: '#d8a768', screen: '#9fd3ff',
      },
      doing: {
        backdrop: '#2f455a', wall: '#b9dcf5', wallLow: '#96c2e2', trim: '#5b91b9',
        floor: '#a6d1ed', floorAlt: '#99c6e3', sky: '#dff8ff', board: '#f7fbff', screen: '#7fe6d8',
      },
      done: {
        backdrop: '#2e4f3d', wall: '#c8ecd0', wallLow: '#a6d7b3', trim: '#68a37a',
        floor: '#b4dfbd', floorAlt: '#a6d6b0', sky: '#d7fff2', board: '#f7fff9', screen: '#a6f0b8',
      },
      paused: {
        backdrop: '#3b3352', wall: '#d8ceee', wallLow: '#beb0dc', trim: '#8a79b0',
        floor: '#c8bce2', floorAlt: '#baadd6', sky: '#1c2740', board: '#e7e0f7', screen: '#b9a6ff',
      },
    }
    const OFFICE_SKINS = ['#f2c9a0', '#e2aa7c', '#c88c60', '#a06a46', '#7b4a32', '#f7d8b8']
    const OFFICE_HAIRS = ['#2f2630', '#4a2e24', '#1e1b2b', '#7b4a2b', '#9b6a3d', '#d3c0a6']
    const OFFICE_SHIRTS = ['#e9776b', '#6aa1d8', '#eab34f', '#7abf89', '#a986d9', '#e58eb4', '#60b8b2', '#c98a5a']
    const OFFICE_PANTS = ['#3d4560', '#4b3a52', '#2e3e4a', '#5b4334']
    function officeLayoutForScreen() {
      if (typeof window === 'undefined') return OFFICE_LAYOUT_WIDE
      if (typeof window.matchMedia === 'function') {
        return window.matchMedia(OFFICE_LARGE_SCREEN_MEDIA).matches ? OFFICE_LAYOUT_WIDE : OFFICE_LAYOUT_COMPACT
      }
      return window.innerWidth >= 1500 && window.innerHeight >= 900 ? OFFICE_LAYOUT_WIDE : OFFICE_LAYOUT_COMPACT
    }

    function useOfficeLayout() {
      const [layout, setLayout] = React.useState(officeLayoutForScreen)
      React.useEffect(() => {
        const update = () => { setLayout(officeLayoutForScreen()) }
        if (typeof window === 'undefined') return undefined
        if (typeof window.matchMedia !== 'function') {
          window.addEventListener('resize', update)
          return () => { window.removeEventListener('resize', update) }
        }
        const media = window.matchMedia(OFFICE_LARGE_SCREEN_MEDIA)
        if (typeof media.addEventListener === 'function') {
          media.addEventListener('change', update)
          return () => { media.removeEventListener('change', update) }
        }
        media.addListener(update)
        return () => { media.removeListener(update) }
      }, [])
      return layout
    }

    function officeCharUnits(char) {
      return /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6\u{20000}-\u{3fffd}]|[\u{1f000}-\u{1faff}]/u.test(char) ? 2 : 1
    }

    function officeShortName(title, limit) {
      const text = typeof title === 'string' ? title.trim().replace(/\s+/g, ' ') : ''
      if (text === '') return ''
      const chars = Array.from(text)
      let total = 0
      for (const char of chars) total += officeCharUnits(char)
      if (total <= limit) return text
      let out = ''
      let used = 0
      for (const char of chars) {
        const units = officeCharUnits(char)
        if (used + units > limit) break
        out += char
        used += units
      }
      return `${out.replace(/\s+$/u, '')}…`
    }

    function officeNameWidth(text, fontSize) {
      let em = 0
      for (const char of Array.from(text)) {
        const codePoint = char.codePointAt(0)
        if (codePoint !== undefined && codePoint >= 0x1f000 && codePoint <= 0x1faff) em += 1.25
        else if (officeCharUnits(char) === 2) em += 1
        else if (char === ' ') em += 0.32
        else if ("ilI.,:;!|'`".includes(char)) em += 0.3
        else if ('mwMW@#%&'.includes(char)) em += 0.85
        else em += 0.58
      }
      return em * fontSize
    }

    function officeNamePlate(title, metrics = OFFICE_LAYOUT_WIDE.name) {
      let label = officeShortName(title, metrics.limit)
      if (label === '') return null
      const fontSize = metrics.fontSize
      const maxWidth = metrics.tagWidth
      const maxEstimate = (maxWidth - 3) / 0.72
      let estimate = officeNameWidth(label, fontSize)
      if (estimate > maxEstimate) {
        let content = Array.from(label.endsWith('…') ? label.slice(0, -1) : label)
        while (content.length > 1) {
          content.pop()
          label = `${content.join('')}…`
          estimate = officeNameWidth(label, fontSize)
          if (estimate <= maxEstimate) break
        }
      }
      const width = Math.max(26, Math.min(maxWidth, estimate + 3))
      return { label, fontSize, width, estimate }
    }

    function officeHash(value) {
      let hash = 2166136261
      for (let index = 0; index < value.length; index += 1) {
        hash ^= value.charCodeAt(index)
        hash = Math.imul(hash, 16777619)
      }
      return hash >>> 0
    }

    function officeWorkerLook(row) {
      const seed = officeHash(String(row.sessionId ?? ''))
      return {
        skin: OFFICE_SKINS[seed % OFFICE_SKINS.length],
        hair: OFFICE_HAIRS[(seed >>> 3) % OFFICE_HAIRS.length],
        shirt: OFFICE_SHIRTS[(seed >>> 7) % OFFICE_SHIRTS.length],
        pants: OFFICE_PANTS[(seed >>> 11) % OFFICE_PANTS.length],
      }
    }

    function officeWorkerGrid(layout = OFFICE_LAYOUT_WIDE) {
      const area = { x: 14, y: 196, w: 252, h: 378 }
      const cols = layout.columns
      const rows = layout.rows
      const workerHeight = 19.5 * layout.scale
      const cellW = area.w / cols
      const columns = Array.from({ length: cols }, (_, column) => area.x + (column + 0.5) * cellW)
      const rowCenters = []
      let feet = 200 + workerHeight
      for (let row = 0; row < rows; row += 1) {
        rowCenters.push(feet)
        const lastInPair = row % 2 === 1
        feet += lastInPair && row < rows - 1
          ? layout.walkwayH + layout.rowPairGap + workerHeight
          : layout.rowH
      }
      const groups = [{ startColumn: 0, columns: cols, x: area.x, width: area.w }]
      const walkways = []
      for (let index = 1; index < rows - 1; index += 2) {
        walkways.push({ y: rowCenters[index], height: layout.walkwayH })
      }
      const pairDividers = Array.from({ length: rows / 2 }, (_, block) => ({
        y: rowCenters[block * 2] + (layout.rowH - workerHeight) / 2,
      }))
      return {
        cols,
        rows,
        cellW,
        cellH: layout.rowH,
        startX: area.x,
        startY: 200,
        scale: layout.scale,
        name: layout.name,
        columns,
        rowCenters,
        groups,
        walkways,
        pairDividers,
      }
    }

    function officeWorkerNode(row, index, grid, onHover, onLeave, onWorkerMenu, spotlight, onWorkerClick, drag) {
      const column = index % grid.cols
      const rowIndex = Math.floor(index / grid.cols)
      const x = grid.columns[column]
      const y = grid.rowCenters[rowIndex]
      const look = officeWorkerLook(row)
      const pending = row.pendingKind !== undefined
      const motion = pending ? 'is-alert'
        : (row.running === true || (row.hasDraft === true && row.archived !== true)) ? 'is-doing'
          : row.status === 'done' ? 'is-done'
            : row.status === 'paused' ? 'is-paused' : 'is-idle'
      const delay = -((index * 197) % 2600)
      const sleepy = motion === 'is-paused'
      const handleEnter = onHover === undefined ? undefined : (event) => { onHover(event, row) }
      const handleLeave = onLeave === undefined ? undefined : () => { onLeave(row) }
      const handleMenu = onWorkerMenu === undefined ? undefined : (event) => {
        event.preventDefault()
        event.stopPropagation()
        onWorkerMenu(event, row)
      }
      const handleClick = onWorkerClick === undefined ? undefined : (event) => {
        event.stopPropagation()
        onWorkerClick(row)
      }
      const dragEnabled = drag !== undefined && drag !== null && drag.enabled === true
        && typeof drag.onWorkerDragStart === 'function'
      const handlePointerDown = dragEnabled ? (event) => { drag.onWorkerDragStart(event, row) } : undefined
      return h('g', {
        key: row.sessionId,
        transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${grid.scale.toFixed(3)})`,
      },
      h('g', {
        className: `dsh-tb-office-worker ${motion}${spotlight?.sessionId === row.sessionId ? ' is-spotlight' : ''}${dragEnabled ? ' is-draggable' : ''}${drag !== undefined && drag !== null && drag.draggingId === row.sessionId ? ' is-dragging' : ''}${drag !== undefined && drag !== null && drag.walkingIds instanceof Set && drag.walkingIds.has(row.sessionId) ? ' is-walking-away' : ''}${drag !== undefined && drag !== null && drag.arrivedIds instanceof Set && drag.arrivedIds.has(row.sessionId) ? ' is-arriving' : ''}`,
        'data-office-session': row.sessionId,
        style: { '--dsh-office-delay': `${delay}ms` },
        onMouseEnter: handleEnter,
        onMouseLeave: handleLeave,
        onPointerDown: handlePointerDown,
        onClick: handleClick,
        onContextMenu: handleMenu,
      },
        h('ellipse', { cx: 0, cy: 0, rx: 5.8, ry: 1.8, fill: 'rgba(38,28,44,0.18)' }),
        h('rect', { x: -4, y: -5, width: 3, height: 5, fill: look.pants }),
        h('rect', { x: 1, y: -5, width: 3, height: 5, fill: look.pants }),
        h('rect', { x: -4.5, y: -12.5, width: 9, height: 8, fill: look.shirt }),
        h('rect', { x: -4.5, y: -12.5, width: 9, height: 2, fill: 'rgba(255,255,255,0.18)' }),
        h('rect', { className: 'dsh-tb-office-arm is-left', x: -6.5, y: -11.5, width: 2, height: 5, fill: look.skin }),
        h('rect', { className: 'dsh-tb-office-arm is-right', x: 4.5, y: -11.5, width: 2, height: 5, fill: look.skin }),
        h('rect', { x: -4, y: -18.5, width: 8, height: 7, fill: look.skin }),
        h('rect', { x: -4, y: -19.5, width: 8, height: 3, fill: look.hair }),
        h('rect', { x: -4, y: -17.5, width: 2, height: 2, fill: look.hair }),
        h('rect', { x: 2, y: -17.5, width: 2, height: 2, fill: look.hair }),
        sleepy
          ? h(React.Fragment, null,
            h('rect', { x: -2.5, y: -15, width: 2, height: 0.7, fill: '#2a2233' }),
            h('rect', { x: 0.5, y: -15, width: 2, height: 0.7, fill: '#2a2233' }))
          : h(React.Fragment, null,
            h('rect', { x: -2.5, y: -15.5, width: 1, height: 1, fill: '#2a2233' }),
            h('rect', { x: 1.5, y: -15.5, width: 1, height: 1, fill: '#2a2233' })),
        row.status === 'done' && !pending
          ? h('rect', { x: -1.5, y: -13, width: 3, height: 0.7, fill: '#7b3c36' })
          : null,
        pending
          ? h('g', { transform: 'translate(4.5 -26)' },
            h('g', { className: 'dsh-tb-office-bubble' },
              h('rect', { x: 0, y: 0, width: 8, height: 8, fill: '#ffd166', stroke: OFFICE_OUTLINE, strokeWidth: 1 }),
              h('rect', { x: 5, y: 8, width: 2, height: 2, fill: '#ffd166' }),
              h('rect', { x: 3.2, y: 1.8, width: 1.4, height: 3.2, fill: OFFICE_OUTLINE }),
              h('rect', { x: 3.2, y: 5.6, width: 1.4, height: 1.4, fill: OFFICE_OUTLINE })))
          : null,
        row.unread
          ? h('g', { transform: 'translate(-13 -26)' },
            h('g', { className: 'dsh-tb-office-bubble' },
              h('rect', { x: 0, y: 0, width: 7, height: 7, fill: '#55c27a', stroke: OFFICE_OUTLINE, strokeWidth: 1 }),
              h('rect', { x: 2.2, y: 2.2, width: 2.6, height: 2.6, fill: '#fff8ea' })))
          : null,
        sleepy
          ? h('g', { className: 'dsh-tb-office-zzz' },
            h('g', { transform: 'translate(5 -27)' },
              h('rect', { x: 0, y: 0, width: 5, height: 1, fill: '#6f5c9f' }),
              h('rect', { x: 3, y: 1, width: 1, height: 1, fill: '#6f5c9f' }),
              h('rect', { x: 2, y: 2, width: 1, height: 1, fill: '#6f5c9f' }),
              h('rect', { x: 1, y: 3, width: 1, height: 1, fill: '#6f5c9f' }),
              h('rect', { x: 0, y: 4, width: 5, height: 1, fill: '#6f5c9f' })),
            h('g', { transform: 'translate(11 -33) scale(0.7)' },
              h('rect', { x: 0, y: 0, width: 5, height: 1, fill: '#8c79b8' }),
              h('rect', { x: 3, y: 1, width: 1, height: 1, fill: '#8c79b8' }),
              h('rect', { x: 2, y: 2, width: 1, height: 1, fill: '#8c79b8' }),
              h('rect', { x: 1, y: 3, width: 1, height: 1, fill: '#8c79b8' }),
              h('rect', { x: 0, y: 4, width: 5, height: 1, fill: '#8c79b8' })))
          : null,
        h('rect', { className: 'dsh-tb-office-hit', x: -6, y: -23, width: 12, height: 15, fill: 'transparent' })))
    }

    function officeCatNode(x, y, palette, sleeping, key) {
      const fur = palette.fur
      const dark = palette.dark
      const belly = palette.belly
      if (sleeping) {
        return h('g', { key, transform: `translate(${x} ${y})` },
          h('ellipse', { cx: 8, cy: 10, rx: 8, ry: 1.5, fill: 'rgba(38,28,44,0.18)' }),
          h('rect', { x: 1, y: 4, width: 15, height: 7, fill: fur }),
          h('rect', { x: 1, y: 4, width: 15, height: 2, fill: dark, opacity: 0.45 }),
          h('rect', { x: 0, y: 1, width: 8, height: 6, fill: fur }),
          h('rect', { x: 0, y: -1, width: 2, height: 2, fill: fur }),
          h('rect', { x: 5, y: -1, width: 2, height: 2, fill: fur }),
          h('rect', { x: 1, y: 3, width: 2, height: 1, fill: dark }),
          h('rect', { x: 4, y: 3, width: 2, height: 1, fill: dark }),
          h('rect', { x: 2, y: 5, width: 1, height: 1, fill: '#f3a6b8' }),
          h('rect', { x: 13, y: 2, width: 4, height: 2, fill: fur }),
          h('rect', { x: 15, y: 4, width: 2, height: 3, fill: fur }),
          h('rect', { x: 14, y: -8, width: 5, height: 1, fill: '#e8e2f5' }),
          h('rect', { x: 17, y: -7, width: 1, height: 1, fill: '#e8e2f5' }),
          h('rect', { x: 16, y: -6, width: 1, height: 1, fill: '#e8e2f5' }),
          h('rect', { x: 15, y: -5, width: 1, height: 1, fill: '#e8e2f5' }),
          h('rect', { x: 14, y: -4, width: 5, height: 1, fill: '#e8e2f5' }),
          h('rect', { x: 20, y: -13, width: 4, height: 1, fill: '#c9b8ef' }),
          h('rect', { x: 21, y: -12, width: 1, height: 2, fill: '#c9b8ef' }),
          h('rect', { x: 20, y: -10, width: 4, height: 1, fill: '#c9b8ef' }))
      }
      return h('g', { key, transform: `translate(${x} ${y})` },
        h('ellipse', { cx: 6, cy: 14, rx: 7, ry: 1.5, fill: 'rgba(38,28,44,0.18)' }),
        h('rect', { x: 10, y: 9, width: 4, height: 2, fill: fur }),
        h('rect', { x: 12, y: 7, width: 2, height: 2, fill: fur }),
        h('rect', { x: 0, y: 5, width: 12, height: 9, fill: fur }),
        h('rect', { x: 3, y: 8, width: 6, height: 5, fill: belly }),
        h('rect', { x: 2, y: 12, width: 3, height: 2, fill: belly }),
        h('rect', { x: 7, y: 12, width: 3, height: 2, fill: belly }),
        h('rect', { x: 1, y: 0, width: 9, height: 7, fill: fur }),
        h('rect', { x: 1, y: -2, width: 2, height: 2, fill: fur }),
        h('rect', { x: 8, y: -2, width: 2, height: 2, fill: fur }),
        h('rect', { x: 2, y: -1, width: 1, height: 1, fill: '#f3a6b8' }),
        h('rect', { x: 8, y: -1, width: 1, height: 1, fill: '#f3a6b8' }),
        h('rect', { x: 3, y: 2, width: 1, height: 1, fill: palette.eye }),
        h('rect', { x: 7, y: 2, width: 1, height: 1, fill: palette.eye }),
        h('rect', { x: 5, y: 4, width: 1, height: 1, fill: '#f3a6b8' }),
        h('rect', { x: 0, y: 4, width: 1, height: 1, fill: dark, opacity: 0.6 }),
        h('rect', { x: 10, y: 4, width: 1, height: 1, fill: dark, opacity: 0.6 }),
        h('rect', { x: 5, y: 6, width: 3, height: 2, fill: dark, opacity: 0.45 }))
    }

    function officeColumnDecorNodes(status, theme) {
      const nodes = []
      const night = status === 'paused'
      const windowChildren = [
        h('rect', { key: 'frame', x: 24, y: 16, width: 62, height: 48, fill: theme.wallLow, stroke: OFFICE_OUTLINE, strokeWidth: 3 }),
        h('rect', { key: 'sky', x: 29, y: 21, width: 52, height: 38, fill: theme.sky }),
      ]
      if (night) {
        windowChildren.push(
          h('rect', { key: 'moon', x: 63, y: 27, width: 9, height: 9, fill: '#f6e8a6' }),
          h('rect', { key: 'moon-cut', x: 67, y: 29, width: 4, height: 4, fill: theme.sky }),
          h('rect', { key: 'star-1', x: 34, y: 27, width: 2, height: 2, fill: '#dfe9ff' }),
          h('rect', { key: 'star-2', x: 44, y: 34, width: 1.5, height: 1.5, fill: '#dfe9ff' }),
          h('rect', { key: 'star-3', x: 57, y: 24, width: 1.5, height: 1.5, fill: '#dfe9ff' }))
      } else {
        windowChildren.push(
          h('rect', { key: 'sun', x: 66, y: 25, width: 8, height: 8, fill: '#ffe27a' }),
          h('rect', { key: 'cloud-a', x: 34, y: 34, width: 14, height: 3, fill: '#ffffff', opacity: 0.9 }),
          h('rect', { key: 'cloud-b', x: 39, y: 31, width: 6, height: 3, fill: '#ffffff', opacity: 0.9 }),
          h('rect', { key: 'cloud-c', x: 56, y: 50, width: 11, height: 3, fill: '#ffffff', opacity: 0.7 }))
      }
      windowChildren.push(
        h('rect', { key: 'bar-v', x: 53, y: 21, width: 4, height: 38, fill: theme.wallLow }),
        h('rect', { key: 'bar-h', x: 29, y: 37, width: 52, height: 3, fill: theme.wallLow }),
        h('rect', { key: 'sill', x: 20, y: 62, width: 70, height: 6, fill: theme.trim, stroke: OFFICE_OUTLINE, strokeWidth: 2 }))
      nodes.push(h('g', { key: 'window' }, windowChildren))

      const boardChildren = [
        h('rect', { key: 'frame', x: 148, y: 14, width: 96, height: 58, fill: OFFICE_WOOD_DARK, stroke: OFFICE_OUTLINE, strokeWidth: 3 }),
        h('rect', { key: 'inner', x: 153, y: 19, width: 86, height: 48, fill: theme.board }),
      ]
      if (status === 'todo') {
        const notes = [
          { x: 157, y: 24, fill: '#ffe08a' },
          { x: 178, y: 24, fill: '#ffb8c6' },
          { x: 199, y: 24, fill: '#b8e6ff' },
          { x: 220, y: 24, fill: '#c7f2ca' },
        ]
        notes.forEach((note, index) => {
          boardChildren.push(
            h('rect', { key: `note-${index}`, x: note.x, y: note.y, width: 18, height: 18, fill: note.fill }),
            h('rect', { key: `pin-${index}`, x: note.x + 8, y: note.y + 2, width: 2, height: 2, fill: OFFICE_OUTLINE }))
        })
      } else if (status === 'doing') {
        const bars = [
          { x: 159, height: 13, fill: '#6fb1e6' },
          { x: 171, height: 20, fill: '#69c38c' },
          { x: 183, height: 9, fill: '#f0bf61' },
          { x: 195, height: 17, fill: '#9a83d6' },
          { x: 207, height: 23, fill: '#e07b71' },
          { x: 219, height: 15, fill: '#5ec5bd' },
        ]
        boardChildren.push(h('rect', { key: 'baseline', x: 157, y: 60, width: 78, height: 2, fill: '#b8c8d8' }))
        bars.forEach((bar, index) => boardChildren.push(
          h('rect', { key: `bar-${index}`, x: bar.x, y: 60 - bar.height, width: 8, height: bar.height, fill: bar.fill })))
      } else if (status === 'done') {
        for (let index = 0; index < 3; index += 1) {
          const x = 159 + index * 25
          boardChildren.push(
            h('rect', { key: `tile-${index}`, x, y: 24, width: 20, height: 20, fill: '#d3f4da', stroke: '#7cc18d', strokeWidth: 2 }),
            h('rect', { key: `check-a-${index}`, x: x + 4, y: 34, width: 4, height: 4, fill: '#3d8d5d' }),
            h('rect', { key: `check-b-${index}`, x: x + 8, y: 38, width: 4, height: 4, fill: '#3d8d5d' }),
            h('rect', { key: `check-c-${index}`, x: x + 12, y: 30, width: 4, height: 4, fill: '#3d8d5d' }))
        }
        boardChildren.push(h('rect', { key: 'done-line', x: 159, y: 52, width: 74, height: 3, fill: '#b5dcc0' }))
      } else {
        boardChildren.push(
          h('rect', { key: 'clock-frame', x: 181, y: 21, width: 34, height: 34, fill: '#f7f2ff', stroke: OFFICE_OUTLINE, strokeWidth: 3 }),
          h('rect', { key: 'tick-top', x: 197, y: 24, width: 2, height: 4, fill: '#7a6a9c' }),
          h('rect', { key: 'tick-bottom', x: 197, y: 48, width: 2, height: 4, fill: '#7a6a9c' }),
          h('rect', { key: 'tick-left', x: 184, y: 36, width: 4, height: 2, fill: '#7a6a9c' }),
          h('rect', { key: 'tick-right', x: 210, y: 36, width: 4, height: 2, fill: '#7a6a9c' }),
          h('rect', { key: 'hand-v', x: 197, y: 29, width: 2, height: 12, fill: OFFICE_OUTLINE }),
          h('rect', { key: 'hand-h', x: 198, y: 40, width: 9, height: 2, fill: OFFICE_OUTLINE }))
      }
      nodes.push(h('g', { key: 'board' }, boardChildren))

      if (night) {
        nodes.push(h('g', { key: 'night-art' },
          h('rect', { x: 104, y: 16, width: 28, height: 32, fill: OFFICE_WOOD_DARK, stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
          h('rect', { x: 108, y: 20, width: 20, height: 24, fill: '#1c2740' }),
          h('rect', { x: 118, y: 25, width: 7, height: 7, fill: '#f6e8a6' }),
          h('rect', { x: 121, y: 27, width: 3, height: 3, fill: '#1c2740' }),
          h('rect', { x: 112, y: 24, width: 1.5, height: 1.5, fill: '#dfe9ff' }),
          h('rect', { x: 123, y: 36, width: 1.5, height: 1.5, fill: '#dfe9ff' }),
          h('rect', { x: 112, y: 38, width: 1.5, height: 1.5, fill: '#dfe9ff' })))
      } else {
        nodes.push(h('g', { key: 'wall-clock' },
          h('rect', { x: 104, y: 18, width: 26, height: 26, fill: '#f7f2ff', stroke: OFFICE_OUTLINE, strokeWidth: 2.5 }),
          h('rect', { x: 116, y: 20, width: 2, height: 4, fill: '#7a6a9c' }),
          h('rect', { x: 116, y: 38, width: 2, height: 4, fill: '#7a6a9c' }),
          h('rect', { x: 106, y: 30, width: 4, height: 2, fill: '#7a6a9c' }),
          h('rect', { x: 124, y: 30, width: 4, height: 2, fill: '#7a6a9c' }),
          h('rect', { x: 116, y: 23, width: 2, height: 9, fill: OFFICE_OUTLINE }),
          h('rect', { x: 117, y: 30, width: 7, height: 2, fill: OFFICE_OUTLINE })))
      }

      const shelfChildren = [
        h('rect', { key: 'plank', x: 94, y: 62, width: 52, height: 4, fill: OFFICE_WOOD_DARK, stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
        h('rect', { key: 'bracket-l', x: 98, y: 66, width: 2, height: 8, fill: OFFICE_WOOD_DARK }),
        h('rect', { key: 'bracket-r', x: 140, y: 66, width: 2, height: 8, fill: OFFICE_WOOD_DARK }),
        h('rect', { key: 'book-0', x: 98, y: 53, width: 3, height: 9, fill: '#6f9fe0' }),
        h('rect', { key: 'book-1', x: 102, y: 55, width: 3, height: 7, fill: '#e07b71' }),
        h('rect', { key: 'book-2', x: 106, y: 51, width: 4, height: 11, fill: '#69c38c' }),
        h('rect', { key: 'book-3', x: 111, y: 54, width: 3, height: 8, fill: '#f0bf61' }),
        h('rect', { key: 'shelf-pot', x: 119, y: 56, width: 8, height: 6, fill: '#c47a52' }),
        h('rect', { key: 'shelf-leaf-0', x: 118, y: 50, width: 4, height: 7, fill: '#4f9362' }),
        h('rect', { key: 'shelf-leaf-1', x: 123, y: 49, width: 5, height: 8, fill: '#69b37f' }),
        h('rect', { key: 'shelf-leaf-2', x: 121, y: 46, width: 3, height: 7, fill: '#356f49' }),
      ]
      if (status === 'todo') {
        shelfChildren.push(
          h('rect', { key: 'duck-body', x: 132, y: 57, width: 8, height: 5, fill: '#ffd166' }),
          h('rect', { key: 'duck-head', x: 136, y: 53, width: 5, height: 5, fill: '#ffd166' }),
          h('rect', { key: 'duck-beak', x: 140, y: 56, width: 2, height: 1, fill: '#f08a3c' }),
          h('rect', { key: 'duck-eye', x: 138, y: 55, width: 1, height: 1, fill: '#332a3d' }))
      } else if (status === 'doing') {
        shelfChildren.push(
          h('rect', { key: 'shelf-robot-antenna', x: 137, y: 49, width: 1, height: 4, fill: '#56617a' }),
          h('rect', { key: 'shelf-robot-tip', x: 136, y: 48, width: 3, height: 1, fill: '#ff7a7a' }),
          h('rect', { key: 'shelf-robot-head', x: 133, y: 53, width: 9, height: 9, fill: '#9fb3cc', stroke: OFFICE_OUTLINE, strokeWidth: 1.2 }),
          h('rect', { key: 'shelf-robot-eye-l', x: 135, y: 56, width: 2, height: 2, fill: '#4fd6ff' }),
          h('rect', { key: 'shelf-robot-eye-r', x: 139, y: 56, width: 2, height: 2, fill: '#4fd6ff' }),
          h('rect', { key: 'shelf-robot-mouth', x: 136, y: 59, width: 4, height: 1, fill: '#56617a' }))
      } else if (status === 'done') {
        shelfChildren.push(
          h('rect', { key: 'shelf-trophy-handle-l', x: 132, y: 51, width: 2, height: 3, fill: '#f0b84a' }),
          h('rect', { key: 'shelf-trophy-handle-r', x: 141, y: 51, width: 2, height: 3, fill: '#f0b84a' }),
          h('rect', { key: 'shelf-trophy-cup', x: 134, y: 49, width: 7, height: 7, fill: '#ffd166', stroke: OFFICE_OUTLINE, strokeWidth: 1 }),
          h('rect', { key: 'shelf-trophy-stem', x: 136, y: 56, width: 3, height: 3, fill: '#e0a93a' }),
          h('rect', { key: 'shelf-trophy-base', x: 134, y: 59, width: 7, height: 3, fill: '#c98a2e' }),
          h('rect', { key: 'shelf-trophy-spark', x: 136, y: 51, width: 2, height: 2, fill: '#fff7d6' }))
      } else {
        shelfChildren.push(
          h('rect', { key: 'shelf-candle-glow', x: 133, y: 46, width: 10, height: 12, fill: '#ffe9a8', opacity: 0.22 }),
          h('rect', { key: 'shelf-candle-flame', x: 137, y: 49, width: 2, height: 4, fill: '#ffd166' }),
          h('rect', { key: 'shelf-candle-body', x: 134, y: 54, width: 8, height: 8, fill: '#e8d9ff', stroke: OFFICE_OUTLINE, strokeWidth: 1.2 }),
          h('rect', { key: 'shelf-candle-wax', x: 135, y: 55, width: 2, height: 2, fill: '#fffdf5' }))
      }
      nodes.push(h('g', { key: 'shelf' }, shelfChildren))

      if (status === 'done') {
        const flags = [h('rect', { key: 'bunting-line', x: 16, y: 8, width: 248, height: 2, fill: OFFICE_OUTLINE, opacity: 0.5 })]
        for (let index = 0; index < 10; index += 1) {
          const x = 20 + index * 24
          const fill = ['#f0bf61', '#e07b71', '#7fc28c', '#7fb8e6', '#b79ce2'][index % 5]
          flags.push(
            h('rect', { key: `flag-${index}`, x, y: 10, width: 12, height: 5, fill }),
            h('rect', { key: `flag-tip-${index}`, x: x + 4, y: 15, width: 4, height: 1, fill }))
        }
        nodes.push(h('g', { key: 'bunting' }, flags))
      }

      if (status === 'todo') {
        nodes.push(h('g', { key: 'cooler' },
          h('rect', { x: 16, y: 116, width: 22, height: 42, fill: '#eef2f6', stroke: OFFICE_OUTLINE, strokeWidth: 3 }),
          h('rect', { x: 21, y: 102, width: 12, height: 16, fill: '#8fd3ff', stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
          h('rect', { x: 24, y: 99, width: 6, height: 3, fill: '#7da9c7' }),
          h('rect', { x: 22, y: 128, width: 8, height: 5, fill: '#a8b7c6' }),
          h('rect', { x: 25, y: 136, width: 3, height: 4, fill: '#7d8c9d' })))
        nodes.push(h('g', { key: 'snack-table' },
          h('rect', { x: 67, y: 144, width: 3, height: 14, fill: OFFICE_DESK_DARK }),
          h('rect', { x: 90, y: 144, width: 3, height: 14, fill: OFFICE_DESK_DARK }),
          h('rect', { x: 64, y: 140, width: 32, height: 4, fill: OFFICE_DESK, stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 64, y: 140, width: 32, height: 1, fill: '#e2a975' }),
          h('rect', { x: 68, y: 130, width: 16, height: 10, fill: '#f7c6d4', stroke: OFFICE_OUTLINE, strokeWidth: 1.2 }),
          h('rect', { x: 68, y: 130, width: 16, height: 3, fill: '#fbe0e8' }),
          h('rect', { x: 70, y: 133, width: 4, height: 4, fill: '#f5d9a0' }),
          h('rect', { x: 71, y: 134, width: 2, height: 2, fill: '#f7c6d4' }),
          h('rect', { x: 77, y: 133, width: 4, height: 4, fill: '#f5d9a0' }),
          h('rect', { x: 78, y: 134, width: 2, height: 2, fill: '#f7c6d4' }),
          h('rect', { x: 86, y: 134, width: 5, height: 6, fill: '#ffffff', stroke: OFFICE_OUTLINE, strokeWidth: 1 }),
          h('rect', { x: 86, y: 134, width: 5, height: 1, fill: '#7a4b2a' }),
          h('rect', { x: 91, y: 135, width: 2, height: 3, fill: '#ffffff', stroke: OFFICE_OUTLINE, strokeWidth: 1 })))
        nodes.push(h('g', { key: 'boxes' },
          h('rect', { x: 240, y: 142, width: 24, height: 16, fill: '#c9935f', stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
          h('rect', { x: 249, y: 142, width: 4, height: 16, fill: '#e6c08f', opacity: 0.65 }),
          h('rect', { x: 246, y: 128, width: 18, height: 14, fill: '#d7a36d', stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
          h('rect', { x: 250, y: 133, width: 8, height: 4, fill: '#f5e3c4' })))
        nodes.push(officeCatNode(242, 116, { fur: '#e8a25c', dark: '#b9733c', belly: '#f7d9ad', eye: '#4e7a3a' }, true, 'cat'))
      } else if (status === 'doing') {
        nodes.push(h('g', { key: 'printer' },
          h('rect', { x: 16, y: 128, width: 26, height: 30, fill: '#c8ccd6', stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
          h('rect', { x: 20, y: 122, width: 18, height: 6, fill: '#f5f2ea', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 21, y: 138, width: 16, height: 3, fill: '#7c8798' }),
          h('rect', { className: 'dsh-tb-office-led', x: 36, y: 134, width: 3, height: 3, fill: '#61e39e' })))
        nodes.push(h('g', { key: 'coffee' },
          h('rect', { x: 63, y: 144, width: 3, height: 14, fill: OFFICE_DESK_DARK }),
          h('rect', { x: 88, y: 144, width: 3, height: 14, fill: OFFICE_DESK_DARK }),
          h('rect', { x: 60, y: 140, width: 34, height: 4, fill: OFFICE_DESK, stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 60, y: 140, width: 34, height: 1, fill: '#e2a975' }),
          h('rect', { x: 64, y: 124, width: 13, height: 16, fill: '#3a4254', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 64, y: 124, width: 13, height: 3, fill: '#56617a' }),
          h('rect', { x: 69, y: 134, width: 3, height: 3, fill: '#1f2535' }),
          h('rect', { x: 74, y: 128, width: 2, height: 2, fill: '#ff7a7a' }),
          h('rect', { x: 74, y: 131, width: 2, height: 2, fill: '#61e39e' }),
          h('rect', { x: 68, y: 136, width: 5, height: 4, fill: '#ffffff', stroke: OFFICE_OUTLINE, strokeWidth: 1 }),
          h('rect', { x: 84, y: 134, width: 5, height: 6, fill: '#ffffff', stroke: OFFICE_OUTLINE, strokeWidth: 1 }),
          h('rect', { x: 84, y: 134, width: 5, height: 1, fill: '#7a4b2a' }),
          h('rect', { x: 89, y: 135, width: 2, height: 3, fill: '#ffffff', stroke: OFFICE_OUTLINE, strokeWidth: 1 }),
          h('rect', { x: 68, y: 120, width: 2, height: 2, fill: '#ffffff', opacity: 0.45 }),
          h('rect', { x: 72, y: 118, width: 2, height: 2, fill: '#ffffff', opacity: 0.3 })))
        nodes.push(h('g', { key: 'robot' },
          h('rect', { x: 103, y: 134, width: 3, height: 2, fill: '#ff7a7a' }),
          h('rect', { x: 104, y: 136, width: 1, height: 4, fill: '#56617a' }),
          h('rect', { x: 100, y: 140, width: 9, height: 7, fill: '#c6d6e8', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 102, y: 142, width: 2, height: 2, fill: '#4fd6ff' }),
          h('rect', { x: 106, y: 142, width: 2, height: 2, fill: '#4fd6ff' }),
          h('rect', { x: 99, y: 146, width: 11, height: 9, fill: '#9fb3cc', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 97, y: 148, width: 2, height: 5, fill: '#7f92aa' }),
          h('rect', { x: 110, y: 148, width: 2, height: 5, fill: '#7f92aa' }),
          h('rect', { x: 100, y: 155, width: 4, height: 3, fill: '#56617a' }),
          h('rect', { x: 105, y: 155, width: 4, height: 3, fill: '#56617a' })))
        nodes.push(h('g', { key: 'server' },
          h('rect', { x: 238, y: 106, width: 30, height: 52, fill: '#364158', stroke: OFFICE_OUTLINE, strokeWidth: 3 }),
          h('rect', { x: 242, y: 112, width: 22, height: 11, fill: '#263146' }),
          h('rect', { x: 242, y: 126, width: 22, height: 11, fill: '#263146' }),
          h('rect', { x: 242, y: 140, width: 22, height: 11, fill: '#263146' }),
          h('rect', { className: 'dsh-tb-office-led', x: 245, y: 115, width: 4, height: 4, fill: '#61e39e' }),
          h('rect', { className: 'dsh-tb-office-led', x: 253, y: 115, width: 4, height: 4, fill: '#ffcf5c', style: { animationDelay: '-0.6s' } }),
          h('rect', { className: 'dsh-tb-office-led', x: 245, y: 129, width: 4, height: 4, fill: '#ff8c7a', style: { animationDelay: '-1.1s' } }),
          h('rect', { x: 253, y: 129, width: 4, height: 4, fill: '#8fc8ff' }),
          h('rect', { className: 'dsh-tb-office-led', x: 245, y: 143, width: 4, height: 4, fill: '#61e39e', style: { animationDelay: '-0.3s' } }),
          h('rect', { x: 253, y: 143, width: 4, height: 4, fill: '#ffcf5c' })))
        nodes.push(officeCatNode(244, 92, { fur: '#d9d4cc', dark: '#9c958c', belly: '#f7f4ee', eye: '#4e7a3a' }, false, 'cat'))
      } else if (status === 'done') {
        const leaf = ['#4f9362', '#356f49']
        nodes.push(h('g', { key: 'plant' },
          h('rect', { x: 16, y: 136, width: 22, height: 22, fill: '#b06f4d', stroke: OFFICE_OUTLINE, strokeWidth: 3 }),
          h('rect', { x: 20, y: 142, width: 14, height: 3, fill: '#8a5139' }),
          h('rect', { x: 25, y: 114, width: 4, height: 22, fill: leaf[1] }),
          h('rect', { x: 14, y: 122, width: 12, height: 8, fill: leaf[0] }),
          h('rect', { x: 28, y: 112, width: 12, height: 9, fill: leaf[0] }),
          h('rect', { x: 20, y: 108, width: 10, height: 10, fill: leaf[1] }),
          h('rect', { x: 30, y: 128, width: 10, height: 7, fill: leaf[1] })))
        nodes.push(h('g', { key: 'printer' },
          h('rect', { x: 236, y: 128, width: 30, height: 30, fill: '#d3d7df', stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
          h('rect', { x: 240, y: 122, width: 22, height: 6, fill: '#f5f2ea', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 241, y: 138, width: 20, height: 3, fill: '#7c8798' }),
          h('rect', { className: 'dsh-tb-office-led', x: 258, y: 134, width: 3, height: 3, fill: '#61e39e' })))
        nodes.push(h('g', { key: 'trophy' },
          h('rect', { x: 98, y: 146, width: 26, height: 3, fill: '#8a5a38' }),
          h('rect', { x: 100, y: 149, width: 22, height: 9, fill: '#5a3f2e', stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
          h('rect', { x: 103, y: 129, width: 3, height: 3, fill: '#f0b84a' }),
          h('rect', { x: 116, y: 129, width: 3, height: 3, fill: '#f0b84a' }),
          h('rect', { x: 106, y: 126, width: 10, height: 10, fill: '#ffd166', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 110, y: 129, width: 2, height: 2, fill: '#fff7d6' }),
          h('rect', { x: 109, y: 136, width: 4, height: 5, fill: '#e0a93a' }),
          h('rect', { x: 105, y: 141, width: 12, height: 4, fill: '#c98a2e' })))
        const confetti = [
          { x: 84, y: 118, w: 3, h: 2, fill: '#e07b71' }, { x: 90, y: 134, w: 2, h: 3, fill: '#7fb8e6' },
          { x: 94, y: 150, w: 3, h: 2, fill: '#f0bf61' }, { x: 126, y: 116, w: 2, h: 3, fill: '#b79ce2' },
          { x: 130, y: 132, w: 3, h: 2, fill: '#7fc28c' }, { x: 140, y: 120, w: 2, h: 2, fill: '#e07b71' },
          { x: 146, y: 142, w: 3, h: 2, fill: '#f0bf61' }, { x: 152, y: 130, w: 2, h: 3, fill: '#7fb8e6' },
          { x: 136, y: 152, w: 3, h: 2, fill: '#b79ce2' }, { x: 116, y: 112, w: 2, h: 2, fill: '#7fc28c' },
          { x: 74, y: 154, w: 3, h: 2, fill: '#f0bf61' }, { x: 160, y: 154, w: 2, h: 2, fill: '#e07b71' },
        ]
        nodes.push(h('g', { key: 'confetti' }, confetti.map((piece, index) => h('rect', {
          key: `confetti-${index}`, x: piece.x, y: piece.y, width: piece.w, height: piece.h, fill: piece.fill,
          transform: `rotate(${(index % 3) * 28 - 28} ${piece.x + piece.w / 2} ${piece.y + piece.h / 2})`,
        }))))
        nodes.push(officeCatNode(242, 114, { fur: '#3b3b4a', dark: '#22222d', belly: '#f5f0e6', eye: '#ffd166' }, false, 'cat'))
      } else {
        const leaf = ['#6d7fa8', '#4b5a84']
        nodes.push(h('g', { key: 'plant' },
          h('rect', { x: 16, y: 136, width: 22, height: 22, fill: '#b06f4d', stroke: OFFICE_OUTLINE, strokeWidth: 3 }),
          h('rect', { x: 20, y: 142, width: 14, height: 3, fill: '#8a5139' }),
          h('rect', { x: 25, y: 114, width: 4, height: 22, fill: leaf[1] }),
          h('rect', { x: 14, y: 122, width: 12, height: 8, fill: leaf[0] }),
          h('rect', { x: 28, y: 112, width: 12, height: 9, fill: leaf[0] }),
          h('rect', { x: 20, y: 108, width: 10, height: 10, fill: leaf[1] }),
          h('rect', { x: 30, y: 128, width: 10, height: 7, fill: leaf[1] })))
        nodes.push(h('g', { key: 'lamp' },
          h('rect', { x: 42, y: 112, width: 28, height: 20, fill: '#ffe9a8', opacity: 0.16 }),
          h('rect', { x: 48, y: 154, width: 14, height: 4, fill: '#5a4a7a', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 54, y: 122, width: 2.5, height: 32, fill: '#7a6a9c' }),
          h('rect', { x: 46, y: 110, width: 18, height: 14, fill: '#ffe9a8', stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
          h('rect', { x: 50, y: 114, width: 2, height: 8, fill: '#f0d27a', opacity: 0.6 }),
          h('rect', { x: 58, y: 114, width: 2, height: 8, fill: '#f0d27a', opacity: 0.6 })))
        nodes.push(h('g', { key: 'beanbag', transform: 'translate(90 136)' },
          h('rect', { x: 0, y: 10, width: 36, height: 12, fill: '#5d4c80', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 4, y: 6, width: 28, height: 8, fill: '#75629f' }),
          h('rect', { x: 8, y: 3, width: 20, height: 6, fill: '#8b76b8' }),
          h('rect', { x: 12, y: 5, width: 12, height: 5, fill: '#c9b8ef' }),
          h('rect', { x: 16, y: 1, width: 9, height: 4, fill: '#f0e6c8', stroke: OFFICE_OUTLINE, strokeWidth: 1 }),
          h('rect', { x: 18, y: 1, width: 1, height: 4, fill: '#c9b27e' }),
          h('rect', { x: 17, y: 6, width: 2, height: 2, fill: '#fff7d6' })))
        nodes.push(h('g', { key: 'cabinet' },
          h('rect', { x: 238, y: 112, width: 28, height: 46, fill: '#9b8fb8', stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
          h('rect', { x: 242, y: 117, width: 20, height: 11, fill: '#b5a9d1', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 242, y: 132, width: 20, height: 11, fill: '#b5a9d1', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 242, y: 147, width: 20, height: 7, fill: '#b5a9d1', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
          h('rect', { x: 250, y: 121, width: 4, height: 2, fill: OFFICE_OUTLINE }),
          h('rect', { x: 250, y: 136, width: 4, height: 2, fill: OFFICE_OUTLINE })))
        nodes.push(officeCatNode(242, 100, { fur: '#8f93a8', dark: '#64687c', belly: '#d9dce8', eye: '#4e7a3a' }, true, 'cat'))
      }
      return nodes
    }

    function officeRowGroupNodes(grid, theme) {
      const nodes = []
      grid.walkways.forEach((walkway, index) => {
        nodes.push(h('rect', {
          key: `walkway-fill-${index}`, className: 'dsh-tb-office-walkway',
          x: 14, y: walkway.y, width: 252, height: walkway.height, fill: 'rgba(255,255,255,0.18)',
        }))
      })
      grid.pairDividers.forEach((divider, index) => {
        nodes.push(
          h('rect', {
            key: `pair-divider-${index}`, className: 'dsh-tb-office-pair-divider',
            x: 14, y: divider.y - 1.2, width: 252, height: 2.4, fill: theme.trim, opacity: 0.82,
          }),
          h('rect', {
            key: `pair-divider-left-${index}`, className: 'dsh-tb-office-pair-divider',
            x: 12, y: divider.y - 3, width: 3.2, height: 6, fill: theme.trim, opacity: 0.92,
          }),
          h('rect', {
            key: `pair-divider-right-${index}`, className: 'dsh-tb-office-pair-divider',
            x: 264.8, y: divider.y - 3, width: 3.2, height: 6, fill: theme.trim, opacity: 0.92,
          }))
      })
      return nodes
    }

    function officeWorkstationRow(rowIndex, grid, status, theme, rowItems, onEmptySeat, onWorkerClick, drag) {
      const y = grid.rowCenters[rowIndex]
      const scale = grid.scale
      const deskTop = -5 * scale
      const deskHeight = -deskTop
      const monitorHeight = Math.min(11, Math.max(7, 5 * scale))
      const monitorWidth = Math.min(15, Math.max(10, 7.8 * scale))
      const monitorTop = deskTop - 1.5 - monitorHeight
      const keyboardWidth = Math.min(12, Math.max(7, 6 * scale))
      const nodes = []
      for (const group of grid.groups) {
        nodes.push(
          h('rect', {
            key: `desk-shadow-${group.startColumn}`, x: group.x + 1, y: -0.5, width: group.width - 2, height: 4,
            fill: 'rgba(45,32,35,0.2)',
          }),
          h('rect', {
            key: `desk-${group.startColumn}`, x: group.x, y: deskTop, width: group.width, height: deskHeight,
            fill: OFFICE_DESK, stroke: OFFICE_OUTLINE, strokeWidth: 1.2,
          }),
          h('rect', {
            key: `desk-top-${group.startColumn}`, x: group.x, y: deskTop, width: group.width,
            height: Math.min(2.2, deskHeight * 0.28), fill: '#e2a975',
          }),
          h('rect', {
            key: `desk-edge-${group.startColumn}`, x: group.x, y: -1.6, width: group.width, height: 1.6,
            fill: OFFICE_DESK_DARK, opacity: 0.55,
          }))
        for (let local = 1; local < group.columns; local += 1) {
          const dividerX = group.x + local * grid.cellW
          nodes.push(h('rect', {
            key: `divider-${group.startColumn}-${local}`,
            x: dividerX - 1, y: deskTop - 6, width: 2, height: deskHeight + 6,
            fill: 'rgba(51,42,61,0.22)',
          }))
        }
      }
      for (let column = 0; column < grid.cols; column += 1) {
        const cx = grid.columns[column]
        const worker = rowItems[column]
        const drafting = worker !== undefined && worker.hasDraft === true && worker.archived !== true
        const processing = worker !== undefined && worker.running === true
          && worker.pendingKind === undefined && worker.unread !== true
        const active = drafting || processing
        const screenWidth = monitorWidth - 2.4
        const screenHeight = monitorHeight - 1.8
        const screenX = cx - screenWidth / 2
        const screenY = monitorTop + 1.2
        nodes.push(
          h('rect', { key: `stand-${column}`, x: cx - 1.2, y: deskTop - 1.5, width: 2.4, height: 1.5, fill: OFFICE_MONITOR_DARK }),
          h('rect', { key: `monitor-${column}`, x: cx - monitorWidth / 2, y: monitorTop, width: monitorWidth, height: monitorHeight, rx: 1, fill: OFFICE_MONITOR, stroke: OFFICE_OUTLINE, strokeWidth: 1 }),
          h('rect', {
            key: `screen-${column}`,
            className: active ? 'dsh-tb-office-screen is-lit' : 'dsh-tb-office-screen is-off',
            x: screenX, y: screenY, width: screenWidth, height: screenHeight, rx: 0.5,
            fill: active ? theme.screen : OFFICE_SCREEN_OFF,
          }))
        if (active) {
          if (drafting && !processing) {
            nodes.push(
              h('rect', { key: `draft-line-${column}`, x: screenX + 1.2, y: screenY + 2.4, width: screenWidth * 0.54, height: 0.8, fill: 'rgba(255,255,255,0.76)' }),
              h('rect', { key: `draft-cursor-${column}`, x: screenX + 1.2 + screenWidth * 0.54 + 0.7, y: screenY + 1.8, width: 1, height: 2.2, fill: '#ffffff' }))
          } else {
            nodes.push(
              h('rect', { key: `line-a-${column}`, x: screenX + 1.2, y: screenY + 1.2, width: screenWidth * 0.52, height: 0.7, fill: 'rgba(255,255,255,0.82)' }),
              h('rect', { key: `line-b-${column}`, x: screenX + 1.2, y: screenY + 2.6, width: screenWidth * 0.34, height: 0.7, fill: 'rgba(255,255,255,0.58)' }),
              h('rect', { key: `cursor-${column}`, x: screenX + 1.2 + screenWidth * 0.34 + 0.6, y: screenY + 2.5, width: 1, height: 0.9, fill: '#ffffff' }))
          }
        } else {
          nodes.push(
            h('rect', { key: `glare-${column}`, x: screenX + 1.4, y: screenY + 2.6, width: screenWidth * 0.24, height: 0.6, fill: 'rgba(255,255,255,0.08)' }),
            h('rect', { key: `standby-${column}`, x: cx + monitorWidth / 2 - 2.2, y: monitorTop + monitorHeight - 1.6, width: 1, height: 1, fill: '#5a6478' }))
        }
        nodes.push(h('rect', {
          key: `keyboard-${column}`,
          x: cx - keyboardWidth / 2, y: deskTop + 1.8, width: keyboardWidth, height: 1.7, fill: '#d9d2c4',
        }))
        if (worker !== undefined) {
          const plate = officeNamePlate(worker.title, grid.name)
          if (plate !== null) {
            const { label, fontSize, width: tagWidth, estimate } = plate
            const tagHeight = grid.name.tagHeight
            const tagTop = grid.name.tagTop
            const innerWidth = tagWidth - 3
            const textOptions = {
              key: `name-text-${column}`,
              className: 'dsh-tb-office-nameplate-text',
              x: cx,
              y: tagTop + tagHeight / 2 + fontSize * 0.36,
              textAnchor: 'middle',
              fontSize,
            }
            if (estimate > innerWidth) {
              textOptions.textLength = innerWidth
              textOptions.lengthAdjust = 'spacingAndGlyphs'
            }
            nodes.push(h('g', {
              key: `nameplate-${column}`,
              className: `dsh-tb-office-nameplate${drag !== undefined && drag !== null && drag.walkingIds instanceof Set && drag.walkingIds.has(worker.sessionId) ? ' is-walking-away' : ''}${drag !== undefined && drag !== null && drag.arrivedIds instanceof Set && drag.arrivedIds.has(worker.sessionId) ? ' is-arriving' : ''}`,
              'data-office-name': worker.sessionId,
            },
            h('rect', {
              key: `nameplate-shadow-${column}`,
              className: 'dsh-tb-office-nameplate-shadow',
              x: cx - tagWidth / 2 + 0.5, y: tagTop + 0.8, width: tagWidth, height: tagHeight, rx: 1.6,
            }),
            h('rect', {
              key: `nameplate-bg-${column}`,
              className: 'dsh-tb-office-nameplate-bg',
              x: cx - tagWidth / 2, y: tagTop, width: tagWidth, height: tagHeight, rx: 1.6,
            }),
            h('text', textOptions, label)))
          }
        } else if (onEmptySeat !== undefined) {
          const plusY = monitorTop + monitorHeight / 2
          nodes.push(h('g', {
            key: `empty-${column}`,
            className: 'dsh-tb-office-empty',
            'data-office-empty': `${status}-${rowIndex}-${column}`,
            onClick: (event) => {
              event.stopPropagation()
              onEmptySeat(event, { status, rowIndex, column })
            },
          },
          h('rect', {
            key: `empty-hit-${column}`,
            className: 'dsh-tb-office-empty-hit',
            x: cx - 24, y: monitorTop - 2.5, width: 48, height: -monitorTop + 3.5, rx: 3,
          }),
          h('rect', {
            key: `empty-plus-h-${column}`,
            className: 'dsh-tb-office-empty-plus',
            x: cx - 4, y: plusY - 0.8, width: 8, height: 1.6, rx: 0.4, fill: '#fff4dc',
          }),
          h('rect', {
            key: `empty-plus-v-${column}`,
            className: 'dsh-tb-office-empty-plus',
            x: cx - 0.8, y: plusY - 4, width: 1.6, height: 8, rx: 0.4, fill: '#fff4dc',
          })))
        }
      }
      const columnAtEvent = (event) => {
        const svg = event.currentTarget.ownerSVGElement
        const matrix = event.currentTarget.getScreenCTM?.()
        if (svg === null || svg === undefined || matrix === null || matrix === undefined) return -1
        const point = svg.createSVGPoint()
        point.x = event.clientX
        point.y = event.clientY
        const local = point.matrixTransform(matrix.inverse())
        return Math.floor((local.x - 14) / grid.cellW)
      }
      const handleRowClick = onWorkerClick === undefined && onEmptySeat === undefined
        ? undefined
        : (event) => {
          const column = columnAtEvent(event)
          if (column < 0 || column >= grid.cols) return
          const worker = rowItems[column]
          if (worker !== undefined) {
            if (onWorkerClick !== undefined) onWorkerClick(worker)
          } else if (onEmptySeat !== undefined) {
            onEmptySeat(event, { status, rowIndex, column })
          }
        }
      const dragEnabled = drag !== undefined && drag !== null && drag.enabled === true
        && typeof drag.onWorkerDragStart === 'function'
      const handleRowPointerDown = dragEnabled
        ? (event) => {
          const column = columnAtEvent(event)
          if (column < 0 || column >= grid.cols) return
          const worker = rowItems[column]
          if (worker !== undefined) drag.onWorkerDragStart(event, worker)
        }
        : undefined
      return h('g', {
        key: `workstations-${rowIndex}`,
        className: `dsh-tb-office-workstations${dragEnabled ? ' is-draggable' : ''}`,
        transform: `translate(0 ${y.toFixed(2)})`,
        onClick: handleRowClick,
        onPointerDown: handleRowPointerDown,
      }, nodes)
    }

    function officeCompressedArea(extra, t, status, spotlighted, y = 584, expanded = false, onToggle) {
      const baseY = y
      const label = expanded
        ? t('office.compressedCollapse')
        : t('office.compressed', { count: extra })
      const hint = expanded ? t('office.compressedCollapseHint') : t('office.compressedExpandHint')
      const nodes = [
        h('rect', { key: 'panel', x: 10, y: baseY, width: 260, height: 46, rx: 6, fill: '#2d3343', stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
        h('rect', { key: 'panel-inner', x: 14, y: baseY + 4, width: 252, height: 38, rx: 4, fill: 'rgba(255,255,255,0.04)' }),
        h('rect', { key: 'divider', x: 56, y: baseY + 12, width: 2, height: 22, fill: 'rgba(255,255,255,0.18)' }),
      ]
      const shirts = ['#e9776b', '#6aa1d8', '#eab34f', '#7abf89', '#a986d9', '#e58eb4']
      for (let index = 0; index < 9; index += 1) {
        const x = 19 + (index % 3) * 11
        const y = baseY + 7 + Math.floor(index / 3) * 9
        nodes.push(
          h('rect', { key: `mini-body-${index}`, x: x + 1, y: y + 4, width: 7, height: 6, fill: shirts[index % shirts.length] }),
          h('rect', { key: `mini-head-${index}`, x, y, width: 9, height: 7, fill: '#f2c9a0', stroke: OFFICE_OUTLINE, strokeWidth: 0.8 }))
      }
      nodes.push(h('text', {
        key: 'label', x: 68, y: baseY + 29, fill: '#f4efe6', fontSize: 11, fontWeight: 500,
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
      }, label))
      return h('g', {
        key: 'compressed',
        className: `dsh-tb-office-compressed${spotlighted ? ' is-spotlight' : ''}${expanded ? ' is-expanded' : ''}`,
        'data-office-compressed': status,
        'data-office-compressed-expanded': expanded ? 'true' : undefined,
        role: 'button',
        tabIndex: 0,
        'aria-label': label,
        title: hint,
        onClick: (event) => {
          event.stopPropagation()
          if (typeof onToggle === 'function') onToggle(status)
        },
        onKeyDown: (event) => {
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          event.stopPropagation()
          if (typeof onToggle === 'function') onToggle(status)
        },
      }, nodes)
    }

    function officeCompressedFooter(status, t, onToggle) {
      const theme = OFFICE_THEMES[status]
      const patternId = `dsh-tb-office-compressed-floor-${status}`
      return h('svg', {
        viewBox: '0 0 280 56',
        preserveAspectRatio: 'xMidYMid meet',
        shapeRendering: 'crispEdges',
      },
      h('defs', { key: 'defs' },
        h('pattern', { id: patternId, width: 32, height: 32, patternUnits: 'userSpaceOnUse' },
          h('rect', { width: 32, height: 32, fill: theme.floor }),
          h('rect', { x: 0, y: 0, width: 16, height: 16, fill: theme.floorAlt }),
          h('rect', { x: 16, y: 16, width: 16, height: 16, fill: theme.floorAlt }))),
      h('rect', { key: 'floor', x: 0, y: 0, width: 280, height: 56, fill: `url(#${patternId})` }),
      officeCompressedArea(0, t, status, false, 0, true, onToggle))
    }

    function officeColumnSvg(status, items, t, onHover, onLeave, onWorkerMenu, spotlight, onEmptySeat, onWorkerClick, drag, layout = OFFICE_LAYOUT_WIDE, stretch = false, expanded = false, onToggleCompressed, showCompressed = true) {
      const theme = OFFICE_THEMES[status]
      const canExpand = items.length > layout.cap
      const isExpanded = expanded === true && canExpand
      const displayed = isExpanded ? items : items.slice(0, layout.cap)
      const extra = Math.max(0, items.length - displayed.length)
      const rows = isExpanded ? Math.max(layout.rows, Math.ceil(items.length / layout.columns)) : layout.rows
      const grid = officeWorkerGrid(rows === layout.rows ? layout : { ...layout, rows })
      const lastRowCenter = grid.rowCenters[grid.rowCenters.length - 1] ?? 0
      const svgHeight = isExpanded
        ? Math.max(640, Math.ceil(lastRowCenter + (showCompressed ? 100 : 44)))
        : 640
      const compressedY = svgHeight - 56
      const patternId = `dsh-tb-office-floor-${status}`
      const elements = [
        h('defs', { key: 'defs' },
          h('pattern', { id: patternId, width: 32, height: 32, patternUnits: 'userSpaceOnUse' },
            h('rect', { width: 32, height: 32, fill: theme.floor }),
            h('rect', { x: 0, y: 0, width: 16, height: 16, fill: theme.floorAlt }),
            h('rect', { x: 16, y: 16, width: 16, height: 16, fill: theme.floorAlt }))),
        h('rect', { key: 'backdrop', x: 0, y: 0, width: 280, height: svgHeight, fill: theme.backdrop }),
        h('rect', { key: 'wall', x: 8, y: 8, width: 264, height: 92, fill: theme.wall, stroke: OFFICE_OUTLINE, strokeWidth: 4 }),
        h('rect', { key: 'wall-low', x: 12, y: 74, width: 256, height: 26, fill: theme.wallLow }),
        h('rect', { key: 'trim', x: 4, y: 94, width: 272, height: 14, fill: theme.trim, stroke: OFFICE_OUTLINE, strokeWidth: 3 }),
        h('rect', { key: 'floor', x: 0, y: 108, width: 280, height: svgHeight - 108, fill: `url(#${patternId})`, stroke: OFFICE_OUTLINE, strokeWidth: 4 }),
      ]
      elements.push(...officeColumnDecorNodes(status, theme))
      elements.push(...officeRowGroupNodes(grid, theme))
      for (let rowIndex = 0; rowIndex < grid.rows; rowIndex += 1) {
        const rowStart = rowIndex * grid.cols
        const rowItems = displayed.slice(rowStart, rowStart + grid.cols)
        rowItems.forEach((row, columnIndex) => {
          elements.push(officeWorkerNode(row, rowStart + columnIndex, grid, onHover, onLeave, onWorkerMenu, spotlight, onWorkerClick, drag))
        })
        elements.push(officeWorkstationRow(rowIndex, grid, status, theme, rowItems, onEmptySeat, onWorkerClick, drag))
      }
      if (canExpand && showCompressed) {
        elements.push(officeCompressedArea(extra, t, status, spotlight?.anchor === 'compressed' && spotlight?.status === status,
          compressedY, isExpanded, onToggleCompressed))
      }
      return h('svg', {
        viewBox: `0 0 280 ${svgHeight}`,
        preserveAspectRatio: stretch ? 'none' : 'xMidYMid meet',
        shapeRendering: 'crispEdges',
        'aria-hidden': 'true',
        focusable: 'false',
      }, elements)
    }

    function OfficeQuickIcon() {
      return h('svg', { width: 13, height: 13, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
        h('circle', { cx: 10.5, cy: 10.5, r: 5.5, stroke: 'currentColor', strokeWidth: 2 }),
        h('path', { d: 'M15 15l4.2 4.2', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }),
        h('path', { d: 'M8.5 9.5h4M8.5 12h2.5', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }))
    }

    function officeAvatarSvg(look, role) {
      if (role === 'president') {
        return h('svg', { viewBox: '0 0 48 48', 'aria-hidden': 'true', focusable: 'false' },
          h('rect', { x: 4, y: 32, width: 40, height: 16, rx: 5, fill: look.shirt }),
          h('rect', { x: 18, y: 31, width: 12, height: 13, fill: '#f5f2ea' }),
          h('rect', { x: 22, y: 34, width: 4, height: 3, fill: look.tie }),
          h('rect', { x: 21, y: 37, width: 6, height: 10, fill: look.tie }),
          h('rect', { x: 13, y: 32, width: 6, height: 14, fill: '#1b2638' }),
          h('rect', { x: 29, y: 32, width: 6, height: 14, fill: '#1b2638' }),
          h('rect', { x: 30, y: 41, width: 4, height: 4, fill: '#ffd166' }),
          h('rect', { x: 20, y: 26, width: 8, height: 7, fill: look.skin }),
          h('rect', { x: 12, y: 9, width: 24, height: 21, fill: look.skin }),
          h('rect', { x: 12, y: 6, width: 24, height: 8, fill: look.hair }),
          h('rect', { x: 10, y: 12, width: 3, height: 10, fill: look.hair }),
          h('rect', { x: 35, y: 12, width: 3, height: 10, fill: look.hair }),
          h('rect', { x: 10, y: 18, width: 3, height: 4, fill: 'rgba(255,255,255,0.28)' }),
          h('rect', { x: 35, y: 18, width: 3, height: 4, fill: 'rgba(255,255,255,0.28)' }),
          h('rect', { x: 16, y: 17, width: 4, height: 1, fill: '#3b3b4a', opacity: 0.7 }),
          h('rect', { x: 28, y: 17, width: 4, height: 1, fill: '#3b3b4a', opacity: 0.7 }),
          h('rect', { x: 14, y: 19, width: 9, height: 1.5, fill: '#2a2233' }),
          h('rect', { x: 25, y: 19, width: 9, height: 1.5, fill: '#2a2233' }),
          h('rect', { x: 23, y: 20, width: 2, height: 1, fill: '#2a2233' }),
          h('rect', { x: 14, y: 20, width: 1, height: 4, fill: '#2a2233' }),
          h('rect', { x: 33, y: 20, width: 1, height: 4, fill: '#2a2233' }),
          h('rect', { x: 17, y: 21, width: 2, height: 2, fill: '#2a2233' }),
          h('rect', { x: 29, y: 21, width: 2, height: 2, fill: '#2a2233' }),
          h('rect', { x: 22, y: 26, width: 4, height: 1, fill: '#7b3c36' }))
      }
      return h('svg', { viewBox: '0 0 48 48', 'aria-hidden': 'true', focusable: 'false' },
        h('rect', { x: 6, y: 33, width: 36, height: 15, rx: 5, fill: look.shirt }),
        h('rect', { x: 20, y: 32, width: 8, height: 8, fill: '#f7f3ea', opacity: 0.88 }),
        h('rect', { x: 23, y: 36, width: 2, height: 9, fill: '#e8b84a' }),
        h('rect', { x: 22, y: 42, width: 6, height: 5, rx: 1, fill: '#ffffff' }),
        h('rect', { x: 23.5, y: 43.5, width: 3, height: 1, fill: '#b8bcc8' }),
        h('rect', { x: 20, y: 27, width: 8, height: 7, fill: look.skin }),
        h('rect', { x: 13, y: 11, width: 22, height: 19, fill: look.skin }),
        h('rect', { x: 13, y: 8, width: 22, height: 8, fill: look.hair }),
        h('rect', { x: 11, y: 13, width: 3, height: 9, fill: look.hair }),
        h('rect', { x: 34, y: 13, width: 3, height: 9, fill: look.hair }),
        h('rect', { x: 9, y: 13, width: 3, height: 10, fill: '#2c3245' }),
        h('rect', { x: 36, y: 13, width: 3, height: 10, fill: '#2c3245' }),
        h('rect', { x: 11, y: 10, width: 26, height: 2, fill: '#2c3245' }),
        h('rect', { x: 33, y: 22, width: 5, height: 2, fill: '#2c3245' }),
        h('rect', { x: 16, y: 19, width: 2, height: 2, fill: '#2a2233' }),
        h('rect', { x: 30, y: 19, width: 2, height: 2, fill: '#2a2233' }),
        h('rect', { x: 22, y: 24, width: 4, height: 1, fill: '#7b3c36' }))
    }

    function officeExecBackdropNodes() {
      const nodes = [
        h('rect', { key: 'wall', x: 0, y: 0, width: 1200, height: 112, fill: '#3a2b27' }),
        h('rect', { key: 'wall-sheen', x: 0, y: 0, width: 1200, height: 24, fill: 'rgba(255,255,255,0.035)' }),
        h('rect', { key: 'wall-low', x: 0, y: 58, width: 1200, height: 14, fill: 'rgba(0,0,0,0.16)' }),
        h('rect', { key: 'window-frame', x: 270, y: 8, width: 900, height: 56, fill: '#1b2740', stroke: '#c9a24b', strokeWidth: 3 }),
        h('rect', { key: 'window-sky', x: 276, y: 14, width: 888, height: 44, fill: '#1b2740' }),
        h('rect', { key: 'horizon', x: 276, y: 44, width: 888, height: 14, fill: '#26334d' }),
        h('rect', { key: 'moon', x: 1098, y: 17, width: 10, height: 10, fill: '#ffe9a8' }),
        h('rect', { key: 'moon-cut', x: 1102, y: 19, width: 4, height: 4, fill: '#1b2740' }),
        h('rect', { key: 'star-1', x: 310, y: 22, width: 2, height: 2, fill: '#dfe9ff' }),
        h('rect', { key: 'star-2', x: 352, y: 28, width: 1.5, height: 1.5, fill: '#dfe9ff' }),
        h('rect', { key: 'star-3', x: 420, y: 19, width: 2, height: 2, fill: '#dfe9ff' }),
        h('rect', { key: 'star-4', x: 520, y: 26, width: 1.5, height: 1.5, fill: '#dfe9ff' }),
        h('rect', { key: 'star-5', x: 640, y: 21, width: 2, height: 2, fill: '#dfe9ff' }),
        h('rect', { key: 'star-6', x: 760, y: 29, width: 1.5, height: 1.5, fill: '#dfe9ff' }),
        h('rect', { key: 'star-7', x: 930, y: 20, width: 2, height: 2, fill: '#dfe9ff' }),
        h('rect', { key: 'star-8', x: 1020, y: 30, width: 1.5, height: 1.5, fill: '#dfe9ff' }),
        h('rect', { key: 'win-v1', x: 565, y: 14, width: 5, height: 44, fill: '#7a6338' }),
        h('rect', { key: 'win-v2', x: 855, y: 14, width: 5, height: 44, fill: '#7a6338' }),
        h('rect', { key: 'win-h', x: 276, y: 34, width: 888, height: 3, fill: '#7a6338' }),
        h('rect', { key: 'trim', x: 0, y: 70, width: 1200, height: 4, fill: '#c9a24b' }),
        h('rect', { key: 'trim-dark', x: 0, y: 74, width: 1200, height: 2, fill: 'rgba(0,0,0,0.35)' }),
        h('rect', { key: 'floor', x: 0, y: 76, width: 1200, height: 36, fill: '#5a3f30' }),
        h('rect', { key: 'runner', x: 20, y: 86, width: 1160, height: 24, fill: '#7a2f2f', opacity: 0.62 }),
        h('rect', { key: 'runner-edge-top', x: 20, y: 86, width: 1160, height: 2, fill: '#c9a24b', opacity: 0.6 }),
        h('rect', { key: 'runner-edge-bottom', x: 20, y: 108, width: 1160, height: 2, fill: '#c9a24b', opacity: 0.6 }),
      ]
      for (let index = 0; index < 12; index += 1) {
        nodes.push(h('rect', { key: `panel-${index}`, x: index * 100, y: 0, width: 2, height: 72, fill: 'rgba(255,255,255,0.035)' }))
      }
      const buildings = [
        { x: 294, w: 34, h: 20, fill: '#2a3852' },
        { x: 334, w: 22, h: 28, fill: '#31415d' },
        { x: 362, w: 40, h: 16, fill: '#28354e' },
        { x: 410, w: 28, h: 24, fill: '#354665' },
        { x: 446, w: 34, h: 14, fill: '#2a3852' },
        { x: 492, w: 24, h: 26, fill: '#31415d' },
        { x: 524, w: 38, h: 18, fill: '#28354e' },
        { x: 590, w: 30, h: 23, fill: '#354665' },
        { x: 632, w: 24, h: 15, fill: '#2a3852' },
        { x: 676, w: 36, h: 27, fill: '#31415d' },
        { x: 720, w: 28, h: 19, fill: '#28354e' },
        { x: 770, w: 40, h: 24, fill: '#354665' },
        { x: 820, w: 26, h: 16, fill: '#2a3852' },
        { x: 866, w: 32, h: 28, fill: '#31415d' },
        { x: 908, w: 24, h: 20, fill: '#28354e' },
        { x: 948, w: 38, h: 17, fill: '#354665' },
        { x: 1002, w: 28, h: 25, fill: '#2a3852' },
        { x: 1040, w: 34, h: 14, fill: '#31415d' },
        { x: 1084, w: 24, h: 21, fill: '#28354e' },
        { x: 1120, w: 36, h: 26, fill: '#354665' },
      ]
      buildings.forEach((building, index) => {
        nodes.push(h('rect', { key: `bld-${index}`, x: building.x, y: 58 - building.h, width: building.w, height: building.h, fill: building.fill }))
        nodes.push(h('rect', { key: `bld-light-${index}`, x: building.x + 4, y: 58 - building.h + 4, width: 3, height: 2, fill: '#ffd98a', opacity: 0.75 }))
        if (building.w > 28) {
          nodes.push(h('rect', { key: `bld-light2-${index}`, x: building.x + building.w - 8, y: 58 - building.h + 8, width: 3, height: 2, fill: '#ffd98a', opacity: 0.55 }))
        }
      })
      nodes.push(
        h('rect', { key: 'plant-glow', x: 1124, y: 62, width: 48, height: 46, fill: '#ffe9a8', opacity: 0.08 }),
        h('rect', { key: 'plant-pot', x: 1138, y: 88, width: 22, height: 20, fill: '#8a5139', stroke: OFFICE_OUTLINE, strokeWidth: 2 }),
        h('rect', { key: 'plant-pot-rim', x: 1136, y: 86, width: 26, height: 4, fill: '#b06f4d', stroke: OFFICE_OUTLINE, strokeWidth: 1.5 }),
        h('rect', { key: 'plant-stem', x: 1147, y: 68, width: 4, height: 20, fill: '#356f49' }),
        h('rect', { key: 'plant-leaf-0', x: 1132, y: 78, width: 13, height: 8, fill: '#4f9362' }),
        h('rect', { key: 'plant-leaf-1', x: 1151, y: 72, width: 14, height: 9, fill: '#4f9362' }),
        h('rect', { key: 'plant-leaf-2', x: 1138, y: 64, width: 11, height: 10, fill: '#356f49' }),
        h('rect', { key: 'plant-leaf-3', x: 1153, y: 82, width: 12, height: 7, fill: '#356f49' }))
      return nodes
    }

    const TaskBoardPresidentOffice = React.memo(function TaskBoardPresidentOffice({
      rows, models, t, onQuickInfo, onQuickLeave, onSecretaryClick, onWorkerMenu,
    }) {
      const modelGroups = Array.isArray(models?.groups) ? models.groups : []
      const modelsStatus = typeof models?.status === 'string' ? models.status : 'idle'
      const defaultSelection = models?.default ?? null
      const fallbackProvider = typeof defaultSelection?.provider === 'string' ? defaultSelection.provider : undefined
      const fallbackModelId = typeof defaultSelection?.model === 'string' ? defaultSelection.model : undefined
      const latestByModel = new Map()
      for (const row of rows ?? []) {
        if (row.archived === true) continue
        const hasSelection = typeof row.modelProvider === 'string' && typeof row.modelId === 'string'
        const provider = hasSelection ? row.modelProvider : fallbackProvider
        const modelId = hasSelection ? row.modelId : fallbackModelId
        if (provider === undefined || modelId === undefined) continue
        const key = `${provider}/${modelId}`
        const previous = latestByModel.get(key)
        if (previous === undefined || row.updatedAt > previous.updatedAt) latestByModel.set(key, row)
      }
      const seen = new Set()
      const entries = []
      for (const group of modelGroups) {
        if (group === null || typeof group !== 'object') continue
        const providerId = typeof group.id === 'string' ? group.id : ''
        if (providerId === '') continue
        const providerName = typeof group.name === 'string' && group.name !== '' ? group.name : providerId
        for (const model of Array.isArray(group.models) ? group.models : []) {
          if (model === null || typeof model !== 'object') continue
          const modelId = typeof model.id === 'string' ? model.id : ''
          if (modelId === '') continue
          const key = `${providerId}/${modelId}`
          if (seen.has(key)) continue
          seen.add(key)
          entries.push({
            key, providerId, providerName, modelId,
            name: typeof model.name === 'string' && model.name !== '' ? model.name : modelId,
            session: latestByModel.get(key),
          })
        }
      }
      const now = Date.now()
      let secretaryNodes
      if (entries.length > 0) {
        secretaryNodes = entries.map((entry) => {
          const session = entry.session
          const hint = session === undefined
            ? t('office.secretaryNoSession')
            : t('office.secretarySessionHint', {
              title: session.title,
              time: relativeTime(session.updatedAt, now, t, session.status === 'done' && !session.running),
            })
          const label = `${entry.providerName} · ${entry.name} · ${hint}`
          const look = officeWorkerLook({ sessionId: entry.key })
          return h('button', {
            key: entry.key,
            type: 'button',
            className: `dsh-tb-office-secretary${session === undefined ? '' : ' is-linked'}`,
            disabled: session === undefined,
            title: label,
            'aria-label': label,
            onClick: session === undefined ? undefined : (event) => { onSecretaryClick(session, event) },
            onContextMenu: session === undefined || onWorkerMenu === undefined ? undefined : (event) => {
              event.preventDefault()
              event.stopPropagation()
              onWorkerMenu(event, session)
            },
          },
          h('span', { className: 'dsh-tb-office-secretary-avatar', 'aria-hidden': true }, officeAvatarSvg(look, 'secretary')),
          h('span', { className: 'dsh-tb-office-secretary-name' }, entry.name))
        })
      } else {
        const message = modelsStatus === 'error'
          ? t('office.modelsError')
          : modelsStatus === 'loading' || modelsStatus === 'idle'
            ? t('office.modelsLoading')
            : t('office.modelsEmpty')
        secretaryNodes = h('div', { className: 'dsh-tb-office-exec-empty' }, message)
      }
      return h('section', { className: 'dsh-tb-office-exec', 'aria-label': t('office.presidentOffice') },
        h('svg', {
          className: 'dsh-tb-office-exec-bg',
          viewBox: '0 0 1200 112',
          preserveAspectRatio: 'none',
          'aria-hidden': 'true',
          focusable: 'false',
        }, officeExecBackdropNodes()),
        h('div', { className: 'dsh-tb-office-exec-head' },
          h('div', { className: 'dsh-tb-office-exec-title' },
            h('span', { className: 'dsh-tb-office-exec-icon', 'aria-hidden': true },
              h('svg', { width: 12, height: 12, viewBox: '0 0 24 24', fill: 'none' },
                h('path', { d: 'M4 17h16l1.5-9-5 3.5L12 5 7.5 11.5 2.5 8 4 17Z', stroke: 'currentColor', strokeWidth: 1.8, strokeLinejoin: 'round' }))),
            h('strong', null, t('office.presidentOffice')),
            entries.length > 0 ? h('span', { className: 'dsh-tb-office-exec-pill' }, t('office.secretaries', { count: entries.length })) : null),
          h('button', {
            type: 'button',
            className: 'dsh-tb-office-quick',
            'aria-label': t('office.quickInfo'),
            onMouseEnter: (event) => { onQuickInfo(event, 'president') },
            onMouseLeave: onQuickLeave,
            onFocus: (event) => { onQuickInfo(event, 'president') },
            onBlur: onQuickLeave,
          },
          h(OfficeQuickIcon),
          h('span', { className: 'dsh-tb-office-quick-label' }, t('office.quickInfoShort')))),
        h('div', { className: 'dsh-tb-office-exec-body' },
          h('div', { className: 'dsh-tb-office-exec-president' },
            h('div', { className: 'dsh-tb-office-exec-avatar', 'aria-hidden': true },
              officeAvatarSvg({ skin: '#f2c9a0', hair: '#3b3b4a', shirt: '#243047', tie: '#b33a3a' }, 'president')),
            h('div', { className: 'dsh-tb-office-exec-meta' },
              h('span', { className: 'dsh-tb-office-exec-role' }, t('office.presidentRole')),
              h('strong', { className: 'dsh-tb-office-exec-name' }, t('office.president')))),
          h('div', {
            className: 'dsh-tb-office-exec-secretaries',
            role: 'group',
            'aria-label': t('office.secretaries', { count: entries.length }),
          }, secretaryNodes)))
    })

    const TaskBoardOfficeScene = React.memo(function TaskBoardOfficeScene({
      groups, t, onHover, onLeave, onQuickInfo, onQuickLeave, onWorkerMenu, spotlight, onEmptySeat, onWorkerClick,
      dragEnabled = false, draggingId = null, dragOver = null, onWorkerDragStart,
      walkingIds = null, arrivedIds = null, walkTargets = null, layout = OFFICE_LAYOUT_WIDE, stretch = false,
      expandedStatus = null, onToggleCompressed,
    }) {
      const labelCells = []
      const sceneCells = []
      const drag = { enabled: dragEnabled === true, draggingId, overStatus: dragOver, walkingIds, arrivedIds, onWorkerDragStart }
      STATUSES.forEach((status, index) => {
        const items = groups[status] ?? []
        const walkTarget = walkTargets instanceof Set && walkTargets.has(status)
        const isExpanded = expandedStatus === status
        labelCells.push(h('div', {
          key: `label-${status}`,
          className: `dsh-tb-office-column-label is-${status}${dragOver === status ? ' is-drag-over' : ''}${walkTarget ? ' is-walk-target' : ''}`,
          'data-office-drop': status,
        },
        h('span', { className: 'dsh-tb-office-zone-icon', 'data-status': status, 'aria-hidden': true },
          h(MenuItemIcon, { kind: status, size: 15 })),
        h('span', { className: 'dsh-tb-office-column-name' }, t(`status.${status}`)),
        h('span', { className: 'dsh-tb-office-zone-count' }, String(items.length)),
        items.length > layout.cap && !isExpanded
          ? h('span', {
            className: 'dsh-tb-office-zone-overflow',
            title: t('office.compressed', { count: items.length - layout.cap }),
            'aria-label': t('office.compressed', { count: items.length - layout.cap }),
          }, `+${items.length - layout.cap}`)
          : null,
        h('button', {
          type: 'button',
          className: 'dsh-tb-office-quick',
          'aria-label': `${t('office.quickInfo')} · ${t(`status.${status}`)}`,
          onMouseEnter: (event) => onQuickInfo(event, status),
          onMouseLeave: onQuickLeave,
          onFocus: (event) => onQuickInfo(event, status),
          onBlur: onQuickLeave,
        },
        h(OfficeQuickIcon),
        h('span', { className: 'dsh-tb-office-quick-label' }, t('office.quickInfoShort')))))
        const columnClass = `dsh-tb-office-column is-${status}${dragOver === status ? ' is-drag-over' : ''}${walkTarget ? ' is-walk-target' : ''}${isExpanded ? ' is-expanded' : ''}`
        if (isExpanded) {
          sceneCells.push(h('div', {
            key: `scene-${status}`,
            className: columnClass,
            'data-office-drop': status,
            'data-office-expanded': 'true',
          },
          h('div', { className: 'dsh-tb-office-column-expanded' },
            h('div', { className: 'dsh-tb-office-column-scroll' },
              officeColumnSvg(status, items, t, onHover, onLeave, onWorkerMenu, spotlight, onEmptySeat, onWorkerClick, drag, layout, stretch, true, onToggleCompressed, false)),
            h('div', { className: 'dsh-tb-office-column-footer' },
              officeCompressedFooter(status, t, onToggleCompressed)))))
        } else {
          sceneCells.push(h('div', {
            key: `scene-${status}`,
            className: columnClass,
            'data-office-drop': status,
          }, officeColumnSvg(status, items, t, onHover, onLeave, onWorkerMenu, spotlight, onEmptySeat, onWorkerClick, drag, layout, stretch, false, onToggleCompressed, true)))
        }
        if (index < STATUSES.length - 1) {
          labelCells.push(h('div', { key: `label-aisle-${status}`, className: 'dsh-tb-office-label-aisle', 'aria-hidden': true }))
          sceneCells.push(h('div', { key: `aisle-${status}`, className: 'dsh-tb-office-aisle', 'aria-hidden': true }))
        }
      })
      return h(React.Fragment, null,
        h('div', { className: 'dsh-tb-office-labels' }, labelCells),
        h('div', { className: 'dsh-tb-office-scenes' }, sceneCells))
    })

    function officePrefersReducedMotion() {
      return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches === true
    }

    function OfficeWalkingWorker({ look }) {
      return h('svg', {
        className: 'dsh-tb-office-walker-figure', viewBox: '-10 -23 20 26', 'aria-hidden': 'true', focusable: 'false',
      },
      h('ellipse', { cx: 0, cy: 0, rx: 5.8, ry: 1.8, fill: 'rgba(38,28,44,0.18)' }),
      h('g', { className: 'dsh-tb-office-walker-leg is-left' }, h('rect', { x: -4, y: -5, width: 3, height: 5, fill: look.pants })),
      h('g', { className: 'dsh-tb-office-walker-leg is-right' }, h('rect', { x: 1, y: -5, width: 3, height: 5, fill: look.pants })),
      h('rect', { x: -4.5, y: -12.5, width: 9, height: 8, fill: look.shirt }),
      h('rect', { x: -4.5, y: -12.5, width: 9, height: 2, fill: 'rgba(255,255,255,0.18)' }),
      h('g', { className: 'dsh-tb-office-walker-arm is-left' }, h('rect', { x: -6.5, y: -11.5, width: 2, height: 5, fill: look.skin })),
      h('g', { className: 'dsh-tb-office-walker-arm is-right' }, h('rect', { x: 4.5, y: -11.5, width: 2, height: 5, fill: look.skin })),
      h('rect', { x: -4, y: -18.5, width: 8, height: 7, fill: look.skin }),
      h('rect', { x: -4, y: -19.5, width: 8, height: 3, fill: look.hair }),
      h('rect', { x: -4, y: -17.5, width: 2, height: 2, fill: look.hair }),
      h('rect', { x: 2, y: -17.5, width: 2, height: 2, fill: look.hair }),
      h('rect', { x: -2.5, y: -15.5, width: 1, height: 1, fill: '#2a2233' }),
      h('rect', { x: 1.5, y: -15.5, width: 1, height: 1, fill: '#2a2233' }))
    }

    const TaskBoardOffice = React.memo(function TaskBoardOffice({
      groups, rows, models, t, Portal, onClose, onWorkerMenu, onEmptySeat, onWorkerClick,
      suspendKeys = false, suspended = false, dragDisabled = false, onWorkerDrop, actionError = null, onDismissActionError,
      embedded = false,
    }) {
      const closeRef = React.useRef(null)
      const modalRef = React.useRef(null)
      const quickTimer = React.useRef(null)
      const spotlightTimer = React.useRef(null)
      const quoteHideTimer = React.useRef(null)
      const dragHandleRef = React.useRef(null)
      const suppressClickRef = React.useRef(false)
      const suppressHoldRef = React.useRef(false)
      const suppressClickTimerRef = React.useRef(null)
      const onWorkerDropRef = React.useRef(onWorkerDrop)
      const dragEnabledRef = React.useRef(false)
      const walksRef = React.useRef(new Map())
      const arrivedTimersRef = React.useRef(new Map())
      const groupsRef = React.useRef(groups)
      const tRef = React.useRef(t)
      groupsRef.current = groups
      tRef.current = t
      onWorkerDropRef.current = onWorkerDrop
      const [hovered, setHovered] = React.useState(null)
      const [quickInfo, setQuickInfo] = React.useState(null)
      const [quickFilter, setQuickFilter] = React.useState('')
      const [spotlight, setSpotlight] = React.useState(null)
      const [quotes, setQuotes] = React.useState([])
      const [drag, setDrag] = React.useState(null)
      const [walking, setWalking] = React.useState([])
      const [arrived, setArrived] = React.useState([])
      const [expandedStatus, setExpandedStatus] = React.useState(null)
      const layout = useOfficeLayout()
      const layoutRef = React.useRef(layout)
      const appliedLayoutRef = React.useRef(layout)
      layoutRef.current = layout
      const expandedActive = expandedStatus !== null && (groups[expandedStatus]?.length ?? 0) > layout.cap
      React.useEffect(() => {
        if (expandedStatus !== null && (groups[expandedStatus]?.length ?? 0) <= layout.cap) {
          setExpandedStatus(null)
        }
      }, [expandedStatus, groups, layout.cap])
      const toggleCompressed = React.useCallback((status) => {
        if (status === null || status === undefined) return
        setExpandedStatus(previous => previous === status ? null : status)
      }, [])
      const dragEnabled = suspended !== true && dragDisabled !== true && typeof onWorkerDrop === 'function'
      dragEnabledRef.current = dragEnabled
      const clearQuotes = React.useCallback(() => {
        if (quoteHideTimer.current !== null) {
          window.clearTimeout(quoteHideTimer.current)
          quoteHideTimer.current = null
        }
        setQuotes([])
      }, [])
      const clearSpotlight = React.useCallback(() => {
        if (spotlightTimer.current !== null) {
          window.clearTimeout(spotlightTimer.current)
          spotlightTimer.current = null
        }
        setSpotlight(null)
      }, [])
      const hideQuickInfoNow = React.useCallback(() => {
        if (quickTimer.current !== null) {
          window.clearTimeout(quickTimer.current)
          quickTimer.current = null
        }
        setQuickInfo(null)
        setQuickFilter('')
      }, [])
      const showTooltip = React.useCallback((event, row) => {
        if (dragHandleRef.current !== null || walksRef.current.size > 0) return
        clearSpotlight()
        clearQuotes()
        if (quickTimer.current !== null) {
          window.clearTimeout(quickTimer.current)
          quickTimer.current = null
        }
        setQuickInfo(null)
        if (event !== null && typeof event === 'object') {
          setHovered({ row, x: event.clientX, y: event.clientY })
        }
      }, [clearQuotes, clearSpotlight])
      const hideTooltip = React.useCallback(() => { setHovered(null) }, [])
      const showQuickInfo = React.useCallback((event, key) => {
        if (event !== null && typeof event === 'object' && event.currentTarget !== null) {
          clearSpotlight()
          clearQuotes()
          const rect = event.currentTarget.getBoundingClientRect()
          if (quickTimer.current !== null) {
            window.clearTimeout(quickTimer.current)
            quickTimer.current = null
          }
          setHovered(null)
          setQuickFilter('')
          setQuickInfo({ key, left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom })
        }
      }, [clearQuotes, clearSpotlight])
      const holdQuickInfo = React.useCallback(() => {
        if (quickTimer.current !== null) {
          window.clearTimeout(quickTimer.current)
          quickTimer.current = null
        }
      }, [])
      const scheduleQuickInfoHide = React.useCallback(() => {
        if (quickTimer.current !== null) window.clearTimeout(quickTimer.current)
        quickTimer.current = window.setTimeout(() => {
          quickTimer.current = null
          setQuickInfo(null)
          setQuickFilter('')
        }, 160)
      }, [])
      const openQuickInfoSession = React.useCallback((row) => {
        clearSpotlight()
        clearQuotes()
        hideQuickInfoNow()
        setHovered(null)
        if (row === null || typeof row !== 'object') return
        if (typeof onWorkerClick === 'function') onWorkerClick(row)
      }, [clearQuotes, clearSpotlight, hideQuickInfoNow, onWorkerClick])
      const handleWorkerMenu = React.useCallback((event, row) => {
        clearSpotlight()
        clearQuotes()
        hideQuickInfoNow()
        setHovered(null)
        if (onWorkerMenu !== undefined) onWorkerMenu(event, row)
      }, [clearQuotes, clearSpotlight, hideQuickInfoNow, onWorkerMenu])
      const showSecretarySpotlight = React.useCallback((session, event) => {
        hideQuickInfoNow()
        clearQuotes()
        setHovered(null)
        if (spotlightTimer.current !== null) {
          window.clearTimeout(spotlightTimer.current)
          spotlightTimer.current = null
        }
        if (session === null || typeof session !== 'object') {
          setSpotlight(null)
          return
        }
        const sessionId = session.sessionId
        if (typeof sessionId !== 'string' || sessionId === '') {
          setSpotlight(null)
          return
        }
        const modal = modalRef.current
        const width = 276
        const height = 86
        const viewportWidth = typeof window === 'undefined' ? 1280 : window.innerWidth
        const viewportHeight = typeof window === 'undefined' ? 800 : window.innerHeight
        let status
        let index = -1
        for (const candidate of STATUSES) {
          const list = groups[candidate] ?? []
          const found = list.findIndex(row => row.sessionId === sessionId)
          if (found >= 0) {
            status = candidate
            index = found
            break
          }
        }
        let anchor = 'worker'
        let target = null
        if (modal !== null && status !== undefined) {
          for (const worker of modal.querySelectorAll('[data-office-session]')) {
            if (worker.getAttribute('data-office-session') === sessionId) {
              target = worker
              break
            }
          }
          if (target === null && index >= layout.cap) {
            anchor = 'compressed'
            for (const block of modal.querySelectorAll('[data-office-compressed]')) {
              if (block.getAttribute('data-office-compressed') === status) {
                target = block
                break
              }
            }
          }
        }
        let anchorRect = null
        if (target !== null && target instanceof Element) {
          const floor = modal === null ? null : modal.querySelector('.dsh-tb-office-floor')
          if (floor !== null) {
            const before = target.getBoundingClientRect()
            const floorRect = floor.getBoundingClientRect()
            if (before.left < floorRect.left + 8 || before.right > floorRect.right - 8) {
              floor.scrollLeft += (before.left + before.width / 2) - (floorRect.left + floorRect.width / 2)
            }
            if (before.top < floorRect.top + 8) floor.scrollTop -= (floorRect.top + 8) - before.top
            else if (before.bottom > floorRect.bottom - 8) floor.scrollTop += before.bottom - (floorRect.bottom - 8)
          }
          const columnScroll = target.closest('.dsh-tb-office-column-scroll')
          if (columnScroll !== null) {
            const scrollRect = columnScroll.getBoundingClientRect()
            const beforeScroll = target.getBoundingClientRect()
            if (beforeScroll.top < scrollRect.top + 8) {
              columnScroll.scrollTop -= (scrollRect.top + 8) - beforeScroll.top
            } else if (beforeScroll.bottom > scrollRect.bottom - 8) {
              columnScroll.scrollTop += beforeScroll.bottom - (scrollRect.bottom - 8)
            }
          }
          anchorRect = target.getBoundingClientRect()
        } else if (event !== undefined && event !== null && event.currentTarget !== null
          && typeof event.currentTarget.getBoundingClientRect === 'function') {
          anchor = 'secretary'
          anchorRect = event.currentTarget.getBoundingClientRect()
        }
        let placement = 'above'
        let left = viewportWidth / 2 - width / 2
        let top = 96
        if (anchorRect !== null) {
          left = anchorRect.left + anchorRect.width / 2 - width / 2
          if (anchor === 'secretary') {
            placement = 'below'
            top = anchorRect.bottom + 12
            if (top + height > viewportHeight - 8) {
              placement = 'above'
              top = anchorRect.top - height - 12
            }
          } else {
            top = anchorRect.top - height - 12
            if (top < 8) {
              placement = 'below'
              top = anchorRect.bottom + 12
            }
          }
        }
        left = Math.max(8, Math.min(left, viewportWidth - width - 8))
        top = Math.max(8, Math.min(top, viewportHeight - height - 8))
        const anchorCenter = anchorRect === null ? left + width / 2 : anchorRect.left + anchorRect.width / 2
        const tail = Math.max(18, Math.min(width - 18, anchorCenter - left))
        setSpotlight({
          sessionId,
          title: session.title ?? '',
          status: status ?? session.status,
          workspaceTitle: session.workspaceTitle,
          anchor,
          placement,
          left,
          top,
          tail,
          note: anchor === 'compressed' ? 'compressed' : anchor === 'secretary' ? 'hidden' : null,
        })
        spotlightTimer.current = window.setTimeout(() => {
          spotlightTimer.current = null
          setSpotlight(null)
        }, 3000)
      }, [clearQuotes, groups, hideQuickInfoNow, layout])
      const startWorkerDrop = React.useCallback((draggedRow, targetStatus) => {
        const drop = onWorkerDropRef.current
        if (typeof drop !== 'function' || targetStatus === null || targetStatus === undefined) return
        const groupsNow = groupsRef.current !== null && groupsRef.current !== undefined ? groupsRef.current : {}
        let row = draggedRow
        for (const list of Object.values(groupsNow)) {
          if (!Array.isArray(list)) continue
          const found = list.find(item => item !== null && item !== undefined && item.sessionId === draggedRow.sessionId)
          if (found !== undefined) { row = found; break }
        }
        if (row === null || row === undefined) return
        if (row.status === targetStatus || officePrefersReducedMotion()) {
          void drop(row.sessionId, targetStatus)
          return
        }
        const modal = modalRef.current
        if (modal === null) { void drop(row.sessionId, targetStatus); return }
        const targetItems = Array.isArray(groupsNow[targetStatus]) ? groupsNow[targetStatus] : []
        const sorted = targetItems.filter(item => item !== null && item !== undefined && item.sessionId !== row.sessionId)
          .concat([row]).slice()
          .sort((left, right) => (Number(right.pinned) - Number(left.pinned))
            || ((right.updatedAt ?? 0) - (left.updatedAt ?? 0)))
        const index = sorted.findIndex(item => item.sessionId === row.sessionId)
        const targetColumn = modal.querySelector(`.dsh-tb-office-column[data-office-drop="${targetStatus}"]`)
        if (index < 0 || targetColumn === null) { void drop(row.sessionId, targetStatus); return }
        let workerEl = null
        for (const candidate of modal.querySelectorAll('[data-office-session]')) {
          if (candidate.getAttribute('data-office-session') === row.sessionId) { workerEl = candidate; break }
        }
        if (workerEl === null) { void drop(row.sessionId, targetStatus); return }
        const targetSvg = targetColumn.querySelector('svg')
        const targetRect = (targetSvg !== null ? targetSvg : targetColumn).getBoundingClientRect()
        if (targetRect.width <= 0) { void drop(row.sessionId, targetStatus); return }
        const viewBoxParts = targetSvg !== null ? String(targetSvg.getAttribute('viewBox') ?? '').trim().split(/\s+/) : []
        const targetViewBoxHeight = Number(viewBoxParts[3])
        const scaleX = targetRect.width / 280
        const scaleY = targetRect.height > 0
          ? targetRect.height / (Number.isFinite(targetViewBoxHeight) && targetViewBoxHeight > 0 ? targetViewBoxHeight : 640)
          : scaleX
        const targetLayout = layoutRef.current
        const expandedTarget = targetColumn.getAttribute('data-office-expanded') === 'true'
        const targetRows = expandedTarget
          ? Math.max(targetLayout.rows, Math.ceil(sorted.length / targetLayout.columns))
          : targetLayout.rows
        const grid = officeWorkerGrid(targetRows === targetLayout.rows ? targetLayout : { ...targetLayout, rows: targetRows })
        let targetX = 140
        let targetY = 606
        const visibleTarget = expandedTarget || index < targetLayout.cap
        if (visibleTarget) {
          targetX = grid.columns[index % grid.cols]
          targetY = grid.rowCenters[Math.floor(index / grid.cols)] ?? targetY
        } else {
          const floor = modal.querySelector('.dsh-tb-office-floor')
          const floorRect = floor !== null ? floor.getBoundingClientRect() : targetRect
          targetY = Math.max(120, Math.min(630, (Math.min(targetRect.bottom, floorRect.bottom - 22) - targetRect.top) / scaleY))
        }
        let animatedRect = targetRect
        if (expandedTarget && targetSvg !== null) {
          const columnScroll = targetColumn.querySelector('.dsh-tb-office-column-scroll')
          if (columnScroll !== null) {
            const scrollRect = columnScroll.getBoundingClientRect()
            const rowY = targetRect.top + targetY * scaleY
            if (rowY < scrollRect.top + 18 || rowY > scrollRect.bottom - 18) {
              columnScroll.scrollTop += rowY - (scrollRect.top + scrollRect.height / 2)
              animatedRect = targetSvg.getBoundingClientRect()
            }
          }
        }
        const animatedScaleX = animatedRect.width / 280
        const animatedScaleY = animatedRect.height > 0
          ? animatedRect.height / (Number.isFinite(targetViewBoxHeight) && targetViewBoxHeight > 0 ? targetViewBoxHeight : 640)
          : animatedScaleX
        const toX = animatedRect.left + targetX * animatedScaleX
        const toY = animatedRect.top + targetY * animatedScaleY
        const sourceRect = workerEl.getBoundingClientRect()
        const fromX = sourceRect.left + sourceRect.width / 2
        const fromY = sourceRect.bottom
        const distance = Math.hypot(toX - fromX, toY - fromY)
        const duration = Math.min(2760, Math.max(1560, 1380 + distance * 1.65)) * 2
        const look = officeWorkerLook(row)
        const title = typeof row.title === 'string' && row.title !== '' ? row.title : tRef.current('unnamed')
        const quotePool = String(tRef.current('office.walkQuotes') ?? '')
          .split('|').map(item => item.trim()).filter(item => item.length > 0)
        const targetQuote = String(tRef.current(`office.walkMove.${targetStatus}`) ?? '').trim()
        const bubbleLines = []
        if (targetQuote !== '') bubbleLines.push(targetQuote)
        const shuffledQuotes = quotePool.filter(item => item !== targetQuote)
        for (let index = shuffledQuotes.length - 1; index > 0; index -= 1) {
          const swapIndex = Math.floor(Math.random() * (index + 1))
          const temp = shuffledQuotes[index]
          shuffledQuotes[index] = shuffledQuotes[swapIndex]
          shuffledQuotes[swapIndex] = temp
        }
        for (const line of shuffledQuotes) {
          if (bubbleLines.length >= 3) break
          if (!bubbleLines.includes(line)) bubbleLines.push(line)
        }
        const plan = { sessionId: row.sessionId, title, look, targetStatus, fromX, fromY, toX, toY, duration, visibleTarget, bubbles: bubbleLines }
        const arrivedTimer = arrivedTimersRef.current.get(plan.sessionId)
        if (arrivedTimer !== undefined) {
          window.clearTimeout(arrivedTimer)
          arrivedTimersRef.current.delete(plan.sessionId)
        }
        setArrived(current => current.includes(plan.sessionId) ? current.filter(item => item !== plan.sessionId) : current)
        const state = { plan, raf: null, result: null, atEnd: false, finished: false }
        walksRef.current.set(plan.sessionId, state)
        setWalking(previous => [
          ...previous.filter(entry => entry.sessionId !== plan.sessionId),
          { ...plan, x: fromX, y: fromY, bubble: bubbleLines[0] ?? null, bubbleKey: 0 },
        ])
        const nowMs = () => (typeof performance !== 'undefined' && typeof performance.now === 'function'
          ? performance.now() : Date.now())
        const startedAt = nowMs()
        function finish(ok) {
          if (state.finished) return
          state.finished = true
          if (state.raf !== null) {
            window.cancelAnimationFrame(state.raf)
            state.raf = null
          }
          if (walksRef.current.get(plan.sessionId) === state) walksRef.current.delete(plan.sessionId)
          setWalking(previous => previous.filter(entry => entry.sessionId !== plan.sessionId))
          if (ok === true && plan.visibleTarget) {
            const existing = arrivedTimersRef.current.get(plan.sessionId)
            if (existing !== undefined) window.clearTimeout(existing)
            setArrived(current => current.includes(plan.sessionId) ? current : [...current, plan.sessionId])
            const arrivedTimer = window.setTimeout(() => {
              if (arrivedTimersRef.current.get(plan.sessionId) === arrivedTimer) {
                arrivedTimersRef.current.delete(plan.sessionId)
              }
              setArrived(current => current.filter(item => item !== plan.sessionId))
            }, 420)
            arrivedTimersRef.current.set(plan.sessionId, arrivedTimer)
          }
        }
        function step(timestamp) {
          if (walksRef.current.get(plan.sessionId) !== state || state.finished) return
          const elapsed = Math.max(0, timestamp - startedAt)
          const t = Math.min(1, Math.max(0, elapsed / plan.duration))
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
          const x = plan.fromX + (plan.toX - plan.fromX) * eased
          const y = plan.fromY + (plan.toY - plan.fromY) * eased - Math.sin(t * Math.PI) * 9
          let bubble = null
          let bubbleKey = 0
          if (t < 1 && plan.bubbles.length > 0) {
            const bubbleCycle = 1150
            bubbleKey = Math.floor(elapsed / bubbleCycle)
            const within = elapsed - bubbleKey * bubbleCycle
            if (bubbleKey < plan.bubbles.length && within < 900) bubble = plan.bubbles[bubbleKey]
          }
          setWalking(previous => previous.map(entry => entry.sessionId === plan.sessionId
            ? { ...plan, x, y, bubble, bubbleKey }
            : entry))
          if (t >= 1) {
            state.atEnd = true
            state.raf = null
            if (state.result === true) finish(true)
            else if (state.result === false) finish(false)
            return
          }
          state.raf = window.requestAnimationFrame(step)
        }
        state.raf = window.requestAnimationFrame(step)
        Promise.resolve().then(() => drop(row.sessionId, targetStatus)).then((result) => {
          if (walksRef.current.get(plan.sessionId) !== state) return
          state.result = result === true
          if (state.result !== true) finish(false)
          else if (state.atEnd) finish(true)
        }, () => {
          if (walksRef.current.get(plan.sessionId) !== state) return
          state.result = false
          finish(false)
        })
      }, [])
      const beginWorkerDrag = React.useCallback((event, row) => {
        if (!dragEnabledRef.current) return
        if (event === null || event === undefined || event.button !== 0 || event.isPrimary === false) return
        if (event.ctrlKey === true || event.metaKey === true) return
        if (row === null || row === undefined || typeof row.sessionId !== 'string') return
        if (dragHandleRef.current !== null) return
        if (walksRef.current.has(row.sessionId)) return
        const modal = modalRef.current
        if (modal === null) return
        const pointerId = event.pointerId
        const startX = event.clientX
        const startY = event.clientY
        const sessionId = row.sessionId
        const title = typeof row.title === 'string' ? row.title : ''
        const look = officeWorkerLook(row)
        let active = false
        let captured = false
        const handle = { cleanup: null, cancel: null }
        const computeDropStatus = (x, y) => {
          for (const element of modal.querySelectorAll('[data-office-drop]')) {
            const rect = element.getBoundingClientRect()
            if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
              return element.getAttribute('data-office-drop')
            }
          }
          return null
        }
        function cleanup() {
          window.removeEventListener('pointermove', onMove)
          window.removeEventListener('pointerup', onUp)
          window.removeEventListener('pointercancel', onCancel)
          if (captured) {
            captured = false
            try { modal.releasePointerCapture?.(pointerId) } catch { /* pointer capture already released */ }
          }
          if (dragHandleRef.current === handle) dragHandleRef.current = null
        }
        function suppressNextClick() {
          suppressClickRef.current = true
          if (suppressClickTimerRef.current !== null) window.clearTimeout(suppressClickTimerRef.current)
          suppressClickTimerRef.current = window.setTimeout(() => {
            suppressClickTimerRef.current = null
            suppressClickRef.current = false
          }, 120)
        }
        function onMove(moveEvent) {
          if (moveEvent.pointerId !== pointerId) return
          if (!active) {
            const distance = Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY)
            if (distance < 5) return
            active = true
            try {
              modal.setPointerCapture?.(pointerId)
              captured = true
            } catch {
              captured = false
            }
            clearSpotlight()
            clearQuotes()
            hideQuickInfoNow()
            setHovered(null)
            const arrivalTimer = arrivedTimersRef.current.get(sessionId)
            if (arrivalTimer !== undefined) {
              window.clearTimeout(arrivalTimer)
              arrivedTimersRef.current.delete(sessionId)
            }
            setArrived(current => current.includes(sessionId) ? current.filter(item => item !== sessionId) : current)
          }
          if (typeof moveEvent.preventDefault === 'function') moveEvent.preventDefault()
          const overStatus = computeDropStatus(moveEvent.clientX, moveEvent.clientY)
          setDrag({ sessionId, title, look, x: moveEvent.clientX, y: moveEvent.clientY, overStatus })
        }
        function finish(endEvent, cancelled) {
          if (endEvent !== undefined && endEvent !== null && endEvent.pointerId !== undefined && endEvent.pointerId !== pointerId) return
          cleanup()
          if (!active && cancelled !== true) return
          setHovered(null)
          suppressNextClick()
          const dropStatus = cancelled === true || endEvent === undefined || endEvent === null
            ? null
            : computeDropStatus(endEvent.clientX, endEvent.clientY)
          setDrag(null)
          if (dropStatus !== null) startWorkerDrop(row, dropStatus)
        }
        function onUp(upEvent) { finish(upEvent, false) }
        function onCancel(cancelEvent) { finish(cancelEvent, true) }
        handle.cleanup = cleanup
        handle.cancel = () => {
          suppressHoldRef.current = true
          finish(undefined, true)
        }
        dragHandleRef.current = handle
        window.addEventListener('pointermove', onMove, { passive: false })
        window.addEventListener('pointerup', onUp)
        window.addEventListener('pointercancel', onCancel)
      }, [clearQuotes, clearSpotlight, hideQuickInfoNow, startWorkerDrop])
      React.useEffect(() => {
        const releaseHold = () => {
          if (!suppressHoldRef.current) return
          suppressHoldRef.current = false
          suppressClickRef.current = true
          if (suppressClickTimerRef.current !== null) window.clearTimeout(suppressClickTimerRef.current)
          suppressClickTimerRef.current = window.setTimeout(() => {
            suppressClickTimerRef.current = null
            suppressClickRef.current = false
          }, 250)
        }
        const suppressClick = (event) => {
          if (!suppressClickRef.current && !suppressHoldRef.current) return
          suppressClickRef.current = false
          suppressHoldRef.current = false
          if (suppressClickTimerRef.current !== null) {
            window.clearTimeout(suppressClickTimerRef.current)
            suppressClickTimerRef.current = null
          }
          event.preventDefault()
          event.stopPropagation()
        }
        window.addEventListener('pointerup', releaseHold, true)
        window.addEventListener('click', suppressClick, true)
        return () => {
          window.removeEventListener('pointerup', releaseHold, true)
          window.removeEventListener('click', suppressClick, true)
          if (suppressClickTimerRef.current !== null) {
            window.clearTimeout(suppressClickTimerRef.current)
            suppressClickTimerRef.current = null
          }
          suppressClickRef.current = false
          suppressHoldRef.current = false
        }
      }, [])
      React.useEffect(() => () => {
        const handle = dragHandleRef.current
        dragHandleRef.current = null
        if (handle !== null && typeof handle.cleanup === 'function') handle.cleanup()
        for (const state of walksRef.current.values()) {
          state.finished = true
          if (state.raf !== null) window.cancelAnimationFrame(state.raf)
        }
        walksRef.current.clear()
        for (const timer of arrivedTimersRef.current.values()) window.clearTimeout(timer)
        arrivedTimersRef.current.clear()
      }, [])
      React.useEffect(() => {
        if (!suspended && dragDisabled !== true) return undefined
        const handle = dragHandleRef.current
        dragHandleRef.current = null
        if (handle !== null && typeof handle.cleanup === 'function') handle.cleanup()
        if (drag !== null) setDrag(null)
        return undefined
      }, [suspended, dragDisabled, drag])
      React.useEffect(() => {
        if (!suspended) return
        setHovered(null)
        hideQuickInfoNow()
        clearSpotlight()
        clearQuotes()
        for (const state of walksRef.current.values()) {
          state.finished = true
          if (state.raf !== null) window.cancelAnimationFrame(state.raf)
        }
        walksRef.current.clear()
        for (const timer of arrivedTimersRef.current.values()) window.clearTimeout(timer)
        arrivedTimersRef.current.clear()
        setWalking([])
        setArrived([])
      }, [suspended, hideQuickInfoNow, clearSpotlight, clearQuotes])
      React.useEffect(() => {
        if (appliedLayoutRef.current === layout) return
        appliedLayoutRef.current = layout
        const handle = dragHandleRef.current
        if (handle !== null && typeof handle.cancel === 'function') handle.cancel()
        for (const state of walksRef.current.values()) {
          state.finished = true
          if (state.raf !== null) window.cancelAnimationFrame(state.raf)
        }
        walksRef.current.clear()
        for (const timer of arrivedTimersRef.current.values()) window.clearTimeout(timer)
        arrivedTimersRef.current.clear()
        setDrag(null)
        setHovered(null)
        hideQuickInfoNow()
        clearSpotlight()
        clearQuotes()
        setWalking([])
        setArrived([])
      }, [layout, hideQuickInfoNow, clearSpotlight, clearQuotes])
      React.useEffect(() => {
        if (suspended) return undefined
        const findWorker = (modal, sessionId) => {
          for (const worker of modal.querySelectorAll('[data-office-session]')) {
            if (worker.getAttribute('data-office-session') === sessionId) return worker
          }
          return null
        }
        const popQuotes = () => {
          const modal = modalRef.current
          if (modal === null) return
          if (dragHandleRef.current !== null || walksRef.current.size > 0) return
          if (document.querySelector('.dsh-tb-office-spotlight, .dsh-tb-office-quickpop, .dsh-tb-office-tooltip, .dsh-tb-context-menu') !== null) return
          const pool = String(tRef.current('office.quotes') ?? '')
            .split('|')
            .map(item => item.trim())
            .filter(item => item.length > 0)
          if (pool.length === 0) return
          const doing = groupsRef.current?.doing ?? []
          const candidates = []
          const viewportWidth = typeof window === 'undefined' ? 1280 : window.innerWidth
          for (const row of doing) {
            if (row.archived === true || row.running !== true || row.pendingKind !== undefined || row.unread === true) continue
            const worker = findWorker(modal, row.sessionId)
            if (worker === null) continue
            const rect = worker.getBoundingClientRect()
            const centerX = rect.left + rect.width / 2
            if (centerX < 8 || centerX > viewportWidth - 8) continue
            candidates.push({ row, rect })
          }
          if (candidates.length === 0) return
          for (let index = candidates.length - 1; index > 0; index -= 1) {
            const swap = Math.floor(Math.random() * (index + 1))
            const temp = candidates[index]
            candidates[index] = candidates[swap]
            candidates[swap] = temp
          }
          const picked = candidates.slice(0, 2)
          const quotePool = [...pool]
          for (let index = quotePool.length - 1; index > 0; index -= 1) {
            const swap = Math.floor(Math.random() * (index + 1))
            const temp = quotePool[index]
            quotePool[index] = quotePool[swap]
            quotePool[swap] = temp
          }
          const width = 178
          const height = 56
          const placed = []
          const next = []
          picked.forEach((candidate, index) => {
            const centerX = candidate.rect.left + candidate.rect.width / 2
            let left = centerX - width / 2
            left = Math.max(8, Math.min(left, viewportWidth - width - 8))
            let top = candidate.rect.top - height - 8
            let guard = 0
            const overlaps = () => placed.some(item => left < item.left + width + 6
              && left + width + 6 > item.left
              && top < item.top + height + 6
              && top + height + 6 > item.top)
            while (guard < 5 && overlaps()) {
              top -= height + 6
              guard += 1
            }
            top = Math.max(8, top)
            const tail = Math.max(18, Math.min(width - 18, centerX - left))
            placed.push({ left, top })
            next.push({
              key: `${candidate.row.sessionId}-${Date.now()}-${index}`,
              sessionId: candidate.row.sessionId,
              text: quotePool[index % quotePool.length],
              left,
              top,
              tail,
            })
          })
          if (quoteHideTimer.current !== null) {
            window.clearTimeout(quoteHideTimer.current)
            quoteHideTimer.current = null
          }
          setQuotes(next)
          quoteHideTimer.current = window.setTimeout(() => {
            quoteHideTimer.current = null
            setQuotes([])
          }, 3000)
        }
        const initial = window.setTimeout(popQuotes, 1100)
        const interval = window.setInterval(popQuotes, 10000)
        return () => {
          window.clearTimeout(initial)
          window.clearInterval(interval)
          if (quoteHideTimer.current !== null) {
            window.clearTimeout(quoteHideTimer.current)
            quoteHideTimer.current = null
          }
        }
      }, [suspended])
      React.useEffect(() => {
        if (quotes.length === 0) return undefined
        const clear = () => { clearQuotes() }
        window.addEventListener('resize', clear)
        window.addEventListener('scroll', clear, true)
        return () => {
          window.removeEventListener('resize', clear)
          window.removeEventListener('scroll', clear, true)
        }
      }, [quotes.length, clearQuotes])
      React.useEffect(() => {
        if (embedded) return undefined
        const restore = document.activeElement instanceof HTMLElement ? document.activeElement : null
        const modal = modalRef.current
        if (closeRef.current !== null) closeRef.current.focus()
        return () => {
          if (quickTimer.current !== null) {
            window.clearTimeout(quickTimer.current)
            quickTimer.current = null
          }
          if (spotlightTimer.current !== null) {
            window.clearTimeout(spotlightTimer.current)
            spotlightTimer.current = null
          }
          const active = document.activeElement
          const focusedOutside = active instanceof HTMLElement && active !== document.body
            && modal !== null && !modal.contains(active)
          if (restore !== null && !focusedOutside) restore.focus()
        }
      }, [embedded])
      React.useEffect(() => {
        if (embedded) {
          const onKeyDown = (event) => {
            if (event.key !== 'Escape' || dragHandleRef.current === null) return
            event.preventDefault()
            event.stopPropagation()
            const handle = dragHandleRef.current
            if (handle !== null && typeof handle.cancel === 'function') handle.cancel()
          }
          window.addEventListener('keydown', onKeyDown, true)
          return () => { window.removeEventListener('keydown', onKeyDown, true) }
        }
        if (suspendKeys || suspended) return undefined
        const onKeyDown = (event) => {
          if (event.key === 'Escape' && dragHandleRef.current !== null) {
            event.preventDefault()
            event.stopPropagation()
            const handle = dragHandleRef.current
            if (handle !== null && typeof handle.cancel === 'function') handle.cancel()
            return
          }
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            onClose()
            return
          }
          if (event.key === 'Tab') {
            const modal = modalRef.current
            if (modal === null) return
            const focusable = Array.from(modal.querySelectorAll(
              'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            )).filter((element) => element instanceof HTMLElement)
            if (focusable.length === 0) {
              event.preventDefault()
              return
            }
            const first = focusable[0]
            const last = focusable[focusable.length - 1]
            const active = document.activeElement
            const inside = active instanceof Node && modal.contains(active)
            if (event.shiftKey) {
              if (!inside || active === first) {
                event.preventDefault()
                last.focus()
              }
            } else if (!inside || active === last) {
              event.preventDefault()
              first.focus()
            }
          }
        }
        window.addEventListener('keydown', onKeyDown, true)
        return () => { window.removeEventListener('keydown', onKeyDown, true) }
      }, [embedded, onClose, suspendKeys, suspended])
      const counts = {}
      for (const status of STATUSES) counts[status] = groups[status]?.length ?? 0
      const total = STATUSES.reduce((sum, status) => sum + counts[status], 0)
      const now = Date.now()
      const viewportWidth = typeof window === 'undefined' ? 1280 : window.innerWidth
      const viewportHeight = typeof window === 'undefined' ? 800 : window.innerHeight
      let tooltip = null
      if (hovered !== null) {
        const row = hovered.row
        const width = 300
        const height = 150
        let left = hovered.x + 16
        if (left + width > viewportWidth - 8) left = hovered.x - width - 16
        left = Math.max(8, Math.min(left, viewportWidth - width - 8))
        let top = hovered.y + 16
        if (top + height > viewportHeight - 8) top = hovered.y - height - 16
        top = Math.max(8, Math.min(top, viewportHeight - height - 8))
        const timeText = row.status === 'done' && !row.running
          ? t('office.hover.completedAt', { time: relativeTime(row.updatedAt, now, t, false) })
          : t('office.hover.lastActivity', { time: relativeTime(row.updatedAt, now, t, false) })
        const chips = [
          h('span', { key: 'status', className: `dsh-tb-office-chip is-${row.status}` }, t(`status.${row.status}`)),
        ]
        if (row.pendingKind !== undefined) {
          chips.push(h('span', { key: 'pending', className: 'dsh-tb-office-chip is-pending' }, pendingTextOf(row.pending, t)))
        }
        if (row.running) {
          chips.push(h('span', { key: 'running', className: 'dsh-tb-office-chip is-running' }, t('processingBadge')))
        }
        if (row.hasDraft) {
          chips.push(h('span', { key: 'draft', className: 'dsh-tb-office-chip is-draft' }, t('draftBadge')))
        }
        if (row.unread) {
          chips.push(h('span', { key: 'unread', className: 'dsh-tb-office-chip is-unread' }, t('unreadBadge')))
        }
        if (row.archived) {
          chips.push(h('span', { key: 'archived', className: 'dsh-tb-office-chip is-archived' }, t('archived')))
        }
        tooltip = h('div', {
          className: 'dsh-tb-office-tooltip',
          role: 'tooltip',
          style: { left: `${left}px`, top: `${top}px`, width: `${width}px` },
        },
        h('div', { className: 'dsh-tb-office-tooltip-title' }, row.title),
        h('div', { className: 'dsh-tb-office-tooltip-chips' }, chips),
        h('div', { className: 'dsh-tb-office-tooltip-row' }, t('office.hover.workspace', { name: row.workspaceTitle })),
        h('div', { className: 'dsh-tb-office-tooltip-row' }, timeText))
      }
      let quickPanel = null
      if (quickInfo !== null) {
        const key = quickInfo.key
        const target = key === 'president' ? t('office.presidentOffice') : t(`status.${key}`)
        const allList = (key === 'president' ? (rows ?? []) : (groups[key] ?? []))
          .slice()
          .sort((left, right) => right.updatedAt - left.updatedAt)
        const filterText = quickFilter.trim().toLowerCase()
        const list = (filterText === ''
          ? allList
          : allList.filter(row => String(row.title ?? '').toLowerCase().includes(filterText)))
          .slice(0, 10)
        const width = 332
        const maxHeight = 560
        let left = quickInfo.right - width
        if (left < 8) left = 8
        if (left + width > viewportWidth - 8) left = viewportWidth - width - 8
        let top = quickInfo.bottom + 8
        if (top + maxHeight > viewportHeight - 8) top = quickInfo.top - maxHeight - 8
        top = Math.max(8, Math.min(top, viewportHeight - maxHeight - 8))
        const items = list.map((row) => {
          const canOpen = row.archived !== true
          const meta = [
            h('span', { key: 'workspace', className: 'dsh-tb-office-quickpop-ws' }, row.workspaceTitle),
            h('span', { key: 'sep', 'aria-hidden': true }, '·'),
            h('span', { key: 'time' }, relativeTime(row.updatedAt, now, t, row.status === 'done' && !row.running)),
          ]
          if (key === 'president') {
            meta.unshift(h('span', { key: 'status', className: `dsh-tb-office-quickpop-tag is-${row.status}` }, t(`status.${row.status}`)))
          }
          if (row.pendingKind !== undefined) {
            meta.push(h('span', { key: 'pending', className: 'dsh-tb-office-quickpop-tag is-pending' }, pendingTextOf(row.pending, t)))
          }
          if (row.running) {
            meta.push(h('span', { key: 'running', className: 'dsh-tb-office-quickpop-tag is-running' }, t('processingBadge')))
          }
          if (row.hasDraft) {
            meta.push(h('span', { key: 'draft', className: 'dsh-tb-office-quickpop-tag is-draft' }, t('draftBadge')))
          }
          if (row.unread) {
            meta.push(h('span', { key: 'unread', className: 'dsh-tb-office-quickpop-tag is-unread' }, t('unreadBadge')))
          }
          if (row.archived) {
            meta.push(h('span', { key: 'archived', className: 'dsh-tb-office-quickpop-tag is-archived' }, t('archived')))
          }
          const content = h(React.Fragment, null,
            h('span', { className: `dsh-tb-office-quickpop-dot is-${row.status}`, 'aria-hidden': true }),
            h('span', { className: 'dsh-tb-office-quickpop-main' },
              h('span', { className: 'dsh-tb-office-quickpop-title' }, row.title),
              h('span', { className: 'dsh-tb-office-quickpop-meta' }, meta)))
          if (!canOpen) {
            return h('div', { key: row.sessionId, className: 'dsh-tb-office-quickpop-item is-disabled', title: row.title }, content)
          }
          return h('button', {
            key: row.sessionId,
            type: 'button',
            className: 'dsh-tb-office-quickpop-item',
            title: `${row.title} · ${t('office.quickInfoOpen')}`,
            onClick: () => { openQuickInfoSession(row) },
          }, content)
        })
        quickPanel = h('div', {
          className: 'dsh-tb-office-quickpop',
          role: 'region',
          'aria-label': t('office.quickInfoHeading', { target }),
          style: { left: `${left}px`, top: `${top}px` },
          onMouseEnter: holdQuickInfo,
          onMouseLeave: hideQuickInfoNow,
        },
        h('div', { className: 'dsh-tb-office-quickpop-head' }, t('office.quickInfoHeading', { target })),
        h('input', {
          type: 'search',
          className: 'dsh-tb-office-quickpop-filter',
          value: quickFilter,
          placeholder: t('office.quickInfoFilterPlaceholder'),
          'aria-label': t('office.quickInfoFilterPlaceholder'),
          onChange: (event) => { setQuickFilter(event.target.value) },
        }),
        items.length === 0
          ? h('div', { className: 'dsh-tb-office-quickpop-empty' },
            filterText === '' ? t('office.quickInfoEmpty') : t('office.quickInfoNoMatch'))
          : h('div', { className: 'dsh-tb-office-quickpop-list' }, items))
      }
      let spotlightBubble = null
      if (spotlight !== null) {
        const tagStatus = spotlight.status ?? 'done'
        const note = spotlight.note === 'compressed'
          ? t('office.spotlightCompressed', { count: layoutRef.current.cap })
          : spotlight.note === 'hidden' ? t('office.spotlightHidden') : null
        spotlightBubble = h('div', {
          className: `dsh-tb-office-spotlight${spotlight.placement === 'below' ? ' is-below' : ''}`,
          role: 'status',
          'aria-live': 'polite',
          style: {
            left: `${Math.round(spotlight.left)}px`,
            top: `${Math.round(spotlight.top)}px`,
            '--dsh-spotlight-tail': `${Math.round(spotlight.tail ?? 138)}px`,
          },
        },
        h('div', { className: 'dsh-tb-office-spotlight-head' },
          h('span', { className: 'dsh-tb-office-spotlight-kicker' }, t('office.spotlightKicker')),
          h('span', { className: `dsh-tb-office-quickpop-tag is-${tagStatus}` }, t(`status.${tagStatus}`))),
        h('div', { className: 'dsh-tb-office-spotlight-title' }, spotlight.title),
        h('div', { className: 'dsh-tb-office-spotlight-meta' },
          t('office.hover.workspace', { name: spotlight.workspaceTitle ?? '' })),
        note !== null ? h('div', { className: 'dsh-tb-office-spotlight-note' }, note) : null)
      }
      let quoteBubbles = null
      if (quotes.length > 0) {
        quoteBubbles = quotes.map(quote => h('div', {
          key: quote.key,
          className: 'dsh-tb-office-quote',
          'aria-hidden': 'true',
          'data-office-quote-session': quote.sessionId,
          style: {
            left: `${Math.round(quote.left)}px`,
            top: `${Math.round(quote.top)}px`,
            '--dsh-quote-tail': `${Math.round(quote.tail)}px`,
          },
        }, quote.text))
      }
      let dragGhost = null
      if (drag !== null) {
        const viewportWidth = typeof window === 'undefined' ? 1280 : window.innerWidth
        const viewportHeight = typeof window === 'undefined' ? 800 : window.innerHeight
        const anchorX = Math.max(140, Math.min(drag.x, viewportWidth - 140))
        const anchorY = Math.max(132, Math.min(drag.y, viewportHeight - 8))
        dragGhost = h('div', {
          className: 'dsh-tb-office-drag-ghost',
          'data-office-drag-ghost': '',
          'aria-hidden': true,
          style: { transform: `translate3d(${Math.round(anchorX)}px, ${Math.round(anchorY)}px, 0) translate(-50%, -100%) rotate(-2deg)` },
        },
        h('div', { className: 'dsh-tb-office-walker-tag dsh-tb-office-drag-ghost-tag' },
          h('span', { className: 'dsh-tb-office-walker-tag-name' }, drag.title || t('unnamed')),
          drag.overStatus !== null && drag.overStatus !== undefined
            ? h('span', {
              className: `dsh-tb-office-target-chip is-${drag.overStatus}`,
              'data-office-drag-target': drag.overStatus,
            }, t(`status.${drag.overStatus}`))
            : null),
        h(OfficeWalkingWorker, { look: drag.look !== undefined && drag.look !== null ? drag.look : officeWorkerLook({ sessionId: drag.sessionId }) }))
      }
      const walkingIds = new Set(walking.map(entry => entry.sessionId))
      const arrivedIds = new Set(arrived)
      const walkTargets = new Set(walking.map(entry => entry.targetStatus))
      const walkMarkers = walking.map(entry => h('div', {
        key: `walk-marker-${entry.sessionId}`,
        className: 'dsh-tb-office-walk-marker',
        'data-office-walk-marker': entry.targetStatus,
        'aria-hidden': true,
        style: { left: `${Math.round(entry.toX)}px`, top: `${Math.round(entry.toY)}px` },
      }))
      const walkers = walking.map(entry => h('div', {
        key: `walker-${entry.sessionId}`,
        className: 'dsh-tb-office-walker',
        'data-office-walker': entry.sessionId,
        'aria-hidden': true,
        style: { left: `${Math.round(entry.x)}px`, top: `${Math.round(entry.y)}px` },
      },
      entry.bubble !== null && entry.bubble !== undefined
        ? h('div', {
          key: `walk-bubble-${entry.sessionId}-${entry.bubbleKey}`,
          className: 'dsh-tb-office-walker-bubble',
          'data-office-walk-bubble': '',
          'aria-hidden': true,
        }, entry.bubble)
        : null,
      h('div', { className: 'dsh-tb-office-walker-tag' },
        h('span', { className: 'dsh-tb-office-walker-tag-name' }, entry.title),
        h('span', {
          className: `dsh-tb-office-target-chip is-${entry.targetStatus}`,
          'data-office-walk-target': entry.targetStatus,
        }, t(`status.${entry.targetStatus}`))),
      h(OfficeWalkingWorker, { look: entry.look })))
      const officeNode = h('div', {
        ref: modalRef,
        className: `dsh-tb-modal dsh-tb-office is-${layout.id}${drag !== null ? ' is-dragging' : ''}${embedded ? ' is-page' : ''}`,
        role: embedded ? 'region' : 'dialog',
        'aria-modal': embedded ? undefined : 'true',
        'aria-label': t('office.title'),
        'data-office-layout': layout.id,
        'data-office-capacity': String(layout.cap),
      },
        h('div', { className: 'dsh-tb-office-head', 'data-window-drag': embedded ? '' : undefined },
          h('div', { className: 'dsh-tb-office-heading' },
            h('span', { className: 'dsh-tb-office-logo', 'aria-hidden': true }, h(OfficePixelIcon, { size: 22 })),
            h('div', { className: 'dsh-tb-office-heading-text' },
              h('h2', null, t('office.title')),
              h('p', { title: t('office.subtitle') }, t('office.subtitle')))),
          h('div', { className: 'dsh-tb-office-head-actions' },
            h('span', { className: 'dsh-tb-office-live' },
              h('span', { className: 'dsh-tb-office-live-dot', 'aria-hidden': true }),
              h('span', null, t('office.summary', { count: total }))),
            h('div', { className: 'dsh-tb-office-summary' },
              STATUSES.map((status) => h('span', {
                key: status,
                className: `dsh-tb-office-summary-chip is-${status}`,
              },
              h('span', { className: 'dsh-tb-office-summary-chip-dot', 'aria-hidden': true }),
              h('span', null, t(`status.${status}`)),
              h('strong', null, String(counts[status]))))),
            embedded ? null : h('button', {
              ref: closeRef, type: 'button', className: 'dsh-tb-office-close',
              'aria-label': t('office.close'), title: t('office.close'), onClick: onClose,
            }, h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
              h('path', { d: 'M6 6l12 12', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' }),
              h('path', { d: 'M18 6L6 18', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' }))))),
        actionError !== null && actionError !== undefined
          ? h('div', { className: 'dsh-tb-office-notice', role: 'alert' },
            h('span', { className: 'dsh-tb-office-notice-text' }, t(actionError)),
            h('button', {
              type: 'button', className: 'dsh-tb-office-notice-dismiss',
              onClick: () => { if (typeof onDismissActionError === 'function') onDismissActionError() },
            }, t('dismiss')))
          : null,
        h('div', { className: 'dsh-tb-office-floor' },
          h(TaskBoardPresidentOffice, {
            rows: rows ?? [],
            models,
            t,
            onQuickInfo: showQuickInfo,
            onQuickLeave: scheduleQuickInfoHide,
            onSecretaryClick: showSecretarySpotlight,
            onWorkerMenu: handleWorkerMenu,
          }),
          h(TaskBoardOfficeScene, {
            groups,
            t,
            onHover: showTooltip,
            onLeave: hideTooltip,
            onQuickInfo: showQuickInfo,
            onQuickLeave: scheduleQuickInfoHide,
            onWorkerMenu: handleWorkerMenu,
            spotlight,
            onEmptySeat,
            onWorkerClick,
            dragEnabled,
            draggingId: drag === null ? null : drag.sessionId,
            dragOver: drag === null ? null : drag.overStatus,
            onWorkerDragStart: beginWorkerDrag,
            walkingIds,
            arrivedIds,
            walkTargets,
            layout,
            stretch: embedded,
            expandedStatus: expandedActive ? expandedStatus : null,
            onToggleCompressed: toggleCompressed,
          })))
      const officeOverlays = [tooltip, quickPanel, spotlightBubble, quoteBubbles, dragGhost, ...walkMarkers, ...walkers]
      if (embedded) return h(React.Fragment, null, officeNode, ...officeOverlays)
      return h(Portal, null,
        h('div', {
          className: 'dsh-tb-modal-mask dsh-tb-office-mask',
          onMouseDown: (event) => {
            if (event.target === event.currentTarget && typeof onClose === 'function') onClose()
          },
        }, officeNode),
        ...officeOverlays)
    })
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const t = ctx.locale.bind(NS)
        const tModel = ctx.locale.bind('model')
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'task-board: locale')
        const openSession = (sessionId) => {
          const uiWorkspace = ctx.get('uiWorkspace')
          if (uiWorkspace !== undefined) uiWorkspace.openSession(sessionId)
        }
        const localUnreadListeners = new Set()
        let localUnreadSnapshot = {}
        const localUnreadStore = {
          getSnapshot: () => localUnreadSnapshot,
          subscribe: (listener) => {
            if (typeof listener !== 'function') return () => {}
            localUnreadListeners.add(listener)
            return () => { localUnreadListeners.delete(listener) }
          },
        }
        const publishLocalUnread = (next) => {
          localUnreadSnapshot = next
          for (const listener of [...localUnreadListeners]) listener()
        }
        const markLocalUnread = (sessionId) => {
          if (typeof sessionId !== 'string' || sessionId === '' || localUnreadSnapshot[sessionId] === true) return
          publishLocalUnread({ ...localUnreadSnapshot, [sessionId]: true })
        }
        const clearLocalUnread = (sessionId) => {
          if (typeof sessionId !== 'string' || localUnreadSnapshot[sessionId] !== true) return
          const next = { ...localUnreadSnapshot }
          delete next[sessionId]
          publishLocalUnread(next)
        }
        if (typeof ctx.inject === 'function') {
          ctx.inject(['sessions', 'layout', 'uiSession.sessionStatus'], (scope) => {
            scope.effect(() => {
              const sessionsService = scope.get('sessions')
              const layoutService = scope.get('layout')
              const statusService = scope.get('uiSession.sessionStatus')
              const reading = statusService?.reading?.state
              if (sessionsService?.list === undefined || layoutService?.panelInfo === undefined || reading === undefined) {
                return undefined
              }
              let baseline = false
              let turns = new Map()
              const viewedSessionId = () => {
                const list = sessionsService.list.getSnapshot?.()
                const rows = list !== null && typeof list === 'object' ? list.byId : undefined
                if (rows === null || typeof rows !== 'object') return undefined
                const viewed = Object.values(rows).find(row => row !== null && typeof row === 'object'
                  && (row.retainedBy?.mainView ?? 0) > 0)
                const sessionId = viewed?.id ?? viewed?.sessionId
                return typeof sessionId === 'string' ? sessionId : undefined
              }
              const clearViewed = () => {
                const panel = layoutService.panelInfo.getSnapshot?.()
                if (panel === null || typeof panel !== 'object' || panel.activePanelId !== null) return
                const viewed = viewedSessionId()
                if (viewed !== undefined) clearLocalUnread(viewed)
              }
              const track = () => {
                const snapshot = reading.getSnapshot?.()
                if (snapshot === null || typeof snapshot !== 'object') return
                if (snapshot.ready !== true) {
                  baseline = false
                  return
                }
                const items = snapshot.items !== null && typeof snapshot.items === 'object' ? snapshot.items : {}
                const next = new Map()
                const finished = []
                const panel = layoutService.panelInfo.getSnapshot?.()
                const covered = panel !== null && typeof panel === 'object' && panel.activePanelId !== null
                const viewed = covered ? viewedSessionId() : undefined
                for (const sessionId of Object.keys(items)) {
                  const record = items[sessionId]
                  const turn = record !== null && typeof record === 'object' && typeof record.completedTurn === 'number'
                    ? record.completedTurn : 0
                  next.set(sessionId, turn)
                  if (baseline && sessionId === viewed && turn > (turns.get(sessionId) ?? 0)) finished.push(sessionId)
                }
                turns = next
                const hadBaseline = baseline
                baseline = true
                if (hadBaseline) {
                  for (const sessionId of finished) markLocalUnread(sessionId)
                }
                clearViewed()
              }
              const offReading = typeof reading.subscribe === 'function' ? reading.subscribe(track) : undefined
              const offLayout = typeof layoutService.panelInfo.subscribe === 'function' ? layoutService.panelInfo.subscribe(track) : undefined
              const offSessions = typeof sessionsService.list.subscribe === 'function' ? sessionsService.list.subscribe(clearViewed) : undefined
              track()
              return () => {
                if (typeof offReading === 'function') offReading()
                if (typeof offLayout === 'function') offLayout()
                if (typeof offSessions === 'function') offSessions()
              }
            }, 'task-board: local unread overlay')
          })
        }

        const TaskBoardPage = (props) => {
          const { useSessions, useWorkspaces, useSessionStatus, usePanelInfo, useDocumentPortal, t } = props
          const isOfficePage = props.officePage === true
          const ownPanelId = isOfficePage ? OFFICE_PANEL_ID : PANEL_ID
          const sessions = useSessions(state => state)
          const workspaces = useWorkspaces(state => state)
          const sessionStatuses = useSessionStatus(state => state)
          const activePanelId = usePanelInfo(info => info.activePanelId)
          const localUnread = React.useSyncExternalStore(
            localUnreadStore.subscribe, localUnreadStore.getSnapshot, localUnreadStore.getSnapshot,
          )
          const Portal = useDocumentPortal()
          const sessionStatusService = ctx.get('uiSession.sessionStatus') ?? ctx.get('uiSession')?.sessionStatus
          const readingStore = sessionStatusService?.reading?.state
          const [tasks, setTasks] = React.useState({})
          const [pins, setPins] = React.useState({})
          const [hidden, setHidden] = React.useState({})
          const [batchMode, setBatchMode] = React.useState(false)
          const [selectedIds, setSelectedIds] = React.useState({})
          const [batchBusy, setBatchBusy] = React.useState(false)
          const [statusPhase, setStatusPhase] = React.useState('loading')
          const [loadError, setLoadError] = React.useState(false)
          const [actionError, setActionError] = React.useState(null)
          const [reloadToken, setReloadToken] = React.useState(0)
          const [workspaceFilter, setWorkspaceFilter] = React.useState('all')
          const [query, setQuery] = React.useState('')
          const [dragOver, setDragOver] = React.useState(null)
          const [draggingId, setDraggingId] = React.useState(null)
          const [savingId, setSavingId] = React.useState(null)
          const [archivingId, setArchivingId] = React.useState(null)
          const [deletingId, setDeletingId] = React.useState(null)
          const [drafts, setDrafts] = React.useState({})
          const [now, setNow] = React.useState(() => Date.now())
          const [hovered, setHovered] = React.useState(null)
          const [previews, setPreviews] = React.useState({})
          const [taskMenu, setTaskMenu] = React.useState(null)
          const [rename, setRename] = React.useState(null)
          const [renameValue, setRenameValue] = React.useState('')
          const [renameBusy, setRenameBusy] = React.useState(false)
          const [renameError, setRenameError] = React.useState(null)
          const [interaction, setInteraction] = React.useState(null)
          const [interactionAnswers, setInteractionAnswers] = React.useState({})
          const [interactionBusy, setInteractionBusy] = React.useState(false)
          const [interactionError, setInteractionError] = React.useState(null)
          const [continueDialog, setContinueDialog] = React.useState(null)
          const [readOverrides, setReadOverrides] = React.useState({})
          const [readingVersion, setReadingVersion] = React.useState(0)
          const [continueText, setContinueText] = React.useState('')
          const [continueFiles, setContinueFiles] = React.useState([])
          const [continueBusy, setContinueBusy] = React.useState(false)
          const [continueError, setContinueError] = React.useState(null)
          const [continuePendingDone, setContinuePendingDone] = React.useState(null)
          const [imagePreview, setImagePreview] = React.useState(null)
          const [quickOpen, setQuickOpen] = React.useState(false)
          const [quickWorkspaceId, setQuickWorkspaceId] = React.useState('')
          const [quickWorkspaceQuery, setQuickWorkspaceQuery] = React.useState('')
          const [quickWorktree, setQuickWorktree] = React.useState(false)
          const [quickTitle, setQuickTitle] = React.useState('')
          const [quickText, setQuickText] = React.useState('')
          const [quickFiles, setQuickFiles] = React.useState([])
          const [quickBusy, setQuickBusy] = React.useState(false)
          const [quickError, setQuickError] = React.useState(null)
          const [hostApi, setHostApi] = React.useState(undefined)
          const [worktreeAvailable, setWorktreeAvailable] = React.useState(false)
          const [officeOpen, setOfficeOpen] = React.useState(false)
          const [modelsState, setModelsState] = React.useState({ status: 'idle', groups: [], default: null })
          const modelRequestRef = React.useRef(0)
          const modalReturnFocusRef = React.useRef(null)
          const modalWasOpenRef = React.useRef(false)
          const boardDialogOpen = quickOpen || rename !== null || interaction !== null || continueDialog !== null
          const boardOverlayOpen = boardDialogOpen || imagePreview !== null
          const rememberModalFocus = React.useCallback(() => {
            const active = document.activeElement
            modalReturnFocusRef.current = active instanceof HTMLElement && active !== document.body && active.isConnected
              ? active
              : null
          }, [])
          const loadModels = React.useCallback(async () => {
            const request = ++modelRequestRef.current
            setModelsState(previous => ({ ...previous, status: 'loading' }))
            try {
              const modelsRemote = ctx.get('remote.models')
              if (modelsRemote === undefined || typeof modelsRemote.catalog !== 'function') {
                throw new Error('model catalog unavailable')
              }
              const response = await modelsRemote.catalog()
              if (request !== modelRequestRef.current) return
              const value = response !== null && typeof response === 'object' && response.ok === true ? response.value : response
              if (value === null || typeof value !== 'object' || !Array.isArray(value.groups)) {
                throw new Error('invalid model catalog')
              }
              setModelsState({ status: 'ready', groups: value.groups, default: value.default ?? null })
            } catch {
              if (request !== modelRequestRef.current) return
              setModelsState(previous => ({ ...previous, status: 'error' }))
            }
          }, [])
          React.useEffect(() => {
            if (officeOpen || isOfficePage) void loadModels()
          }, [officeOpen, isOfficePage, loadModels])
          const hostOutdated = hostApi !== undefined && hostApi !== HOST_API_REVISION
          const closeOffice = React.useCallback(() => { setOfficeOpen(false) }, [])
          const openWorkerMenu = React.useCallback((event, row) => {
            setTaskMenu({ row, x: event.clientX, y: event.clientY })
          }, [])
          const quickPreviews = React.useRef(new Set())
          const quickTextareaRef = React.useRef(null)
          const [continueOutput, setContinueOutput] = React.useState({ status: 'idle', text: '', process: [], lastUser: null, userHistory: [] })
          const [continueRefreshToken, setContinueRefreshToken] = React.useState(0)
          const [outputCopied, setOutputCopied] = React.useState(false)
          const [triggerMenu, setTriggerMenu] = React.useState(null)
          const [continueHistoryLocal, setContinueHistoryLocal] = React.useState([])
          const [continueHistoryServer, setContinueHistoryServer] = React.useState([])
          const [historyNav, setHistoryNav] = React.useState(null)
          const [historyClosed, setHistoryClosed] = React.useState(true)
          const continuePreviews = React.useRef(new Set())
          const textareaRef = React.useRef(null)
          const historyPanelRef = React.useRef(null)
          const continueTextRef = React.useRef('')
          const continueTriggerLease = React.useRef(null)
          const continueTriggerController = React.useRef(null)
          const continueTrackRev = React.useRef(0)
          const outputBoxRef = React.useRef(null)
          const processBoxRef = React.useRef(null)
          const copyTimer = React.useRef(null)
          const previewRequests = React.useRef(new Set())
          const menuRef = React.useRef(null)
          const savingRef = React.useRef(null)
          const boardModelMenuRef = React.useRef(null)
          const quickModelSelectionRef = React.useRef(null)
          const continueSessionId = continueDialog === null ? null : continueDialog.row.sessionId
          const continueFollowUpRef = React.useRef(null)
          const continueRunningLive = continueSessionId !== null && (
            sessionStatuses?.get?.(continueSessionId)?.running === true
            || sessions?.byId?.[continueSessionId]?.running === true
          )
          const continueHistory = React.useMemo(
            () => mergeContinueHistorySources(continueHistoryLocal, continueHistoryServer),
            [continueHistoryLocal, continueHistoryServer],
          )
          const serverHistoryTexts = React.useMemo(() => {
            if (continueOutput.status !== 'ready') return []
            const list = Array.isArray(continueOutput.userHistory) ? continueOutput.userHistory : []
            const texts = []
            for (let index = list.length - 1; index >= 0; index -= 1) {
              const entry = list[index]
              const text = entry !== null && typeof entry === 'object' && typeof entry.text === 'string' ? entry.text : ''
              if (text.trim() !== '') texts.push(text)
            }
            const last = continueOutput.lastUser !== null && typeof continueOutput.lastUser === 'object'
              && typeof continueOutput.lastUser.text === 'string' ? continueOutput.lastUser.text : ''
            if (last.trim() !== '' && !texts.includes(last)) texts.unshift(last)
            return texts
          }, [continueOutput.status, continueOutput.userHistory, continueOutput.lastUser])

          React.useEffect(() => { continueTextRef.current = continueText }, [continueText])

          React.useEffect(() => {
            setContinueHistoryServer(previous => sameContinueHistory(previous, serverHistoryTexts) ? previous : serverHistoryTexts)
          }, [serverHistoryTexts])

          React.useEffect(() => {
            if (historyNav === null) return
            const panel = historyPanelRef.current
            if (panel === null) return
            const active = panel.querySelector('[data-history-active="true"]')
            if (active instanceof HTMLElement) active.scrollIntoView({ block: 'nearest' })
          }, [historyNav])

          React.useEffect(() => {
            if (typeof readingStore?.subscribe !== 'function') return undefined
            return readingStore.subscribe(() => { setReadingVersion(version => version + 1) })
          }, [readingStore])

          React.useEffect(() => {
            if (sessionStatuses === undefined) return
            const reading = readingStore?.getSnapshot?.()
            const readingItems = reading !== null && typeof reading === 'object' ? reading.items : undefined
            setReadOverrides(previous => {
              const next = { ...previous }
              let changed = false
              for (const sessionId of Object.keys(previous)) {
                const live = sessionStatuses.get(sessionId)
                const override = previous[sessionId]
                const record = readingItems === undefined ? undefined : readingItems[sessionId]
                const completedTurn = record !== undefined && typeof record.completedTurn === 'number'
                  ? record.completedTurn
                  : null
                const markedTurn = override !== null && typeof override === 'object'
                  && typeof override.completedTurn === 'number' ? override.completedTurn : null
                const newCompletion = markedTurn !== null && completedTurn !== null && completedTurn > markedTurn
                const endedRun = override !== null && typeof override === 'object'
                  && override.runningAtClick === true && live?.running !== true
                const startedRun = override !== null && typeof override === 'object'
                  && override.completedTurn === null && override.runningAtClick === false && live?.running === true
                if (live?.completionUnread !== true || newCompletion || endedRun || startedRun) {
                  delete next[sessionId]
                  changed = true
                }
              }
              return changed ? next : previous
            })
          }, [sessionStatuses, readingVersion, readingStore])

          React.useEffect(() => {
            if (continueSessionId === null) return undefined
            let cancelled = false
            let timer = null
            setContinueOutput(previous => previous.status === 'ready' ? previous : { status: 'loading', text: '', process: [], lastUser: null, userHistory: [] })
            const load = () => {
              fetchFullOutput(continueSessionId).then((data) => {
                if (cancelled) return
                setContinueOutput({ status: 'ready', ...data })
                const followUp = continueFollowUpRef.current
                if (followUp !== null && followUp !== undefined) {
                  const currentSeq = data.lastUser !== null && typeof data.lastUser === 'object'
                    && typeof data.lastUser.seq === 'number' ? data.lastUser.seq : null
                  const appeared = currentSeq !== null
                    && (followUp.baselineSeq === null || currentSeq !== followUp.baselineSeq)
                  if (appeared || Date.now() >= followUp.until) continueFollowUpRef.current = null
                }
                if (data.running === true) timer = setTimeout(load, 1000)
                else if (continueFollowUpRef.current !== null && continueFollowUpRef.current !== undefined) {
                  timer = setTimeout(load, 500)
                }
              }).catch(() => {
                if (cancelled) return
                setContinueOutput(previous => previous.status === 'ready'
                  ? previous
                  : { status: 'error', text: '', process: [], lastUser: null, userHistory: [] })
              })
            }
            load()
            return () => {
              cancelled = true
              if (timer !== null) clearTimeout(timer)
            }
          }, [continueSessionId, continueRefreshToken, continueRunningLive])

          React.useEffect(() => {
            if (continueOutput.status !== 'ready' || continueOutput.running !== true) return
            if (outputBoxRef.current !== null) outputBoxRef.current.scrollTop = outputBoxRef.current.scrollHeight
            if (processBoxRef.current !== null) processBoxRef.current.scrollTop = processBoxRef.current.scrollHeight
          }, [continueOutput.text, continueOutput.process, continueOutput.running])

          React.useEffect(() => {
            let disposed = false
            setStatusPhase('loading')
            setLoadError(false)
            fetch(ROUTE_PATH, {
              method: 'GET', credentials: 'same-origin', headers: { accept: 'application/json' }, cache: 'no-store',
            }).then(async (response) => {
              if (!response.ok) throw new Error(`task board request failed: ${response.status}`)
              return { api: response.headers.get(HOST_API_HEADER), data: await response.json() }
            }).then(({ api, data }) => {
              if (disposed) return
              setTasks(normalizeTasks(data))
              setPins(normalizePins(data))
              setHidden(normalizeHidden(data))
              setHostApi(api)
              setWorktreeAvailable(data?.capabilities?.worktree === true)
              setStatusPhase('ready')
            }).catch(() => {
              if (disposed) return
              setTasks({})
              setPins({})
              setHidden({})
              setStatusPhase('error')
              setLoadError(true)
            })
            return () => { disposed = true }
          }, [reloadToken])

          React.useEffect(() => {
            if (activePanelId !== ownPanelId) return undefined
            setNow(Date.now())
            const timer = setInterval(() => {
              if (document.visibilityState !== 'hidden') setNow(Date.now())
            }, 1000)
            return () => clearInterval(timer)
          }, [activePanelId, ownPanelId])

          React.useEffect(() => {
            if (hovered === null) return undefined
            const close = () => { setHovered(null) }
            window.addEventListener('resize', close)
            window.addEventListener('scroll', close, true)
            return () => {
              window.removeEventListener('resize', close)
              window.removeEventListener('scroll', close, true)
            }
          }, [hovered])

          React.useEffect(() => {
            if (sessions?.phase !== 'ready') {
              setDrafts({})
              return undefined
            }
            const refresh = () => { setDrafts(readDraftFlags(sessions.ids)) }
            refresh()
            window.addEventListener('focus', refresh)
            window.addEventListener('storage', refresh)
            document.addEventListener('visibilitychange', refresh)
            return () => {
              window.removeEventListener('focus', refresh)
              window.removeEventListener('storage', refresh)
              document.removeEventListener('visibilitychange', refresh)
            }
          }, [sessions, activePanelId])

          const workspaceBySession = React.useMemo(() => {
            const map = new Map()
            for (const workspace of workspaces?.items ?? []) {
              for (const sessionId of workspace.sessionIds ?? []) map.set(sessionId, workspace)
            }
            return map
          }, [workspaces])

          const archivedSet = React.useMemo(
            () => new Set(workspaces?.archivedSessionIds ?? []),
            [workspaces],
          )

          const allRows = React.useMemo(() => {
            if (sessions?.phase !== 'ready') return []
            const result = []
            for (const sessionId of sessions.ids) {
              const summary = sessions.byId[sessionId]
              if (summary === undefined) continue
              if (summary.origin === 'subagent' || summary.origin === 'side') continue
              if (hidden[sessionId] === true) continue
              const workspace = workspaceBySession.get(sessionId)
              const modelProjection = summary.projectionValues?.modelSelection
                ?? sessions.projectionsBySession?.[sessionId]?.values?.modelSelection
              const modelSelection = modelProjection?.next ?? modelProjection?.lastUsed ?? null
              const stored = tasks[sessionId]?.status
              const archived = archivedSet.has(sessionId)
              const live = sessionStatuses?.get(sessionId)
              const running = summary.running === true || live?.running === true
              const pending = live?.pendingInteraction
              const pendingKind = pending?.kind
              const waiting = pendingKind !== undefined
              const hasDraft = drafts[sessionId] === true || (summary.retainedBy?.draft ?? 0) > 0
              const unread = !archived && readOverrides[sessionId] === undefined
                && (live?.completionUnread === true || localUnread[sessionId] === true)
              const pinned = pins[sessionId] === true
              const status = STATUSES.includes(stored)
                ? stored
                : archived ? 'paused' : (running || waiting) ? 'doing' : (summary.blank || hasDraft) ? 'todo' : 'done'
              result.push({
                sessionId,
                title: summary.blank ? t('blankTitle') : (summary.title || summary.displayTitle || t('unnamed')),
                workspaceTitle: workspace?.title ?? t('ungrouped'),
                workspacePath: workspace?.path,
                updatedAt: summary.updatedAt ?? 0,
                running,
                archived,
                hasDraft,
                unread,
                pinned,
                pending,
                pendingKind,
                modelProvider: typeof modelSelection?.provider === 'string' ? modelSelection.provider : undefined,
                modelId: typeof modelSelection?.model === 'string' ? modelSelection.model : undefined,
                status,
              })
            }
            return result
          }, [sessions, workspaceBySession, archivedSet, sessionStatuses, drafts, tasks, pins, hidden, readOverrides, localUnread, t])

          const rows = React.useMemo(() => {
            const normalized = query.trim().toLowerCase()
            return allRows
              .filter(row => workspaceFilter === 'all' || row.workspaceTitle === workspaceFilter)
              .filter(row => normalized.length === 0
                || row.title.toLowerCase().includes(normalized)
                || row.workspaceTitle.toLowerCase().includes(normalized))
              .sort((left, right) => right.updatedAt - left.updatedAt)
          }, [allRows, workspaceFilter, query])

          const columns = React.useMemo(() => {
            const grouped = Object.fromEntries(STATUSES.map(status => [status, []]))
            for (const row of rows) grouped[row.status].push(row)
            for (const status of STATUSES) {
              grouped[status].sort((left, right) => (Number(right.pinned) - Number(left.pinned))
                || (right.updatedAt - left.updatedAt))
            }
            return grouped
          }, [rows])

          const updateStatus = async (sessionId, status) => {
            if (!STATUSES.includes(status) || savingRef.current !== null) return false
            savingRef.current = sessionId
            setSavingId(sessionId)
            setActionError(null)
            try {
              const response = await fetch(ROUTE_PATH, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'content-type': 'application/json', accept: 'application/json' },
                body: JSON.stringify({ sessionId, status }),
              })
              if (!response.ok) throw new Error(`task board update failed: ${response.status}`)
              const data = await response.json()
              setTasks(normalizeTasks(data))
              setPins(normalizePins(data))
              if (statusPhase === 'error') {
                setStatusPhase('ready')
                setLoadError(false)
              }
              return true
            } catch {
              setActionError('saveError')
              return false
            } finally {
              savingRef.current = null
              setSavingId(null)
            }
          }

          const loadPreview = (sessionId) => {
            if (previewRequests.current.has(sessionId)) return
            previewRequests.current.add(sessionId)
            setPreviews(previous => ({ ...previous, [sessionId]: { status: 'loading' } }))
            fetch(`${ROUTE_PATH}?preview=${encodeURIComponent(sessionId)}`, {
              method: 'GET', credentials: 'same-origin', headers: { accept: 'application/json' }, cache: 'no-store',
            }).then((response) => {
              if (!response.ok) throw new Error(`task board preview failed: ${response.status}`)
              return response.json()
            }).then((data) => {
              const text = data !== null && typeof data === 'object' && typeof data.text === 'string' ? data.text : ''
              setPreviews(previous => ({ ...previous, [sessionId]: { status: 'ready', text } }))
            }).catch(() => {
              previewRequests.current.delete(sessionId)
              setPreviews(previous => ({ ...previous, [sessionId]: { status: 'error' } }))
            })
          }

          const fetchFullOutput = (sessionId) => fetch(
            `${ROUTE_PATH}?preview=${encodeURIComponent(sessionId)}&full=1`,
            { method: 'GET', credentials: 'same-origin', headers: { accept: 'application/json' }, cache: 'no-store' },
          ).then((response) => {
            if (!response.ok) throw new Error(`task board output failed: ${response.status}`)
            return response.json()
          }).then(data => ({
            text: data !== null && typeof data === 'object' && typeof data.text === 'string' ? data.text : '',
            time: data !== null && typeof data === 'object' && typeof data.time === 'number' ? data.time : null,
            running: data !== null && typeof data === 'object' && data.running === true,
            startedAt: data !== null && typeof data === 'object' && typeof data.startedAt === 'number' ? data.startedAt : null,
            durationMs: data !== null && typeof data === 'object' && typeof data.durationMs === 'number' ? data.durationMs : null,
            endReason: data !== null && typeof data === 'object' && typeof data.endReason === 'string' ? data.endReason : null,
            process: data !== null && typeof data === 'object' && Array.isArray(data.process)
              ? data.process
                .filter(item => item !== null && typeof item === 'object' && typeof item.text === 'string')
                .map(item => ({ kind: item.kind === 'tool' ? 'tool' : 'reasoning', text: item.text }))
              : [],
            outputSeq: data !== null && typeof data === 'object' && typeof data.outputSeq === 'number' ? data.outputSeq : null,
            outputTiming: data !== null && typeof data === 'object' && data.outputTiming !== null && typeof data.outputTiming === 'object'
              ? {
                running: data.outputTiming.running === true,
                startedAt: typeof data.outputTiming.startedAt === 'number' ? data.outputTiming.startedAt : null,
                durationMs: typeof data.outputTiming.durationMs === 'number' ? data.outputTiming.durationMs : null,
                endReason: typeof data.outputTiming.endReason === 'string' ? data.outputTiming.endReason : null,
              }
              : null,
            userHistory: data !== null && typeof data === 'object' && Array.isArray(data.userHistory)
              ? data.userHistory
                .filter(item => item !== null && typeof item === 'object' && typeof item.text === 'string')
                .map(item => ({
                  text: item.text,
                  time: typeof item.time === 'number' ? item.time : null,
                  attachments: typeof item.attachments === 'number' ? item.attachments : 0,
                  seq: typeof item.seq === 'number' ? item.seq : null,
                }))
              : [],
            lastUser: data !== null && typeof data === 'object' && data.lastUser !== null && typeof data.lastUser === 'object'
              ? {
                text: typeof data.lastUser.text === 'string' ? data.lastUser.text : '',
                time: typeof data.lastUser.time === 'number' ? data.lastUser.time : null,
                attachments: typeof data.lastUser.attachments === 'number' ? data.lastUser.attachments : 0,
                seq: typeof data.lastUser.seq === 'number' ? data.lastUser.seq : null,
              }
              : null,
          }))

          const showPreview = (row, event) => {
            const rect = event.currentTarget.getBoundingClientRect()
            setHovered({ sessionId: row.sessionId, rect })
            if (previews[row.sessionId] === undefined || previews[row.sessionId]?.status === 'error') loadPreview(row.sessionId)
          }

          React.useEffect(() => {
            if (taskMenu === null) return undefined
            const onPointerDown = (event) => {
              if (event.target instanceof Node && menuRef.current?.contains(event.target)) return
              setTaskMenu(null)
            }
            const onKeyDown = (event) => {
              if (event.key !== 'Escape') return
              event.preventDefault()
              setTaskMenu(null)
            }
            const close = () => { setTaskMenu(null) }
            document.addEventListener('pointerdown', onPointerDown, true)
            document.addEventListener('keydown', onKeyDown)
            window.addEventListener('resize', close)
            window.addEventListener('scroll', close, true)
            const frame = requestAnimationFrame(() => {
              const first = menuRef.current?.querySelector('[role="menuitem"]:not(:disabled)')
              if (first instanceof HTMLElement) first.focus({ preventScroll: true })
            })
            return () => {
              cancelAnimationFrame(frame)
              document.removeEventListener('pointerdown', onPointerDown, true)
              document.removeEventListener('keydown', onKeyDown)
              window.removeEventListener('resize', close)
              window.removeEventListener('scroll', close, true)
            }
          }, [taskMenu])

          const togglePin = async (row) => {
            setTaskMenu(null)
            setActionError(null)
            try {
              const response = await fetch(ROUTE_PATH, {
                method: 'POST', credentials: 'same-origin',
                headers: { 'content-type': 'application/json', accept: 'application/json' },
                body: JSON.stringify({ action: 'pin', sessionId: row.sessionId, pinned: !row.pinned }),
              })
              if (!response.ok) throw new Error(`task board pin failed: ${response.status}`)
              const data = await response.json()
              setTasks(normalizeTasks(data))
              setPins(normalizePins(data))
            } catch {
              setActionError('pinError')
            }
          }

          const toggleUnread = async (row) => {
            setTaskMenu(null)
            setActionError(null)
            const hadLocalUnread = localUnread[row.sessionId] === true
            if (row.unread) clearLocalUnread(row.sessionId)
            try {
              const sessionStatus = ctx.get('uiSession.sessionStatus') ?? ctx.get('uiSession')?.sessionStatus
              if (sessionStatus?.mark === undefined) throw new Error('session status service unavailable')
              await sessionStatus.mark(row.sessionId, !row.unread)
            } catch {
              if (hadLocalUnread) markLocalUnread(row.sessionId)
              setActionError('markError')
            }
          }

          const copySessionId = async (row) => {
            setTaskMenu(null)
            setActionError(null)
            try {
              if (typeof navigator.clipboard?.writeText !== 'function') throw new Error('clipboard unavailable')
              await navigator.clipboard.writeText(row.sessionId)
            } catch {
              setActionError('copyFailed')
            }
          }

          const openRename = (row, keepFocusReturn = false) => {
            if (!keepFocusReturn) rememberModalFocus()
            setTaskMenu(null)
            setRename({ sessionId: row.sessionId })
            setRenameValue(row.title)
            setRenameError(null)
          }

          const submitRename = async () => {
            if (rename === null || renameBusy) return
            const title = renameValue.trim()
            if (title.length === 0) return
            setRenameBusy(true)
            setRenameError(null)
            try {
              const sessionsService = ctx.get('sessions')
              if (sessionsService === undefined) throw new Error('session service unavailable')
              const result = await sessionsService.using(
                rename.sessionId,
                { source: 'workspaceOperation' },
                reference => reference.binding.session.rename(title),
              )
              if (!result.ok) throw new Error(result.error?.message ?? 'rename failed')
              setRename(null)
              setRenameValue('')
              setRenameError(null)
            } catch {
              setRenameError(t('renameError'))
            } finally {
              setRenameBusy(false)
            }
          }

          const openInteraction = (row) => {
            const pending = row.pending
            if (pending === null || typeof pending !== 'object') return
            rememberModalFocus()
            setHovered(null)
            setTaskMenu(null)
            setInteraction({ pending, title: row.title })
            setInteractionError(null)
            setInteractionBusy(false)
            if (Array.isArray(pending.questions)) {
              const next = {}
              for (const question of pending.questions) next[question.id] = { selected: [], custom: '' }
              setInteractionAnswers(next)
            } else {
              setInteractionAnswers({})
            }
          }

          const closeInteraction = () => {
            if (interactionBusy) return
            setInteraction(null)
            setInteractionError(null)
            setInteractionAnswers({})
          }

          const answerApproval = async (decision) => {
            if (interaction === null || interactionBusy) return
            const pending = interaction.pending
            if (pending.kind !== 'approval' || typeof pending.answer !== 'function') return
            setInteractionBusy(true)
            setInteractionError(null)
            try {
              await pending.answer(decision)
              setInteraction(null)
              setInteractionAnswers({})
            } catch {
              setInteractionError(t('approvalError'))
            } finally {
              setInteractionBusy(false)
            }
          }

          const updateInteractionAnswer = (questionId, patch) => {
            setInteractionAnswers(previous => ({
              ...previous,
              [questionId]: { ...(previous[questionId] ?? { selected: [], custom: '' }), ...patch },
            }))
          }

          const toggleInteractionOption = (question, label) => {
            setInteractionAnswers(previous => {
              const current = previous[question.id] ?? { selected: [], custom: '' }
              const selected = question.multiSelect === true
                ? (current.selected.includes(label)
                  ? current.selected.filter(item => item !== label)
                  : [...current.selected, label])
                : [label]
              return { ...previous, [question.id]: { ...current, selected } }
            })
          }

          const submitQuestionAnswer = async () => {
            if (interaction === null || interactionBusy) return
            const pending = interaction.pending
            const questions = Array.isArray(pending.questions) ? pending.questions : []
            if (questions.length === 0 || typeof pending.answer !== 'function') return
            const answers = []
            for (const question of questions) {
              const current = interactionAnswers[question.id] ?? { selected: [], custom: '' }
              const custom = current.custom.trim()
              const selected = custom !== '' && question.multiSelect !== true ? [] : current.selected
              if (selected.length === 0 && custom === '') {
                setInteractionError(t('questionRequired'))
                return
              }
              answers.push({ id: question.id, selected, ...(custom === '' ? {} : { custom }) })
            }
            setInteractionBusy(true)
            setInteractionError(null)
            try {
              await pending.answer({ answers })
              setInteraction(null)
              setInteractionAnswers({})
            } catch {
              setInteractionError(t('questionError'))
            } finally {
              setInteractionBusy(false)
            }
          }

          const continuePendingOf = (sessionId) => {
            if (sessionStatuses !== undefined) {
              const status = typeof sessionStatuses.get === 'function' ? sessionStatuses.get(sessionId) : undefined
              return status?.pendingInteraction ?? null
            }
            return continueDialog !== null && continueDialog.row.sessionId === sessionId
              ? (continueDialog.row.pending ?? null)
              : null
          }

          const resolveContinuePending = async (pending, answer, errorKey) => {
            if (continueDialog === null || continueBusy) return false
            if (pending === null || typeof pending !== 'object' || typeof pending.answer !== 'function') return false
            setContinueBusy(true)
            setContinueError(null)
            try {
              await pending.answer(answer)
              setContinuePendingDone(pending)
              setContinueError(null)
              return true
            } catch {
              setContinueError(t(errorKey))
              return false
            } finally {
              setContinueBusy(false)
            }
          }

          const answerContinueApproval = async (decision) => {
            if (decision !== 'allowed-once' && decision !== 'rejected') return false
            if (continueDialog === null || continueBusy) return false
            const pending = continuePendingOf(continueDialog.row.sessionId)
            if (pending === null || typeof pending !== 'object' || typeof pending.answer !== 'function') return false
            if (pending.kind === 'approval') return resolveContinuePending(pending, decision, 'approvalError')
            const question = approvalQuestionOf(pending)
            if (question === null) return false
            const label = decision === 'allowed-once' ? question.intent.approve : question.intent.reject
            if (typeof label !== 'string' || label === '') return false
            return resolveContinuePending(pending, { answers: [{ id: question.id, selected: [label] }] }, 'approvalError')
          }

          const submitContinueQuestion = async (pending, answer) => {
            if (answer === null || typeof answer !== 'object' || !Array.isArray(answer.answers)) return false
            return resolveContinuePending(pending, answer, 'questionError')
          }

          const releaseContinuePreviews = () => {
            for (const url of continuePreviews.current) {
              try { URL.revokeObjectURL(url) } catch { /* ignore */ }
            }
            continuePreviews.current.clear()
          }

          const releaseContinueTrigger = (clearState = true) => {
            const lease = continueTriggerLease.current
            continueTriggerLease.current = null
            continueTriggerController.current = null
            if (clearState) setTriggerMenu(null)
            if (lease === null || lease === undefined) return
            if (typeof lease.unsubscribe === 'function') {
              try { lease.unsubscribe() } catch { /* ignore */ }
            }
            if (lease.reference !== null && lease.reference !== undefined) {
              try { lease.reference.release() } catch { /* ignore */ }
            }
          }

          const trackContinueTriggers = (text, caret) => {
            const controller = continueTriggerController.current
            if (controller === null || controller === undefined) return
            continueTrackRev.current += 1
            controller.track(text, typeof caret === 'number' ? caret : text.length, { tier: 'plain' }, continueTrackRev.current)
          }

          const dismissContinueTriggers = () => {
            const controller = continueTriggerController.current
            if (controller !== null && controller !== undefined) controller.dismiss()
            setTriggerMenu(null)
          }

          const writeContinueText = (next) => {
            continueTextRef.current = next
            setContinueText(next)
            setHistoryNav(null)
            setHistoryClosed(false)
          }

          const recordContinueHistory = (sessionId, text) => {
            if (typeof sessionId !== 'string' || sessionId === '' || typeof text !== 'string' || text.trim() === '') return
            setContinueHistoryLocal((previous) => {
              const next = mergeContinueHistory([text], previous)
              if (sameContinueHistory(previous, next)) return previous
              writeContinueHistory(sessionId, next)
              return next
            })
          }

          const matchContinueHistory = (query) => {
            const needle = typeof query === 'string' ? query.trim().toLowerCase() : ''
            if (needle === '') return []
            return continueHistory.filter(item => item.toLowerCase().includes(needle))
          }

          const fillHistoryValue = (value) => {
            continueTextRef.current = value
            setContinueText(value)
            dismissContinueTriggers()
            requestAnimationFrame(() => {
              const textarea = textareaRef.current
              if (textarea === null) return
              textarea.focus()
              const end = value.length
              try { textarea.setSelectionRange(end, end) } catch { /* ignore */ }
            })
          }

          const applyHistoryEntry = (value) => {
            setHistoryNav(null)
            setHistoryClosed(true)
            fillHistoryValue(value)
          }

          const insertForTriggerCandidate = (menu, source, item) => {
            if (source === 'reference' && typeof item.value === 'string') {
              try {
                const parsed = JSON.parse(item.value)
                if (parsed?.kind === 'file' && typeof parsed.mention === 'string') {
                  return parsed.fileKind === 'directory' ? parsed.mention : `${parsed.mention} `
                }
                if (parsed?.kind === 'session' && typeof parsed.mention === 'string') return `${parsed.mention} `
              } catch { /* not a reference payload */ }
            }
            if (source === 'plugin' && typeof item.value === 'string' && item.value !== '') return `${item.value} `
            if (source === 'skill' || source === 'command') return `/${item.name} `
            if (typeof item.value === 'string' && item.value !== '') return `${item.value} `
            const trigger = menu?.hit?.trigger === '@' ? '@' : '/'
            return `${trigger}${item.name} `
          }

          const pickContinueTrigger = (sourceName, index) => {
            const controller = continueTriggerController.current
            if (controller === null || controller === undefined || continueBusy) return
            const menu = controller.menu.getSnapshot()
            if (!menu.open || menu.hit === null) return
            const source = sourceName ?? menu.highlight?.source
            const itemIndex = index ?? menu.highlight?.index
            if (source === undefined || itemIndex === undefined) return
            const group = menu.groups.find(entry => entry.source === source)
            const item = group !== undefined && group.status === 'ready' ? group.items[itemIndex] : undefined
            if (item === undefined) return
            const insertion = insertForTriggerCandidate(menu, source, item)
            const current = continueTextRef.current
            const start = menu.hit.span.start
            const end = menu.hit.span.end
            const next = `${current.slice(0, start)}${insertion}${current.slice(end)}`
            writeContinueText(next)
            controller.dismiss()
            const caret = start + insertion.length
            requestAnimationFrame(() => {
              const textarea = textareaRef.current
              if (textarea === null) return
              textarea.focus()
              try { textarea.setSelectionRange(caret, caret) } catch { /* ignore */ }
              trackContinueTriggers(next, caret)
            })
          }

          const markContinueRead = (row) => {
            if (row === null || typeof row !== 'object') return
            if (row.archived === true || row.unread !== true) return
            clearLocalUnread(row.sessionId)
            if (sessionStatusService?.mark === undefined) {
              setActionError('markError')
              return
            }
            const clearOverride = () => {
              setReadOverrides((previous) => {
                if (previous[row.sessionId] === undefined) return previous
                const next = { ...previous }
                delete next[row.sessionId]
                return next
              })
            }
            const reading = readingStore?.getSnapshot?.()
            const record = reading !== null && typeof reading === 'object' && reading.items !== undefined
              ? reading.items[row.sessionId]
              : undefined
            const completedTurn = record !== undefined && typeof record.completedTurn === 'number'
              ? record.completedTurn
              : null
            setReadOverrides(previous => ({
              ...previous,
              [row.sessionId]: { completedTurn, runningAtClick: row.running === true },
            }))
            try {
              void Promise.resolve(sessionStatusService.mark(row.sessionId, false)).catch(() => {
                clearOverride()
                setActionError('markError')
              })
            } catch {
              clearOverride()
              setActionError('markError')
            }
          }

          const openContinue = (row, focusInput = true) => {
            rememberModalFocus()
            setHovered(null)
            setTaskMenu(null)
            setImagePreview(null)
            releaseContinuePreviews()
            releaseContinueTrigger()
            markContinueRead(row)
            const original = readDraftText(row.sessionId)
            continueTextRef.current = original
            setContinueDialog({ row, original, existingAttachments: [], removedIds: [], clearAll: false, focusInput })
            setContinueText(original)
            setContinueHistoryLocal(readContinueHistory(row.sessionId))
            setContinueHistoryServer([])
            setHistoryNav(null)
            setHistoryClosed(true)
            setContinueFiles([])
            setContinueError(null)
            setContinuePendingDone(null)
            continueFollowUpRef.current = null
            setContinueBusy(false)
            setContinueOutput({ status: 'loading', text: '', process: [], lastUser: null, userHistory: [] })
            setOutputCopied(false)
            const sessionsService = ctx.get('sessions')
            const conversation = ctx.get('conversation')
            if (sessionsService === undefined || conversation?.input?.for === undefined) return
            const lease = { sessionId: row.sessionId, reference: null, unsubscribe: null }
            continueTriggerLease.current = lease
            try {
              const reference = sessionsService.retain(row.sessionId, { source: 'workspaceOperation', connection: false })
              lease.reference = reference
              reference.ready.then(() => {
                if (continueTriggerLease.current !== lease) return
                const actx = sessionsService.scope(row.sessionId)
                const triggers = ctx.get('inputTriggers')
                if (actx === undefined || triggers?.sessionOf === undefined) return
                const controller = triggers.sessionOf(actx)
                continueTriggerController.current = controller
                lease.unsubscribe = controller.menu.subscribe(() => {
                  if (continueTriggerLease.current !== lease) return
                  setTriggerMenu(controller.menu.getSnapshot())
                })
                setTriggerMenu(controller.menu.getSnapshot())
                const current = continueTextRef.current
                trackContinueTriggers(current, current.length)
              }).catch(() => {
                // Trigger suggestions stay unavailable when the Session cannot be opened here.
              })
            } catch {
              // Trigger suggestions stay unavailable when the Session cannot be retained here.
            }
            void sessionsService.using(
              row.sessionId,
              { source: 'workspaceOperation', connection: false },
              (reference) => {
                const shell = conversation.input.for(reference.binding.ctx)
                const snapshot = shell.state.getSnapshot()
                const existingAttachments = conversation.resolveDraftAttachments(snapshot.attachmentIds ?? []).map(attachment => ({
                  id: attachment.id,
                  name: attachment.file.name || '',
                  previewUrl: attachment.kind === 'image' ? attachment.previewUrl : null,
                }))
                return { draft: snapshot.draft, existingAttachments }
              },
            ).then((loaded) => {
              setContinueDialog(previous => previous === null || previous.row.sessionId !== row.sessionId
                ? previous
                : { ...previous, original: loaded.draft, existingAttachments: loaded.existingAttachments })
              setContinueText(current => {
                const next = current === original ? loaded.draft : current
                continueTextRef.current = next
                return next
              })
            }).catch(() => {
              // Local text remains usable when the session draft cannot be inspected.
            })
          }

          const resetContinueDialog = () => {
            setImagePreview(null)
            releaseContinuePreviews()
            releaseContinueTrigger()
            setContinueDialog(null)
            continueTextRef.current = ''
            setContinueText('')
            setHistoryNav(null)
            setHistoryClosed(true)
            setContinueHistoryLocal([])
            setContinueHistoryServer([])
            setContinueFiles([])
            setContinueError(null)
            setContinuePendingDone(null)
            continueFollowUpRef.current = null
            setContinueOutput({ status: 'idle', text: '', process: [], lastUser: null, userHistory: [] })
            setOutputCopied(false)
            if (copyTimer.current !== null) {
              clearTimeout(copyTimer.current)
              copyTimer.current = null
            }
          }

          const closeContinue = () => {
            if (continueBusy || continueDialog === null) return
            const hasContent = continueText.trim().length > 0 || continueFiles.length > 0
              || continueDialog.existingAttachments.length > 0
            const hasChange = continueText !== continueDialog.original || continueFiles.length > 0
              || continueDialog.removedIds.length > 0 || continueDialog.clearAll === true
            if (!hasContent && !hasChange) {
              resetContinueDialog()
              return
            }
            void persistContinue(false)
          }

          const openUnread = (row) => {
            if (row.archived) return
            openContinue(row, false)
          }

          const copyOutput = async () => {
            if (continueOutput.status !== 'ready' || continueOutput.text === '') return
            try {
              if (typeof navigator.clipboard?.writeText !== 'function') throw new Error('clipboard unavailable')
              await navigator.clipboard.writeText(continueOutput.text)
              setOutputCopied(true)
              if (copyTimer.current !== null) clearTimeout(copyTimer.current)
              copyTimer.current = setTimeout(() => {
                copyTimer.current = null
                setOutputCopied(false)
              }, 1500)
            } catch {
              setActionError('copyFailed')
            }
          }

          const addContinueFiles = (files) => {
            const list = Array.from(files ?? []).filter(file => file instanceof File)
            if (list.length === 0) return false
            const entries = list.map((file) => {
              let previewUrl = null
              if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function' && file.type.startsWith('image/')) {
                try {
                  previewUrl = URL.createObjectURL(file)
                  continuePreviews.current.add(previewUrl)
                } catch {
                  previewUrl = null
                }
              }
              return { key: `${file.name}-${Date.now()}-${Math.random()}`, file, name: file.name, previewUrl }
            })
            setContinueFiles(previous => [...previous, ...entries])
            setContinueError(null)
            return true
          }

          const removeExistingAttachment = (id) => {
            setContinueDialog(previous => previous === null ? previous : {
              ...previous,
              existingAttachments: previous.existingAttachments.filter(attachment => attachment.id !== id),
              removedIds: [...previous.removedIds, id],
            })
          }

          const removeContinueFile = (index) => {
            setContinueFiles(previous => {
              const item = previous[index]
              if (item?.previewUrl !== null && item?.previewUrl !== undefined) {
                try { URL.revokeObjectURL(item.previewUrl) } catch { /* ignore */ }
                continuePreviews.current.delete(item.previewUrl)
              }
              return previous.filter((_, itemIndex) => itemIndex !== index)
            })
          }

          React.useEffect(() => () => { releaseContinuePreviews(); releaseQuickPreviews(); releaseContinueTrigger(false) }, [])

          const closeImagePreview = React.useCallback(() => { setImagePreview(null) }, [])

          const persistContinue = async (openAfter) => {
            if (continueDialog === null || continueBusy) return
            const text = continueText
            const files = continueFiles.map(item => item.file)
            const original = continueDialog.original
            const removedIds = continueDialog.removedIds
            const hasContent = text.trim().length > 0 || files.length > 0 || continueDialog.existingAttachments.length > 0
            const clearAll = continueDialog.clearAll === true
            const hasChange = text !== original || files.length > 0 || removedIds.length > 0 || clearAll
            if (!hasContent && !hasChange) {
              setContinueError(t('continueEmpty'))
              return
            }
            setContinueBusy(true)
            setContinueError(null)
            try {
              const sessionsService = ctx.get('sessions')
              const conversation = ctx.get('conversation')
              if (sessionsService === undefined || conversation?.input?.requestDraftInitialization === undefined) {
                throw new Error('session input service unavailable')
              }
              const sessionId = continueDialog.row.sessionId
              const outcome = await sessionsService.using(
                sessionId,
                { source: 'workspaceOperation' },
                (reference) => {
                  const shell = conversation.input.for(reference.binding.ctx)
                  const removeIds = new Set(removedIds)
                  if (clearAll) {
                    for (const id of shell.state.getSnapshot().attachmentIds ?? []) removeIds.add(id)
                  }
                  for (const id of removeIds) {
                    if (shell.removeAttachment(id)) conversation.releaseDraftAttachment(id)
                  }
                  let result = 'preserved'
                  if (text !== original) {
                    result = conversation.input.requestDraftInitialization(reference.binding, {
                      prompt: text,
                      whenDraftExists: 'replace',
                    })
                  }
                  if (result === 'blocked') throw new Error('draft input is blocked')
                  if (files.length > 0) {
                    const uploadImages = reference.binding.session.getSnapshot().subagent === null
                    const drafts = conversation.createDrafts(sessionId, files, uploadImages)
                    if (!shell.addAttachments(drafts.map(draft => draft.id))) {
                      conversation.releaseDraftAttachments(drafts)
                      throw new Error('draft attachments are blocked')
                    }
                  }
                  return result
                },
              )
              if (outcome === 'blocked') throw new Error('draft input is blocked')
              if (text !== original || readDraftText(sessionId) !== text) writeDraftTextToStorage(sessionId, text)
              if (sessions?.phase === 'ready') setDrafts(readDraftFlags(sessions.ids))
              resetContinueDialog()
              if (openAfter) openSession(sessionId)
            } catch {
              setContinueError(t('continueError'))
            } finally {
              setContinueBusy(false)
            }
          }

          const submitContinue = async (queueOnly) => {
            if (continueDialog === null || continueBusy) return
            const text = continueText
            const files = continueFiles.map(item => item.file)
            const original = continueDialog.original
            const removedIds = continueDialog.removedIds
            const clearAll = continueDialog.clearAll === true
            const hasContent = text.trim().length > 0 || files.length > 0 || continueDialog.existingAttachments.length > 0
            if (!hasContent) {
              setContinueError(t('continueEmpty'))
              return
            }
            const baselineSeq = continueOutput.status === 'ready'
              && continueOutput.lastUser !== null && typeof continueOutput.lastUser === 'object'
              && typeof continueOutput.lastUser.seq === 'number'
              ? continueOutput.lastUser.seq : null
            setContinueBusy(true)
            setContinueError(null)
            try {
              const sessionsService = ctx.get('sessions')
              const conversation = ctx.get('conversation')
              if (sessionsService === undefined || conversation?.input?.for === undefined
                || conversation?.createDrafts === undefined || conversation?.resolveDraftAttachments === undefined) {
                throw new Error('session input service unavailable')
              }
              const sessionId = continueDialog.row.sessionId
              const submitted = await sessionsService.using(
                sessionId,
                { source: 'workspaceOperation' },
                async (reference) => {
                  const shell = conversation.input.for(reference.binding.ctx)
                  const initial = shell.state.getSnapshot()
                  if (initial.phase !== 'plain' && initial.phase !== 'claimed') {
                    throw new Error('session input is busy')
                  }
                  const uploadImages = reference.binding.session.getSnapshot().subagent === null
                  const drafts = files.length > 0 ? conversation.createDrafts(sessionId, files, uploadImages) : []
                  try {
                    await waitForDraftUploads(conversation, [
                      ...(initial.attachmentIds ?? []),
                      ...drafts.map(draft => draft.id),
                    ])
                  } catch (error) {
                    conversation.releaseDraftAttachments(drafts)
                    throw error
                  }
                  const active = shell.state.getSnapshot()
                  const removeIds = new Set(removedIds)
                  if (clearAll) {
                    for (const id of active.attachmentIds ?? []) removeIds.add(id)
                  }
                  for (const id of removeIds) {
                    if (shell.removeAttachment(id)) conversation.releaseDraftAttachment(id)
                  }
                  if (text !== original) {
                    const result = conversation.input.requestDraftInitialization(reference.binding, {
                      prompt: text,
                      whenDraftExists: 'replace',
                    })
                    if (result === 'blocked') {
                      conversation.releaseDraftAttachments(drafts)
                      throw new Error('draft input is blocked')
                    }
                  }
                  if (drafts.length > 0) {
                    if (!shell.addAttachments(drafts.map(draft => draft.id))) {
                      conversation.releaseDraftAttachments(drafts)
                      throw new Error('draft attachments are blocked')
                    }
                  }
                  const current = reference.binding.session.getSnapshot()
                  const steeringAvailable = current.subagent === null || current.subagent.address.mode === 'continuable'
                  const mode = queueOnly === true ? 'queue' : (current.running === true && steeringAvailable ? 'steer' : 'queue')
                  const result = await submitShellAndWait(shell, mode)
                  const final = shell.state.getSnapshot()
                  const attachments = conversation.resolveDraftAttachments(final.attachmentIds ?? []).map(attachment => ({
                    id: attachment.id,
                    name: attachment.file.name || '',
                    previewUrl: attachment.kind === 'image' ? attachment.previewUrl : null,
                  }))
                  return {
                    ok: result.ok === true,
                    draft: final.draft,
                    attachments,
                  }
                },
              )
              releaseContinuePreviews()
              setImagePreview(null)
              if (submitted.ok === true) {
                recordContinueHistory(sessionId, text)
                setContinueDialog(previous => previous === null ? previous : {
                  ...previous,
                  original: '',
                  existingAttachments: [],
                  removedIds: [],
                  clearAll: false,
                })
                writeContinueText('')
                dismissContinueTriggers()
                setContinueFiles([])
                setContinueError(null)
                setOutputCopied(false)
                if (copyTimer.current !== null) {
                  clearTimeout(copyTimer.current)
                  copyTimer.current = null
                }
                writeDraftTextToStorage(sessionId, '')
                setActionError(null)
                continueFollowUpRef.current = { baselineSeq, until: Date.now() + 10000 }
                setContinueRefreshToken(value => value + 1)
                if (textareaRef.current !== null) textareaRef.current.focus()
              } else {
                setContinueDialog(previous => previous === null ? previous : {
                  ...previous,
                  original: submitted.draft,
                  existingAttachments: submitted.attachments,
                  removedIds: [],
                  clearAll: false,
                })
                writeContinueText(submitted.draft)
                dismissContinueTriggers()
                setContinueFiles([])
                setContinueError(t('continueSubmitError'))
                if (submitted.draft !== original) writeDraftTextToStorage(sessionId, submitted.draft)
                setActionError(t('continueSubmitError'))
              }
              if (sessions?.phase === 'ready') setDrafts(readDraftFlags(sessions.ids))
            } catch {
              setContinueError(t('continueError'))
            } finally {
              setContinueBusy(false)
            }
          }

          const clearContinueContent = async () => {
            if (continueDialog === null || continueBusy) return
            setContinueBusy(true)
            setContinueError(null)
            try {
              const sessionsService = ctx.get('sessions')
              const conversation = ctx.get('conversation')
              if (sessionsService === undefined || conversation?.input?.requestDraftInitialization === undefined) {
                throw new Error('session input service unavailable')
              }
              const sessionId = continueDialog.row.sessionId
              await sessionsService.using(
                sessionId,
                { source: 'workspaceOperation' },
                (reference) => {
                  const shell = conversation.input.for(reference.binding.ctx)
                  for (const id of shell.state.getSnapshot().attachmentIds ?? []) {
                    if (shell.removeAttachment(id)) conversation.releaseDraftAttachment(id)
                  }
                  const result = conversation.input.requestDraftInitialization(reference.binding, {
                    prompt: '',
                    whenDraftExists: 'replace',
                  })
                  if (result === 'blocked') throw new Error('draft input is blocked')
                },
              )
              releaseContinuePreviews()
              writeContinueText('')
              dismissContinueTriggers()
              setContinueFiles([])
              setImagePreview(null)
              setOutputCopied(false)
              if (copyTimer.current !== null) {
                clearTimeout(copyTimer.current)
                copyTimer.current = null
              }
              setContinueDialog(previous => previous === null ? previous : {
                ...previous,
                original: '',
                existingAttachments: [],
                removedIds: [],
                clearAll: false,
              })
              writeDraftTextToStorage(sessionId, '')
              if (sessions?.phase === 'ready') setDrafts(readDraftFlags(sessions.ids))
            } catch {
              setContinueError(t('continueError'))
            } finally {
              setContinueBusy(false)
            }
          }

          const releaseQuickPreviews = React.useCallback(() => {
            for (const url of quickPreviews.current) {
              try { URL.revokeObjectURL(url) } catch { /* ignore */ }
            }
            quickPreviews.current.clear()
          }, [])

          const resetQuickCreate = () => {
            releaseQuickPreviews()
            quickModelSelectionRef.current = null
            setQuickOpen(false)
            setQuickTitle('')
            setQuickWorkspaceQuery('')
            setQuickText('')
            setQuickFiles([])
            setQuickError(null)
            setQuickWorktree(false)
          }

          const openQuickCreate = React.useCallback(() => {
            rememberModalFocus()
            setHovered(null)
            setTaskMenu(null)
            releaseQuickPreviews()
            const items = workspaces?.items ?? []
            const preferred = workspaceFilter !== 'all'
              ? items.find(item => item.title === workspaceFilter)
              : undefined
            const selected = preferred?.workspaceId ?? items[0]?.workspaceId ?? ''
            setQuickWorkspaceId(selected)
            setQuickWorkspaceQuery('')
            setQuickWorktree(false)
            setQuickTitle('')
            setQuickText('')
            setQuickFiles([])
            setQuickError(null)
            setQuickBusy(false)
            quickModelSelectionRef.current = null
            setQuickOpen(true)
          }, [releaseQuickPreviews, rememberModalFocus, workspaceFilter, workspaces])

          const closeQuickCreate = () => {
            if (quickBusy) return
            resetQuickCreate()
          }

          React.useEffect(() => {
            if (!boardDialogOpen || imagePreview !== null) return undefined
            const onKeyDown = (event) => {
              const top = quickOpen ? 'quick'
                : rename !== null ? 'rename'
                  : interaction !== null ? 'interaction'
                    : continueDialog !== null ? 'continue' : null
              if (top === null) return
              if (continueDialog !== null && continueTriggerController.current?.menu?.getSnapshot?.()?.open === true) return
              if ((continueDialog !== null || quickOpen) && boardModelMenuRef.current?.isOpen?.() === true) {
                if (event.key === 'Escape') {
                  event.preventDefault()
                  event.stopPropagation()
                  boardModelMenuRef.current.escape?.()
                  return
                }
                if (event.key === 'Tab' && !event.altKey && !event.ctrlKey && !event.metaKey) {
                  event.preventDefault()
                  event.stopPropagation()
                  boardModelMenuRef.current.dismiss?.(true)
                  return
                }
              }
              if (event.key === 'Escape') {
                if (top === 'quick') {
                  if (quickBusy) return
                  event.preventDefault()
                  event.stopPropagation()
                  closeQuickCreate()
                  return
                }
                if (top === 'rename') {
                  if (renameBusy) return
                  event.preventDefault()
                  event.stopPropagation()
                  setRename(null)
                  setRenameError(null)
                  return
                }
                if (top === 'interaction') {
                  if (interactionBusy) return
                  event.preventDefault()
                  event.stopPropagation()
                  closeInteraction()
                  return
                }
                if (continueBusy) return
                event.preventDefault()
                event.stopPropagation()
                closeContinue()
                return
              }
              if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return
              const mask = document.querySelector(`[data-task-board-modal="${top}"]`)
              if (!(mask instanceof HTMLElement)) return
              const focusable = taskBoardModalFocusable(mask)
              if (focusable.length === 0) {
                event.preventDefault()
                return
              }
              const first = focusable[0]
              const last = focusable[focusable.length - 1]
              const active = document.activeElement
              const inside = active instanceof Node && mask.contains(active)
              if (event.shiftKey) {
                if (!inside || active === first) {
                  event.preventDefault()
                  last.focus()
                }
              } else if (!inside || active === last) {
                event.preventDefault()
                first.focus()
              }
            }
            window.addEventListener('keydown', onKeyDown, true)
            return () => { window.removeEventListener('keydown', onKeyDown, true) }
          }, [boardDialogOpen, imagePreview, quickOpen, quickBusy, rename, renameBusy, interaction, interactionBusy,
            continueDialog, continueBusy, closeQuickCreate, closeInteraction, closeContinue])

          React.useEffect(() => {
            if (!boardDialogOpen || imagePreview !== null) return
            const top = quickOpen ? 'quick'
              : rename !== null ? 'rename'
                : interaction !== null ? 'interaction' : 'continue'
            const mask = document.querySelector(`[data-task-board-modal="${top}"]`)
            if (!(mask instanceof HTMLElement)) return
            const active = document.activeElement
            if (active instanceof Node && mask.contains(active)) return
            const focusable = taskBoardModalFocusable(mask)
            if (focusable.length > 0) focusable[0].focus()
          }, [boardDialogOpen, imagePreview, quickOpen, rename !== null, interaction !== null, continueDialog !== null])

          React.useEffect(() => {
            const wasOpen = modalWasOpenRef.current
            modalWasOpenRef.current = boardDialogOpen
            if (!wasOpen || boardDialogOpen) return undefined
            const saved = modalReturnFocusRef.current
            modalReturnFocusRef.current = null
            const timer = window.setTimeout(() => {
              const usable = saved instanceof HTMLElement && saved.isConnected && saved.getClientRects().length > 0
                && saved.closest('[data-task-board-modal]') === null
                && (!officeOpen || saved.closest('.dsh-tb-office') !== null)
              if (usable) {
                saved.focus()
                return
              }
              if (officeOpen) {
                const officeClose = document.querySelector('.dsh-tb-office-close')
                if (officeClose instanceof HTMLElement) officeClose.focus()
              }
            }, 0)
            return () => { window.clearTimeout(timer) }
          }, [boardDialogOpen, officeOpen])

          const addQuickFiles = (files) => {
            const list = Array.from(files ?? []).filter(file => file instanceof File)
            if (list.length === 0) return false
            const entries = list.map((file) => {
              let previewUrl = null
              if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function' && file.type.startsWith('image/')) {
                try {
                  previewUrl = URL.createObjectURL(file)
                  quickPreviews.current.add(previewUrl)
                } catch {
                  previewUrl = null
                }
              }
              return { key: `${file.name}-${Date.now()}-${Math.random()}`, file, name: file.name, previewUrl }
            })
            setQuickFiles(previous => [...previous, ...entries])
            setQuickError(null)
            return true
          }

          const removeQuickFile = (index) => {
            setQuickFiles(previous => {
              const item = previous[index]
              if (item?.previewUrl !== null && item?.previewUrl !== undefined) {
                try { URL.revokeObjectURL(item.previewUrl) } catch { /* ignore */ }
                quickPreviews.current.delete(item.previewUrl)
              }
              return previous.filter((_, itemIndex) => itemIndex !== index)
            })
          }

          const createQuickWorkspace = async () => {
            if (quickBusy) return
            setQuickBusy(true)
            setQuickError(null)
            try {
              const uiWorkspace = ctx.get('uiWorkspace')
              const workspacesService = ctx.get('workspaces')
              if (uiWorkspace?.pickDirectory === undefined || workspacesService?.create === undefined) {
                throw new Error('workspace service unavailable')
              }
              const path = await uiWorkspace.pickDirectory()
              if (path === null || path === undefined) return
              const workspace = await workspacesService.create({ path })
              setQuickWorkspaceId(workspace.workspaceId)
              setQuickWorkspaceQuery('')
              setQuickWorktree(false)
            } catch {
              setQuickError(t('quickCreate.workspaceError'))
            } finally {
              setQuickBusy(false)
            }
          }

          const submitQuickCreate = async () => {
            if (quickBusy) return
            const text = quickText
            const files = quickFiles.map(item => item.file)
            const title = quickTitle.trim()
            if (quickWorkspaceId === '') {
              setQuickError(t('quickCreate.workspaceRequired'))
              return
            }
            if (text.trim().length === 0 && files.length === 0) {
              setQuickError(t('quickCreate.empty'))
              return
            }
            if (quickWorktree && !worktreeAvailable) {
              setQuickError(t(hostOutdated ? 'quickCreate.hostOutdated' : 'quickCreate.worktreeUnavailable'))
              return
            }
            const selectedModel = quickModelSelectionRef.current === null || quickModelSelectionRef.current === undefined
              ? null
              : { ...quickModelSelectionRef.current }
            setQuickBusy(true)
            setQuickError(null)
            let sessionId = null
            try {
              const sessionsService = ctx.get('sessions')
              const conversation = ctx.get('conversation')
              const uiWorkspace = ctx.get('uiWorkspace')
              if (sessionsService?.create === undefined || conversation?.input?.for === undefined
                || conversation?.createDrafts === undefined || conversation?.resolveDraftAttachments === undefined) {
                throw new Error('session service unavailable')
              }
              sessionId = await sessionsService.create({ workspaceId: quickWorkspaceId })
              if (quickWorktree) {
                const response = await fetch(ROUTE_PATH, {
                  method: 'POST',
                  credentials: 'same-origin',
                  headers: { 'content-type': 'application/json', accept: 'application/json' },
                  body: JSON.stringify({ action: 'worktree', sessionId }),
                })
                if (!response.ok) {
                  let code = ''
                  try {
                    const body = await response.json()
                    if (body !== null && typeof body === 'object' && typeof body.error === 'string') code = body.error
                  } catch (parseError) {
                    console.warn('task-board: worktree error response unavailable', parseError)
                  }
                  const error = new Error(`task board worktree failed: ${response.status}`)
                  error.code = code
                  throw error
                }
              }
              const submitted = await sessionsService.using(
                sessionId,
                { source: 'workspaceOperation' },
                async (reference) => {
                  if (selectedModel !== null) {
                    const modelDirectories = ctx.get('modelDirectories')
                    if (modelDirectories === undefined || modelDirectories === null || typeof modelDirectories.directoryFor !== 'function') {
                      throw Object.assign(new Error('model selection service unavailable'), { code: 'model-selection-failed' })
                    }
                    let modelDirectory = null
                    try {
                      modelDirectory = modelDirectories.directoryFor(sessionId)
                    } catch {
                      modelDirectory = null
                    }
                    if (modelDirectory === null || modelDirectory === undefined || typeof modelDirectory.select !== 'function') {
                      throw Object.assign(new Error('model selection directory unavailable'), { code: 'model-selection-failed' })
                    }
                    let applied = null
                    try {
                      applied = await modelDirectory.select(selectedModel)
                    } catch {
                      throw Object.assign(new Error('model selection failed'), { code: 'model-selection-failed' })
                    }
                    if (applied === null || applied === undefined || applied.ok !== true) {
                      const appliedCode = applied !== null && applied !== undefined
                        && applied.error !== null && applied.error !== undefined
                        && typeof applied.error.code === 'string' ? applied.error.code : ''
                      throw Object.assign(new Error('model selection failed'), {
                        code: appliedCode === 'session/writer-held' ? 'session/writer-held' : 'model-selection-failed',
                      })
                    }
                  }
                  if (title !== '') {
                    let renamed
                    try {
                      renamed = await reference.binding.session.rename(title)
                    } catch {
                      renamed = null
                    }
                    if (renamed === null || renamed === undefined || renamed.ok !== true) {
                      throw Object.assign(new Error('session rename failed'), { code: 'rename-failed' })
                    }
                  }
                  const shell = conversation.input.for(reference.binding.ctx)
                  const initialized = conversation.input.requestDraftInitialization(reference.binding, {
                    prompt: text,
                    whenDraftExists: 'replace',
                  })
                  if (initialized === 'blocked') throw new Error('draft input is blocked')
                  const uploadImages = reference.binding.session.getSnapshot().subagent === null
                  const drafts = files.length > 0 ? conversation.createDrafts(sessionId, files, uploadImages) : []
                  if (drafts.length > 0) {
                    if (!shell.addAttachments(drafts.map(draft => draft.id))) {
                      conversation.releaseDraftAttachments(drafts)
                      throw new Error('draft attachments are blocked')
                    }
                  }
                  try {
                    await waitForDraftUploads(conversation, drafts.map(draft => draft.id))
                  } catch (error) {
                    for (const draft of drafts) {
                      if (shell.removeAttachment(draft.id)) conversation.releaseDraftAttachment(draft.id)
                    }
                    throw error
                  }
                  return await submitShellAndWait(shell, 'queue')
                },
              )
              if (submitted?.ok !== true) throw new Error('session submit failed')
              resetQuickCreate()
              if (sessions?.phase === 'ready') setDrafts(readDraftFlags(sessions.ids))
              setActionError(null)
            } catch (error) {
              if (sessionId !== null) {
                try {
                  const uiWorkspace = ctx.get('uiWorkspace')
                  if (uiWorkspace?.archiveSession !== undefined) await uiWorkspace.archiveSession(sessionId)
                } catch {
                  // The created session may already be running or the worktree may be busy.
                }
              }
              const code = error !== null && typeof error === 'object' && typeof error.code === 'string' ? error.code : ''
              if (code === 'worktree-unavailable') setQuickError(t('quickCreate.worktreeUnavailable'))
              else if (code === 'worktree-failed') setQuickError(t('quickCreate.worktreeError'))
              else if (code === 'model-selection-failed') setQuickError(t('quickCreate.modelError'))
              else if (code === 'rename-failed') setQuickError(t('quickCreate.renameError'))
              else if (code === 'session/writer-held') setQuickError(tModel('error.sessionInUse'))
              else setQuickError(t('quickCreate.error'))
            } finally {
              setQuickBusy(false)
            }
          }

          const toggleArchive = async (row) => {
            if (archivingId !== null) return
            const keepPanel = activePanelId === ownPanelId
            setArchivingId(row.sessionId)
            setActionError(null)
            try {
              const uiWorkspace = ctx.get('uiWorkspace')
              if (uiWorkspace === undefined) throw new Error('workspace service unavailable')
              if (row.archived) await uiWorkspace.unarchiveSession(row.sessionId)
              else await uiWorkspace.archiveSession(row.sessionId)
              if (keepPanel) {
                const layout = ctx.get('layout')
                if (layout !== undefined) {
                  setTimeout(() => {
                    if (layout.panelInfo.getSnapshot().activePanelId !== ownPanelId) layout.selectPanel(ownPanelId)
                  }, 0)
                }
              }
            } catch {
              setActionError('archiveError')
            } finally {
              setArchivingId(null)
            }
          }

          const deleteFailureKey = (response, fallback) => {
            const hostApi = response.headers.get(HOST_API_HEADER)
            console.warn('task-board: delete failed', response.status, hostApi === null ? 'host-outdated' : `api-${hostApi}`)
            return hostApi === null ? 'deleteHostOutdated' : fallback
          }

          const deleteArchivedRow = async (row) => {
            if (!row.archived || deletingId !== null || archivingId !== null) return
            setDeletingId(row.sessionId)
            setActionError(null)
            try {
              const response = await fetch(ROUTE_PATH, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'content-type': 'application/json', accept: 'application/json' },
                body: JSON.stringify({ action: 'delete', sessionIds: [row.sessionId] }),
              })
              if (!response.ok) {
                setActionError(deleteFailureKey(response, 'deleteError'))
                return
              }
              const data = await response.json()
              setTasks(normalizeTasks(data))
              setPins(normalizePins(data))
              setHidden(normalizeHidden(data))
              setSelectedIds((previous) => {
                const next = { ...previous }
                delete next[row.sessionId]
                return next
              })
              setTaskMenu(null)
            } catch {
              setActionError('deleteError')
            } finally {
              setDeletingId(null)
            }
          }

          const toggleSelected = (sessionId) => {
            setSelectedIds((previous) => {
              const next = { ...previous }
              if (next[sessionId]) delete next[sessionId]
              else next[sessionId] = true
              return next
            })
          }

          const batchArchive = async () => {
            if (batchBusy) return
            const targets = allRows.filter(row => selectedIds[row.sessionId] === true && !row.archived)
            if (targets.length === 0) return
            setBatchBusy(true)
            setActionError(null)
            let failed = false
            try {
              const uiWorkspace = ctx.get('uiWorkspace')
              if (uiWorkspace?.archiveSession === undefined) throw new Error('workspace service unavailable')
              for (const row of targets) {
                try {
                  await uiWorkspace.archiveSession(row.sessionId)
                } catch {
                  failed = true
                }
              }
              if (failed) setActionError('batchArchiveError')
            } catch {
              setActionError('batchArchiveError')
            } finally {
              setBatchBusy(false)
            }
          }

          const batchDelete = async () => {
            if (batchBusy) return
            const targets = allRows.filter(row => selectedIds[row.sessionId] === true)
            if (targets.length === 0) return
            if (targets.some(row => !row.archived)) {
              setActionError('batchDeleteArchivedOnly')
              return
            }
            setBatchBusy(true)
            setActionError(null)
            try {
              const response = await fetch(ROUTE_PATH, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'content-type': 'application/json', accept: 'application/json' },
                body: JSON.stringify({ action: 'delete', sessionIds: targets.map(row => row.sessionId) }),
              })
              if (!response.ok) {
                setActionError(deleteFailureKey(response, 'batchDeleteError'))
                return
              }
              const data = await response.json()
              setTasks(normalizeTasks(data))
              setPins(normalizePins(data))
              setHidden(normalizeHidden(data))
              setSelectedIds({})
              setBatchMode(false)
            } catch {
              setActionError('batchDeleteError')
            } finally {
              setBatchBusy(false)
            }
          }

          if (sessions?.phase !== 'ready' || statusPhase === 'loading') {
            return h(React.Fragment, null,
              h('style', null, STYLE),
              h('div', { className: 'dsh-tb-page' },
                h('div', { className: 'dsh-tb-loading' },
                  h('span', { className: 'dsh-tb-spinner', 'aria-hidden': true }),
                  t('loading'))))
          }

          const workspaceTitles = [...new Set((workspaces?.items ?? []).map(item => item.title))]
          const selectedRows = allRows.filter(row => selectedIds[row.sessionId] === true)
          const notice = loadError || actionError !== null

          const renderCard = (row) => {
            const cardMain = h('button', {
              type: 'button',
              className: 'dsh-tb-card-main',
              disabled: !batchMode && row.archived,
              title: row.workspacePath ? `${row.title} · ${row.workspacePath}` : row.title,
              onClick: () => {
                if (batchMode) toggleSelected(row.sessionId)
                else if (!row.archived) openSession(row.sessionId)
              },
            },
            row.pinned ? h('span', { className: 'dsh-tb-pin', title: t('pinned') }, h(MenuItemIcon, { kind: 'pin', size: 12 })) : null,
            h('span', { className: 'dsh-tb-title' }, row.title))
            return h('div', {
              key: row.sessionId,
              className: `dsh-tb-card${draggingId === row.sessionId ? ' is-dragging' : ''}${batchMode ? ' is-batch' : ''}${batchMode && selectedIds[row.sessionId] === true ? ' is-selected' : ''}`,
              draggable: savingId === null && !batchMode,
              onDragStart: (event) => {
                if (savingId !== null || batchMode) { event.preventDefault(); return }
                event.dataTransfer.effectAllowed = 'move'
                event.dataTransfer.setData('application/x-dsh-task-session', row.sessionId)
                event.dataTransfer.setData('text/plain', row.sessionId)
                setDraggingId(row.sessionId)
                setHovered(null)
              },
              onDragEnd: () => { setDraggingId(null); setDragOver(null) },
              onMouseEnter: (event) => { showPreview(row, event) },
              onMouseLeave: () => { setHovered(previous => previous?.sessionId === row.sessionId ? null : previous) },
              onContextMenu: (event) => {
                event.preventDefault()
                event.stopPropagation()
                setHovered(null)
                setTaskMenu({ row, x: event.clientX, y: event.clientY })
              },
            },
            batchMode ? h('div', { className: 'dsh-tb-card-head' },
              h('input', {
                type: 'checkbox',
                className: 'dsh-tb-card-checkbox',
                checked: selectedIds[row.sessionId] === true,
                'aria-label': `${t('selectSession')}：${row.title}`,
                onChange: () => { toggleSelected(row.sessionId) },
                onClick: (event) => { event.stopPropagation() },
              }),
              cardMain) : cardMain,
            (row.pendingKind !== undefined || row.hasDraft || row.running || row.unread) ? h('div', { className: 'dsh-tb-hints' },
              row.pendingKind !== undefined
                ? (row.pending !== undefined && quickLabelOf(row.pending, t) !== null
                  ? h('button', {
                    type: 'button', className: 'dsh-tb-pending-button',
                    onClick: (event) => { event.stopPropagation(); openInteraction(row) },
                  }, pendingTextOf(row.pending, t))
                  : h('span', { className: 'dsh-tb-badge is-warning' }, pendingTextOf(row.pending, t)))
                : null,
              row.running ? h('span', { className: 'dsh-tb-badge is-processing' }, t('processingBadge')) : null,
              row.hasDraft
                ? (row.archived
                  ? h('span', { className: 'dsh-tb-badge is-draft' }, t('draftBadge'))
                  : h('button', {
                    type: 'button', className: 'dsh-tb-badge is-draft dsh-tb-draft-button',
                    title: t('draftActionHint'),
                    onClick: (event) => { event.stopPropagation(); openContinue(row) },
                  }, t('draftBadge')))
                : null,
              row.unread
                ? h('button', {
                  type: 'button', className: 'dsh-tb-badge is-unread dsh-tb-unread-button',
                  title: t('unreadActionHint'),
                  onClick: (event) => { event.stopPropagation(); openUnread(row) },
                }, t('unreadBadge'))
                : null) : null,
            h('div', { className: 'dsh-tb-card-meta' },
              h('span', { className: 'dsh-tb-workspace', title: row.workspaceTitle },
                h(MenuItemIcon, { kind: 'folder', size: 11 }),
                h('span', { className: 'dsh-tb-workspace-name' }, row.workspaceTitle)),
              h('span', { className: 'dsh-tb-time' },
                h(MenuItemIcon, { kind: 'clock', size: 11 }),
                h('span', null, row.archived
                  ? t('archived')
                  : relativeTime(row.updatedAt, now, t, row.status === 'done' && !row.running))),
              h('button', {
                type: 'button',
                className: `dsh-tb-card-action${row.archived ? ' is-delete' : ''}`,
                disabled: archivingId !== null || deletingId !== null,
                title: row.archived ? t('deleteAction') : t('archiveAction'),
                'aria-label': `${row.archived ? t('deleteAction') : t('archiveAction')}：${row.title}`,
                onClick: (event) => {
                  event.stopPropagation()
                  if (row.archived) void deleteArchivedRow(row)
                  else void toggleArchive(row)
                },
              }, h(MenuItemIcon, { kind: row.archived ? 'delete' : 'archive', size: 13 }))))
          }

          const renderColumn = (status) => {
            const items = columns[status]
            return h('section', {
              key: status,
              className: `dsh-tb-column${dragOver === status ? ' is-over' : ''}`,
              'data-task-column': status,
              onDragOver: (event) => {
                event.preventDefault()
                if (event.dataTransfer !== null) event.dataTransfer.dropEffect = 'move'
                if (dragOver !== status) setDragOver(status)
              },
              onDragLeave: (event) => {
                if (event.currentTarget.contains(event.relatedTarget)) return
                if (dragOver === status) setDragOver(null)
              },
              onDrop: (event) => {
                event.preventDefault()
                setDragOver(null)
                setDraggingId(null)
                const sessionId = event.dataTransfer?.getData('application/x-dsh-task-session')
                  || event.dataTransfer?.getData('text/plain')
                if (typeof sessionId === 'string' && sessionId.length > 0) void updateStatus(sessionId, status)
              },
            },
            h('div', { className: 'dsh-tb-column-head' },
              h('span', { className: 'dsh-tb-column-title' },
                h('span', { className: 'dsh-tb-column-icon', 'data-status': status, 'aria-hidden': true },
                  h(MenuItemIcon, { kind: status, size: 14 })),
                t(`status.${status}`)),
              h('span', { className: 'dsh-tb-count', 'aria-label': `${items.length}` }, items.length)),
            h('div', { className: 'dsh-tb-list' },
              items.length === 0
                ? h('div', { className: 'dsh-tb-empty' },
                  h('span', { className: 'dsh-tb-empty-icon', 'aria-hidden': true }, h(MenuItemIcon, { kind: 'inbox', size: 22 })),
                  h('span', null, t('emptyColumn')))
                : items.map(renderCard)))
          }

          const preview = hovered === null ? undefined : previews[hovered.sessionId]
          let previewTooltip = null
          if (hovered !== null) {
            const viewportWidth = typeof window === 'undefined' ? 1024 : window.innerWidth
            const viewportHeight = typeof window === 'undefined' ? 768 : window.innerHeight
            const width = Math.min(480, Math.max(200, viewportWidth - 24))
            const left = Math.max(8, Math.min(hovered.rect.left, viewportWidth - width - 8))
            const estimatedHeight = 310
            const openUp = viewportHeight - hovered.rect.bottom < estimatedHeight && hovered.rect.top > viewportHeight - hovered.rect.bottom
            const position = openUp
              ? { bottom: `${Math.round(viewportHeight - hovered.rect.top + 8)}px` }
              : { top: `${Math.round(hovered.rect.bottom + 8)}px` }
            previewTooltip = h(Portal, null,
              h('div', {
                className: 'dsh-tb-preview',
                role: 'tooltip',
                'data-task-board-preview': '',
                style: { left: `${Math.round(left)}px`, width: `${Math.round(width)}px`, ...position },
              },
              h('div', { className: 'dsh-tb-preview-title' }, t('lastOutput')),
              preview === undefined || preview.status === 'loading'
                ? h('div', { className: 'dsh-tb-preview-empty' }, t('loadingOutput'))
                : preview.status === 'error'
                  ? h('div', { className: 'dsh-tb-preview-empty' }, t('previewError'))
                  : preview.text.trim() === ''
                    ? h('div', { className: 'dsh-tb-preview-empty' }, t('noOutput'))
                    : h('div', { className: 'dsh-tb-preview-text' }, preview.text)))
          }

          let contextMenu = null
          if (taskMenu !== null) {
            const viewportWidth = typeof window === 'undefined' ? 1024 : window.innerWidth
            const viewportHeight = typeof window === 'undefined' ? 768 : window.innerHeight
            const row = taskMenu.row
            const actions = [
              { key: 'open', label: t('openSessionAction'), icon: 'open', disabled: row.archived,
                run: () => { setTaskMenu(null); setOfficeOpen(false); openSession(row.sessionId) } },
              { key: 'pin', label: row.pinned ? t('unpinAction') : t('pinAction'), icon: 'pin', disabled: row.archived,
                run: () => { void togglePin(row) } },
              { key: 'rename', label: t('renameAction'), icon: 'rename', run: () => { openRename(row) } },
              { key: 'continue', label: t('continueInput'), icon: 'input', disabled: row.archived,
                run: () => { openContinue(row) } },
              { key: 'unread', label: row.unread ? t('markReadAction') : t('markUnreadAction'), icon: 'unread',
                disabled: row.archived, run: () => { void toggleUnread(row) } },
              { key: 'archive', label: row.archived ? t('unarchiveAction') : t('archiveAction'),
                icon: row.archived ? 'unarchive' : 'archive', run: () => { setTaskMenu(null); void toggleArchive(row) } },
              { key: 'copy', label: t('copySessionId'), icon: 'copy', run: () => { void copySessionId(row) } },
            ]
            if (row.archived) {
              actions.push({
                key: 'delete', label: t('deleteAction'), icon: 'delete',
                run: () => { setTaskMenu(null); void deleteArchivedRow(row) },
              })
            }
            const menuHeight = actions.length * 34 + 16
            const menuLeft = Math.max(8, Math.min(taskMenu.x, viewportWidth - 208))
            const menuTop = Math.max(8, Math.min(taskMenu.y, viewportHeight - menuHeight))
            contextMenu = h(Portal, null, h('div', {
              ref: menuRef,
              role: 'menu',
              className: 'dsh-tb-context-menu',
              'aria-label': row.title,
              'data-task-board-menu': '',
              style: { left: `${Math.round(menuLeft)}px`, top: `${Math.round(menuTop)}px` },
              onContextMenu: (event) => { event.preventDefault() },
            }, actions.map(action => h('button', {
              key: action.key,
              type: 'button',
              role: 'menuitem',
              className: 'dsh-tb-menu-item',
              disabled: action.disabled === true,
              onClick: action.run,
            }, h('span', { className: 'dsh-tb-menu-icon', 'aria-hidden': true },
              h(MenuItemIcon, { kind: action.icon })),
            h('span', { className: 'dsh-tb-menu-label' }, action.label)))))
          }

          let renameDialog = null
          if (rename !== null) {
            renameDialog = h(Portal, null, h('div', {
              className: 'dsh-tb-modal-mask',
              'data-task-board-modal': 'rename',
              onMouseDown: (event) => {
                if (event.target === event.currentTarget && !renameBusy) {
                  setRename(null)
                  setRenameError(null)
                }
              },
              onKeyDown: (event) => {
                if (event.key === 'Escape' && !renameBusy) {
                  event.preventDefault()
                  setRename(null)
                  setRenameError(null)
                }
              },
            }, h('div', {
              className: 'dsh-tb-modal',
              role: 'dialog',
              'aria-modal': 'true',
              'aria-label': t('renameTitle'),
            },
            h('h2', null, t('renameTitle')),
            h('input', {
              type: 'text',
              value: renameValue,
              autoFocus: true,
              disabled: renameBusy,
              placeholder: t('renamePlaceholder'),
              'aria-label': t('renameTitle'),
              onChange: (event) => { setRenameValue(event.target.value) },
            }),
            renameError !== null ? h('div', { className: 'dsh-tb-modal-error', role: 'alert' }, renameError) : null,
            h('div', { className: 'dsh-tb-modal-actions' },
              h('button', {
                type: 'button', className: 'dsh-tb-modal-button secondary', disabled: renameBusy,
                onClick: () => { setRename(null); setRenameError(null) },
              }, t('cancel')),
              h('button', {
                type: 'button', className: 'dsh-tb-modal-button primary',
                disabled: renameBusy || renameValue.trim().length === 0,
                onClick: () => { void submitRename() },
              }, t('save'))))))
          }

          const resolveLocalized = (value) => {
            if (typeof value === 'string') return value
            if (value !== null && typeof value === 'object') {
              try {
                return ctx.locale.resolveText(value)
              } catch {
                return typeof value.en === 'string' ? value.en : ''
              }
            }
            return ''
          }

          const renderRichContent = (value) => {
            const text = value === null || value === undefined ? '' : String(value)
            if (text.trim() === '') return h('div', { className: 'dsh-tb-rich-text' }, t('pending.generic'))
            return h('div', { className: 'dsh-tb-rich-content' },
              contentSegments(text).map((segment, index) => segment.type === 'text'
                ? h('div', { key: String(index), className: 'dsh-tb-rich-text' }, segment.value)
                : h('pre', { key: String(index), className: 'dsh-tb-rich-code' }, segment.value)))
          }

          let interactionDialog = null
          if (interaction !== null) {
            const pending = interaction.pending
            const isApproval = pending.kind === 'approval'
            const title = isApproval ? t('approvalTitle')
              : pending.kind === 'plan-review' ? t('planReviewTitle') : t('questionTitle')
            const body = isApproval
              ? h(React.Fragment, null,
                h('div', null,
                  h('div', { className: 'dsh-tb-field-label' }, t('approvalTool', { tool: String(pending.toolName ?? '') })),
                  renderRichContent(resolveLocalized(pending.displayReason) || pending.reason || '')))
              : (Array.isArray(pending.questions) ? pending.questions : []).map((question, index) => {
                const answer = interactionAnswers[question.id] ?? { selected: [], custom: '' }
                const displayQuestion = question.intent?.kind === 'approval' && question.intent.display?.question
                  ? resolveLocalized(question.intent.display.question)
                  : (question.question ?? '')
                const detail = question.intent?.kind === 'approval' && question.intent.display?.detail
                  ? resolveLocalized(question.intent.display.detail)
                  : (question.detail ?? '')
                const options = Array.isArray(question.options) ? question.options : []
                const optionsView = options.length > 0
                  ? h('div', { className: 'dsh-tb-options' },
                    options.map(option => h('label', { key: option.label, className: 'dsh-tb-option' },
                      h('input', {
                        type: question.multiSelect === true ? 'checkbox' : 'radio',
                        name: `dsh-tb-question-${question.id}`,
                        checked: answer.selected.includes(option.label),
                        disabled: interactionBusy,
                        onChange: () => { toggleInteractionOption(question, option.label) },
                      }),
                      h('span', { className: 'dsh-tb-option-text' },
                        h('span', null, option.label),
                        option.description ? h('span', { className: 'dsh-tb-option-desc' }, option.description) : null))))
                  : null
                return h('div', { key: `${question.id}-${String(index)}`, className: 'dsh-tb-question' },
                  question.header ? h('div', { className: 'dsh-tb-field-label' }, question.header) : null,
                  h('div', { className: 'dsh-tb-question-text' }, displayQuestion),
                  detail !== '' ? h('div', { className: 'dsh-tb-detail' }, detail) : null,
                  optionsView,
                  h('input', {
                    type: 'text',
                    className: 'dsh-tb-custom-input',
                    value: answer.custom,
                    disabled: interactionBusy,
                    placeholder: t('questionCustomPlaceholder'),
                    'aria-label': t('questionCustomPlaceholder'),
                    onChange: (event) => { updateInteractionAnswer(question.id, { custom: event.target.value }) },
                  }))
              })

            interactionDialog = h(Portal, null, h('div', {
              className: 'dsh-tb-modal-mask',
              'data-task-board-modal': 'interaction',
              onMouseDown: (event) => {
                if (event.target === event.currentTarget && !interactionBusy) closeInteraction()
              },
              onKeyDown: (event) => {
                if (event.key === 'Escape' && !interactionBusy) {
                  event.preventDefault()
                  closeInteraction()
                }
              },
            }, h('div', {
              className: 'dsh-tb-modal dsh-tb-interaction',
              role: 'dialog',
              'aria-modal': 'true',
              'aria-label': title,
            },
            h('h2', null, title),
            h('div', { className: 'dsh-tb-interaction-body' }, body),
            interactionError !== null ? h('div', { className: 'dsh-tb-modal-error', role: 'alert' }, interactionError) : null,
            h('div', { className: 'dsh-tb-modal-actions' },
              h('button', {
                type: 'button', className: 'dsh-tb-modal-button secondary', disabled: interactionBusy,
                onClick: closeInteraction,
              }, t('cancel')),
              isApproval ? h('button', {
                type: 'button', className: 'dsh-tb-modal-button secondary', disabled: interactionBusy,
                onClick: () => { void answerApproval('rejected') },
              }, t('approvalReject')) : null,
              isApproval ? h('button', {
                type: 'button', className: 'dsh-tb-modal-button primary', disabled: interactionBusy,
                onClick: () => { void answerApproval('allowed-once') },
              }, t('approvalAllow')) : h('button', {
                type: 'button', className: 'dsh-tb-modal-button primary', disabled: interactionBusy,
                onClick: () => { void submitQuestionAnswer() },
              }, t('questionSubmit'))))))
          }

          let continueDialogView = null
          if (continueDialog !== null) {
            const continueLiveRow = allRows.find(row => row.sessionId === continueDialog.row.sessionId)
            const continueTitle = continueLiveRow !== undefined ? continueLiveRow.title : continueDialog.row.title
            const rawContinuePending = continuePendingOf(continueDialog.row.sessionId)
            const continuePending = rawContinuePending !== undefined && rawContinuePending !== null
              && rawContinuePending !== continuePendingDone ? rawContinuePending : null
            const continueApprovalQuestion = approvalQuestionOf(continuePending)
            const pendingApproval = continuePending !== null
              && (continuePending.kind === 'approval' || continueApprovalQuestion !== null)
            const pendingQuestion = continuePending !== null && continueApprovalQuestion === null
              && (continuePending.kind === 'question' || continuePending.kind === 'plan-review')
              && Array.isArray(continuePending.questions) && continuePending.questions.length > 0
            const pendingBlocking = pendingApproval || pendingQuestion
            const runningNow = continueLiveRow !== undefined
              ? continueLiveRow.running
              : allRows.some(row => row.sessionId === continueDialog.row.sessionId && row.running)
            const canSubmit = !pendingBlocking && (continueText.trim().length > 0 || continueFiles.length > 0
              || continueDialog.existingAttachments.length > 0)
            const continueModelAvailable = (() => {
              const sessionsService = ctx.get('sessions')
              if (typeof sessionsService?.subagentAddress !== 'function') return true
              try {
                const address = sessionsService.subagentAddress(continueDialog.row.sessionId)
                return address === undefined || address === null || address.mode === 'continuable'
              } catch {
                return true
              }
            })()
            const readyOutput = continueOutput.status === 'ready'
            const lastUser = readyOutput ? continueOutput.lastUser : null
            const hasLastUser = lastUser !== null && lastUser !== undefined
              && (lastUser.text !== '' || lastUser.attachments > 0)
            const outputSeq = readyOutput && typeof continueOutput.outputSeq === 'number' ? continueOutput.outputSeq : null
            const userSeq = hasLastUser && typeof lastUser.seq === 'number' ? lastUser.seq : null
            const pendingInput = hasLastUser
              && (outputSeq === null || (userSeq !== null ? userSeq > outputSeq : continueOutput.running === true))
            const currentRunning = readyOutput && continueOutput.running === true
            const currentElapsedMs = readyOutput
              ? (currentRunning
                ? (typeof continueOutput.startedAt === 'number' ? Math.max(1000, now - continueOutput.startedAt) : null)
                : (typeof continueOutput.durationMs === 'number' ? Math.max(1000, continueOutput.durationMs) : null))
              : null
            const currentDurationText = currentElapsedMs === null ? null : formatDuration(currentElapsedMs, t)
            let currentStatusText = null
            if (readyOutput && (currentRunning || pendingInput)) {
              if (currentRunning) {
                currentStatusText = currentDurationText === null
                  ? t('output.runningNoDuration')
                  : t('output.running', { duration: currentDurationText })
              } else if (continueOutput.endReason === 'aborted' || continueOutput.endReason === 'interrupted') {
                currentStatusText = currentDurationText === null
                  ? t('output.stopped')
                  : t('output.stoppedFor', { duration: currentDurationText })
              } else if (continueOutput.endReason === 'error') {
                currentStatusText = currentDurationText === null
                  ? t('output.failed')
                  : t('output.failedFor', { duration: currentDurationText })
              } else {
                currentStatusText = currentDurationText === null
                  ? t('output.completed')
                  : t('output.completedFor', { duration: currentDurationText })
              }
            }
            const outputInfo = readyOutput && continueOutput.outputTiming !== null && continueOutput.outputTiming !== undefined
              ? continueOutput.outputTiming
              : null
            const outputElapsedMs = outputInfo === null
              ? null
              : (outputInfo.running
                ? (typeof outputInfo.startedAt === 'number' ? Math.max(1000, now - outputInfo.startedAt) : null)
                : (typeof outputInfo.durationMs === 'number' ? Math.max(1000, outputInfo.durationMs) : null))
            const outputDurationText = outputElapsedMs === null ? null : formatDuration(outputElapsedMs, t)
            let outputTimingText = null
            if (outputInfo !== null && outputInfo.running !== true) {
              if (outputInfo.endReason === 'aborted' || outputInfo.endReason === 'interrupted') {
                outputTimingText = outputDurationText === null
                  ? t('output.stopped')
                  : t('output.stoppedFor', { duration: outputDurationText })
              } else if (outputInfo.endReason === 'error') {
                outputTimingText = outputDurationText === null
                  ? t('output.failed')
                  : t('output.failedFor', { duration: outputDurationText })
              } else {
                outputTimingText = outputDurationText === null
                  ? t('output.completed')
                  : t('output.completedFor', { duration: outputDurationText })
              }
            }
            const pasteFiles = (event) => {
              const clipboard = event.clipboardData
              if (clipboard === null || clipboard === undefined) return
              let files = Array.from(clipboard.files ?? [])
              if (files.length === 0) {
                files = []
                for (const item of Array.from(clipboard.items ?? [])) {
                  if (item.kind !== 'file') continue
                  const file = item.getAsFile()
                  if (file !== null) files.push(file)
                }
              }
              if (files.length === 0) return
              event.preventDefault()
              if (!continueBusy) addContinueFiles(files)
            }
            const lastSentSection = hasLastUser
              ? h('div', { className: 'dsh-tb-output-section' },
                h('div', { className: 'dsh-tb-output-header' },
                  h('div', { className: 'dsh-tb-output-title' }, t('lastSent'))),
                h('div', { className: 'dsh-tb-last-sent-box' },
                  lastUser.text,
                  lastUser.attachments > 0
                    ? h('div', { className: 'dsh-tb-last-sent-attachments' },
                      t('lastSentAttachments', { count: lastUser.attachments }))
                    : null))
              : null
            const outputSection = h('div', { className: 'dsh-tb-output-section dsh-tb-output-main' },
              h('div', { className: 'dsh-tb-output-header' },
                h('div', { className: 'dsh-tb-output-title' }, t('lastOutput')),
                h('div', { className: 'dsh-tb-output-meta' },
                  outputTimingText !== null
                    ? h('span', { className: 'dsh-tb-output-timing' }, outputTimingText)
                    : null,
                  readyOutput && continueOutput.text.trim() !== ''
                    ? h('button', {
                      type: 'button', className: 'dsh-tb-copy-button',
                      title: t('copyOutput'), 'aria-label': t('copyOutput'),
                      onClick: () => { void copyOutput() },
                    }, h(MenuItemIcon, { kind: 'copy', size: 13 }),
                    h('span', null, outputCopied ? t('copied') : t('copyOutput')))
                    : null)),
              continueOutput.status === 'loading' || continueOutput.status === 'idle'
                ? h('div', { className: 'dsh-tb-output-status' }, t('loadingOutput'))
                : continueOutput.status === 'error'
                  ? h('div', { className: 'dsh-tb-output-status' }, t('previewError'))
                  : continueOutput.text.trim() === ''
                    ? h('div', { className: 'dsh-tb-output-status' }, t('noOutput'))
                    : h('div', { ref: outputBoxRef, className: 'dsh-tb-output-box' }, renderOutputMarkdown(continueOutput.text)))
            const progressSection = readyOutput && (currentStatusText !== null || continueOutput.process.length > 0)
              ? h('div', { className: 'dsh-tb-output-section' },
                currentStatusText !== null
                  ? h('div', { className: `dsh-tb-runtime-status${currentRunning ? ' is-running' : ''}` }, currentStatusText)
                  : null,
                continueOutput.process.length > 0
                  ? h('div', { className: 'dsh-tb-output-section' },
                    h('div', { className: 'dsh-tb-output-header' },
                      h('div', { className: 'dsh-tb-field-label' }, t('thinkingChain')),
                      h('button', {
                        type: 'button', className: 'dsh-tb-link-button',
                        onClick: () => {
                          if (continueDialog === null) return
                          const sessionId = continueDialog.row.sessionId
                          setOfficeOpen(false)
                          openSession(sessionId)
                        },
                      }, t('openConversation'))),
                    h('div', { ref: processBoxRef, className: 'dsh-tb-process-list' },
                      continueOutput.process.map((item, index) => h('div', {
                        key: `${String(index)}-${item.kind}`,
                        className: `dsh-tb-process-item${item.kind === 'tool' ? ' is-tool' : ''}`,
                      }, item.kind === 'tool' ? t('process.tool', { name: item.text }) : item.text))))
                  : null)
              : null
            let approvalSection = null
            if (pendingApproval) {
              let approvalBody
              if (continuePending.kind === 'approval') {
                const toolName = typeof continuePending.toolName === 'string' ? continuePending.toolName : ''
                const reason = resolveLocalized(continuePending.displayReason)
                  || (typeof continuePending.reason === 'string' ? continuePending.reason : '')
                approvalBody = h(React.Fragment, null,
                  toolName !== ''
                    ? h('div', { className: 'dsh-tb-field-label' }, t('approvalTool', { tool: toolName }))
                    : null,
                  renderRichContent(reason))
              } else {
                const questionText = resolveLocalized(continueApprovalQuestion.intent?.display?.question)
                  || continueApprovalQuestion.question || ''
                const detail = resolveLocalized(continueApprovalQuestion.intent?.display?.detail)
                  || continueApprovalQuestion.detail || ''
                approvalBody = h(React.Fragment, null,
                  h('div', { className: 'dsh-tb-question-text' }, questionText),
                  detail.trim() !== '' ? renderRichContent(detail) : null)
              }
              approvalSection = h('div', {
                className: 'dsh-tb-continue-pending',
                role: 'group',
                'aria-label': t('approvalTitle'),
              },
              h('div', { className: 'dsh-tb-continue-pending-head' },
                h('span', { className: 'dsh-tb-badge is-warning' }, t('pending.approval')),
                h('span', { className: 'dsh-tb-continue-pending-title' }, t('approvalTitle'))),
              approvalBody,
              h('div', { className: 'dsh-tb-continue-pending-actions' },
                h('button', {
                  type: 'button', className: 'dsh-tb-modal-button secondary', disabled: continueBusy,
                  onClick: () => { void answerContinueApproval('rejected') },
                }, t('approvalReject')),
                h('button', {
                  type: 'button', className: 'dsh-tb-modal-button primary', disabled: continueBusy,
                  onClick: () => { void answerContinueApproval('allowed-once') },
                }, t('approvalAllow'))))
            }
            let questionSection = null
            if (pendingQuestion) {
              const questionTitle = continuePending.kind === 'plan-review' ? t('planReviewTitle') : t('questionTitle')
              questionSection = h('div', {
                className: 'dsh-tb-continue-pending',
                role: 'group',
                'aria-label': questionTitle,
              },
              h('div', { className: 'dsh-tb-continue-pending-head' },
                h('span', { className: 'dsh-tb-badge is-warning' }, pendingTextOf(continuePending, t)),
                h('span', { className: 'dsh-tb-continue-pending-title' }, questionTitle)),
              h(TaskBoardPendingQuestionPanel, {
                key: typeof continuePending.key === 'string' && continuePending.key !== ''
                  ? continuePending.key
                  : `continue-question-${continuePending.questions.map(question => question.id).join(',')}`,
                pending: continuePending,
                busy: continueBusy,
                t,
                resolveText: resolveLocalized,
                onSubmit: (answer) => submitContinueQuestion(continuePending, answer),
              }))
            }
            const bodySections = hasLastUser && pendingInput
              ? [outputSection, lastSentSection, progressSection]
              : hasLastUser
                ? [lastSentSection, progressSection, outputSection]
                : [outputSection, progressSection]
            let triggerMenuView = null
            if (triggerMenu !== null && triggerMenu.open === true) {
              const triggerTitleOf = (source) => {
                if (source === 'command') return t('trigger.command')
                if (source === 'skill') return t('trigger.skill')
                if (source === 'reference') return t('trigger.reference')
                if (source === 'plugin') return t('trigger.plugin')
                return source
              }
              const menuRows = []
              for (const group of triggerMenu.groups) {
                if (group.status === 'ready' && group.items.length === 0) continue
                const hasSections = group.items.some(item => item.section !== undefined)
                if (group.showGroupTitle !== false && !hasSections) {
                  menuRows.push(h('div', { key: `group-${group.source}`, className: 'dsh-tb-trigger-group-title' }, triggerTitleOf(group.source)))
                }
                if (group.status === 'pending' && group.items.length === 0) {
                  menuRows.push(h('div', { key: `loading-${group.source}`, className: 'dsh-tb-trigger-loading' }, t('trigger.loading')))
                  continue
                }
                let previousSection
                group.items.forEach((item, index) => {
                  if (item.section !== undefined && item.section !== previousSection) {
                    previousSection = item.section
                    menuRows.push(h('div', { key: `section-${group.source}-${String(index)}`, className: 'dsh-tb-trigger-section-title' }, item.section))
                  }
                  const active = triggerMenu.highlight !== null
                    && triggerMenu.highlight.source === group.source && triggerMenu.highlight.index === index
                  const iconKind = group.source === 'reference'
                    ? (item.icon === 'folder' ? 'folder' : 'file')
                    : group.source === 'plugin' ? 'copy' : 'input'
                  menuRows.push(h('button', {
                    key: `${group.source}-${String(index)}`,
                    type: 'button',
                    role: 'option',
                    'aria-selected': active,
                    className: `dsh-tb-trigger-item${active ? ' is-active' : ''}`,
                    onMouseDown: (event) => {
                      event.preventDefault()
                      if (!continueBusy) pickContinueTrigger(group.source, index)
                    },
                    onMouseMove: active ? undefined : () => {
                      const controller = continueTriggerController.current
                      if (controller !== null && controller !== undefined) controller.hover(group.source, index)
                    },
                  },
                  h('span', { className: 'dsh-tb-trigger-item-icon', 'aria-hidden': true },
                    h(MenuItemIcon, { kind: iconKind, size: 14 })),
                  h('span', { className: 'dsh-tb-trigger-item-name' }, item.label ?? item.name),
                  item.label !== undefined && item.label.toLowerCase() !== item.name.toLowerCase()
                    ? h('span', { className: 'dsh-tb-trigger-item-alias' }, item.name)
                    : null,
                  item.description !== undefined
                    ? h('span', { className: 'dsh-tb-trigger-item-description' }, item.description)
                    : null))
                })
              }
              if (menuRows.length > 0) {
                triggerMenuView = h('div', {
                  className: 'dsh-tb-trigger-menu', role: 'listbox', 'aria-label': t('trigger.menuLabel'),
                }, menuRows)
              }
            }
            const triggerOpen = triggerMenu !== null && triggerMenu.open === true
            const historyPanelMatches = triggerOpen
              ? []
              : historyNav !== null
                ? historyNav.matches
                : (continueText.trim() === '' || historyClosed ? [] : matchContinueHistory(continueText))
            const visibleHistory = historyNav !== null ? historyPanelMatches : historyPanelMatches.slice(0, 8)
            let historyPanelView = null
            if (visibleHistory.length > 0) {
              historyPanelView = h('div', {
                ref: historyPanelRef,
                className: 'dsh-tb-history-panel',
                role: 'region',
                'aria-label': t('continueHistoryTitle'),
              },
              h('div', { className: 'dsh-tb-history-head' },
                h('span', { className: 'dsh-tb-history-title' }, t('continueHistoryTitle')),
                h('span', { className: 'dsh-tb-history-nav-hint' }, t('continueHistoryNavHint'))),
              h('div', { className: 'dsh-tb-history-list', role: 'listbox', 'aria-label': t('continueHistoryTitle') },
                visibleHistory.map((item, index) => {
                  const active = historyNav !== null && historyNav.index === index
                  return h('button', {
                    key: `${String(index)}-${item}`,
                    type: 'button',
                    role: 'option',
                    tabIndex: -1,
                    'aria-selected': active,
                    'data-history-active': active ? 'true' : undefined,
                    className: `dsh-tb-history-item${active ? ' is-active' : ''}`,
                    title: item,
                    disabled: continueBusy,
                    onMouseDown: (event) => { event.preventDefault() },
                    onClick: () => { if (!continueBusy) applyHistoryEntry(item) },
                  }, h('span', { className: 'dsh-tb-history-item-text' }, item))
                })))
            }
            continueDialogView = h(Portal, null, h('div', {
              className: 'dsh-tb-modal-mask',
              'data-task-board-modal': 'continue',
              onMouseDown: (event) => {
                if (event.target !== event.currentTarget) return
                if (boardModelMenuRef.current?.isOpen?.() === true) {
                  boardModelMenuRef.current.dismiss?.(false)
                  return
                }
                if (!continueBusy) closeContinue()
              },
              onKeyDown: (event) => {
                if (event.key === 'Escape' && !continueBusy) {
                  event.preventDefault()
                  closeContinue()
                }
              },
            }, h('div', {
              className: 'dsh-tb-modal dsh-tb-interaction dsh-tb-continue',
              role: 'dialog',
              'aria-modal': 'true',
              'aria-label': continueTitle,
            },
            h('h2', null,
              h('button', {
                type: 'button',
                className: 'dsh-tb-title-button',
                disabled: continueBusy,
                title: t('renameAction'),
                'aria-label': `${t('renameAction')}: ${continueTitle}`,
                onClick: () => {
                  if (continueBusy) return
                  openRename({ sessionId: continueDialog.row.sessionId, title: continueTitle }, true)
                },
              },
              h('span', { className: 'dsh-tb-title-text' }, continueTitle),
              h('span', { className: 'dsh-tb-title-icon', 'aria-hidden': true },
                h(MenuItemIcon, { kind: 'rename', size: 13 })))),
            h('div', { className: 'dsh-tb-interaction-body' },
              approvalSection,
              questionSection,
              ...bodySections,
              h('div', { className: 'dsh-tb-continue-input' },
              h('textarea', {
                ref: textareaRef,
                className: 'dsh-tb-textarea',
                value: continueText,
                autoFocus: continueDialog.focusInput !== false,
                disabled: continueBusy,
                placeholder: t('continuePlaceholder'),
                'aria-label': t('continuePlaceholder'),
                onChange: (event) => {
                  const value = event.target.value
                  writeContinueText(value)
                  trackContinueTriggers(value, event.target.selectionStart)
                },
                onSelect: (event) => {
                  trackContinueTriggers(event.currentTarget.value, event.currentTarget.selectionStart)
                },
                onFocus: (event) => {
                  trackContinueTriggers(event.currentTarget.value, event.currentTarget.selectionStart)
                },
                onBlur: () => {
                  setHistoryNav(null)
                  setHistoryClosed(true)
                },
                onKeyDown: (event) => {
                  const controller = continueTriggerController.current
                  const menu = controller?.menu?.getSnapshot()
                  if (menu?.open === true && event.nativeEvent?.isComposing !== true) {
                    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                      event.preventDefault()
                      controller.arbitrate(event.key === 'ArrowDown' ? 'down' : 'up', false)
                      return
                    }
                    if (event.key === 'Escape') {
                      event.preventDefault()
                      event.stopPropagation()
                      controller.dismiss()
                      return
                    }
                    if (event.key === 'Tab' && !event.shiftKey && menu.highlight !== null) {
                      event.preventDefault()
                      pickContinueTrigger()
                      return
                    }
                    if (event.key === 'Enter' && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) {
                      if (menu.highlight !== null) {
                        event.preventDefault()
                        pickContinueTrigger()
                        return
                      }
                      if (menu.groups.some(group => group.status === 'pending')) {
                        event.preventDefault()
                        return
                      }
                    }
                  }
                  if ((event.key === 'ArrowUp' || event.key === 'ArrowDown')
                    && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey
                    && event.nativeEvent?.isComposing !== true && !continueBusy) {
                    const textarea = event.currentTarget
                    const value = textarea.value
                    const caretStart = textarea.selectionStart
                    const caretEnd = textarea.selectionEnd
                    if (historyNav !== null) {
                      event.preventDefault()
                      if (event.key === 'ArrowUp') {
                        const nextIndex = Math.min(historyNav.index + 1, historyNav.matches.length - 1)
                        if (nextIndex !== historyNav.index) {
                          setHistoryNav({ ...historyNav, index: nextIndex })
                          fillHistoryValue(historyNav.matches[nextIndex])
                        }
                      } else if (historyNav.index > 0) {
                        const nextIndex = historyNav.index - 1
                        setHistoryNav({ ...historyNav, index: nextIndex })
                        fillHistoryValue(historyNav.matches[nextIndex])
                      } else {
                        const restore = historyNav.savedText
                        setHistoryNav(null)
                        setHistoryClosed(false)
                        fillHistoryValue(restore)
                      }
                      return
                    }
                    if (caretStart === caretEnd) {
                      const firstLine = value.lastIndexOf('\n', caretStart - 1) === -1
                      const lastLine = value.indexOf('\n', caretStart) === -1
                      const trimmed = value.trim()
                      const matches = trimmed === ''
                        ? (event.key === 'ArrowUp' ? continueHistory : [])
                        : matchContinueHistory(value)
                      const canStart = matches.length > 0 && (event.key === 'ArrowUp' ? firstLine : lastLine)
                      if (canStart) {
                        event.preventDefault()
                        setHistoryClosed(false)
                        setHistoryNav({ savedText: value, matches, index: 0 })
                        fillHistoryValue(matches[0])
                        return
                      }
                    }
                  }
                  if (event.key !== 'Enter' || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return
                  if (event.nativeEvent?.isComposing === true) return
                  event.preventDefault()
                  if (!continueBusy && canSubmit) void submitContinue(false)
                },
                onPaste: pasteFiles,
                onDragOver: (event) => { event.preventDefault() },
                onDrop: (event) => {
                  event.preventDefault()
                  if (!continueBusy && event.dataTransfer?.files?.length > 0) addContinueFiles(event.dataTransfer.files)
                },
              }),
              historyPanelView),
              triggerMenuView,
              (continueDialog.existingAttachments.length > 0 || continueFiles.length > 0) ? h('div', { className: 'dsh-tb-file-list' },
                continueDialog.existingAttachments.map(attachment => h('div', {
                  key: `existing-${attachment.id}`,
                  className: 'dsh-tb-file-item',
                  title: attachment.name || t('fileFallback'),
                },
                attachment.previewUrl !== null
                  ? h('button', {
                    type: 'button', className: 'dsh-tb-file-thumb-button',
                    title: t('previewImage'), 'aria-label': t('previewImage'),
                    onClick: (event) => {
                      event.stopPropagation()
                      setImagePreview({ src: attachment.previewUrl, alt: attachment.name || t('fileFallback') })
                    },
                  }, h('img', { className: 'dsh-tb-file-thumb', src: attachment.previewUrl, alt: attachment.name || t('fileFallback') }))
                  : h('span', { className: 'dsh-tb-file-icon' }, h(MenuItemIcon, { kind: 'file', size: 15 })),
                h('span', { className: 'dsh-tb-file-name' }, attachment.name || t('fileFallback')),
                h('button', {
                  type: 'button', className: 'dsh-tb-file-remove', disabled: continueBusy,
                  'aria-label': `${t('removeFile')} ${attachment.name || t('fileFallback')}`,
                  onClick: (event) => { event.stopPropagation(); removeExistingAttachment(attachment.id) },
                }, '×'))),
                continueFiles.map((file, index) => h('div', {
                  key: file.key,
                  className: 'dsh-tb-file-item',
                  title: file.name || t('fileFallback'),
                },
                file.previewUrl !== null
                  ? h('button', {
                    type: 'button', className: 'dsh-tb-file-thumb-button',
                    title: t('previewImage'), 'aria-label': t('previewImage'),
                    onClick: (event) => {
                      event.stopPropagation()
                      setImagePreview({ src: file.previewUrl, alt: file.name || t('fileFallback') })
                    },
                  }, h('img', { className: 'dsh-tb-file-thumb', src: file.previewUrl, alt: file.name || t('fileFallback') }))
                  : h('span', { className: 'dsh-tb-file-icon' }, h(MenuItemIcon, { kind: 'file', size: 15 })),
                h('span', { className: 'dsh-tb-file-name' }, file.name || t('fileFallback')),
                h('button', {
                  type: 'button', className: 'dsh-tb-file-remove', disabled: continueBusy,
                  'aria-label': `${t('removeFile')} ${file.name || t('fileFallback')}`,
                  onClick: (event) => { event.stopPropagation(); removeContinueFile(index) },
                }, '×')))) : null,
              pendingBlocking
                ? h('div', { className: 'dsh-tb-modal-hint' },
                  pendingApproval ? t('continueApprovalHint') : t('continuePendingHint'))
                : runningNow ? h('div', { className: 'dsh-tb-modal-hint' }, t('continueRunningHint')) : null,
              h('div', { className: 'dsh-tb-modal-hint' }, continueHistory.length > 0
                ? `${t('continueHint')} · ${t('continueHistoryHelp')}`
                : t('continueHint'))),
            continueError !== null ? h('div', { className: 'dsh-tb-modal-error', role: 'alert' }, continueError) : null,
            h('div', { className: 'dsh-tb-modal-actions' },
              h(TaskBoardContinueModelPicker, {
                key: continueDialog.row.sessionId,
                sessionId: continueDialog.row.sessionId,
                modelDirectories: ctx.get('modelDirectories'),
                available: continueModelAvailable,
                disabled: continueBusy,
                blocked: imagePreview !== null,
                tModel,
                menuControlRef: boardModelMenuRef,
              }),
              h('button', {
                type: 'button', className: 'dsh-tb-modal-button secondary', disabled: continueBusy,
                onClick: () => { void clearContinueContent() },
              }, t('continueClear')),
              h('button', {
                type: 'button', className: 'dsh-tb-modal-button secondary', disabled: continueBusy,
                onClick: closeContinue,
              }, t('close')),
              h('button', {
                type: 'button', className: 'dsh-tb-modal-button secondary',
                disabled: continueBusy || (continueText.trim().length === 0 && continueFiles.length === 0
                  && continueDialog.existingAttachments.length === 0 && continueDialog.original.trim().length === 0
                  && continueDialog.removedIds.length === 0 && continueDialog.clearAll !== true),
                onClick: () => { void persistContinue(false) },
              }, t('continueSave')),
              runningNow && !pendingBlocking ? h('button', {
                type: 'button', className: 'dsh-tb-modal-button secondary',
                disabled: continueBusy || !canSubmit,
                onClick: () => { void submitContinue(true) },
              }, t('continueQueue')) : null,
              h('button', {
                type: 'button', className: 'dsh-tb-modal-button primary',
                disabled: continueBusy || !canSubmit,
                onClick: () => { void submitContinue(false) },
              }, t('continueSubmit'))))))
          }

          let quickDialogView = null
          if (quickOpen) {
            const workspaceItems = workspaces?.items ?? []
            const workspaceFilterText = quickWorkspaceQuery.trim().toLowerCase()
            const workspaceMatches = (item) => workspaceFilterText === ''
              || `${item.title ?? ''}\n${item.path ?? ''}\n${item.workspaceId ?? ''}`.toLowerCase().includes(workspaceFilterText)
            const filteredWorkspaceItems = workspaceItems.filter(item => workspaceMatches(item) || item.workspaceId === quickWorkspaceId)
            const workspaceNoMatch = workspaceFilterText !== '' && !workspaceItems.some(workspaceMatches)
            const quickCanSubmit = quickWorkspaceId !== ''
              && (quickText.trim().length > 0 || quickFiles.length > 0)
            const quickModelCatalogService = ctx.get('remote.models')
            const quickModelDirectoryService = ctx.get('modelDirectories')
            const quickModelAvailable = quickModelCatalogService !== null && quickModelCatalogService !== undefined
              && typeof quickModelCatalogService.catalog === 'function'
              && quickModelDirectoryService !== null && quickModelDirectoryService !== undefined
              && typeof quickModelDirectoryService.directoryFor === 'function'
            const pasteQuickFiles = (event) => {
              const clipboard = event.clipboardData
              if (clipboard === null || clipboard === undefined) return
              let files = Array.from(clipboard.files ?? [])
              if (files.length === 0) {
                files = []
                for (const item of Array.from(clipboard.items ?? [])) {
                  if (item.kind !== 'file') continue
                  const file = item.getAsFile()
                  if (file !== null) files.push(file)
                }
              }
              if (files.length === 0) return
              event.preventDefault()
              if (!quickBusy) addQuickFiles(files)
            }
            quickDialogView = h(Portal, null, h('div', {
              className: 'dsh-tb-modal-mask',
              'data-task-board-modal': 'quick',
              onMouseDown: (event) => {
                if (event.target !== event.currentTarget) return
                if (boardModelMenuRef.current?.isOpen?.() === true) {
                  boardModelMenuRef.current.dismiss?.(false)
                  return
                }
                if (!quickBusy) closeQuickCreate()
              },
              onKeyDown: (event) => {
                if (event.key === 'Escape' && !quickBusy) {
                  event.preventDefault()
                  closeQuickCreate()
                }
              },
            }, h('div', {
              className: 'dsh-tb-modal dsh-tb-interaction dsh-tb-quick',
              role: 'dialog',
              'aria-modal': 'true',
              'aria-label': t('quickCreate.title'),
            },
            h('h2', null, t('quickCreate.title')),
            h('div', { className: 'dsh-tb-interaction-body' },
              h('div', null,
                h('div', { className: 'dsh-tb-field-label' }, t('quickCreate.workspace')),
                h('input', {
                  type: 'search',
                  className: 'dsh-tb-quick-workspace-filter',
                  value: quickWorkspaceQuery,
                  disabled: quickBusy,
                  placeholder: t('quickCreate.workspaceFilterPlaceholder'),
                  'aria-label': t('quickCreate.workspaceFilterPlaceholder'),
                  onChange: (event) => { setQuickWorkspaceQuery(event.target.value); setQuickError(null) },
                }),
                h('div', { className: 'dsh-tb-quick-row' },
                  h('select', {
                    className: 'dsh-tb-select',
                    value: quickWorkspaceId,
                    disabled: quickBusy,
                    'aria-label': t('quickCreate.workspace'),
                    onChange: (event) => {
                      setQuickWorkspaceId(event.target.value)
                      setQuickWorktree(false)
                      setQuickError(null)
                    },
                  },
                  h('option', { value: '' }, t('quickCreate.workspacePlaceholder')),
                  filteredWorkspaceItems.map(item => h('option', {
                    key: item.workspaceId, value: item.workspaceId,
                  }, item.title || item.path || item.workspaceId))),
                  h('button', {
                    type: 'button', className: 'dsh-tb-modal-button secondary dsh-tb-quick-new',
                    disabled: quickBusy,
                    onClick: () => { void createQuickWorkspace() },
                  }, t('quickCreate.newWorkspace'))),
                workspaceNoMatch ? h('div', { className: 'dsh-tb-modal-hint' }, t('quickCreate.workspaceNoMatch')) : null),
              h('div', null,
                h('div', { className: 'dsh-tb-field-label' }, t('quickCreate.name')),
                h('input', {
                  type: 'text',
                  className: 'dsh-tb-quick-title',
                  value: quickTitle,
                  disabled: quickBusy,
                  placeholder: t('quickCreate.namePlaceholder'),
                  'aria-label': t('quickCreate.name'),
                  onChange: (event) => { setQuickTitle(event.target.value); setQuickError(null) },
                })),
              quickWorkspaceId !== ''
                ? h('label', { className: 'dsh-tb-quick-check' },
                  h('input', {
                    type: 'checkbox', checked: quickWorktree, disabled: quickBusy || !worktreeAvailable,
                    onChange: (event) => { setQuickWorktree(event.target.checked) },
                  }),
                  h('span', null, t('quickCreate.worktree')))
                : null,
              quickWorkspaceId !== '' && quickWorktree
                ? h('div', { className: 'dsh-tb-modal-hint' }, t('quickCreate.worktreeHint'))
                : quickWorkspaceId !== '' && !worktreeAvailable
                  ? h('div', { className: 'dsh-tb-modal-hint' }, t(hostOutdated ? 'quickCreate.hostOutdated' : 'quickCreate.worktreeUnavailable'))
                  : null,
              h('textarea', {
                ref: quickTextareaRef,
                className: 'dsh-tb-textarea',
                value: quickText,
                autoFocus: true,
                disabled: quickBusy,
                placeholder: t('quickCreate.placeholder'),
                'aria-label': t('quickCreate.placeholder'),
                onChange: (event) => { setQuickText(event.target.value); setQuickError(null) },
                onKeyDown: (event) => {
                  if (event.key !== 'Enter' || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return
                  if (event.nativeEvent?.isComposing === true) return
                  event.preventDefault()
                  if (!quickBusy && quickCanSubmit) void submitQuickCreate()
                },
                onPaste: pasteQuickFiles,
                onDragOver: (event) => { event.preventDefault() },
                onDrop: (event) => {
                  event.preventDefault()
                  if (!quickBusy && event.dataTransfer?.files?.length > 0) addQuickFiles(event.dataTransfer.files)
                },
              }),
              quickFiles.length > 0 ? h('div', { className: 'dsh-tb-file-list' },
                quickFiles.map((file, index) => h('div', {
                  key: file.key, className: 'dsh-tb-file-item', title: file.name || t('fileFallback'),
                },
                file.previewUrl !== null
                  ? h('button', {
                    type: 'button', className: 'dsh-tb-file-thumb-button',
                    title: t('previewImage'), 'aria-label': t('previewImage'),
                    onClick: (event) => {
                      event.stopPropagation()
                      setImagePreview({ src: file.previewUrl, alt: file.name || t('fileFallback') })
                    },
                  }, h('img', { className: 'dsh-tb-file-thumb', src: file.previewUrl, alt: file.name || t('fileFallback') }))
                  : h('span', { className: 'dsh-tb-file-icon' }, h(MenuItemIcon, { kind: 'file', size: 15 })),
                h('span', { className: 'dsh-tb-file-name' }, file.name || t('fileFallback')),
                h('button', {
                  type: 'button', className: 'dsh-tb-file-remove', disabled: quickBusy,
                  'aria-label': `${t('removeFile')} ${file.name || t('fileFallback')}`,
                  onClick: (event) => { event.stopPropagation(); removeQuickFile(index) },
                }, '×')))) : null,
              h('div', { className: 'dsh-tb-modal-hint' }, t('continueHint'))),
            quickError !== null ? h('div', { className: 'dsh-tb-modal-error', role: 'alert' }, quickError) : null,
            h('div', { className: 'dsh-tb-modal-actions' },
              h(TaskBoardQuickModelPicker, {
                available: quickModelAvailable,
                modelCatalogService: quickModelCatalogService,
                selectionRef: quickModelSelectionRef,
                disabled: quickBusy,
                blocked: imagePreview !== null,
                tModel,
                menuControlRef: boardModelMenuRef,
              }),
              h('button', {
                type: 'button', className: 'dsh-tb-modal-button secondary', disabled: quickBusy,
                onClick: closeQuickCreate,
              }, t('close')),
              h('button', {
                type: 'button', className: 'dsh-tb-modal-button primary',
                disabled: quickBusy || !quickCanSubmit,
                onClick: () => { void submitQuickCreate() },
              }, t('quickCreate.submit'))))))
          }

          const imageLightbox = imagePreview !== null
            ? h(TaskBoardImageLightbox, {
              src: imagePreview.src,
              alt: imagePreview.alt,
              Portal,
              dialogLabel: t('imagePreviewDialog'),
              closeLabel: t('imagePreviewClose'),
              onClose: closeImagePreview,
            })
            : null

          const officeProps = {
            groups: columns,
            rows: allRows,
            models: modelsState,
            t,
            Portal,
            onClose: closeOffice,
            onWorkerMenu: openWorkerMenu,
            onEmptySeat: openQuickCreate,
            onWorkerClick: (row) => {
              if (row !== null && typeof row === 'object' && row.archived !== true) openContinue(row)
            },
            suspendKeys: taskMenu !== null,
            suspended: boardOverlayOpen,
            dragDisabled: savingId !== null || batchMode,
            onWorkerDrop: updateStatus,
            actionError,
            onDismissActionError: () => { setActionError(null) },
          }
          const officeDialog = officeOpen && !isOfficePage ? h(TaskBoardOffice, officeProps) : null
          const officePageView = isOfficePage
            ? h('div', { className: 'dsh-tb-page dsh-tb-office-page' },
              h(TaskBoardOffice, { ...officeProps, embedded: true }))
            : null

          return h(React.Fragment, null,
            h('style', null, STYLE),
            isOfficePage ? officePageView : h('div', { className: 'dsh-tb-page' },
              h('div', { className: 'dsh-tb-content' },
                h('div', { className: 'dsh-tb-heading', 'data-window-drag': '' },
                  h('div', { className: 'dsh-tb-heading-title' },
                    h('span', { className: 'dsh-tb-title-icon', 'aria-hidden': true }, h(TaskBoardIcon, { size: 18 })),
                    h('div', { className: 'dsh-tb-heading-text' },
                      h('h1', null, t('title')),
                      h('p', null, t('subtitle'))),
                    h('button', {
                      type: 'button',
                      className: 'dsh-tb-office-button',
                      title: t('office.open'),
                      onClick: () => { setOfficeOpen(true) },
                    }, h(OfficePixelIcon, { size: 14 }), h('span', null, t('office.button')))),
                  h('div', { className: 'dsh-tb-tools' },
                    h('button', {
                      type: 'button',
                      className: `dsh-tb-batch-toggle${batchMode ? ' is-active' : ''}`,
                      'aria-pressed': batchMode,
                      title: batchMode ? t('batchDone') : t('batchAction'),
                      onClick: () => {
                        setTaskMenu(null)
                        setHovered(null)
                        if (batchMode) {
                          setSelectedIds({})
                          setBatchMode(false)
                        } else {
                          setBatchMode(true)
                        }
                      },
                    }, h(MenuItemIcon, { kind: 'batch', size: 14 }),
                    h('span', null, batchMode ? t('batchDone') : t('batchAction'))),
                    h('button', {
                      type: 'button', className: 'dsh-tb-new-button',
                      title: t('quickCreate'), onClick: openQuickCreate,
                    }, h(MenuItemIcon, { kind: 'plus', size: 14 }), h('span', null, t('quickCreate'))),
                    h('div', { className: 'dsh-tb-tool-wrap' },
                      h('span', { className: 'dsh-tb-tool-icon', 'aria-hidden': true }, h(MenuItemIcon, { kind: 'folder', size: 14 })),
                      h('select', {
                        className: 'dsh-tb-filter',
                        'aria-label': t('workspaceFilter'),
                        title: t('workspaceFilter'),
                        value: workspaceFilter,
                        onChange: (event) => { setWorkspaceFilter(event.target.value) },
                      },
                      h('option', { value: 'all' }, t('allWorkspaces')),
                      workspaceTitles.map(title => h('option', { key: title, value: title }, title)))),
                    h('div', { className: 'dsh-tb-search-wrap' },
                      h('span', { className: 'dsh-tb-tool-icon', 'aria-hidden': true }, h(MenuItemIcon, { kind: 'search', size: 14 })),
                      h('input', {
                        className: 'dsh-tb-search',
                        type: 'search',
                        value: query,
                        placeholder: t('searchPlaceholder'),
                        'aria-label': t('searchPlaceholder'),
                        onChange: (event) => { setQuery(event.target.value) },
                      })))),
                notice ? h('div', { className: 'dsh-tb-notice', role: 'alert' },
                  h('span', null, loadError ? t('loadError') : t(actionError)),
                  loadError ? h('button', {
                    type: 'button', className: 'dsh-tb-link-button',
                    onClick: () => { setReloadToken(value => value + 1) },
                  }, t('retry')) : null,
                  h('button', {
                    type: 'button', className: 'dsh-tb-link-button',
                    onClick: () => { if (loadError) setLoadError(false); if (actionError !== null) setActionError(null) },
                  }, t('dismiss'))) : null,
                batchMode ? h('div', { className: 'dsh-tb-batch-bar' },
                  h('span', { className: 'dsh-tb-batch-count' }, t('batchSelected', { count: selectedRows.length })),
                  h('span', { className: 'dsh-tb-batch-spacer' }),
                  h('button', {
                    type: 'button', className: 'dsh-tb-batch-action',
                    disabled: batchBusy || selectedRows.length === 0 || selectedRows.every(row => row.archived),
                    onClick: () => { void batchArchive() },
                  }, t('batchArchive')),
                  h('button', {
                    type: 'button', className: 'dsh-tb-batch-action is-danger',
                    disabled: batchBusy || selectedRows.length === 0 || selectedRows.some(row => !row.archived),
                    title: selectedRows.some(row => !row.archived) ? t('batchDeleteArchivedOnly') : t('batchDelete'),
                    onClick: () => { void batchDelete() },
                  }, t('batchDelete'))) : null,
                h('div', { className: 'dsh-tb-board' },
                  STATUSES.map(renderColumn)))),
            previewTooltip,
            contextMenu,
            interactionDialog,
            continueDialogView,
            renameDialog,
            quickDialogView,
            officeDialog,
            imageLightbox)
        }

        const TaskBoardOfficePage = (props) => h(TaskBoardPage, { ...props, officePage: true })
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: -5,
          label: () => t('panel'),
          locale: NS,
        }, TaskBoardIcon))
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: OFFICE_PANEL_ID,
          order: -4,
          label: () => t('office.title'),
          locale: NS,
        }, TaskBoardOfficePanelIcon))
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
        }, TaskBoardPage))
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: OFFICE_PANEL_ID,
          locale: NS,
        }, TaskBoardOfficePage))
      },
    }
  },
})
