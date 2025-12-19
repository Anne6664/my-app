# 2025-12-19 — FAB 键盘导航与 Web Tooltip

记录：为 Expandable FAB 添加键盘导航与 web 上的 hover tooltip，提升可访问性与可用性：

- 为主按钮与子按钮添加 `onKeyDown`（支持 Enter / Space）与 `tabIndex`（web）。
- 在 web 上实现 hover tooltip（简易实现，显示在 FAB 上方）。
- 添加 haptic 反馈以及可访问标签（`accessibilityLabel` / `accessibilityRole` / `accessibilityHint`）。

下一步建议：
- 将 tooltip 做成可复用组件，支持定位与样式主题。  
- 添加键盘焦点样式（轮廓）与更完整的键盘导航测试（A11y 测试）。