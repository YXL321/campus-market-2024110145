# Day2 Evidence - 页面骨架与路由导航

## 1. 今日完成内容

今天完成了"校园轻集市"PC 端 Web App 的页面骨架搭建与前端路由导航实现。具体包括：

- 创建了 8 个核心页面组件（HomeView、TradeView、LostFoundView、GroupBuyView、ErrandView、PublishView、MessageView、UserCenterView），每个页面包含清晰的标题和业务说明。
- 配置了 Vue Router 基础路由，定义了首页、二手交易、失物招领、拼单搭子、跑腿委托、发布信息、消息中心、个人中心共 8 条路由，每条路由均设置了语义化的 path、name 和 meta.title。
- 搭建了公共布局组件体系：AppLayout（整体页面布局）、AppHeader（顶部品牌区域）、AppNav（主导航菜单），实现了页面组件与通用组件的分离。
- 更新了 App.vue，使用 AppLayout 作为根布局，替换了原有的移动端样式（原最大宽度 480px 移动端设计改为 PC 端 1200px 居中布局）。
- 清理了 Day1 遗留的不匹配页面（ListView、DetailView、BoardView、ProfileView），使项目结构与 Day2 规范一致。
- 简化了 PublishView 和 MessageView，移除了 Day1 阶段的模拟数据和复杂表单逻辑，回归到基础页面骨架。

## 2. 页面与路由清单

| 页面名称 | 路由路径 | 路由名称 | 文件位置 |
|---|---|---|---|
| 首页 | / | home | src/views/HomeView.vue |
| 二手交易 | /trade | trade | src/views/TradeView.vue |
| 失物招领 | /lost-found | lostFound | src/views/LostFoundView.vue |
| 拼单搭子 | /group-buy | groupBuy | src/views/GroupBuyView.vue |
| 跑腿委托 | /errand | errand | src/views/ErrandView.vue |
| 发布信息 | /publish | publish | src/views/PublishView.vue |
| 消息中心 | /message | message | src/views/MessageView.vue |
| 个人中心 | /user | user | src/views/UserCenterView.vue |

## 3. 公共布局组件

| 组件名称 | 文件位置 | 作用 |
|---|---|---|
| AppLayout | src/components/AppLayout.vue | 整体页面布局容器，包含 AppHeader 和 RouterView 内容区 |
| AppHeader | src/components/AppHeader.vue | 顶部区域，展示品牌名称、slogan 和导航菜单 |
| AppNav | src/components/AppNav.vue | 主导航菜单，使用 RouterLink 实现页面跳转和高亮 |

## 4. AI 协作记录

- **使用工具**：Claude Code（Anthropic Claude 模型）
- **核心提示词**：按照 Day2 实训任务要求，描述了页面骨架搭建、路由配置和公共布局的需求，指定了 8 个页面的名称、路由路径和布局结构。
- **AI 生成内容**：8 个页面组件的基础骨架代码、路由配置文件、三个布局组件（AppLayout/AppHeader/AppNav）、App.vue 的修改。
- **人工确认与修改内容**：
  1. 检查并确认所有页面名称与文件名对应，确保无错别字；
  2. 删除了 Day1 遗留的 4 个不匹配页面（ListView、DetailView、BoardView、ProfileView），确保项目结构与 Day2 规范完全一致；
  3. 简化了 PublishView 和 MessageView，移除了 Day1 阶段过度复杂的模拟数据和表单逻辑（如 ref 状态、v-for 列表、click 事件处理函数），使页面回归到基础骨架；
  4. 将 App.vue 从移动端布局（max-width: 480px 居中、底部导航栏）改为 PC 端布局（1200px 居中内容区、顶部导航），以符合"PC 端 Web App"的定位；
  5. 重建了 HomeView 页面，添加了业务分类展示区域（二手交易、失物招领、拼单搭子、跑腿委托）和推荐信息区域，使其更贴合首页实际功能；
  6. 确认路由路径语义清晰（如 /lost-found 而非 /lostfound），路由名称采用驼峰命名，meta.title 与页面标题一致；
  7. 验证了项目可正常启动（npm run dev）且所有路由可正常访问。

## 5. 遇到的问题与解决方法

**问题**：原项目在 Day1 阶段创建的页面结构（ListView、DetailView、BoardView、ProfileView）与 Day2 规范要求的页面清单不一致。原 App.vue 采用的是移动端布局（max-width: 480px + 底部导航栏），而 Day2 要求的是 PC 端布局（顶部导航 + 宽屏居中内容区）。

**解决方法**：
1. 对照 Day2 页面清单，逐个检查现有页面，删除不在规范中的页面文件；
2. 按照规范创建新的页面文件，确保每个页面都有清晰的业务标题和说明；
3. 将 App.vue 的布局从移动端切换为 PC 端，引入 AppLayout 组件体系；
4. 完全重写路由配置，确保路由路径、名称和页面名称一一对应。

## 6. 今日反思

页面骨架、路由导航和公共布局是前端项目的基础设施，对后续开发至关重要。页面骨架确立了整个应用的页面边界——明确有哪些页面、每个页面承担什么业务功能，避免后续开发中页面随意增加导致结构混乱。路由导航建立了页面之间的访问关系和跳转规则，语义化的路由路径（如 /trade、/lost-found）让 URL 本身就具备可读性，也方便后续权限控制和导航高亮等扩展。公共布局（AppLayout、AppHeader、AppNav）实现了 UI 一致性和代码复用——所有页面共享统一的头部和导航，修改一处即可全局生效，避免了在每个页面中重复编写布局代码。这三个要素共同构成了前端项目的"骨架"，如果 Day2 的骨架结构混乱，后续开发商品列表、发布表单、数据请求等功能时，很容易出现路径冲突、组件重复、样式不一致等问题。今天的任务虽然不涉及复杂业务逻辑，但通过建立清晰的结构基础，为整个项目的可持续开发打下了关键基础。

## 7. 项目运行验证

- 执行 `npm run dev` 成功启动开发服务器（http://localhost:5173/）
- 所有 8 个路由均能正常访问，页面内容正确显示
- 导航菜单点击可正常跳转，当前页面对应导航项高亮
- 控制台无报错信息
- 刷新页面后仍能正常显示
- TypeScript 类型检查（vue-tsc --build）通过，无类型错误
