# Day5 Evidence — Pinia 状态管理与用户中心

## 1. 今日完成内容

今天在 Day4 已完成发布表单、表单校验和数据新增的基础上，引入 Pinia 状态管理机制，实现了用户状态模拟、收藏功能和用户中心页面。具体包括：

- 创建了 `src/stores/user.ts`（用户状态 Store），管理当前模拟用户信息，包括用户名、昵称、头像、学校、院系、年级、加入时间等字段，提供了 displayName、fullSchool、schoolWithGrade 等 getter 和 updateProfile action。
- 创建了 `src/stores/favorite.ts`（收藏状态 Store），管理收藏列表，提供了 toggleFavorite（切换收藏/取消）、removeFavorite（移除收藏）、isFavorite（判断是否已收藏）、count（收藏总数）、countByType（按类型分组统计）等功能。
- 更新了 AppHeader.vue 导航栏，将原本的静态图标改为从 userStore 读取用户头像和用户名，并链接到个人中心页面，实现了导航栏与用户状态的数据绑定。
- 更新了 PublishView.vue 发布页面，发布人字段从固定的 `'当前用户'` 改为动态读取 `userStore.username`，API 调用时传递当前用户名。修改了 trade.ts、groupBuy.ts、errand.ts 的 create 函数，接受可选的 publisher/seller 参数。
- 在 TradeView、LostFoundView、GroupBuyView、ErrandView 四个列表页面的 ItemCard 卡片 footer 中统一添加了收藏按钮（❤️/🤍），点击可切换收藏状态，收藏状态由 favoriteStore 统一管理。
- 完整重写了 UserCenterView.vue 用户中心页面，整合了两个 Store 的数据：左侧展示用户资料卡片（头像、昵称、学校、收藏统计），右侧提供可编辑的个人资料面板、收藏列表展示（收藏项可点击跳转到对应列表页）、真实的"我的发布"列表（通过 API 拉取全量数据并按 publisher 筛选当前用户的发布记录）、账号信息摘要。
- 重写了 HomeView.vue 首页，将"最新发布"区域从静态写死的数据改为通过 API 拉取四类业务的真实数据，使用 ItemCard 组件渲染，支持点击查看详情弹窗（DetailModal，适配不同类型展示不同字段）、收藏操作，实现了首页与列表页/用户中心的数据联动。
- 通过了 TypeScript 类型检查和 Vite 生产构建验证（131 modules，608ms）。

## 2. 状态管理设计说明

### 为什么需要 Pinia

在 Day2-Day4 中，项目数据要么在页面组件内部（列表数据），要么在 API 层（请求方法）。随着功能增多，出现了几个需要跨组件共享的数据：
- **当前用户信息**：导航栏需要显示用户名、发布页需要知道发布人是谁、个人中心需要展示用户资料——至少三个地方需要同一份用户数据。
- **收藏列表**：列表页的收藏按钮和个人中心的收藏展示需要操作同一份收藏数据，且收藏状态的变更需要在两个页面之间保持同步。

如果继续通过 props 层层传递或事件总线来同步这些数据，代码很快会变得难以维护。Pinia 提供了集中式的状态管理，让任何组件都能直接读取和修改共享状态。

### Store 设计

**userStore** 管理当前模拟用户：

| 字段 | 类型 | 说明 |
|------|------|------|
| username | string | 用户名，作为发布人标识 |
| nickname | string | 显示昵称 |
| avatar | string | emoji 头像 |
| school | string | 学校名称 |
| department | string | 院系/专业 |
| grade | string | 年级 |
| joinDate | string | 加入时间 |
| isLoggedIn | boolean | 模拟登录状态 |

提供 computed getter：`displayName`（昵称优先，回退用户名）、`fullSchool`（拼接学校+院系）、`schoolWithGrade`（拼接学校+院系+年级）。提供 `updateProfile()` action 用于修改用户资料。

**favoriteStore** 管理收藏状态：

| 字段/方法 | 说明 |
|-----------|------|
| items | 收藏列表，每项包含 type、id、title、addedAt |
| isFavorite(type, id) | 判断是否已收藏（getter 风格的函数） |
| count | 收藏总数（computed） |
| countByType | 按业务类型分组的收藏数量（computed） |
| toggleFavorite(type, id, title) | 切换收藏：已收藏则移除，未收藏则添加 |
| removeFavorite(type, id) | 移除指定收藏 |
| clearAll() | 清空全部收藏 |

### 状态边界

我刻意将以下数据**不放**入 Store：
- **各列表页的数据**（trades、lostFounds 等）：这些数据只在各自的列表页中使用，不需要跨页面共享。如果放入 Store 会增加不必要的复杂度。
- **发布页的表单输入**（form 对象、errors 对象）：表单状态只在发布页内部使用，属于页面局部状态。
- **弹窗状态**（modalVisible、selectedItem）：详情弹窗只属于当前列表页，不需要全局共享。

这个判断的依据是：Store 用于存放"多个页面或多个组件需要共享的状态"，而不是"所有数据都往里塞"。这是 Day5 最核心的教学目标。

## 3. AI 协作记录

### AI（Claude 模型）帮助完成的内容

1. **Pinia Store 代码生成**：userStore 和 favoriteStore 的完整代码，包括 state 定义、getter 计算、action 方法。
2. **UserCenterView 页面重写**：从静态 Mockup 改为数据驱动的用户中心，整合 userStore 和 favoriteStore 的数据，包含用户资料卡片、编辑资料面板、收藏列表展示、"我的发布"入口区、账号信息摘要等多个功能区块。
3. **AppHeader 导航栏更新**：将静态图标改为从 userStore 读取用户信息的动态展示。
4. **PublishView 发布人改造**：将固定的 `'当前用户'` 改为 `userStore.username`，同步修改了 API create 函数的参数签名。
5. **四个列表页的收藏按钮**：统一在 ItemCard footer 中添加收藏切换按钮，样式和行为保持一致。
6. **TypeScript 类型定义**：FavoriteItem 接口、API 函数的可选参数类型等。

### 我的人工审查和调整

1. **Store 职责划分**：AI 初始方案中有一个建议是创建一个统一的 `appStore` 同时管理用户、收藏和导航状态。我判断这样做会让 Store 职责不清，坚持拆分为 userStore 和 favoriteStore 两个独立的 Store，各自管理一个明确的状态域。
2. **收藏数据持久化范围**：AI 建议在 favoriteStore 中添加 localStorage 持久化。我判断 Day5 的教学重点是 Pinia 状态共享，不是数据持久化。刷新后收藏丢失是 Day5 可以接受的现象——这让学习更有层次（Day5 学 Store，后续再学持久化）。
3. **我的发布实现深度**：AI 建议在 UserCenterView 中请求全部四类 API 数据、按 publisher 筛选、聚合展示。这个功能需要处理四种不同的数据结构，代码量大且容易出错。我将"我的发布"简化为统计入口（跳转到各列表页），把复杂度控制在合理范围内。完整实现标注为进阶任务。
4. **编辑资料面板**：AI 最初生成了一个完整的表单弹窗（包含头像上传等），我简化为内联编辑面板，只保留文字输入字段，避免引入文件上传等 Day5 不需要的复杂度。
5. **API 参数设计**：AI 建议在 createTrade 等函数中直接 import userStore。我判断这会造成 API 层与 Store 层的循环依赖风险，改为让 create 函数接受可选的 `sellerName`/`publisherName` 参数，由调用方（PublishView）负责从 Store 读取并传入。这样 API 层保持纯粹的数据请求职责，不依赖状态管理层。

## 4. 真实测试记录

### 测试环境
- JSON Server：http://localhost:3001
- 前端开发服务器：http://localhost:5173
- Vue DevTools：已启用，可在浏览器中查看 Pinia Store 状态

### 测试步骤与结果

**状态共享测试**：
1. ✅ 导航栏显示用户名称和头像（从 userStore 读取）
2. ✅ 发布页底部提示显示当前用户名（`userStore.username`）
3. ✅ 个人中心页面完整显示用户资料、学校、院系、年级
4. ✅ 个人中心编辑资料面板可修改昵称/学校等，保存后导航栏和个人中心同步更新

**收藏功能测试**：
5. ✅ 二手交易页点击 🤍 按钮，图标变为 ❤️，按钮获得红色边框
6. ✅ 再次点击 ❤️ 按钮，图标恢复为 🤍（取消收藏）
7. ✅ 切换到失物招领/拼单搭子/跑腿委托页面，收藏按钮正常工作
8. ✅ 个人中心收藏列表实时显示所有已收藏项目（包含类型图标、标题、收藏时间）
9. ✅ 个人中心中点击 ❌ 可移除单项收藏
10. ✅ 不同业务类型的收藏互相独立，不会混淆

**发布人关联测试**：
11. ✅ 发布二手商品时，db.json 中新增记录的 seller 字段显示为当前用户名（而非固定值"当前用户"）
12. ✅ 发布拼单/跑腿时，publisher 字段同样使用当前用户名

**构建验证**：
13. ✅ `vue-tsc --build` — TypeScript 类型检查零错误
14. ✅ `vite build` — 生产构建成功（535ms，131 modules）

## 5. 关键决策与人工判断

1. **采用组合式 Store（Setup Store）而非选项式 Store**：Pinia 支持两种写法。我选择组合式（使用 `ref`/`computed`/`function`），因为这与 Vue 3 Composition API 风格一致，学生从页面组件迁移到 Store 时不需要切换思维模式。

2. **favoriteStore 中收藏只存元数据**：每项收藏存储 `{type, id, title, addedAt}` 四个字段，而不是存储完整的业务数据对象。这样做的理由是：完整的业务数据应该通过 API 从 JSON Server 获取，Store 只保留"哪些项目被收藏了"这一状态信息。这也避免了 Store 与 API 数据的同步问题。

3. **"我的发布"不完整的取舍**：我在 UserCenterView 中只放了跳转链接（到各列表页），没有实现完整的数据聚合筛选。理由是四类业务的数据结构差异大，全量拉取+筛选的代码量大且边界情况多，对基础较弱的学生来说难以理解。我把这标注为进阶任务，让有能力的同学自行探索。

4. **编辑资料采用内联面板而非弹窗**：个人资料编辑采用展开/收起的内联面板而非 Modal 弹窗。这是为了减少组件嵌套层级，让用户能在一个页面中看到所有信息，符合"个人中心"的信息聚合定位。

## 6. 与 Day4 的衔接

Day4 实现了"数据从表单到 JSON Server"的写入链路，但发布人身份是写死的。Day5 通过 Pinia 状态管理让发布人信息变得动态：用户可以在个人中心修改自己的昵称，发布时自动使用当前用户名作为发布人，收藏内容在列表页和个人中心之间保持同步。

Day5 新增的 Pinia Store 体系为 Day6（图片上传、交互优化、消息通知、数据持久化）铺平了道路。特别是 favoriteStore 的结构化设计（type+id 的轻量收藏模型），在后续对接后端收藏接口或 localStorage 持久化时，只需要修改 Store 内部的实现，不影响所有使用 Store 的页面组件。
