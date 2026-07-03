# 校园轻集市 — Campus Market

> Vue 3 校园生活服务平台 — 二手交易 · 失物招领 · 拼单搭子 · 跑腿委托

---

## 项目简介

"校园轻集市"是一个面向高校校园生活场景的 PC 端 Web 应用，为在校大学生提供一站式校园生活信息服务。

平台覆盖四大核心业务场景：
- **二手交易**：课本、数码、生活用品——闲置变宝，绿色环保
- **失物招领**：丢了东西别着急，捡到东西别犹豫——让失物早日回家
- **拼单搭子**：外卖拼单、团购凑单、组队学习——一起更划算
- **跑腿委托**：取快递、代买日用品——忙不过来时，总有同学愿意帮忙

---

## 技术栈

| 类别 | 技术 | 用途 |
|------|------|------|
| 前端框架 | Vue 3 (Composition API) | 核心 UI 框架 |
| 开发语言 | TypeScript | 类型安全的开发体验 |
| 构建工具 | Vite | 极速开发与构建 |
| 路由管理 | Vue Router | SPA 页面路由 |
| 状态管理 | Pinia | 用户状态与收藏管理 |
| HTTP 客户端 | Axios | API 数据请求 |
| UI 组件库 | Element Plus | 部分 UI 组件 |
| Mock 后端 | JSON Server | 模拟 REST API |
| 代码检查 | ESLint + Oxlint | 代码质量保障 |
| 类型检查 | vue-tsc | TypeScript 类型验证 |
| 包管理器 | pnpm | 高效的依赖管理 |

---

## 核心功能

### 用户模块
- 注册账号（用户名唯一性校验）
- 登录/登出（localStorage 状态持久化）
- 个人信息编辑

### 首页
- 分类快捷入口卡片
- 最新发布聚合展示（跨四大模块）
- 详情弹窗查看

### 二手交易
- 商品列表展示（分类、价格、成色）
- 关键词搜索（标题/分类/地点/描述）
- 商品详情弹窗
- 收藏/取消收藏

### 失物招领
- 寻物启事与失物招领列表
- 物品详情查看
- 收藏功能

### 拼单搭子
- 拼单列表（含进度条）
- 详情查看
- 收藏功能

### 跑腿委托
- 委托列表（含紧急程度标识）
- 详情查看
- 收藏功能

### 发布信息
- 支持四种类型切换发布
- 表单字段根据类型动态变化
- 表单校验与提交反馈
- 发布成功后自动跳转到对应列表

### 个人中心
- 用户资料卡片
- 收藏列表（支持取消收藏）
- 我的发布列表

### 状态反馈
- LoadingState：数据加载中
- EmptyState：无数据提示
- ErrorState：加载失败 + 重试按钮

### 底部页面
- 关于我们：平台介绍与联系方式
- 用户协议：完整使用协议条款
- 帮助中心：FAQ 折叠式常见问题

---

## 项目结构

```
campus-market/
├── db.json                     # JSON Server Mock 数据
├── package.json                # 依赖与脚本配置
├── vite.config.ts              # Vite 构建配置
├── CHECK_REPORT.md             # 项目检测报告
├── README.md                   # 项目说明文档
│
├── docs/
│   ├── ai/
│   │   └── AI_Collaboration_Card.md   # AI 协作记录
│   ├── evidence/
│   │   ├── Day1_Evidence.md           # 每日过程证据
│   │   ├── Day2_Evidence.md
│   │   ├── Day3_Evidence.md
│   │   ├── Day4_Evidence.md
│   │   ├── Day5_Evidence.md
│   │   ├── Day6_Evidence.md
│   │   └── Day7_Evidence.md
│   └── guide/                         # 课程指南
│
└── src/
    ├── main.ts                 # 应用入口
    ├── App.vue                 # 根组件
    ├── api/                    # API 请求模块
    │   ├── http.ts             # Axios 实例
    │   ├── user.ts             # 用户 API
    │   ├── trade.ts            # 二手交易 API
    │   ├── lostFound.ts        # 失物招领 API
    │   ├── groupBuy.ts         # 拼单 API
    │   └── errand.ts           # 跑腿 API
    ├── components/             # 公共组件
    │   ├── AppLayout.vue       # 全局布局
    │   ├── AppHeader.vue       # 顶部导航栏
    │   ├── AppNav.vue          # 主导航
    │   ├── ItemCard.vue        # 列表项卡片
    │   ├── DetailModal.vue     # 详情弹窗
    │   ├── SearchBar.vue       # 搜索栏
    │   ├── FormField.vue       # 表单字段
    │   ├── LoadingState.vue    # 加载状态
    │   ├── EmptyState.vue      # 空状态
    │   └── ErrorState.vue      # 错误状态
    ├── router/
    │   └── index.ts            # 路由配置（13条路由）
    ├── stores/
    │   ├── user.ts             # 用户状态管理
    │   └── favorite.ts         # 收藏状态管理
    └── views/                  # 页面组件（13个）
        ├── HomeView.vue        # 首页
        ├── TradeView.vue       # 二手交易
        ├── LostFoundView.vue   # 失物招领
        ├── GroupBuyView.vue    # 拼单搭子
        ├── ErrandView.vue      # 跑腿委托
        ├── PublishView.vue     # 发布信息
        ├── LoginView.vue       # 登录
        ├── RegisterView.vue    # 注册
        ├── MessageView.vue     # 消息中心
        ├── UserCenterView.vue  # 个人中心
        ├── AboutView.vue       # 关于我们
        ├── AgreementView.vue   # 用户协议
        └── HelpView.vue        # 帮助中心
```

---

## 快速开始

### 环境要求

- Node.js >= 22.18.0
- pnpm >= 11.9.0

### 安装与运行

```bash
# 1. 安装依赖
pnpm install

# 2. 启动 Mock 服务（终端1）
pnpm mock
# JSON Server 运行在 http://localhost:3001

# 3. 启动前端项目（终端2）
pnpm dev
# Vite 开发服务器运行在 http://localhost:5173
```

### 构建

```bash
# 类型检查 + 生产构建
pnpm build

# 仅类型检查
pnpm type-check

# 代码检查
pnpm lint
```

---

## 开发历程

| 日期 | 任务 | 主要产出 |
|------|------|----------|
| Day1 | 项目启动与业务梳理 | 环境搭建、需求分析、页面清单 |
| Day2 | 页面骨架与路由导航 | 8 个页面、Vue Router、AppLayout |
| Day3 | Mock 数据与列表渲染 | JSON Server、API 封装、ItemCard |
| Day4 | 发布表单与数据新增 | PublishView、表单校验、POST 提交 |
| Day5 | 状态管理与用户中心 | Pinia Store、收藏功能、个人中心 |
| Day6 | 交互优化与体验完善 | 登录注册、Loading/Error/Empty 状态 |
| Day7 | 综合验收与项目展示 | 文档完善、证据归档、AI 复盘 |

---

## 文档导航

| 文档 | 说明 |
|------|------|
| `docs/evidence/` | Day1-Day7 每日过程证据卡 |
| `docs/ai/AI_Collaboration_Card.md` | AI 协作记录与复盘 |
| `docs/guide/` | 课程环境搭建与快速开始指南 |
| `CHECK_REPORT.md` | 项目质量检测报告 |

---

## AI 协作说明

本项目在 7 天开发过程中使用 Claude Code（Claude Opus 4.8）作为 AI Coding 辅助工具，涵盖页面骨架生成、Mock 数据建模、API 接口封装、表单设计、状态管理、交互优化和文档整理等环节。

开发者对所有 AI 生成内容进行了人工审查、修改和取舍，确保代码贴合校园业务场景、符合项目范围约束，具体协作过程记录在 `docs/ai/AI_Collaboration_Card.md` 和各日证据卡中。

---

## License

本仓库仅用于《校园轻集市》课程教学与实践。
