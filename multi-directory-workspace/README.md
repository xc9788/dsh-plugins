# Multi-directory workspaces

让 **Add workspace** 的目录选择流程支持多选，并支持给已存在的工作区增减目录。

- 新增工作区时首个选中的目录作为 DSH 工作区主目录，其余目录作为附加目录关联到该工作区。
- 当前会话输入框下方显示 **工作区目录：N**，点击可在管理器里查看主目录与附加目录，添加或移除附加目录；主目录不能移除。
- 关联只保存目录路径，不移动、复制或删除文件；会话仍以主目录作为工作目录。
- 状态保存在 `$DSH_HOME/data/multi-directory-workspace/state.json`。
