<template>
  <main class="page">
    <!-- 页面头部 -->
    <div class="page-hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1>🔍 失物招领</h1>
        <p>丢东西别慌，捡到了也别愁 —— 让失物早日回家</p>
      </div>
    </div>

    <!-- Tab 切换 -->
    <div class="tabs">
      <span class="tab active">🔴 寻物启事</span>
      <span class="tab">🟢 失物招领</span>
    </div>

    <!-- 列表 -->
    <EmptyState v-if="lostFounds.length === 0" icon="🔍" title="暂无信息" description="还没有失物招领信息，有需要就发布吧~" />

    <div v-else class="lost-grid">
      <ItemCard
        v-for="item in lostFounds"
        :key="item.id"
        :title="item.title"
        :description="item.description"
        :tag="item.type === 'lost' ? '🔴 寻物' : '🟢 招领'"
        :status="item.status"
        @click="openDetail(item)"
      >
        <template #info>
          <span>📍 {{ item.location }}</span>
          <span>🕐 {{ item.time }}</span>
        </template>
        <template #footer>
          <div class="lost-footer-row">
            <span>📞 {{ item.contact }}</span>
            <div class="footer-actions">
              <button
                class="fav-btn"
                :class="{ favorited: favoriteStore.isFavorite('lostFound', item.id) }"
                @click.stop="favoriteStore.toggleFavorite('lostFound', item.id, item.title)"
                :title="favoriteStore.isFavorite('lostFound', item.id) ? '取消收藏' : '添加收藏'"
              >
                {{ favoriteStore.isFavorite('lostFound', item.id) ? '❤️' : '🤍' }}
              </button>
              <span class="reward" v-if="item.reward > 0">💰 酬谢{{ item.reward }}元</span>
              <span class="no-reward" v-else>无酬谢</span>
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
      :icon="selectedItem?.type === 'lost' ? '😰' : '😊'"
      :status="selectedItem?.status"
      @close="modalVisible = false"
    >
      <template #subtitle>
        <p class="modal-subtitle" :class="selectedItem?.type === 'lost' ? 'type-lost' : 'type-found'">
          {{ selectedItem?.type === 'lost' ? '🔴 寻物启事' : '🟢 失物招领' }}
        </p>
      </template>
      <template #meta>
        <div class="meta-item">
          <span class="meta-label">物品名称</span>
          <span class="meta-value">{{ selectedItem?.itemName }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">地点</span>
          <span class="meta-value">{{ selectedItem?.location }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">时间</span>
          <span class="meta-value">{{ selectedItem?.time }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">联系人</span>
          <span class="meta-value">{{ selectedItem?.contact }}</span>
        </div>
        <div class="meta-item" v-if="selectedItem?.reward && selectedItem.reward > 0">
          <span class="meta-label">酬谢金额</span>
          <span class="meta-value reward-highlight">💰 {{ selectedItem?.reward }} 元</span>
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
        <button class="btn-primary">📞 联系TA</button>
      </template>
    </DetailModal>
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getLostFounds, type LostFound } from '@/api/lostFound'
import { useFavoriteStore } from '@/stores/favorite'
import { useUserStore } from '@/stores/user'
import ItemCard from '@/components/ItemCard.vue'

const favoriteStore = useFavoriteStore()
const userStore = useUserStore()
const router = useRouter()
import EmptyState from '@/components/EmptyState.vue'
import DetailModal from '@/components/DetailModal.vue'

const lostFounds = ref<LostFound[]>([])
const modalVisible = ref(false)
const selectedItem = ref<LostFound | null>(null)

onMounted(async () => {
  lostFounds.value = await getLostFounds()
})

function openDetail(item: LostFound) {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  selectedItem.value = item
  modalVisible.value = true
}

function statusLabel(s: string): string {
  const map: Record<string, string> = {
    open: '进行中',
    closed: '已解决',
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
  background: linear-gradient(135deg, rgba(251,146,60,0.07) 0%, rgba(239,68,68,0.04) 100%);
  border-radius: 18px;
}
.hero-content { position: relative; text-align: center; }
.hero-content h1 {
  font-size: 30px; margin-bottom: 6px; font-weight: 800;
  background: linear-gradient(135deg, #FB923C, #F97316);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.hero-content p { color: #6B7280; font-size: 15px; }

.tabs {
  display: flex; gap: 0; margin-bottom: 24px; border-radius: 12px; overflow: hidden;
  border: 1px solid #F3F4F6; background: #FFFFFF;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
}
.tab {
  flex: 1; text-align: center; padding: 14px; font-size: 15px; font-weight: 600;
  background: #FFFFFF; cursor: pointer; transition: all 0.25s;
}
.tab:hover { background: #FFF7ED; }
.tab.active { background: linear-gradient(135deg, #FB923C, #F97316); color: #fff; }

.lost-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }

.lost-footer-row { display: flex; justify-content: space-between; font-size: 13px; color: #4B5563; align-items: center; }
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
.reward { color: #FB923C; font-weight: 600; }
.no-reward { color: #9CA3AF; font-size: 12px; }

.modal-subtitle { text-align: center; font-size: 13px; font-weight: 600; margin: 4px 0 0; }
.type-lost { color: #EF4444; }
.type-found { color: #34D399; }

.meta-item { display: flex; flex-direction: column; gap: 2px; }
.meta-label { font-size: 11px; color: #9CA3AF; font-weight: 600; letter-spacing: 0.3px; }
.meta-value { font-size: 14px; color: #1F2937; font-weight: 600; }
.reward-highlight { color: #FB923C; }

.status-badge { display: inline-block; padding: 2px 10px; border-radius: 6px; font-size: 13px; font-weight: 600; }
.badge-open { background: rgba(52,211,153,0.1); color: #34D399; }
.badge-closed { background: #F3F4F6; color: #9CA3AF; }

.btn-primary { padding: 10px 24px; border-radius: 10px; border: none; background: linear-gradient(135deg, #FB923C, #F97316); color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.25s; box-shadow: 0 2px 10px rgba(251,146,60,0.2); }
.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(251,146,60,0.3); }
.btn-secondary { padding: 10px 24px; border-radius: 10px; border: 1px solid #E5E7EB; background: #FFFFFF; color: #4B5563; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-secondary:hover { background: #F3F4F6; }
</style>
