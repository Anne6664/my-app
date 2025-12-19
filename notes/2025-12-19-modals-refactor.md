# 2025-12-19 — 模态与 Store 重构补充说明

记录：补充修改：
- 将模态中对账户余额的直接写入移出，由 `useTransactionStore.addTransaction` 负责（已实现）。
- 解决了 native Picker 的导入与类型问题：使用 `@react-native-picker/picker` 并保证 web 上仍可用（保留原有 select 用法）。
- 修复了若干缺失的 `View`/`Button` 导入导致的 TypeScript 报错。

下一步：
- 可将账户余额更新封装为事务（若需要回滚或更复杂的业务规则）。
- 可以为 `addTransaction` 添加 loading/locking，以避免并发问题。