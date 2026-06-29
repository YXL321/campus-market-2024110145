<template>
  <main class="page lost-page">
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
            <span class="reward" v-if="item.reward > 0">💰 酬谢{{ item.reward }}元</span>
            <span class="no-reward" v-else>无酬谢</span>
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
import { getLostFounds, type LostFound } from '@/api/lostFound'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import DetailModal from '@/components/DetailModal.vue'

const lostFounds = ref<LostFound[]>([])
const modalVisible = ref(false)
const selectedItem = ref<LostFound | null>(null)

onMounted(async () => {
  lostFounds.value = await getLostFounds()
})

function openDetail(item: LostFound) {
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
  position: relative; padding: 40px 32px; border-radius: 16px; margin-bottom: 24px; overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #ea580c 100%);
  opacity: 0.06; border-radius: 16px;
}
.hero-content { position: relative; text-align: center; }
.hero-content h1 {
  font-size: 30px; margin-bottom: 6px;
  background: linear-gradient(135deg, #d97706, #ea580c);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.hero-content p { color: #6b7280; font-size: 15px; }

.tabs {
  display: flex; gap: 0; margin-bottom: 24px; border-radius: 10px; overflow: hidden;
  border: 1px solid rgba(229,231,235,0.8);
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}
.tab {
  flex: 1; text-align: center; padding: 13px; font-size: 15px; font-weight: 600;
  background: rgba(255,255,255,0.8); cursor: pointer; transition: all 0.2s;
}
.tab:hover { background: #fef3c7; }
.tab.active { background: linear-gradient(135deg, #f59e0b, #d97706); color: #fff; }

.lost-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }

.lost-footer-row { display: flex; justify-content: space-between; font-size: 13px; color: #374151; align-items: center; }
.reward { color: #f59e0b; font-weight: 600; }
.no-reward { color: #9ca3af; font-size: 12px; }

.modal-subtitle { text-align: center; font-size: 13px; font-weight: 600; margin: 4px 0 0; }
.type-lost { color: #dc2626; }
.type-found { color: #059669; }

.meta-item { display: flex; flex-direction: column; gap: 2px; }
.meta-label { font-size: 11px; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }
.meta-value { font-size: 14px; color: #1f2937; font-weight: 600; }
.reward-highlight { color: #f59e0b; }

.status-badge { display: inline-block; padding: 2px 10px; border-radius: 6px; font-size: 13px; }
.badge-open { background: #d1fae5; color: #059669; }
.badge-closed { background: #f3f4f6; color: #6b7280; }

.btn-primary { padding: 10px 24px; border-radius: 10px; border: none; background: linear-gradient(135deg, #f59e0b, #d97706); color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-primary:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(245,158,11,0.3); }
.btn-secondary { padding: 10px 24px; border-radius: 10px; border: 1px solid #e5e7eb; background: #fff; color: #374151; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-secondary:hover { background: #f3f4f6; }
</style>
