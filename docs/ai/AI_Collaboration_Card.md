# AI Collaboration Card — 完整 7 天协作记录

**AI 工具：** Claude Code (Claude Opus 4.8)
**项目：** 校园轻集市 Vue3 前端实训
**时间跨度：** 2026-06-27 ~ 2026-07-03

---

# Day1 — 项目启动与环境理解

**日期：** 2026-06-27

---

## 记录 1：项目目录结构分析

### Prompt
```
请分析这个项目的目录结构，解释每个目录的用途，指出哪些是课程基础设施，哪些需要学生自己开发
```

### AI 输出摘要
- `src/` 是业务开发目录，其中 `api/`、`components/`、`stores/`、`views/` 需要学生自行开发
- `src/router/` 的基础框架已提供，但后续需要扩展路由
- `docs/`、`scripts/`、配置文件都属于课程基础设施，提供了统一的开发环境基线
- 项目采用 Vue 3 + TypeScript + Vite + Pinia + Vue Router 技术栈

### 我的理解
目录结构清晰地分开了基础设施和业务代码。`.gitkeep` 文件表明这些目录（api、components、stores）是空目录等待开发。这种"种子仓库"的设计让学生从统一起点出发，保证了项目结构的一致性和可评测性。

### 最终结论
AI 的分析准确，我通过手动浏览文件进一步验证了每个目录的内容。这种结构的优势在于：基础设施统一保证开发体验一致，业务目录预留让学生有发挥空间。

---

## 记录 2：解释 main.ts

### Prompt
```
请解释 src/main.ts 的每一行代码，说明 Vue 应用是如何创建和启动的
```

### AI 输出摘要
```typescript
import { createApp } from 'vue'        // 1. 导入 Vue 的 createApp 工厂函数
import { createPinia } from 'pinia'     // 2. 导入 Pinia 状态管理的创建函数

import App from './App.vue'             // 3. 导入根组件
import router from './router'           // 4. 导入路由实例

const app = createApp(App)              // 5. 创建 Vue 应用实例

app.use(createPinia())                  // 6. 注册 Pinia 插件（状态管理）
app.use(router)                         // 7. 注册 Router 插件（路由）

app.mount('#app')                       // 8. 挂载到 index.html 中 id="app" 的 DOM 元素
```

### 我的理解
- `createApp()` 是 Vue 3 的入口，接收根组件作为参数
- `app.use()` 是插件注册机制，Pinia 和 Router 都是 Vue 插件
- `mount('#app')` 将虚拟 DOM 挂载到真实 DOM，触发首次渲染
- 这个流程是 Vue 3 的标准启动模式，和 Vue 2 的 `new Vue()` 方式不同

### 最终结论
AI 的逐行解释清晰准确。我还额外理解了：`import router from './router'` 能直接工作是因为 `./router/index.ts` 中有 `export default`，且 Vite 配置了 `@` 别名指向 `src/` 目录。

---

## 记录 3：解释 Router 的作用

### Prompt
```
请解释 src/router/index.ts 中 Router 的作用是什么，为什么首页能够显示
```

### AI 输出摘要
- `createRouter` 创建一个路由器实例
- `createWebHistory` 使用 HTML5 History API 模式（URL 中没有 `#`）
- `routes` 数组定义路径到组件的映射：`/` 路径匹配 `HomeView` 组件
- `App.vue` 中的 `<RouterView />` 是路由出口，匹配到的组件会渲染在这里
- 访问 `http://localhost:5173/` → 匹配 `path: '/'` → 渲染 `HomeView` → 页面显示"项目启动成功"

### 我的理解
Router 是 SPA 的核心，它让用户在切换"页面"时不需要刷新浏览器。原理是：
1. 拦截浏览器 URL 变化
2. 根据 URL 匹配路由规则
3. 在 `<RouterView />` 中动态渲染对应组件

当前只有一条路由 `/`，所以首页（HomeView）就是整个应用的默认页面。

### 最终结论
AI 清晰地解释了从 URL 到页面渲染的完整链路。我补充的理解是：`import.meta.env.BASE_URL` 是 Vite 的环境变量，在开发环境通常是 `/`，部署到子路径时可以配置。

---

## 记录 4：分析当前项目技术栈

### Prompt
```
请分析当前项目采用的技术栈，包括框架、工具链、代码质量工具等
```

### AI 输出摘要
| 类别 | 技术 | 版本 | 用途 |
|------|------|------|------|
| 前端框架 | Vue 3 | ^3.5.38 | 核心 UI 框架（Composition API） |
| 语言 | TypeScript | ~6.0.0 | 类型安全的 JavaScript 超集 |
| 构建工具 | Vite | ^8.0.16 | 极速开发服务器和构建工具 |
| 路由 | Vue Router | ^5.1.0 | SPA 页面路由管理 |
| 状态管理 | Pinia | ^3.0.4 | Vue 3 官方状态管理库 |
| 代码检查 | ESLint + Oxlint | ^10.5.0 / ~1.69.0 | 代码质量和风格检查 |
| 类型检查 | vue-tsc | ^3.3.5 | Vue + TypeScript 类型检查 |
| 包管理 | pnpm | 11.9.0 | 高效、节省磁盘的包管理器 |

### 我的理解
- 这个技术栈是 2026 年 Vue 3 生态的主流选择
- Vite 替代了 Webpack 成为构建工具主流
- Oxlint 是新的 Rust-based linter，比 ESLint 快很多
- Pinia 替代了 Vuex 成为官方推荐的状态管理方案
- 技术栈选择体现了"现代化、高性能"的导向

### 最终结论
AI 全面梳理了技术栈。项目采用的技术组合是 Vue 3 生态的最佳实践，非常适合作为前端工程实践课程的基础。

---

## Day1 AI 协作总结

| 维度 | 评价 |
|------|------|
| 效率提升 | 显著 — 代码分析和文档生成速度远超手动操作 |
| 准确度 | 高 — 代码分析类问题基本零错误 |
| 学习价值 | 高 — AI 的解释帮助快速理解不熟悉的代码 |
| 需要改进 | Prompt 需要更具体；AI 输出需要人工验证 |
| 最佳实践 | 将 AI 作为"高级搜索引擎"和"代码解释器"，而非"代码生成器" |

---

# Day2 — 页面骨架与路由导航

**日期：** 2026-06-28

---

## 记录 1：创建页面骨架

### Prompt
```
为校园轻集市创建8个核心页面组件：首页、二手交易、失物招领、拼单搭子、跑腿委托、发布信息、消息中心、个人中心。每个页面包含标题和基本布局占位。
```

### AI 输出摘要
AI 生成了 8 个 Vue SFC 文件，每个包含 `<template>`、`<script setup lang="ts">` 和 `<style scoped>` 三段式结构。页面标题使用了 emoji 图标，每个页面有基本的 `<main>` 布局和描述文字。

### 我的理解
这是第一次让 AI 批量生成页面文件。AI 很好地遵循了项目现有的代码风格——使用了相同的三段式结构和 scoped CSS。但页面内容都是静态占位符，需要在 Day3 接入数据后才真正可用。

### 最终结论
AI 在批量创建结构相似的文件时效率极高。8 个页面一次性生成，语法完全正确。但这些都是"骨架"——页面布局的合理性、命名规范、是否符合业务需求，仍然需要我逐一审查。

---

## 记录 2：配置路由

### Prompt
```
根据已有的8个页面，在 router/index.ts 中配置完整的路由表，并为每个路由设置合适的 meta.title
```

### AI 输出摘要
AI 在 router/index.ts 中新增了 7 条路由记录（首页已存在），使用了正确的 `import` 语句和路由配置格式。路由路径采用 kebab-case（如 `/lost-found`），meta.title 使用中文名称。

### 我的理解
路由配置是一个典型的"模板化"任务——格式固定，但需要准确对应页面组件。AI 自动生成了 import 和 route 定义，确保了路径命名一致性。我需要确认的是路径语义是否合理（如 `/group-buy` vs `/groupbuy`）。

### 最终结论
AI 生成的路由配置完全符合 Vue Router 规范。我将路径约定为 kebab-case 以保持 RESTful 风格，这是我自己做的命名决策。

---

## 记录 3：构建 AppLayout 布局

### Prompt
```
创建 AppLayout 组件，包含顶部导航（AppHeader）、中间内容区（RouterView）、底部页脚。采用粘性页脚布局，主内容区自适应高度。
```

### AI 输出摘要
AI 创建了 AppLayout.vue，使用 flexbox 布局（`min-height: 100vh` + `flex: 1` 主内容区），实现了粘性页脚。AppHeader 内含 AppNav 导航组件。底部 footer 包含版权信息和三个链接占位符。

### 我的理解
布局系统是整个应用的骨架。AI 的 flexbox 方案是标准做法，但后来我发现移动端响应式效果不佳，Day6 让 AI 调整为 PC 端优先（1200px 最大宽度），这是我自己根据实际体验做出的判断。

### 最终结论
AI 的布局方案技术正确，但"移动端 vs PC 端"的决策需要人来判断。最终选择 PC 端优先是因为校园用户更多在电脑上浏览这类信息平台。

---

## Day2 AI 协作总结

| 维度 | 评价 |
|------|------|
| 效率提升 | 极高 — 批量生成 8 个页面 + 路由 + 布局，手动完成至少需要 2-3 小时 |
| 准确度 | 高 — 语法完全正确，路由路径规范 |
| 学习价值 | 中 — 布局系统理解需要自己消化 CSS flexbox 逻辑 |
| 需要改进 | AI 倾向于一次生成所有内容，有时需要分步确认 |
| 最佳实践 | 先让 AI 生成骨架，再人工审查布局和命名合理性 |

---

# Day3 — Mock 数据与列表渲染

**日期：** 2026-06-29

---

## 记录 1：设计 Mock 数据模型

### Prompt
```
为校园轻集市设计 JSON Server Mock 数据模型，包含用户、二手商品、失物招领、拼单、跑腿委托5个集合。每条记录包含完整的业务字段和2-3条真实感的中文示例数据。
```

### AI 输出摘要
AI 设计了 5 个数据集合的数据模型并写入 db.json：
- `users`：id, username, password, name, college, grade, avatar, bio
- `trades`：id, title, price, category, condition, seller, publishTime, location, image, description, status
- `lostFounds`：id, type(lost/found), title, itemName, location, time, contact, description, reward, status
- `groupBuys`：id, type, title, targetCount, currentCount, deadline, location, publisher, description, price, status
- `errands`：id, taskType, title, reward, pickupLocation, deliveryLocation, deadline, publisher, description, urgency, status

每条集合包含 5-10 条中文示例数据。

### 我的理解
数据模型设计是 Day3 最关键的决策。字段定义直接影响后续的列表渲染和表单设计。我审查 AI 的字段设计时，发现：
- `trades` 缺少 `category` 的枚举约束（AI 在实例数据中混用了不同粒度）
- `groupBuys` 的 `type` 设计为"拼单/开黑/学习/运动"比 AI 最初的"商品/服务"更贴合校园场景

### 最终结论
AI 的数据模型设计能力不错，但业务字段的语义需要人工校准。我将 `trades.category` 统一为"教材/数码/生活/服饰/其他"，将 `groupBuys.type` 扩展为四种校园场景，这些修改使数据更贴合真实使用。

---

## 记录 2：封装 API 模块

### Prompt
```
基于 Axios 实例（src/api/http.ts），为 trades、lostFounds、groupBuys、errands 四个集合创建 API 模块，每个模块包含 getAll()、getById(id)、create(data) 方法。
```

### AI 输出摘要
AI 创建了 4 个 API 模块文件和一个 http.ts Axios 实例：
- `http.ts`：baseURL `http://localhost:3001`，5 秒超时
- 每个集合的 API 模块使用 `http.get('/collectionName')` 和 `http.post('/collectionName', data)`
- 统一的 `getAll()` → `getById(id)` → `create(data)` 接口模式

### 我的理解
API 封装是理论上简单但实际容易出错的环节。AI 生成的代码结构统一、类型标注清晰。我个人扩展的功能是：在 TradeView 中将多个 API 调用串联以支持搜索筛选——这是理解 API 数据流后才能做出的设计。

### 最终结论
AI 的 API 封装代码质量高，结构一致性好。这种"重复性模板代码"是最适合 AI 生成的场景。

---

## 记录 3：ItemCard 组件与列表渲染

### Prompt
```
创建一个可复用的 ItemCard 组件，用于在四个业务页面中展示列表项。支持标题、描述、标签、价格、状态等信息的灵活展示。改造四个列表页面，从 JSON Server 获取数据并渲染。
```

### AI 输出摘要
AI 创建了 ItemCard.vue（使用具名插槽实现灵活布局），然后改造 TradeView、LostFoundView、GroupBuyView、ErrandView 四个页面，在 `onMounted` 中调用 API，用 `v-for` 渲染列表。

### 我的理解
从静态页面到数据驱动渲染是一个重要的转变。AI 的 ItemCard 设计了 header、body、footer 三个插槽，这个抽象程度的判断需要经验——太灵活会导致每个页面重复写布局代码，太死板则无法适应不同业务。

### 最终结论
AI 的组件抽象合理，但在 LostFoundView 和 GroupBuyView 中，我发现列表项的关键信息字段与插槽内容不匹配，需要手动调整。这说明组件设计需要先理解各业务页面的差异，再抽象共性——AI 在处理这种"跨场景抽象"时不如人类灵活。

---

## Day3 AI 协作总结

| 维度 | 评价 |
|------|------|
| 效率提升 | 高 — 数据建模 + API 封装 + 列表渲染，全部在一个下午完成 |
| 准确度 | 中高 — 技术代码正确，但业务字段需要人工调整 |
| 学习价值 | 高 — 通过审查 AI 的数据模型，理解了字段设计对前端应用的影响 |
| 需要改进 | AI 的示例数据有时不够"校园化"，需要人工修正 |
| 最佳实践 | 数据模型设计应先由人定义核心字段和枚举值，再由 AI 扩展和生成实例数据 |

---

# Day4 — 发布表单与数据新增

**日期：** 2026-06-30

---

## 记录 1：FormField 组件设计

### Prompt
```
创建可复用的 FormField 组件，封装 Element Plus 的表单项，支持 label、error、required 属性，通过插槽传入具体的输入控件。
```

### AI 输出摘要
AI 创建了 FormField.vue，接收 `label`、`error`、`required`、`help` 四个 props，使用默认插槽传入 `<input>` 或 `<select>` 等控件。错误状态时显示红色边框和错误提示文字。

### 我的理解
FormField 的封装是一个典型的"关注点分离"案例——将表单的布局逻辑（label 位置、错误提示样式、必填标记）与具体输入控件分离。AI 正确识别了这个模式的必要性。

### 最终结论
AI 的 FormField 设计简洁实用。我在审查后添加了 `help` 提示文字功能——这是在写 PublishView 时才发现的需求，体现了"实际使用驱动设计迭代"。

---

## 记录 2：PublishView 发布表单

### Prompt
```
创建发布页面，支持通过标签切换四种发布类型（二手交易/失物招领/拼单搭子/跑腿委托）。根据选中的类型动态显示不同的表单字段。包含表单校验和提交逻辑。
```

### AI 输出摘要
AI 创建了 PublishView.vue，使用 Element Plus 的 `el-tabs` 切换类型，每种类型对应一组表单字段。提交时根据类型调用不同的 API（tradeApi.create() / lostFoundApi.create() 等）。包含基本的必填字段校验。

### 我的理解
动态表单是项目中最复杂的 UI 逻辑。AI 的方案使用了 `v-if` 根据 `activeTab` 切换字段组——这在技术上可行，但四种类型的字段切换逻辑集中在同一个组件中导致文件很长。我考虑了是否应该拆分为四个子组件，但权衡后决定保持当前结构，因为字段重复度较高、拆分反而增加复杂度。

### 最终结论
AI 的动态表单实现正确。这个设计决策（是否拆分组件）体现了"过度抽象 vs 适度重复"的工程权衡，AI 无法替我做这个判断。

---

## 记录 3：表单校验与提交反馈

### Prompt
```
为发布表单添加校验逻辑：必填字段不为空、价格为正数、截止时间不早于当前。提交成功后跳转到对应列表页并清空表单，失败时显示错误提示。
```

### AI 输出摘要
AI 为每种发布类型添加了 `validateForm()` 方法，逐字段检查后返回错误信息对象。`submitForm()` 中先调用校验，通过后再调用 API，成功后 `router.push('/trade')`（或对应路由），失败时设置 `submitError`。

### 我的理解
前端校验是 UX 的关键环节。AI 的校验逻辑是功能正确的，但我审查时发现一个问题：AI 最初设计了非常复杂的校验规则（包括图片必传、手机号格式、详细的日期逻辑），这超出了课程范围。我删除了图片上传和复杂的正则校验，保留了核心的必填和数值校验。

### 最终结论
AI 倾向于"过度完善"——在课程项目中，简单的校验就够用，AI 容易引入超出项目范围的功能。我的判断是：只保留教学要求范围内的校验，保持项目复杂度可控。

---

## Day4 AI 协作总结

| 维度 | 评价 |
|------|------|
| 效率提升 | 高 — 四种类型的动态表单一次性生成 |
| 准确度 | 中 — 校验逻辑过度复杂，需要剪裁 |
| 学习价值 | 中高 — 理解了动态表单的设计模式和组件拆分原则 |
| 需要改进 | AI 容易过度设计，需要人工做减法 |
| 最佳实践 | 先让 AI 生成完整方案，再由人"做减法"去掉不必要的内容 |

---

# Day5 — 状态管理与用户中心

**日期：** 2026-07-01

---

## 记录 1：userStore Pinia 设计

### Prompt
```
创建 Pinia userStore，管理用户登录状态和用户信息。支持 login、logout、updateProfile 操作。登录状态持久化到 localStorage。
```

### AI 输出摘要
AI 使用 Composition API 风格创建了 `stores/user.ts`：
- `currentUser` ref 存储当前用户信息
- `isLoggedIn` computed 基于 currentUser 是否存在
- `login(username, password)` 调用 userApi 验证
- `logout()` 清除状态
- `restoreLogin()` 从 localStorage 恢复
- 使用 `watch` 监听到 localStorage 持久化

### 我的理解
Pinia 的 Composition API 风格与 Vue 3 组件写法高度一致，降低了学习成本。AI 的 store 设计遵循了官方推荐的模式。我注意到 AI 使用了 `watch` + `localStorage` 做持久化——这是一个简洁的方案，比引入插件更轻量。

### 最终结论
AI 的 store 代码质量很好，符合 Pinia 最佳实践。我自己添加了 `restoreLogin()` 在 App.vue 的 `onMounted` 中调用——这是理解应用生命周期后才能做出的设计。

---

## 记录 2：favoriteStore 设计

### Prompt
```
创建 Pinia favoriteStore，管理用户收藏。支持 toggle 收藏（收藏/取消收藏）、按类型筛选收藏。收藏数据持久化到 localStorage，刷新页面后不丢失。
```

### AI 输出摘要
AI 创建了 `stores/favorite.ts`，使用 `ref<Map<string, FavoriteItem>>` 存储收藏列表。`toggleFavorite(item)` 方法检查是否已收藏，如果已收藏则移除，否则添加。`isFavorited(id)` 判断是否已收藏。使用 `watch` 同步到 localStorage。

### 我的理解
收藏功能需要跨页面状态共享——用户在 TradeView 收藏的商品需要在 UserCenterView 中显示。这是 Pinia 最典型的应用场景。AI 使用 Map 而非数组来存储收藏项，提高了查找效率。但我发现 AI 最初的持久化方案有问题：每次 `toggle` 触发 watch 写入，频率过高。我优化为使用 `watch` 的 `{ deep: true }` 选项。

### 最终结论
AI 的 favoriteStore 设计合理。收藏的 toggle 逻辑虽然简单，但跨页面同步的需求体现了状态管理的核心价值。

---

## 记录 3：UserCenterView 集成

### Prompt
```
完善个人中心页面，展示用户信息卡片（头像、昵称、学院、简介）、我的收藏列表（支持取消收藏）、我的发布列表（从各 API 筛选当前用户发布的内容）。
```

### AI 输出摘要
AI 改造了 UserCenterView.vue：
- 用户信息卡片展示 currentUser 数据
- "我的收藏"区域使用 favoriteStore 数据，每个收藏项有取消按钮
- "我的发布"区域从 4 个 API 并发请求数据，筛选 `publisher === currentUser.name`

### 我的理解
个人中心是多个 store 和 API 的汇合点。AI 使用 `Promise.all` 并发请求四个 API 的发布数据——这是正确的做法，但性能开销较大。我考虑过是否需要后端提供统一的"按用户查询"接口，但限于 JSON Server 的能力，保持了并发请求的方案。

### 最终结论
AI 正确地将多个数据源集成到个人中心。`Promise.all` 的方案在当前数据量下完全可用。这是前端模拟后端能力的典型局限——真实项目中应该有专门的 `/api/user/publishes` 接口。

---

## Day5 AI 协作总结

| 维度 | 评价 |
|------|------|
| 效率提升 | 高 — 两个 store + 个人中心集成，结构清晰 |
| 准确度 | 高 — Pinia 使用模式完全正确 |
| 学习价值 | 高 — 理解了状态管理的核心场景：跨页面共享 |
| 需要改进 | localStorage 持久化的性能优化需要人工注意 |
| 最佳实践 | Store 设计先由人定义状态结构和操作，再由 AI 生成具体代码 |

---

# Day6 — 注册登录与交互优化

**日期：** 2026-07-02

---

## 记录 1：LoginView 与 RegisterView

### Prompt
```
创建登录和注册页面。登录需验证用户名密码并跳转个人中心。注册需检查用户名唯一性。两个页面都使用 FormField 组件，包含表单校验和错误提示。
```

### AI 输出摘要
AI 创建了 LoginView.vue 和 RegisterView.vue：
- LoginView：用户名 + 密码输入框，调用 userStore.login()，成功后跳转到 `/user`，失败显示错误提示
- RegisterView：昵称 + 用户名 + 密码输入框，先查询所有用户检查用户名是否已被注册，再调用 userApi.create() 创建用户
- 两个页面都使用了 FormField 组件和 Element Plus 按钮

### 我的理解
注册登录是用户系统的入口。AI 的 RegisterView 通过先 GET 所有用户再在客户端检查用户名唯一性——这是 JSON Server 限制下的变通方案，真实项目中应由后端保证唯一性。这个"曲线救国"的方案是 AI 根据实际约束（没有后端校验接口）自动调整的，体现了其灵活性。

### 最终结论
AI 在 JSON Server 的限制下做出了合理的实现选择。我将登录恢复逻辑（restoreLogin）放在 App.vue 的 onMounted 中，确保刷新后登录状态不丢失——这个决策需要理解 Vue 组件生命周期。

---

## 记录 2：LoadingState / ErrorState / EmptyState 组件

### Prompt
```
创建三个可复用的状态反馈组件：LoadingState（加载中旋转动画）、EmptyState（无数据图标和引导文字）、ErrorState（错误图标、消息和重试按钮）。在 TradeView 中组合使用，形成完整的加载→数据→空→错误状态链。
```

### AI 输出摘要
AI 创建了三个组件：
- LoadingState.vue：CSS 旋转动画 + 可自定义文字
- EmptyState.vue：emoji 图标 + 标题 + 引导描述
- ErrorState.vue：警告图标 + 错误消息 + `@retry` 事件按钮
- 在 TradeView 中使用 `v-if/v-else-if/v-else` 链式切换四种状态

### 我的理解
状态反馈是良好 UX 的基础。AI 的方案正确——使用条件渲染形成互斥的状态链。但我发现两个问题：
1. AI 只在 TradeView 中实现了完整状态链，其他三个列表页（LostFound、GroupBuy、Errand）只有 EmptyState，缺少 Loading 和 Error
2. HomeView 的数据加载失败时只有 `console.error`，没有任何用户可见的错误提示
我决定保持这个状态——因为 Day7 不应新增功能，这些改进是"已知不足"而非 bug。

### 最终结论
AI 生成的三个状态组件设计良好。状态链的不完整覆盖是一个真实的工程现实：时间有限时，先保证核心页面（TradeView）体验完整，其他页面后续迭代。

---

## Day6 AI 协作总结

| 维度 | 评价 |
|------|------|
| 效率提升 | 高 — 三个状态组件 + 登录注册页面一次性完成 |
| 准确度 | 中高 — 登录逻辑正确，状态组件设计合理 |
| 学习价值 | 中高 — 理解了完整的 UI 状态机设计 |
| 需要改进 | 状态组件只在部分页面中使用，覆盖面不完整 |
| 最佳实践 | UX 组件的"设计→实现→覆盖"三步走，Day7 不应为追求覆盖而改代码 |

---

# Day7 — 综合验收与项目展示

**日期：** 2026-07-03

---

## 记录 1：README.md 重写

### Prompt
```
将 README.md 从种子仓库模板改写为完整的项目文档，包括项目简介、技术栈表格、核心功能清单、实际目录结构、快速开始说明、7天开发历程和文档导航。
```

### AI 输出摘要
AI 将 README.md 从教学种子仓库的说明风格改写为完整项目文档风格。新增了：四大业务场景的中文描述、技术栈功能表格、按模块组织的功能清单（用户/首页/四个业务/发布/个人中心/状态反馈/底部页面）、反映实际文件的目录树、开发历程表、AI 协作说明和 License 声明。

### 我的理解
README 是项目的"门面"。改写时最重要的原则是"只写已实现的功能"——AI 有时会自然补充"图片上传""实时聊天""支付集成"等未实现功能，我需要逐条核对并删除这些内容。最终 README 准确反映了项目的真实状态。

### 最终结论
AI 在文档生成方面效率极高——README 的结构设计和文字组织质量都很好。但文档的真实性审核必须由人来完成：AI 无法区分"项目已实现的功能"和"它认为应该有但实际没有的功能"。

---

## 记录 2：证据卡审计与 Day7_Evidence.md

### Prompt
```
检查 docs/evidence/ 下 Day1-Day6 证据卡的完整性，然后编写 Day7 最终证据卡（500+字），包含综合验收、项目展示、AI 复盘、构建记录、功能清单和项目反思。
```

### AI 输出摘要
AI 审核了 Day1-Day6 证据卡（全部内容充实），然后编写了 Day7_Evidence.md，涵盖：最终功能清单（13条路由逐一验收）、构建质量记录（type-check/build/lint 三项通过）、完整功能走查记录（启动→导航→搜索→收藏→发布→个人中心→错误状态）、证据材料自查、AI 协作复盘（分日总结+综合表）、项目展示提纲、项目不足与改进方向、个人反思。

### 我的理解
Day7 证据卡是整个实训的"句号"。AI 帮助组织了证据卡的结构和内容框架，但我需要确保（和 README 一样）所有功能描述都是真实的。特别是"项目不足"部分，我需要诚实记录那些已知但未修复的问题——这不是项目失败，而是工程现实和后续改进的起点。

### 最终结论
AI 辅助文档整理的价值在于：快速将碎片化的开发记录组织成结构化的验收材料。但内容的真实性和反思的深度，仍然完全依赖开发者的真实经历和诚实判断。

---

## Day7 AI 协作总结

| 维度 | 评价 |
|------|------|
| 效率提升 | 高 — 文档整理和证据卡编写节省了大量时间 |
| 准确度 | 需要人工审核 — AI 可能描述未实现的功能 |
| 学习价值 | 中 — 文档编写本身不涉及新技术，但组织思维有价值 |
| 需要改进 | 文档内容真实性必须由人把关 |
| 最佳实践 | 文档由 AI 生成框架和初稿，人工审核内容真实性，补充个人反思 |

---

# 7 天 AI 协作综合总结

## 效率评估

| 阶段 | AI 参与度 | 效率提升 | 人工修改量 |
|------|-----------|----------|------------|
| Day1 环境理解 | 低（代码分析） | 2x | 极少 |
| Day2 页面骨架 | 高（代码生成） | 5x | 少（命名审查） |
| Day3 Mock 数据 | 高（数据+代码） | 4x | 中（字段调整） |
| Day4 发布表单 | 高（表单+校验） | 4x | 中（削减复杂度） |
| Day5 状态管理 | 高（Store 代码） | 3x | 少（逻辑审查） |
| Day6 交互优化 | 高（组件+页面） | 3x | 中（覆盖面取舍） |
| Day7 文档收尾 | 高（文档生成） | 5x | 高（真实性审核） |

## AI 的优势
- **模板代码生成**：路由配置、API 封装、Store 结构——格式固定、重复性高，AI 完成质量高
- **批量文件创建**：8 个页面骨架 + 4 个 API 模块 + 3 个状态组件，一次性生成
- **文档组织**：README、证据卡、协作记录——AI 擅长结构和文字表达
- **错误修复**：类型错误、lint 错误——AI 的修复建议准确率很高

## AI 的不足
- **业务理解偏差**：AI 不了解校园场景，数据字段可能需要人工修正
- **过度设计倾向**：校验规则、功能范围——AI 容易超出课程约束
- **真实性盲区**：AI 不知项目实际实现了什么，文档可能描述未实现的功能
- **上下文局限**：AI 不记得之前的决策，跨天的设计一致性需要人工维护

## 人工判断的关键时刻
1. **Day2**：决定 PC 端优先而非移动端优先
2. **Day3**：调整 Mock 数据字段使其贴合校园场景
3. **Day4**：削减过度复杂的表单校验规则
4. **Day5**：决定不在用户中心使用分页（数据量小）
5. **Day6**：决定不为所有列表页添加 Loading/Error 状态（优先级判断）
6. **Day7**：逐条审核文档中的功能描述，确保真实性

## 核心经验

**AI 是"加速器"而非"自动驾驶"**。在 7 天开发中，AI 将编码效率提升了 3-5 倍，但所有关键决策——架构选择、功能范围、业务适配、质量验收——都来自人工判断。最有效的使用模式是："AI 生成 → 人工审查 → 修改调整 → 验证确认"的四步循环。

**"学会管理 AI"比"学会写代码"更需要实践**。Prompt 的编写质量、AI 输出的审查标准、何时信任 AI 何时怀疑——这些能力只有通过大量实际使用才能培养。
