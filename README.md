# DSH 插件集

本仓库用于存放 DeepSeek Harness 本地插件，每个子目录是一个独立的插件包，可直接作为本地 bundle 安装。

## 插件列表

| 目录 | 说明 |
| --- | --- |
| [`git-worktree-status`](git-worktree-status/README.md) | 在输入框下方显示当前 Git 分支、工作区路径以及是否处于链接工作树模式。 |
| [`multi-directory-workspace`](multi-directory-workspace/README.md) | 新增工作区时支持多选目录，并可给已有工作区增减附加目录（含会话菜单入口）；新会话开启工作树模式时，按会话内容为提到的附加 Git 目录自动创建独立 worktree。 |
| [`task-board`](task-board/README.md) | 在左侧栏新增任务看板入口及其下方的像素办公室页面入口，按待办、进行中、已完成、已暂停展示会话，支持筛选、搜索、拖拽切换状态、归档/取消归档和像素办公室等。 |
| [`webhook-notifier`](webhook-notifier/README.md) | 在左侧栏新增“Webhook 通知”页面，可关联工作区与通知节点，通过飞书或企业微信群机器人推送会话完成、需要授权、对话问答与计划确认等事件。 |

## 安装行为

在 DSH 的 **Plugins** 页面选择 **Add plugin** 并指定对应插件目录，或通过 `plugin_manager` 的 `install_bundle` 传入目录的绝对路径。每个插件的安装与卸载互相独立。
