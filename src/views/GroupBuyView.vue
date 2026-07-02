<template>
  <main class="page">
    <!-- 页面头部 -->
    <div class="page-hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1>🤝 拼单搭子</h1>
        <p>拼单省钱、组队开黑、找学习搭子 —— 校园生活不孤单</p>
      </div>
    </div>

    <!-- 分类切换 -->
    <div class="tabs">
      <span class="tab active">全部</span>
      <span class="tab">🛍️ 拼单团购</span>
      <span class="tab">🎮 开黑组队</span>
      <span class="tab">📖 学习搭子</span>
      <span class="tab">🏀 运动约伴</span>
    </div>

    <!-- 列表 -->
    <EmptyState v-if="groupBuys.length === 0" icon="🤝" title="暂无拼单" description="还没有拼单活动，快来发起一个吧~" />

    <div v-else class="group-grid">
      <ItemCard
        v-for="item in groupBuys"
        :key="item.id"
        :title="item.title"
        :description="item.description"
        :tag="item.type"
        :status="item.status"
        @click="openDetail(item)"
      >
        <template #info>
          <span>📍 {{ item.location }}</span>
          <span>👤 {{ item.publisher }}</span>
          <span>👥 {{ item.currentCount }}/{{ item.targetCount }}人</span>
        </template>
        <template #footer>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: (item.currentCount / item.targetCount * 100) + '%' }"></div>
          </div>
          <div class="group-footer-row">
            <span class="deadline">⏰ {{ item.deadline }}</span>
            <div class="footer-actions">
              <button
                class="fav-btn"
                :class="{ favorited: favoriteStore.isFavorite('groupBuy', item.id) }"
                @click.stop="favoriteStore.toggleFavorite('groupBuy', item.id, item.title)"
                :title="favoriteStore.isFavorite('groupBuy', item.id) ? '取消收藏' : '添加收藏'"
              >
                {{ favoriteStore.isFavorite('groupBuy', item.id) ? '❤️' : '🤍' }}
              </button>
              <span class="price" v-if="item.price > 0">¥{{ item.price }}/人</span>
              <span class="price free" v-else>免费</span>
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
      :icon="typeIcon(selectedItem?.type || '')"
      :status="selectedItem?.status"
      @close="modalVisible = false"
    >
      <template #subtitle>
        <p class="modal-subtitle">{{ selectedItem?.type }} · {{ selectedItem?.publisher }}</p>
      </template>
      <template #meta>
        <div class="meta-item">
          <span class="meta-label">类型</span>
          <span class="meta-value">{{ selectedItem?.type }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">地点</span>
          <span class="meta-value">{{ selectedItem?.location }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">人数进度</span>
          <span class="meta-value">{{ selectedItem?.currentCount }} / {{ selectedItem?.targetCount }} 人</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">截止时间</span>
          <span class="meta-value">{{ selectedItem?.deadline }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">费用</span>
          <span class="meta-value price-highlight" v-if="selectedItem?.price && selectedItem.price > 0">¥{{ selectedItem?.price }}/人</span>
          <span class="meta-value free-highlight" v-else>免费</span>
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
        <button class="btn-primary">🙋 我要加入</button>
      </template>
    </DetailModal>
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getGroupBuys, type GroupBuy } from '@/api/groupBuy'
import { useFavoriteStore } from '@/stores/favorite'
import { useUserStore } from '@/stores/user'
import ItemCard from '@/components/ItemCard.vue'

const favoriteStore = useFavoriteStore()
const userStore = useUserStore()
const router = useRouter()
import EmptyState from '@/components/EmptyState.vue'
import DetailModal from '@/components/DetailModal.vue'

const groupBuys = ref<GroupBuy[]>([])
const modalVisible = ref(false)
const selectedItem = ref<GroupBuy | null>(null)

onMounted(async () => {
  groupBuys.value = await getGroupBuys()
})

function openDetail(item: GroupBuy) {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  selectedItem.value = item
  modalVisible.value = true
}

function typeIcon(t: string): string {
  const map: Record<string, string> = {
    '拼单': '🛍️',
    '开黑': '🎮',
    '学习': '📖',
    '运动': '🏀',
  }
  return map[t] || '🤝'
}

function statusLabel(s: string): string {
  const map: Record<string, string> = {
    open: '招募中',
    closed: '已满员',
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
  background: linear-gradient(135deg, rgba(52,211,153,0.07) 0%, rgba(16,185,129,0.04) 100%);
  border-radius: 18px;
}
.hero-content { position: relative; text-align: center; }
.hero-content h1 {
  font-size: 30px; margin-bottom: 6px; font-weight: 800;
  background: linear-gradient(135deg, #34D399, #10B981);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.hero-content p { color: #6B7280; font-size: 15px; }

.tabs { display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap; }
.tab {
  padding: 8px 17px; border-radius: 20px; font-size: 13px;
  background: #FFFFFF; border: 1px solid #F3F4F6; cursor: pointer; transition: all 0.25s;
}
.tab:hover { border-color: #34D399; color: #34D399; }
.tab.active {
  background: #34D399; color: #fff; border-color: #34D399;
  box-shadow: 0 2px 8px rgba(52,211,153,0.25);
}

.group-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }

.progress-bar { height: 6px; background: #F3F4F6; border-radius: 3px; margin-bottom: 12px; overflow: hidden; }
.progress-fill { height: 100%; background: linear-gradient(90deg, #34D399, #10B981); border-radius: 3px; transition: width 0.5s; }
.group-footer-row { display: flex; justify-content: space-between; align-items: center; }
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
.deadline { font-size: 12px; color: #9CA3AF; }
.price { font-size: 18px; font-weight: 700; color: #4285F4; }
.price.free { font-size: 14px; color: #34D399; font-weight: 600; }

.modal-subtitle { text-align: center; color: #34D399; font-size: 13px; font-weight: 600; margin: 4px 0 0; }

.meta-item { display: flex; flex-direction: column; gap: 2px; }
.meta-label { font-size: 11px; color: #9CA3AF; font-weight: 600; letter-spacing: 0.3px; }
.meta-value { font-size: 14px; color: #1F2937; font-weight: 600; }
.price-highlight { color: #4285F4; }
.free-highlight { color: #34D399; }

.status-badge { display: inline-block; padding: 2px 10px; border-radius: 6px; font-size: 13px; font-weight: 600; }
.badge-open { background: rgba(52,211,153,0.1); color: #34D399; }
.badge-closed { background: #F3F4F6; color: #9CA3AF; }
.badge-done { background: rgba(66,133,244,0.08); color: #4285F4; }

.btn-primary { padding: 10px 24px; border-radius: 10px; border: none; background: linear-gradient(135deg, #34D399, #10B981); color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.25s; box-shadow: 0 2px 10px rgba(52,211,153,0.2); }
.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(52,211,153,0.3); }
.btn-secondary { padding: 10px 24px; border-radius: 10px; border: 1px solid #E5E7EB; background: #FFFFFF; color: #4B5563; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-secondary:hover { background: #F3F4F6; }
</style>
