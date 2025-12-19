# 2025-12-19 — SQLite 初始化

记录：初始化 SQLite 数据库，添加基础 schema 与数据库助手。

变更：
- 新增 `db/sqlite/schema.ts`：包含 `accounts` 与 `transactions` 的 CREATE TABLE 语句。
- 新增 `db/sqlite/database.ts`：使用 `expo-sqlite` 的 sync/async API 实现 `initializeDatabase`、基本 CRUD（accounts、transactions）与通用查询 helper（`runAsync`、`getAllAsync`、`getFirstAsync`）。
- 在 `app/(tabs)/index.tsx` 的 `useEffect` 中调用 `initializeDatabase()` 以确保应用初始化时建表。

备注：
- 在 Node 环境无法直接调用 `expo-sqlite`；测试应在 Expo（模拟器 / 真实设备 / web）中运行。
- 下步建议：为 store（Zustand）编写初始化导入/迁移脚本，以及创建示例数据创建脚本。