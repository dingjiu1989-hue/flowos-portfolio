# FlowOS · AI-Native Enterprise Coordination Platform

一个展示 Agent Mesh 架构理念的交互式产品案例，围绕 **Hub + Sub-Agent** 架构与 **Identity·State·Intent** 三原语设计，通过 7 个页面完整呈现从协议定义到场景演示的全链路能力。

---

## 项目结构

```
portfolio/
├── index.html              # 主入口（227 行）
├── README.md               # 本文件
├── css/
│   └── portfolio.css       # 全部样式（390 行），CSS 变量主题
├── js/
│   └── portfolio.js        # 渲染引擎（744 行），13 个核心函数
├── data/
│   └── demo-data.js        # 数据层（694 行），IIFE + 3 场景架构
├── log/
│   └── devlog.md           # 开发日志
└── preview/
    └── protocol-compare.html  # 协议对比独立预览页（历史遗留）
```

---

## 架构设计

```
┌──────────────────────────────────────────┐
│          Primitive Layer (原语层)         │
│   Identity（实体解析）· State（状态追踪）   │
│   Intent（意图驱动）                       │
├──────────────────────────────────────────┤
│          Protocol Layer (协议层)          │
│   Event↑ · Intent→ · Status↓ · Query↔   │
│   · Capability                           │
├──────────────────────────────────────────┤
│          Runtime Layer (运行时)           │
│   Hub（跨系统协调）+ Agent（单系统内部）     │
├──────────────────────────────────────────┤
│       Cross-cutting (横切关注点)          │
│   可观测性 · 安全 · 多租户 · 错误恢复      │
└──────────────────────────────────────────┘

核心法则：
  - Hub 做 → 跨系统协调归 Hub
  - Agent 做 → 单系统内部归 Agent
```

---

## 完整功能列表

### P0 — 核心功能（全部已完成）

| # | Feature | 文件 | 说明 |
|---|---------|------|------|
| 1 | **数据层** | `demo-data.js` | 全局数据源 + 3 场景架构（新客签约/库存预警/设备异常），`switchScenario()` 动态切换 14 个属性 |
| 2 | **导航系统** | `portfolio.js` | 7 页面路由，active 高亮，页面切换时清除动画 |
| 3 | **总览页** | `renderHome()` | Hero 区域（痛点标签 + 解决方案 + 3 枚原则徽章）+ 逻辑链卡片 + KPI 网格 + 架构原则双卡 |
| 4 | **对比可视化** | `renderComparison()` | SVG 渲染 K6 完全图（传统点对点 N×(N-1)/2）vs 星型拓扑（FlowOS O(N)），可交互 toggle 开关 + KPI 对比 |
| 5 | **工作流编排** | `renderWorkflow()` | 自然语言输入 → 3 阶段动画生成（AI 解析进度 → 节点逐个淡入 → 详情面板），`_anim` 注册防止残留 |
| 6 | **节点详情 Modal** | `showNodeDetail()` | 点击工作流节点弹出模态框，展示 Agent 路由 + 协议类型 + AI 角色 |
| 7 | **实体解析** | `renderIdentity()` | CRM "客户" ↔ ERP "供应商" 字段映射展示 + AI 匹配建议 + 匹配历史表格 |
| 8 | **执行监控** | `simulateExecution()` | 时间线 + 事件总线日志，顺序回放动画，支持重置 |
| 9 | **数据分析** | `renderAnalytics()` | KPI 卡片 + 工作流性能表格 + AI 能力覆盖网格 |
| 10 | **协议 Playground** | `renderProtocol()` | SVG Hub↔Agent 交互图 + 5 种消息类型标签切换 + JSON payload 语法高亮 + 动画光点 |
| 11 | **架构全景** | `renderArchitecture()` | 4 层架构堆叠（原语→协议→运行时→横切关注点）+ Hub/Agent 判定法则 |
| 12 | **场景切换** | `setupScenarioSwitcher()` | 顶栏下拉框，切换时更新工作流/实体解析/监控数据 |
| 13 | **CTA 系统** | Topbar + Modal | GitHub 链接 + 联系我按钮 + `contactMe()` 弹窗 |
| 14 | **响应式适配** | `@media(≤640px)` | 侧边栏滑入覆盖层 + 汉堡按钮 + 遮罩层 + 布局压缩 |
| 15 | **暗色主题** | `[data-theme="dark"]` | CSS 变量覆盖，平滑过渡 |

### 工程保障

| # | 措施 | 说明 |
|---|------|------|
| 1 | XSS 防范 | `escapeHtml()` 对用户输入进行转义 |
| 2 | 动画清理 | `_anim` 注册表统一管理 timer/rAF，页面切换时全部取消 |
| 3 | JS 语法校验 | `node --check portfolio.js` 纳入修改流程 |
| 4 | 无外部依赖 | 纯原生 JS + CSS，零 npm/框架 |

---

## 技术栈

- **零框架** — 纯 HTML + CSS + JavaScript
- **多场景数据层** — IIFE 闭包 + `switchScenario()` 属性代理
- **SVG 可视化** — 架构对比图、协议 Hub↔Agent 图
- **CSS 变量主题** — 亮/暗双主题，响应式断点 640px / 900px
- **动画系统** — `requestAnimationFrame` + `setInterval` 统一注册/清理

---

## 使用方式

直接打开 `index.html` 即可体验，无需构建或安装。

---

## 许可

仅供个人作品展示。
