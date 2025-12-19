# 2025-12-19 — 交易逻辑更新（将余额更新移入 store）

记录：将账户余额更新逻辑从 `add-transaction` 模态移入 `useTransactionStore.addTransaction`，使事务逻辑（写入 transactions + 更新 accounts）在同一位置完成，便于维护与测试。

变更：
- `db/sqlite/database.ts`：新增 `updateAccountBalance(accountId, delta)` 与 `getAccountById(id)` helper。  
- `store/useTransactionStore.ts`：`addTransaction` 现在会在写入 transactions 后调用 `updateAccountBalance` 更新数据库，然后刷新 accounts（`getAccounts`）并把最新 accounts 放入 `useAccountStore`。  
- `app/(modals)/add-transaction.tsx`：删除了本地对 `useAccountStore` 的手动余额更新，改为调用 `addTransaction` 并依赖 store 的内部实现更新余额。

备注：
- 这样做能保证：每次添加交易都会在 DB 层保证余额变更，并同步到 UI 层的 store。  
- 后续可考虑在 `addTransaction` 中加入事务回滚逻辑或事件追踪，以便增强可靠性与可观测性。