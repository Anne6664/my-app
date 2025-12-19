# 2025-12-19 — Tooltip: relative positioning & tests

工作内容：

- 将 `Tooltip` 增加 `anchor`（{x,y,width,height}）支持并通过 `onLayout` 在 `ExpandableFAB` 中收集按钮位置。Tooltip 会在测量自身（onLayout）后，基于 `anchor` 与 `placement` 计算 `left`/`top`（绝对定位）。
- 为 `Tooltip` 和 `ExpandableFAB` 添加了单元测试：
  - `__tests__/tooltip.test.tsx`：验证在提供 `anchor` 并测量自身后，`left`/`top` 值被正确计算（上方放置）。
  - `__tests__/expandable-fab.test.tsx`：验证聚焦 `Add account` 会触发 tooltip 的显示（并在布局后可见）。

注意：当前还未安装测试运行时依赖（`@testing-library/react-native`、`@testing-library/jest-native`、`jest-expo` 等）。运行以下命令可安装（如果遇到 peer 依赖错误，请使用 `--legacy-peer-deps`）：

npm i -D @testing-library/react-native @testing-library/jest-native jest-expo react-test-renderer --legacy-peer-deps

或者根据你的策略调整具体版本。

下一步建议：
- 安装测试依赖并执行 `npm test`，修复任何环境或兼容性问题（特别是 React 19 的 peer deps）。
- 增加更多测试（keyboard interaction、placement variations）。