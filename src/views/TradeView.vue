<template>
  <main class="page">
    <!-- 页面头部 -->
    <div class="page-hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1>🛒 二手交易</h1>
        <p>课本、数码、生活用品 —— 让闲置流转起来</p>
      </div>
    </div>

    <!-- 搜索栏 -->
    <SearchBar v-model="keyword" placeholder="搜索商品标题、分类、地点或描述" />

    <!-- 加载状态 -->
    <LoadingState v-if="loading" text="正在加载二手交易信息..." />

    <!-- 错误状态 -->
    <ErrorState
      v-else-if="error"
      message="二手交易数据加载失败，请检查 Mock 服务是否正常运行"
      show-retry
      @retry="loadTrades"
    />

    <!-- 空状态 -->
    <EmptyState
      v-else-if="trades.length > 0 && filteredTrades.length === 0"
      icon="🔍"
      title="未找到匹配商品"
      :description="`没有找到包含「${keyword}」的二手商品`"
    />
    <EmptyState
      v-else-if="trades.length === 0"
      icon="🛒"
      title="暂无商品"
      description="还没有人发布二手商品，快来发布第一条吧~"
    />

    <!-- 列表 -->
    <div v-else class="trade-grid">
      <ItemCard
        v-for="item in filteredTrades"
        :key="item.id"
        :title="item.title"
        :description="item.description"
        :tag="item.category"
        :status="item.status"
        @click="openDetail(item)"
      >
        <template #info>
          <span>📍 {{ item.location }}</span>
          <span>👤 {{ item.seller }}</span>
          <span>🕐 {{ item.publishTime }}</span>
        </template>
        <template #footer>
          <div class="trade-price-row">
            <span class="price">¥{{ item.price }}</span>
            <div class="footer-actions">
              <button
                class="fav-btn"
                :class="{ favorited: favoriteStore.isFavorite('trade', item.id) }"
                @click.stop="favoriteStore.toggleFavorite('trade', item.id, item.title)"
                :title="favoriteStore.isFavorite('trade', item.id) ? '取消收藏' : '添加收藏'"
              >
                {{ favoriteStore.isFavorite('trade', item.id) ? '❤️' : '🤍' }}
              </button>
              <span class="condition">{{ item.condition }}</span>
            </div>
          </div>
        </template>
      </ItemCard>
    </div>

    <!-- 详情弹窗 -->
    <DetailModal
      :visible="modalVisible"
      :title="selectedItem?.title || ''"
      :description="selectedItem?.description || ''"
      :icon="categoryIcon(selectedItem?.category || '')"
      :status="selectedItem?.status"
      @close="modalVisible = false"
    >
      <template #subtitle>
        <p class="modal-subtitle">{{ selectedItem?.category }}</p>
      </template>
      <template #meta>
        <div class="meta-item">
          <span class="meta-label">价格</span>
          <span class="meta-value price-highlight">¥{{ selectedItem?.price }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">成色</span>
          <span class="meta-value">{{ selectedItem?.condition }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">卖家</span>
          <span class="meta-value">{{ selectedItem?.seller }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">地点</span>
          <span class="meta-value">{{ selectedItem?.location }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">发布时间</span>
          <span class="meta-value">{{ selectedItem?.publishTime }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">状态</span>
          <span class="meta-value status-badge" :class="'badge-' + selectedItem?.status">
            {{ statusLabel(selectedItem?.status || '') }}
          </span>
        </div>
      </template>
      <template #actions>
        <button class="btn-secondary" @click="modalVisible = false">关闭</button>
        <button class="btn-primary">💬 联系卖家</button>
      </template>
    </DetailModal>
  </main>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getTrades, type Trade } from '@/api/trade'
import { useFavoriteStore } from '@/stores/favorite'
import { useUserStore } from '@/stores/user'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import LoadingState from '@/components/LoadingState.vue'
import ErrorState from '@/components/ErrorState.vue'
import SearchBar from '@/components/SearchBar.vue'
import DetailModal from '@/components/DetailModal.vue'

const favoriteStore = useFavoriteStore()
const userStore = useUserStore()
const router = useRouter()
const trades = ref<Trade[]>([])
const loading = ref(false)
const error = ref(false)
const keyword = ref('')

const filteredTrades = computed(() => {
  const q = keyword.value.trim()
  if (!q) return trades.value
  return trades.value.filter(
    (item) =>
      item.title.includes(q) ||
      item.category.includes(q) ||
      item.location.includes(q) ||
      item.description.includes(q),
  )
})

async function loadTrades() {
  loading.value = true
  error.value = false
  try {
    trades.value = await getTrades()
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadTrades()
})
const modalVisible = ref(false)
const selectedItem = ref<Trade | null>(null)

function openDetail(item: Trade) {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  selectedItem.value = item
  modalVisible.value = true
}

function categoryIcon(cat: string): string {
  const map: Record<string, string> = {
    '教材教辅': '📚',
    '数码电子': '💻',
    '生活用品': '🏠',
    '出行工具': '🚲',
  }
  return map[cat] || '📦'
}

function statusLabel(s: string): string {
  const map: Record<string, string> = {
    open: '在售',
    closed: '已下架',
    done: '已售出',
  }
  return map[s] || s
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

/* ===== 筛选栏 ===== */
.filter-bar { margin-bottom: 24px; }
.search-box {
  display: flex; align-items: center; gap: 10px;
  background: #FFFFFF;
  border: 1px solid #F3F4F6;
  border-radius: 12px;
  padding: 12px 18px; margin-bottom: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
  transition: border-color 0.2s;
}
.search-box:focus-within { border-color: #4285F4; }
.search-box input { border: none; outline: none; flex: 1; font-size: 14px; }
.search-icon { font-size: 16px; }

.filter-tags { display: flex; gap: 8px; flex-wrap: wrap; }
.tag {
  padding: 7px 16px; border-radius: 20px; font-size: 13px;
  background: #FFFFFF; border: 1px solid #F3F4F6;
  cursor: pointer; transition: all 0.25s;
}
.tag:hover { border-color: #4285F4; color: #4285F4; }
.tag.active {
  background: #4285F4; color: #fff; border-color: #4285F4;
  box-shadow: 0 2px 8px rgba(66,133,244,0.25);
}

/* ===== 网格 ===== */
.trade-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }

.trade-price-row { display: flex; justify-content: space-between; align-items: center; }
.price { font-size: 22px; font-weight: 700; color: #FB923C; }
.footer-actions { display: flex; align-items: center; gap: 10px; }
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
.condition {
  font-size: 12px; color: #34D399; background: rgba(52,211,153,0.1);
  padding: 3px 10px; border-radius: 6px; font-weight: 600;
}

/* ===== 弹窗 ===== */
.modal-subtitle { text-align: center; color: #4285F4; font-size: 13px; font-weight: 600; margin: 4px 0 0; }

.meta-item { display: flex; flex-direction: column; gap: 2px; }
.meta-label { font-size: 11px; color: #9CA3AF; font-weight: 600; letter-spacing: 0.3px; }
.meta-value { font-size: 14px; color: #1F2937; font-weight: 600; }
.price-highlight { color: #FB923C; font-size: 18px; }

.status-badge { display: inline-block; padding: 2px 10px; border-radius: 6px; font-size: 13px; font-weight: 600; }
.badge-open { background: rgba(52,211,153,0.1); color: #34D399; }
.badge-closed { background: #F3F4F6; color: #9CA3AF; }
.badge-done { background: rgba(66,133,244,0.08); color: #4285F4; }

.btn-primary {
  padding: 10px 24px; border-radius: 10px; border: none;
  background: linear-gradient(135deg, #4285F4, #A78BFA);
  color: #fff; font-size: 14px; font-weight: 600; cursor: pointer;
  transition: all 0.25s; box-shadow: 0 2px 10px rgba(66,133,244,0.2);
}
.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(66,133,244,0.3); }
.btn-secondary { padding: 10px 24px; border-radius: 10px; border: 1px solid #E5E7EB; background: #FFFFFF; color: #4B5563; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-secondary:hover { background: #F3F4F6; }
</style>
