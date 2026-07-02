# Day6 Evidence — 注册登录、交互优化与体验完善

## 1. 今日完成内容

今天在 Day5 Pinia 状态管理和用户中心的基础上，实现了 Mock 注册/登录闭环，并对项目交互体验进行了系统优化。具体包括：

- 在 db.json 中新增了 users 数据资源，包含测试账号 student/123456。
- 创建了 src/api/user.ts 用户 API 模块，封装 getUsers 和 createUser 方法。
- 创建了 LoginView.vue 登录页面和 RegisterView.vue 注册页面，均使用 FormField 组件统一表单项样式。
- 注册时检查用户名重复（GET /users 查询 → POST /users 写入），成功后跳转到登录页。
- 登录时从 JSON Server 查询用户列表，前端匹配用户名和密码，成功后将用户信息保存到 Pinia 和 localStorage。
- 完全重写了 userStore：从写死的模拟用户改造为基于 currentUser（User | null）的登录状态管理，提供 login()、logout()、restoreLogin()、updateProfile() 四个 action 和 displayName、userDescription、userAvatar、username 四个 getter。
- 在 App.vue 的 onMounted 中调用 userStore.restoreLogin()，实现刷新页面后自动恢复登录状态。
- 更新了 AppHeader.vue：未登录时显示"登录/注册"按钮，登录后显示用户名和退出按钮，退出时清空 Pinia 和 localStorage 并跳转到首页。
- 更新了 PublishView.vue：提交前校验登录状态，未登录提示并跳转到 /login，发布人字段改为 userStore.displayName。
- 更新了 UserCenterView.vue：未登录时显示登录引导页面，登录后从 currentUser 读取用户资料、收藏和我的发布。
- 创建了 LoadingState.vue（加载动画）、ErrorState.vue（错误提示+重试按钮）、SearchBar.vue（带清空按钮的搜索框）三个通用组件。
- 改造了 TradeView.vue：增加了 loading/error/search 三种状态，使用 SearchBar 替代原有的静态搜索框，支持按标题/分类/地点/描述实时过滤。
- 通过了 TypeScript 类型检查和 Vite 生产构建验证（147 modules，669ms）。

## 2. 注册登录设计说明

本项目注册/登录功能基于 JSON Server + Pinia + localStorage 实现，属于前端实训 Mock 认证方案：

**注册流程：** 用户填写表单 → 前端校验 → GET /users 检查用户名重复 → POST /users 写入 db.json → 跳转登录页。

**登录流程：** 用户填写表单 → 前端校验 → userStore.login() 调用 GET /users → 前端遍历匹配用户名和密码 → 匹配成功存入 Pinia + localStorage → 跳转个人中心。

**状态恢复：** App.vue onMounted → userStore.restoreLogin() → 从 localStorage 读取 currentUser → 恢复到 Pinia。

**退出登录：** userStore.logout() → 清空 Pinia → 删除 localStorage → 跳转首页。

## 3. 用户数据结构

| 字段 | 含义 | 示例 |
|------|------|------|
| username | 登录用户名 | student |
| password | 密码（明文，仅 Mock） | 123456 |
| name | 显示名称（发布时使用） | 校园用户 |
| college | 学院 | 计算机学院 |
| grade | 年级 | 2023级 |
| avatar | 头像（预留） | "" |
| bio | 个人简介 | 热爱校园生活 |

## 4. 状态持久化说明

Pinia 中的状态存储在内存中，刷新后会丢失。localStorage 提供浏览器持久化，登录时将 currentUser 写入 localStorage，App 启动时通过 restoreLogin() 恢复。退出时必须同时清空 Pinia 和 localStorage。本项目 localStorage 仅用于前端实训阶段的状态模拟，不涉及 Token、加密等生产安全机制。

## 5. 页面联动记录

| 页面/组件 | 未登录 | 已登录 |
|-----------|--------|--------|
| 导航栏 | 显示"登录"/"注册" | 显示用户名 + 退出按钮 |
| 发布页 | 提交时提示登录，跳转 /login | 正常发布，发布人=displayName |
| 个人中心 | 显示登录引导页 | 显示资料+收藏+我的发布 |
| 首页 | 收藏正常（与登录无关） | 同上 |

## 6. 交互优化记录

- LoadingState.vue：旋转动画，API 等待状态
- ErrorState.vue：红色警告 + 重试按钮
- SearchBar.vue：v-model 搜索 + 清空按钮
- TradeView：整合 loading → error → empty → 列表的完整状态链
- 发布/登录/注册按钮：提交中禁用防重复
- 收藏按钮：❤️/🤍 区分已收藏/未收藏

## 7. AI 协作记录

AI 帮助完成了 userStore 重写、LoginView/RegisterView、AppHeader 双态展示、PublishView 登录守卫、UserCenterView 适配、三个 UX 组件、TradeView 状态链改造等。

人工审查调整：Store 保持 Composition API 风格、字段命名统一为 username、密码校验改为前端遍历匹配（JSON Server 不支持复杂查询）、退出后跳转首页、保留向后兼容的 getter、删除 JWT/路由守卫/密码加密等超出范围代码。

## 8. 功能边界说明

本项目注册/登录仅用于前端实训和状态管理模拟，不是生产环境安全认证系统。暂未实现：密码加密、JWT、路由守卫、短信/邮箱验证、第三方登录、找回密码、后端 Session、服务端安全校验。

## 9. 完整功能走查记录

1. ✅ 启动 JSON Server + 前端
2. ✅ 注册新用户，db.json users 新增记录
3. ✅ 登录成功，导航栏显示用户名
4. ✅ 刷新页面，登录状态保持
5. ✅ 发布信息，发布人为当前用户名
6. ✅ 二手交易搜索实时过滤
7. ✅ 收藏同步到个人中心
8. ✅ 我的发布显示刚发布的信息
9. ✅ 退出登录，导航栏恢复
10. ✅ 个人中心显示"请先登录"
11. ✅ TypeScript 类型检查通过，Vite 构建成功

## 10. 遇到的问题与解决方法

**问题 1：userStore 重写导致多处引用报错。** 旧代码引用 userStore.username、userStore.avatar 等独立 ref。解决：新增 username/userAvatar/displayName computed 保持向后兼容。

**问题 2：UserCenterView 模板 div 不平衡导致构建失败。** 多次编辑后出现 41 开 vs 40 闭的不匹配。解决：grep -c 统计定位，修复重复行和未闭合标签。

**问题 3：注册后 JSON Server ID 格式变化。** JSON Server v1 使用随机字符串 ID 而非自增数字。确认这是正常行为，数据正确写入。

## 11. 今日反思

通过 Day6，我对用户状态有了更深理解：用户状态贯穿整个应用的"身份线索"——导航栏、发布页、个人中心都依赖它。Pinia 管理当前运行时状态，localStorage 负责状态恢复，JSON Server 提供持久化存储。Mock 认证与生产认证的边界也很清晰：本项目不需要密码加密、JWT、路由守卫，因为教学重点是状态管理而非权限控制。理解"当前阶段需要什么"和"不需要什么"，是实训中需要持续练习的判断力。
