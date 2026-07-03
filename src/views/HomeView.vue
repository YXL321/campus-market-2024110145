<template>
  <main class="page">
    <!-- Hero 横幅区域 -->
    <section class="hero">
      <div class="hero-glow"></div>
      <div class="hero-content">
        <h1 class="hero-title">🏪 校园轻集市</h1>
        <p class="hero-desc">轻量、可信、面向校园生活的交易平台</p>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-icon">📦</span>
            <span class="stat-num">3,420</span>
            <span class="stat-label">在售</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-icon">👥</span>
            <span class="stat-num">1,256</span>
            <span class="stat-label">用户</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-icon">🤝</span>
            <span class="stat-num">38</span>
            <span class="stat-label">今日成交</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 业务分类四大卡片 -->
    <section class="categories">
      <div class="section-header">
        <h2>📋 业务分类</h2>
        <p>选择你需要的服务，开启校园便捷生活</p>
      </div>
      <div class="category-grid">
        <RouterLink to="/trade" class="category-card card-trade">
          <span class="cat-icon">🛒</span>
          <span class="cat-name">二手交易</span>
          <span class="cat-desc">课本、数码、生活用品</span>
        </RouterLink>
        <RouterLink to="/lost-found" class="category-card card-lost">
          <span class="cat-icon">🔍</span>
          <span class="cat-name">失物招领</span>
          <span class="cat-desc">寻物启事与失物归还</span>
        </RouterLink>
        <RouterLink to="/group-buy" class="category-card card-group">
          <span class="cat-icon">🤝</span>
          <span class="cat-name">拼单搭子</span>
          <span class="cat-desc">拼单、组队、找搭子</span>
        </RouterLink>
        <RouterLink to="/errand" class="category-card card-errand">
          <span class="cat-icon">🏃</span>
          <span class="cat-name">跑腿委托</span>
          <span class="cat-desc">代取快递、代办事务</span>
        </RouterLink>
      </div>
    </section>

    <!-- 最新发布 — 真实数据 -->
    <section class="latest">
      <div class="section-header">
        <h2>🔥 最新发布</h2>
        <p>看看校园里大家都在发布什么</p>
      </div>

      <EmptyState
        v-if="latestItems.length === 0"
        icon="📭"
        title="暂无最新发布"
        description="还没有人发布信息，快去发布第一条吧~"
      />

      <div v-else class="item-grid">
        <ItemCard
          v-for="item in latestItems"
          :key="item._type + '-' + item.id"
          :title="item.title"
          :description="item.description || ''"
          :tag="item._tag"
          :status="item.status"
          @click="openDetail(item)"
        >
          <template #info>
            <span v-if="item._type === 'trade'">📍 {{ (item as any).location }}</span>
            <span v-if="item._type === 'lostFound'">📍 {{ (item as any).location }}</span>
            <span v-if="item._type === 'groupBuy'">📍 {{ (item as any).location }}</span>
            <span v-if="item._type === 'errand'">📍 {{ (item as any).pickupLocation }} → {{ (item as any).deliveryLocation }}</span>
            <span v-if="item._type === 'trade'">👤 {{ (item as any).seller }}</span>
            <span v-if="item._type === 'groupBuy'">👥 {{ (item as any).currentCount }}/{{ (item as any).targetCount }}人</span>
            <span v-if="item._type === 'errand'">💰 ¥{{ (item as any).reward }}</span>
          </template>
          <template #footer>
            <div class="item-footer-row">
              <span v-if="item._type === 'trade'" class="item-price price-trade">¥{{ (item as any).price }}</span>
              <span v-if="item._type === 'lostFound' && (item as any).reward > 0" class="item-price price-lost">💰 ¥{{ (item as any).reward }}</span>
              <span v-if="item._type === 'groupBuy' && (item as any).price > 0" class="item-price price-group">¥{{ (item as any).price }}/人</span>
              <span v-if="item._type === 'errand'" class="item-price price-errand">酬劳 ¥{{ (item as any).reward }}</span>
              <button
                class="fav-btn"
                :class="{ favorited: favoriteStore.isFavorite(item._type as any, item.id) }"
                @click.stop="favoriteStore.toggleFavorite(item._type as any, item.id, item.title)"
                :title="favoriteStore.isFavorite(item._type as any, item.id) ? '取消收藏' : '添加收藏'"
              >
                {{ favoriteStore.isFavorite(item._type as any, item.id) ? '❤️' : '🤍' }}
              </button>
            </div>
          </template>
        </ItemCard>
      </div>
    </section>

    <!-- 详情弹窗 -->
    <DetailModal
      :visible="modalVisible"
      :title="selectedItem?.title || ''"
      :description="selectedItem?.description || ''"
      :icon="detailIcon"
      :status="selectedItem?.status"
      @close="modalVisible = false"
    >
      <template #subtitle>
        <p class="modal-subtitle">{{ detailSubtitle }}</p>
      </template>
      <template #meta>
        <div v-for="m in detailMeta" :key="m.label" class="meta-item">
          <span class="meta-label">{{ m.label }}</span>
          <span class="meta-value" :class="m.highlight ? 'price-highlight' : ''">{{ m.value }}</span>
        </div>
      </template>
      <template #actions>
        <button class="btn-secondary" @click="modalVisible = false">关闭</button>
        <button class="btn-primary" @click="goToList">📋 查看更多</button>
      </template>
    </DetailModal>
  </main>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getTrades, type Trade } from '@/api/trade'
import { getLostFounds, type LostFound } from '@/api/lostFound'
import { getGroupBuys, type GroupBuy } from '@/api/groupBuy'
import { getErrands, type Errand } from '@/api/errand'
import { useFavoriteStore } from '@/stores/favorite'
import { useUserStore } from '@/stores/user'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import DetailModal from '@/components/DetailModal.vue'

const router = useRouter()
const favoriteStore = useFavoriteStore()
const userStore = useUserStore()

// ===== 带类型标记的统一数据项 =====
type LatestItem = (Trade | LostFound | GroupBuy | Errand) & {
  _type: 'trade' | 'lostFound' | 'groupBuy' | 'errand'
  _tag: string
}

const latestItems = ref<LatestItem[]>([])

// ===== 弹窗 =====
const modalVisible = ref(false)
const selectedItem = ref<LatestItem | null>(null)

onMounted(async () => {
  try {
    const [trades, lostFounds, groupBuys, errands] = await Promise.all([
      getTrades(),
      getLostFounds(),
      getGroupBuys(),
      getErrands(),
    ])

    // 给每项打上类型标记
    const tagged: LatestItem[] = [
      ...trades.slice(0, 3).map((t) => ({
        ...t,
        _type: 'trade' as const,
        _tag: t.category || '二手',
      })),
      ...lostFounds.slice(0, 2).map((l) => ({
        ...l,
        _type: 'lostFound' as const,
        _tag: l.type === 'lost' ? '🔴 寻物' : '🟢 招领',
      })),
      ...groupBuys.slice(0, 2).map((g) => ({
        ...g,
        _type: 'groupBuy' as const,
        _tag: g.type || '拼单',
      })),
      ...errands.slice(0, 2).map((e) => ({
        ...e,
        _type: 'errand' as const,
        _tag: e.taskType || '跑腿',
      })),
    ]

    // 简单混合展示
    latestItems.value = tagged.slice(0, 9)
  } catch (err) {
    console.error('首页数据加载失败:', err)
  }
})

// ===== 打开详情 =====
function openDetail(item: LatestItem) {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  selectedItem.value = item
  modalVisible.value = true
}

// ===== 详情弹窗内容 =====
const detailIcon = computed(() => {
  if (!selectedItem.value) return '📦'
  const map: Record<string, string> = {
    trade: '🛒',
    lostFound: '🔍',
    groupBuy: '🤝',
    errand: '🏃',
  }
  return map[selectedItem.value._type] || '📦'
})

const detailSubtitle = computed(() => {
  if (!selectedItem.value) return ''
  return selectedItem.value._tag
})

const detailMeta = computed(() => {
  if (!selectedItem.value) return []
  const item = selectedItem.value as Record<string, unknown>
  switch (item._type) {
    case 'trade':
      return [
        { label: '价格', value: `¥${item.price}`, highlight: true },
        { label: '成色', value: item.condition || '-' },
        { label: '卖家', value: item.seller || '-' },
        { label: '地点', value: item.location || '-' },
        { label: '发布时间', value: item.publishTime || '-' },
      ]
    case 'lostFound':
      return [
        { label: '类型', value: item.type === 'lost' ? '寻物启事' : '失物招领' },
        { label: '物品', value: item.itemName || '-' },
        { label: '地点', value: item.location || '-' },
        { label: '时间', value: item.time || '-' },
        { label: '联系方式', value: item.contact || '-' },
        { label: '酬谢', value: item.reward > 0 ? `¥${item.reward}` : '无', highlight: item.reward > 0 },
      ]
    case 'groupBuy':
      return [
        { label: '类型', value: item.type || '-' },
        { label: '人数', value: `${item.currentCount || 0}/${item.targetCount || 0}人` },
        { label: '费用', value: item.price > 0 ? `¥${item.price}/人` : '免费', highlight: item.price > 0 },
        { label: '地点', value: item.location || '-' },
        { label: '截止', value: item.deadline || '-' },
      ]
    case 'errand':
      return [
        { label: '任务', value: item.taskType || '-' },
        { label: '酬劳', value: `¥${item.reward}`, highlight: true },
        { label: '路线', value: `${item.pickupLocation || '-'} → ${item.deliveryLocation || '-'}` },
        { label: '截止', value: item.deadline || '-' },
        { label: '紧急', value: item.urgency || 'normal' },
      ]
    default:
      return []
  }
})

// ===== 跳转到列表页 =====
function goToList() {
  if (!selectedItem.value) return
  const map: Record<string, string> = {
    trade: '/trade',
    lostFound: '/lost-found',
    groupBuy: '/group-buy',
    errand: '/errand',
  }
  router.push(map[selectedItem.value._type] || '/')
}
</script>

<style scoped>
.page { padding: 0; }

/* ========== 区域标题 ========== */
.section-header {
  text-align: center;
  margin-bottom: 28px;
}
.section-header h2 {
  font-size: 22px;
  color: #1F2937;
  margin-bottom: 6px;
  font-weight: 700;
}
.section-header p {
  font-size: 14px;
  color: #9CA3AF;
  margin: 0;
}

/* ========== Hero 横幅 ========== */
.hero {
  position: relative;
  background: linear-gradient(135deg, rgba(66,133,244,0.06) 0%, rgba(167,139,250,0.08) 50%, rgba(251,146,60,0.04) 100%);
  border-radius: 20px;
  padding: 52px 40px;
  margin-bottom: 44px;
  overflow: hidden;
  box-shadow: 0 2px 24px rgba(66, 133, 244, 0.06);
}
.hero-glow {
  position: absolute;
  top: -60%;
  right: -20%;
  width: 60%;
  height: 200%;
  background: radial-gradient(ellipse, rgba(66,133,244,0.06) 0%, transparent 70%);
  pointer-events: none;
}
.hero-content { position: relative; text-align: center; }
.hero-title {
  font-size: 38px;
  font-weight: 800;
  margin-bottom: 10px;
  background: linear-gradient(135deg, #4285F4 0%, #A78BFA 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.5px;
}
.hero-desc {
  font-size: 17px;
  color: #6B7280;
  margin-bottom: 28px;
  font-weight: 400;
}
.hero-stats {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 36px;
}
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.stat-icon { font-size: 22px; margin-bottom: 2px; }
.stat-num {
  font-size: 26px;
  font-weight: 700;
  color: #4285F4;
  line-height: 1;
}
.stat-label {
  font-size: 13px;
  color: #9CA3AF;
  font-weight: 500;
}
.stat-divider {
  width: 1px;
  height: 40px;
  background: rgba(229, 231, 235, 0.6);
}

/* ========== 业务分类卡片 ========== */
.categories { margin-bottom: 48px; }
.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.category-card {
  background: #FFFFFF;
  border: 1px solid #F3F4F6;
  border-radius: 16px;
  padding: 36px 20px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}
.category-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(66, 133, 244, 0.1);
  border-color: #E5E7EB;
}
.cat-icon { font-size: 48px; margin-bottom: 4px; }
.cat-name {
  font-size: 17px;
  font-weight: 700;
  color: #1F2937;
}
.cat-desc {
  font-size: 13px;
  color: #9CA3AF;
  line-height: 1.4;
}

/* ========== 最新发布网格 ========== */
.latest { margin-bottom: 24px; }
.item-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

/* 卡片内 footer */
.item-footer-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.item-price {
  font-size: 22px;
  font-weight: 700;
}
.price-trade { color: #FB923C; }
.price-lost { color: #F59E0B; }
.price-group { color: #4285F4; }
.price-errand { color: #A78BFA; }

/* 收藏按钮 */
.fav-btn {
  background: none;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  padding: 4px 8px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
  line-height: 1;
}
.fav-btn:hover {
  border-color: #F87171;
  background: rgba(248,113,113,0.06);
  transform: scale(1.15);
}
.fav-btn.favorited {
  border-color: #F87171;
  background: rgba(248,113,113,0.08);
}

/* ===== 弹窗 ===== */
.modal-subtitle {
  text-align: center;
  color: #4285F4;
  font-size: 13px;
  font-weight: 600;
  margin: 4px 0 0;
}
.meta-item { display: flex; flex-direction: column; gap: 2px; }
.meta-label {
  font-size: 11px;
  color: #9CA3AF;
  font-weight: 600;
  letter-spacing: 0.3px;
}
.meta-value {
  font-size: 14px;
  color: #1F2937;
  font-weight: 600;
}
.price-highlight {
  color: #FB923C;
  font-size: 18px;
}

.btn-primary {
  padding: 10px 24px; border-radius: 10px; border: none;
  background: linear-gradient(135deg, #4285F4, #A78BFA);
  color: #fff; font-size: 14px; font-weight: 600; cursor: pointer;
  transition: all 0.25s; box-shadow: 0 2px 10px rgba(66,133,244,0.2);
  font-family: inherit;
}
.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(66,133,244,0.3); }
.btn-secondary {
  padding: 10px 24px; border-radius: 10px; border: 1px solid #E5E7EB;
  background: #FFFFFF; color: #4B5563; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: all 0.2s; font-family: inherit;
}
.btn-secondary:hover { background: #F3F4F6; }
</style>
