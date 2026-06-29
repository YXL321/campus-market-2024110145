<template>
  <main class="page group-page">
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
            <span class="price" v-if="item.price > 0">¥{{ item.price }}/人</span>
            <span class="price free" v-else>免费</span>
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
import { getGroupBuys, type GroupBuy } from '@/api/groupBuy'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import DetailModal from '@/components/DetailModal.vue'

const groupBuys = ref<GroupBuy[]>([])
const modalVisible = ref(false)
const selectedItem = ref<GroupBuy | null>(null)

onMounted(async () => {
  groupBuys.value = await getGroupBuys()
})

function openDetail(item: GroupBuy) {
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
  position: relative; padding: 40px 32px; border-radius: 16px; margin-bottom: 24px; overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%);
  opacity: 0.06; border-radius: 16px;
}
.hero-content { position: relative; text-align: center; }
.hero-content h1 {
  font-size: 30px; margin-bottom: 6px;
  background: linear-gradient(135deg, #059669, #047857);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.hero-content p { color: #6b7280; font-size: 15px; }

.tabs { display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap; }
.tab {
  padding: 8px 16px; border-radius: 20px; font-size: 13px;
  background: rgba(255,255,255,0.8); backdrop-filter: blur(8px);
  border: 1px solid rgba(229,231,235,0.6); cursor: pointer; transition: all 0.2s;
}
.tab:hover { border-color: #10b981; color: #059669; transform: translateY(-1px); }
.tab.active {
  background: linear-gradient(135deg, #10b981, #059669);
  color: #fff; border-color: transparent;
  box-shadow: 0 2px 8px rgba(16,185,129,0.3);
}

.group-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }

.progress-bar { height: 6px; background: #f3f4f6; border-radius: 3px; margin-bottom: 12px; overflow: hidden; }
.progress-fill { height: 100%; background: linear-gradient(90deg, #10b981, #059669); border-radius: 3px; transition: width 0.5s; }
.group-footer-row { display: flex; justify-content: space-between; align-items: center; }
.deadline { font-size: 12px; color: #9ca3af; }
.price { font-size: 18px; font-weight: 700; color: #e74c3c; }
.price.free { font-size: 14px; color: #10b981; }

.modal-subtitle { text-align: center; color: #059669; font-size: 13px; font-weight: 600; margin: 4px 0 0; }

.meta-item { display: flex; flex-direction: column; gap: 2px; }
.meta-label { font-size: 11px; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }
.meta-value { font-size: 14px; color: #1f2937; font-weight: 600; }
.price-highlight { color: #e74c3c; }
.free-highlight { color: #10b981; }

.status-badge { display: inline-block; padding: 2px 10px; border-radius: 6px; font-size: 13px; }
.badge-open { background: #d1fae5; color: #059669; }
.badge-closed { background: #f3f4f6; color: #6b7280; }
.badge-done { background: #dbeafe; color: #1d4ed8; }

.btn-primary { padding: 10px 24px; border-radius: 10px; border: none; background: linear-gradient(135deg, #10b981, #059669); color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-primary:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(16,185,129,0.3); }
.btn-secondary { padding: 10px 24px; border-radius: 10px; border: 1px solid #e5e7eb; background: #fff; color: #374151; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-secondary:hover { background: #f3f4f6; }
</style>
