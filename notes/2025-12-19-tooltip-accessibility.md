# 2025-12-19 — Tooltip: placement, offset, keyboard focus & ARIA

工作内容：
- 为 `Tooltip` 添加了以下功能：
  - `placement`（'top' | 'bottom' | 'left' | 'right'）属性以支持不同放置方式
  - `offset` 支持（x, y）方便调整位置
  - `id` 可选属性用于在 web 上设置 `id`（通过 `nativeID`）以支持 `aria-describedby`
  - 可选 `arrow`（默认 true）以支持气泡箭头
  - 动画微调（160ms）与位置转换支持
- 在 `ExpandableFAB` 中改进：
  - 增加 `onFocus` / `onBlur` 来显示 tooltip 并为 `Pressable` 添加 focus 样式
  - 当工具提示可见或按钮处于焦点时，render 一个单独的 `Tooltip`（id=`expandable-fab-tooltip`），并为 web 按钮设置 `aria-describedby`。
  - 将 `onKeyDown` 移到 web-only prop spread（避免 TypeScript 报错）

验证：
- 已运行 `npx tsc --noEmit`，未发现 TypeScript 错误。

后续建议：
- 为 Tooltip 增加更多 placement 精细定位（比如相对于触发器计算偏移），并添加可选的箭头颜色匹配主题。
- 在 native 上做一次键盘导航与 VoiceOver / TalkBack 测试，检查`aria-describedby`效果与提示是否在语音辅助下可访问。
- 增加轻量的单元测试来确保 tooltip 在 hover/focus 下显示，并测试 `placement` 与 `offset` 行为。
