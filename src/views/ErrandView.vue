<template>
  <main class="page">
    <!-- 页面头部 -->
    <div class="page-hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1>🏃 跑腿委托</h1>
        <p>代取快递、代买物品、代办事务 —— 闲时接单赚杯奶茶钱</p>
      </div>
    </div>

    <!-- 列表 -->
    <EmptyState v-if="errands.length === 0" icon="🏃" title="暂无委托" description="还没有跑腿委托，快来发布第一条吧~" />

    <div v-else class="errand-grid">
      <ItemCard
        v-for="item in errands"
        :key="item.id"
        :title="item.title"
        :description="item.description"
        :tag="item.taskType"
        :status="item.status"
        @click="openDetail(item)"
      >
        <template #header>
          <span class="card-tag">{{ item.taskType }}</span>
          <span class="urgency-badge" :class="'urgency-' + item.urgency">
            {{ item.urgency === 'urgent' ? '🔥 急' : item.urgency === 'normal' ? '🕐 正常' : '⏳ 不急' }}
          </span>
        </template>
        <template #info>
          <span>📍 {{ item.pickupLocation }} → {{ item.deliveryLocation }}</span>
          <span>🕐 {{ item.deadline }}</span>
        </template>
        <template #footer>
          <div class="errand-footer-row">
            <span class="reward">💰 酬劳 ¥{{ item.reward }}</span>
            <div class="footer-actions">
              <button
                class="fav-btn"
                :class="{ favorited: favoriteStore.isFavorite('errand', item.id) }"
                @click.stop="favoriteStore.toggleFavorite('errand', item.id, item.title)"
                :title="favoriteStore.isFavorite('errand', item.id) ? '取消收藏' : '添加收藏'"
              >
                {{ favoriteStore.isFavorite('errand', item.id) ? '❤️' : '🤍' }}
              </button>
              <span class="publisher">👤 {{ item.publisher }}</span>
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
      :icon="taskIcon(selectedItem?.taskType || '')"
      :status="selectedItem?.status"
      @close="modalVisible = false"
    >
      <template #subtitle>
        <p class="modal-subtitle">{{ selectedItem?.taskType }} · {{ urgencyLabel(selectedItem?.urgency || 'normal') }}</p>
      </template>
      <template #meta>
        <div class="meta-item">
          <span class="meta-label">任务类型</span>
          <span class="meta-value">{{ selectedItem?.taskType }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">取件地点</span>
          <span class="meta-value">{{ selectedItem?.pickupLocation }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">送达地点</span>
          <span class="meta-value">{{ selectedItem?.deliveryLocation }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">截止时间</span>
          <span class="meta-value">{{ selectedItem?.deadline }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">发布人</span>
          <span class="meta-value">{{ selectedItem?.publisher }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">酬劳</span>
          <span class="meta-value reward-highlight">💰 ¥{{ selectedItem?.reward }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">紧急程度</span>
          <span class="meta-value urgency-text" :class="'urg-' + selectedItem?.urgency">
            {{ urgencyLabel(selectedItem?.urgency || 'normal') }}
          </span>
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
        <button class="btn-primary">🤝 我要接单</button>
      </template>
    </DetailModal>
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getErrands, type Errand } from '@/api/errand'
import { useFavoriteStore } from '@/stores/favorite'
import { useUserStore } from '@/stores/user'
import ItemCard from '@/components/ItemCard.vue'

const favoriteStore = useFavoriteStore()
const userStore = useUserStore()
const router = useRouter()
import EmptyState from '@/components/EmptyState.vue'
import DetailModal from '@/components/DetailModal.vue'

const errands = ref<Errand[]>([])
const modalVisible = ref(false)
const selectedItem = ref<Errand | null>(null)

onMounted(async () => {
  errands.value = await getErrands()
})

function openDetail(item: Errand) {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  selectedItem.value = item
  modalVisible.value = true
}

function taskIcon(t: string): string {
  const map: Record<string, string> = {
    '代取快递': '📦',
    '代买': '🛒',
    '代办': '📋',
    '代还': '📚',
  }
  return map[t] || '🏃'
}

function urgencyLabel(u: string): string {
  const map: Record<string, string> = {
    urgent: '🔥 紧急',
    normal: '🕐 正常',
    low: '⏳ 不急',
  }
  return map[u] || u
}

function statusLabel(s: string): string {
  const map: Record<string, string> = {
    open: '待接单',
    assigned: '已接单',
    done: '已完成',
  }
  return map[s] || s
}
</script>

<style scoped>
.page { padding: 0; }

.page-hero {
  position: relative; padding: 42px 36px; border-radius: 18px; margin-bottom: 28px; overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(167,139,250,0.07) 0%, rgba(139,92,246,0.04) 100%);
  border-radius: 18px;
}
.hero-content { position: relative; text-align: center; }
.hero-content h1 {
  font-size: 30px; margin-bottom: 6px; font-weight: 800;
  background: linear-gradient(135deg, #A78BFA, #8B5CF6);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.hero-content p { color: #6B7280; font-size: 15px; }

.errand-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }

.card-tag {
  font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 6px;
  background: rgba(167,139,250,0.1); color: #A78BFA; letter-spacing: 0.3px;
}
.urgency-badge { font-size: 11px; padding: 3px 10px; border-radius: 6px; font-weight: 600; }
.urgency-urgent { background: rgba(239,68,68,0.08); color: #EF4444; }
.urgency-normal { background: rgba(251,146,60,0.08); color: #FB923C; }
.urgency-low { background: #F3F4F6; color: #9CA3AF; }

.errand-footer-row { display: flex; justify-content: space-between; align-items: center; }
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
.reward { font-size: 18px; font-weight: 700; color: #FB923C; }
.publisher { font-size: 13px; color: #6B7280; }

.modal-subtitle { text-align: center; color: #A78BFA; font-size: 13px; font-weight: 600; margin: 4px 0 0; }

.meta-item { display: flex; flex-direction: column; gap: 2px; }
.meta-label { font-size: 11px; color: #9CA3AF; font-weight: 600; letter-spacing: 0.3px; }
.meta-value { font-size: 14px; color: #1F2937; font-weight: 600; }
.reward-highlight { color: #FB923C; font-size: 16px; }

.urgency-text { font-weight: 700; }
.urg-urgent { color: #EF4444; }
.urg-normal { color: #FB923C; }
.urg-low { color: #9CA3AF; }

.status-badge { display: inline-block; padding: 2px 10px; border-radius: 6px; font-size: 13px; font-weight: 600; }
.badge-open { background: rgba(52,211,153,0.1); color: #34D399; }
.badge-assigned { background: rgba(251,146,60,0.1); color: #FB923C; }
.badge-done { background: rgba(66,133,244,0.08); color: #4285F4; }

.btn-primary { padding: 10px 24px; border-radius: 10px; border: none; background: linear-gradient(135deg, #A78BFA, #8B5CF6); color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.25s; box-shadow: 0 2px 10px rgba(167,139,250,0.2); }
.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(167,139,250,0.3); }
.btn-secondary { padding: 10px 24px; border-radius: 10px; border: 1px solid #E5E7EB; background: #FFFFFF; color: #4B5563; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-secondary:hover { background: #F3F4F6; }
</style>
