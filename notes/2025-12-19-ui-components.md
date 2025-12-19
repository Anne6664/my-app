# 2025-12-19 — UI 组件库（基础）

记录：新增基础可复用 UI 组件并在 Home/Wallet 做了小范围演示。

新增组件：
- `components/ui/balance-card.tsx`：显示总余额、收入与支出的小卡片，可点击以打开添加交易模态。  
- `components/ui/transaction-item.tsx`：交易列表项，按类型显示颜色与金额。  
- `components/ui/account-item.tsx`：账户列表项显示账户名与余额。  
- `components/ui/floating-action-button.tsx`：简单的浮动操作按钮（未集成到页面）。

集成：
- 在 `app/(tabs)/index.tsx` 中插入 `BalanceCard` 和最近交易的示例渲染。  
- 在 `app/(tabs)/wallet.tsx` 中使用 `AccountItem` 替换原有列表项。

下一步建议：
- 扩展 FloatingActionButton 为带展开子项的 FAB（添加交易/添加账户）。
- 为 TransactionItem 增加图标/类别颜色映射，以及加入本地化日期格式（使用 date-fns）。