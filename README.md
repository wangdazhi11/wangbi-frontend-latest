# WangBI 前端（Ant Design Pro + Umi Max）

本项目是一个基于 Ant Design Pro 与 Umi Max 的前端应用，集成 ECharts，用于实现“智能分析（同步/异步）”与“我的图表”等功能。后端提供图表生成与用户会话服务，前端通过全局运行时状态管理登录态并渲染图表结果。

## 技术栈
- React 19、TypeScript
- Ant Design 5、Ant Design Pro（Umi Max）
- ECharts（echarts + echarts-for-react）
- Biome（代码规范）

## 快速开始
1. 安装依赖（需要 Node >= 20）：
```bash
npm install
```
2. 启动开发：
```bash
npm run start:dev
```
默认服务：`http://localhost:8000`（以实际终端输出为准）。

3. 构建与预览：
```bash
npm run build
npm run preview
```

4. 代码检查：
```bash
npm run lint
```

## 运行配置
- 请求基址与会话：见 `src/app.tsx`
  - `request.baseURL = 'http://localhost:8101'`
  - `withCredentials = true`（携带 Cookie）
- 登录态来源：页面进入时通过 `getLoginUserUsingGet()` 拉取当前用户，写入 `initialState.currentUser`。未登录访问受限页会被重定向至登录页。

## 路由与页面
路由定义：`config/routes.ts`
- 智能分析（同步）：`/add_chart` → `src/pages/AddChart/index.tsx`
- 智能分析-异步：`/add_chart_async` → `src/pages/AddChartAsync/index.tsx`
- 我的图表：`/my_chart` → `src/pages/MyChart/index.tsx`
- 管理员示例：`/admin/*`（基于 `src/access.ts` 权限控制）

> 说明：已修复“智能分析-异步”与“我的图表”路径冲突，将异步页面路径改为 `/add_chart_async`，避免菜单跳转到同一页面。

## 登录后主页面说明（重点）
1) 登录态与用户信息
- 登录成功后，后端通过 Cookie 维持会话。
- 前端非登录页会调用 `getLoginUserUsingGet()`，将返回的用户信息存入 `initialState.currentUser`。
- 右上角头像组件读取 `initialState.currentUser` 显示用户头像与昵称。退出登录会清空该状态并跳转登录页。

2) 主导航与使用流程
- 进入系统后，可从左侧菜单进入以下业务页面：
  - 智能分析：上传 CSV、填写分析目标与图表类型，点击提交后同步生成图表与结论。
  - 智能分析-异步：同上，但任务异步执行，页面根据任务状态展示“待生成/生成中/成功/失败”。
  - 我的图表：分页展示当前登录用户的图表列表（后端依据会话过滤），支持名称搜索与分页。

3) 图表生成与展示
- 接口位于 `src/services/wangbi/chartController.ts`：
  - 同步生成：`/api/chart/gen`
  - 异步生成：`/api/chart/gen/async`（或 `/api/chart/gen/async/mq`）
  - 我的图表：`/api/chart/my/list/page`
- 页面渲染 ECharts 之前，对后端返回的 `genChart` 做“兼容解析”（见下文）。

## 图表配置解析（兼容策略）
后端可能返回两种 `genChart` 格式：
- 严格 JSON：属性名与字符串均为双引号
- JS 对象字面量：可能使用单引号或未给属性加引号

为兼容两种格式，前端在以下页面实现统一解析函数：
- `src/pages/AddChart/index.tsx`
- `src/pages/AddChartAsync/index.tsx`
- `src/pages/MyChart/index.tsx`

解析策略：
1. 若 `genChart` 已是对象，直接使用；
2. 若是字符串，先尝试 `JSON.parse`；
3. 失败则用 `new Function('return (...)')()` 兜底解析对象字面量；
4. 仍失败则提示“图表代码解析错误”。

建议后端统一返回合法 JSON，确保安全与一致性。

## 主要目录
- `src/pages/AddChart`：智能分析（同步）页面
- `src/pages/AddChartAsync`：智能分析（异步）页面（状态：wait/running/succeed/failed）
- `src/pages/MyChart`：我的图表（按当前登录用户过滤）
- `src/services/wangbi`：与后端交互的请求封装
- `src/app.tsx`：运行时配置、登录态初始化、请求配置
- `config/routes.ts`：路由配置

## 常见问题（FAQ）
- 问：点击“智能分析-异步”跳到“我的图表”？
  - 答：请确认路径已为 `/add_chart_async`（本项目已修复）。
- 问：图表解析报错 “Expected property name or '}' ...”？
  - 答：后端返回的 `genChart` 不是严格 JSON。前端已做兼容解析；更推荐后端返回合法 JSON。
- 问：为什么刷新后仍然是已登录？
  - 答：后端会话 Cookie 生效；前端刷新时自动拉取当前登录用户信息。

## 可用脚本
- 开发：`npm run start:dev`
- 构建：`npm run build`
- 预览：`npm run preview`
- 代码检查：`npm run lint`

---
如需补充更多业务说明（字段定义、后端接口约定、CSV 样例等），可在本 README 后继续完善。
