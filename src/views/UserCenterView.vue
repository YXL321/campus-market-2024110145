<template>
  <main class="page">
    <!-- 页面头部 -->
    <div class="page-hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1>👤 个人中心</h1>
        <p>管理你的资料、收藏和发布信息</p>
      </div>
    </div>

    <!-- 未登录状态 -->
    <div v-if="!userStore.isLoggedIn" class="not-logged-in">
      <div class="auth-prompt">
        <span class="prompt-icon">🔒</span>
        <h2>请先登录</h2>
        <p>登录后可以查看个人资料、我的收藏和我的发布</p>
        <RouterLink to="/login" class="login-link">去登录</RouterLink>
        <RouterLink to="/register" class="register-link">注册新账号</RouterLink>
      </div>
    </div>

    <div v-else class="user-layout">
      <!-- ===== 左侧：用户卡片 ===== -->
      <div class="user-sidebar">
        <div class="user-card">
          <!-- 头像 -->
          <div class="avatar-section">
            <div class="avatar">{{ userStore.userAvatar }}</div>
            <h2>{{ userStore.displayName }}</h2>
            <p class="school">{{ userStore.userDescription }}</p>
          </div>

          <!-- 统计数据 -->
          <div class="stats-grid">
            <div class="stat-item">
              <span class="stat-num">{{ favoriteStore.count }}</span>
              <span class="stat-label">收藏</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">4.8</span>
              <span class="stat-label">信誉分</span>
            </div>
          </div>

          <!-- 编辑资料按钮 -->
          <button class="edit-btn" @click="showEdit = !showEdit">
            {{ showEdit ? '✅ 完成编辑' : '✏️ 编辑资料' }}
          </button>
        </div>

        <!-- 快捷入口 -->
        <div class="quick-links">
          <RouterLink to="/publish" class="quick-link">➕ 发布信息</RouterLink>
          <RouterLink to="/message" class="quick-link">💬 我的消息</RouterLink>
        </div>
      </div>

      <!-- ===== 右侧：内容区 ===== -->
      <div class="user-content">
        <!-- 编辑资料面板 -->
        <div v-if="showEdit" class="content-section">
          <h3>✏️ 编辑个人资料</h3>
          <div class="edit-form">
            <div class="edit-row">
              <label>昵称</label>
              <input v-model="editForm.name" type="text" placeholder="你的昵称" maxlength="20" />
            </div>
            <div class="edit-row">
              <label>学院</label>
              <input v-model="editForm.college" type="text" placeholder="学院名称" />
            </div>
            <div class="edit-row">
              <label>年级</label>
              <input v-model="editForm.grade" type="text" placeholder="如：2023级" />
            </div>
            <button class="save-profile-btn" @click="saveProfile">💾 保存资料</button>
            <p v-if="profileSaved" class="save-success">✅ 资料已更新</p>
          </div>
        </div>

        <!-- 我的收藏 -->
        <div class="content-section">
          <h3>
            ❤️ 我的收藏
            <span class="section-count">{{ favoriteStore.count }} 项</span>
          </h3>

          <div v-if="favoriteStore.count === 0" class="empty-hint">
            <span>还没有收藏任何内容</span>
            <p>去列表页逛逛，点击 🤍 按钮收藏感兴趣的信息吧~</p>
          </div>

          <div v-else class="fav-list">
            <div
              v-for="item in favoriteStore.items"
              :key="item.type + '-' + item.id"
              class="fav-item"
              @click="goToTypePage(item.type)"
            >
              <span class="fav-type-icon">{{ typeIcon(item.type) }}</span>
              <div class="fav-info">
                <span class="fav-title">{{ item.title }}</span>
                <span class="fav-meta">{{ typeLabel(item.type) }} · {{ item.addedAt }}</span>
              </div>
              <span class="fav-arrow">→</span>
              <button
                class="fav-remove-btn"
                @click.stop="favoriteStore.removeFavorite(item.type, item.id)"
                title="取消收藏"
              >
                ❌
              </button>
            </div>
          </div>
        </div>

        <!-- 我的发布（真实数据筛选） -->
        <div class="content-section">
          <h3>
            📦 我的发布
            <span class="section-count">{{ myPublishes.length }} 条</span>
          </h3>

          <div v-if="loadingPublishes" class="loading-hint">
            <span>⏳ 加载中...</span>
          </div>

          <div v-else-if="myPublishes.length === 0" class="empty-hint">
            <span>📭</span>
            <p>还没有发布过信息，快去发布第一条吧~</p>
          </div>

          <div v-else class="publish-list">
            <div
              v-for="pub in myPublishes"
              :key="pub._type + '-' + pub.id"
              class="publish-item"
              @click="goToTypePage(pub._type)"
            >
              <span class="pub-type-icon">{{ pub._icon }}</span>
              <div class="pub-info">
                <span class="pub-title">{{ pub.title }}</span>
                <span class="pub-meta">{{ pub._typeLabel }}</span>
              </div>
              <span class="pub-arrow">查看 →</span>
            </div>
          </div>
        </div>

        <!-- 账号信息 -->
        <div class="content-section">
          <h3>🔒 账号信息</h3>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">用户名</span>
              <span class="info-value">{{ userStore.currentUser?.username || '-' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">昵称</span>
              <span class="info-value">{{ userStore.displayName }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">学院</span>
              <span class="info-value">{{ userStore.currentUser?.college || '未设置' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">年级</span>
              <span class="info-value">{{ userStore.currentUser?.grade || '未设置' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">登录状态</span>
              <span class="info-value status-online">🟢 已登录</span>
            </div>
            <div class="info-item">
              <span class="info-label">收藏数量</span>
              <span class="info-value">{{ favoriteStore.count }} 项</span>
            </div>
          </div>
          <p class="info-hint">💡 当前为模拟用户状态，后续版本将支持真实登录与注册</p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useFavoriteStore, type FavoriteItem } from '@/stores/favorite'
import { getTrades } from '@/api/trade'
import { getLostFounds } from '@/api/lostFound'
import { getGroupBuys } from '@/api/groupBuy'
import { getErrands } from '@/api/errand'

const router = useRouter()
const userStore = useUserStore()
const favoriteStore = useFavoriteStore()

// ===== 编辑资料 =====
const showEdit = ref(false)
const profileSaved = ref(false)

const editForm = reactive({
  name: userStore.currentUser?.name || '',
  college: userStore.currentUser?.college || '',
  grade: userStore.currentUser?.grade || '',
})

function saveProfile() {
  userStore.updateProfile({
    name: editForm.name,
    college: editForm.college,
    grade: editForm.grade,
  })
  profileSaved.value = true
  setTimeout(() => {
    profileSaved.value = false
    showEdit.value = false
  }, 1500)
}

// ===== 我的发布（真实数据筛选） =====
interface MyPublish {
  _type: FavoriteItem['type']
  _icon: string
  _typeLabel: string
  id: number | string
  title: string
}

const myPublishes = ref<MyPublish[]>([])
const loadingPublishes = ref(false)

onMounted(async () => {
  loadingPublishes.value = true
  try {
    const [trades, lostFounds, groupBuys, errands] = await Promise.all([
      getTrades(),
      getLostFounds(),
      getGroupBuys(),
      getErrands(),
    ])

    const publisherName = userStore.displayName
    const results: MyPublish[] = []

    // 筛选二手交易
    trades
      .filter((t) => t.seller === publisherName)
      .forEach((t) =>
        results.push({
          _type: 'trade',
          _icon: '🛒',
          _typeLabel: '二手交易',
          id: t.id,
          title: t.title,
        }),
      )

    // 筛选拼单搭子
    groupBuys
      .filter((g) => g.publisher === publisherName)
      .forEach((g) =>
        results.push({
          _type: 'groupBuy',
          _icon: '🤝',
          _typeLabel: '拼单搭子',
          id: g.id,
          title: g.title,
        }),
      )

    // 筛选跑腿委托
    errands
      .filter((e) => e.publisher === publisherName)
      .forEach((e) =>
        results.push({
          _type: 'errand',
          _icon: '🏃',
          _typeLabel: '跑腿委托',
          id: e.id,
          title: e.title,
        }),
      )

    // 失物招领使用 contact 字段匹配（没有明确的 publisher）
    lostFounds
      .filter((l) => l.contact && l.contact.includes(publisherName))
      .forEach((l) =>
        results.push({
          _type: 'lostFound',
          _icon: '🔍',
          _typeLabel: '失物招领',
          id: l.id,
          title: l.title,
        }),
      )

    myPublishes.value = results
  } catch (err) {
    console.error('加载我的发布失败:', err)
  } finally {
    loadingPublishes.value = false
  }
})

// ===== 页面跳转 =====
function goToTypePage(type: FavoriteItem['type']) {
  const map: Record<string, string> = {
    trade: '/trade',
    lostFound: '/lost-found',
    groupBuy: '/group-buy',
    errand: '/errand',
  }
  router.push(map[type] || '/')
}

// ===== 工具函数 =====
function typeIcon(type: FavoriteItem['type']): string {
  const map: Record<string, string> = {
    trade: '🛒',
    lostFound: '🔍',
    groupBuy: '🤝',
    errand: '🏃',
  }
  return map[type] || '📦'
}

function typeLabel(type: FavoriteItem['type']): string {
  const map: Record<string, string> = {
    trade: '二手交易',
    lostFound: '失物招领',
    groupBuy: '拼单搭子',
    errand: '跑腿委托',
  }
  return map[type] || type
}
</script>

<style scoped>
.page { padding: 0; }

/* ===== Hero ===== */
.page-hero {
  position: relative;
  padding: 42px 36px;
  border-radius: 18px;
  margin-bottom: 28px;
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(66,133,244,0.07) 0%, rgba(167,139,250,0.05) 100%);
  border-radius: 18px;
}
.hero-content { position: relative; text-align: center; }
.hero-content h1 {
  font-size: 30px;
  margin-bottom: 6px;
  font-weight: 800;
  background: linear-gradient(135deg, #4285F4, #A78BFA);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-content p { color: #6B7280; font-size: 15px; }

/* ===== 未登录 ===== */
.not-logged-in {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 24px;
}
.auth-prompt {
  text-align: center;
  background: #fff;
  border: 1px solid #E5E7EB;
  border-radius: 16px;
  padding: 48px 40px;
  max-width: 420px;
}
.prompt-icon { font-size: 48px; display: block; margin-bottom: 16px; }
.auth-prompt h2 { font-size: 22px; margin-bottom: 8px; color: #1F2937; }
.auth-prompt p { color: #6B7280; font-size: 14px; margin-bottom: 24px; line-height: 1.6; }
.login-link {
  display: inline-block;
  padding: 12px 32px;
  border-radius: 12px;
  background: linear-gradient(135deg, #4285F4, #A78BFA);
  color: #fff;
  text-decoration: none;
  font-weight: 700;
  font-size: 15px;
  transition: all 0.2s;
  margin-right: 12px;
}
.login-link:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(66,133,244,0.35); }
.register-link {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 12px;
  border: 1px solid #E5E7EB;
  color: #374151;
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.2s;
}
.register-link:hover { border-color: #4285F4; color: #4285F4; }

/* ===== 布局 ===== */
.user-layout { display: flex; gap: 24px; align-items: flex-start; }

/* ===== 左侧卡片 ===== */
.user-sidebar { width: 280px; flex-shrink: 0; display: flex; flex-direction: column; gap: 16px; }
.user-card {
  background: #fff; border: 1px solid #E5E7EB; border-radius: 16px;
  padding: 28px 24px; text-align: center;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
}
.avatar-section { margin-bottom: 20px; }
.avatar {
  width: 80px; height: 80px; border-radius: 50%;
  background: linear-gradient(135deg, #4285F4, #A78BFA);
  display: flex; align-items: center; justify-content: center;
  font-size: 40px; margin: 0 auto 12px;
  color: #fff;
}
.avatar-section h2 { font-size: 20px; margin-bottom: 4px; color: #1F2937; }
.school { font-size: 13px; color: #6B7280; margin-bottom: 2px; }
.join-date { font-size: 12px; color: #9CA3AF; }

.stats-grid {
  display: flex; justify-content: space-around; padding: 16px 0;
  border-top: 1px solid #F3F4F6; border-bottom: 1px solid #F3F4F6; margin-bottom: 16px;
}
.stat-item { text-align: center; }
.stat-num { display: block; font-size: 22px; font-weight: 700; color: #4285F4; }
.stat-label { font-size: 12px; color: #9CA3AF; }

.edit-btn {
  width: 100%; padding: 10px; background: #F3F4F6; border: none; border-radius: 10px;
  font-size: 14px; cursor: pointer; transition: all 0.2s; font-weight: 600;
  color: #374151; font-family: inherit;
}
.edit-btn:hover { background: #E5E7EB; }

.quick-links { display: flex; gap: 10px; }
.quick-link {
  flex: 1; text-align: center; padding: 12px 8px; border-radius: 12px;
  background: #fff; border: 1px solid #E5E7EB; text-decoration: none;
  font-size: 13px; font-weight: 600; color: #374151; transition: all 0.2s;
}
.quick-link:hover { border-color: #4285F4; color: #4285F4; }

/* ===== 右侧内容 ===== */
.user-content { flex: 1; display: flex; flex-direction: column; gap: 20px; }

.content-section {
  background: #fff; border: 1px solid #E5E7EB; border-radius: 16px;
  padding: 24px 28px; box-shadow: 0 1px 3px rgba(0,0,0,0.03);
}
.content-section h3 {
  font-size: 17px; margin-bottom: 16px; color: #1F2937;
  display: flex; align-items: center; gap: 10px;
}
.section-count {
  font-size: 13px; font-weight: 400; color: #9CA3AF;
}
.section-desc {
  font-size: 13px; color: #6B7280; margin-bottom: 16px; line-height: 1.6;
}

/* ===== 编辑表单 ===== */
.edit-form { display: flex; flex-direction: column; gap: 14px; }
.edit-row { display: flex; align-items: center; gap: 12px; }
.edit-row label {
  width: 60px; font-size: 14px; font-weight: 600; color: #374151; flex-shrink: 0;
}
.edit-row input {
  flex: 1; padding: 9px 12px; border: 1px solid #D1D5DB; border-radius: 8px;
  font-size: 14px; background: #F9FAFB; transition: all 0.2s; font-family: inherit;
}
.edit-row input:focus {
  outline: none; border-color: #4285F4; background: #fff;
  box-shadow: 0 0 0 3px rgba(66,133,244,0.1);
}
.save-profile-btn {
  align-self: flex-start; padding: 10px 24px; border: none; border-radius: 10px;
  background: linear-gradient(135deg, #4285F4, #A78BFA); color: #fff;
  font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: inherit;
}
.save-profile-btn:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(66,133,244,0.3); }
.save-success { color: #059669; font-size: 14px; font-weight: 600; }

/* ===== 空状态 ===== */
.empty-hint {
  text-align: center; padding: 32px 16px; color: #9CA3AF;
}
.empty-hint span { font-size: 36px; display: block; margin-bottom: 12px; }
.empty-hint p { font-size: 13px; margin-top: 4px; }

/* ===== 收藏列表 ===== */
.fav-list { display: flex; flex-direction: column; gap: 8px; }
.fav-item {
  display: flex; align-items: center; gap: 12px; padding: 12px 16px;
  border: 1px solid #F3F4F6; border-radius: 10px; transition: all 0.2s;
  cursor: pointer;
}
.fav-item:hover { border-color: #4285F4; background: rgba(66,133,244,0.03); }
.fav-type-icon { font-size: 24px; flex-shrink: 0; }
.fav-info { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.fav-title {
  font-size: 14px; font-weight: 600; color: #1F2937;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.fav-meta { font-size: 12px; color: #9CA3AF; }
.fav-arrow { font-size: 16px; color: #9CA3AF; flex-shrink: 0; }
.fav-remove-btn {
  background: none; border: 1px solid transparent; border-radius: 8px;
  padding: 6px 10px; cursor: pointer; font-size: 14px; transition: all 0.2s;
}
.fav-remove-btn:hover { background: rgba(239,68,68,0.06); border-color: #FCA5A5; }

/* ===== 我的发布列表 ===== */
.publish-list { display: flex; flex-direction: column; gap: 8px; }
.publish-item {
  display: flex; align-items: center; gap: 12px; padding: 12px 16px;
  border: 1px solid #F3F4F6; border-radius: 10px; transition: all 0.2s;
  cursor: pointer;
}
.publish-item:hover { border-color: #4285F4; background: rgba(66,133,244,0.03); }
.pub-type-icon { font-size: 24px; flex-shrink: 0; }
.pub-info { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.pub-title {
  font-size: 14px; font-weight: 600; color: #1F2937;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.pub-meta { font-size: 12px; color: #9CA3AF; }
.pub-arrow { font-size: 13px; color: #4285F4; font-weight: 500; flex-shrink: 0; }
.loading-hint {
  text-align: center; padding: 24px; color: #9CA3AF; font-size: 14px;
}

/* ===== 账号信息 ===== */
.info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.info-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 14px; background: #F9FAFB; border-radius: 8px;
}
.info-label { font-size: 13px; color: #6B7280; font-weight: 500; }
.info-value { font-size: 14px; color: #1F2937; font-weight: 600; }
.status-online { color: #059669 !important; }
.info-hint { margin-top: 16px; font-size: 12px; color: #9CA3AF; text-align: center; }
</style>
