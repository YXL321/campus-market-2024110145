<template>
  <main class="page errand-page">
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
            <span class="publisher">👤 {{ item.publisher }}</span>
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
import { getErrands, type Errand } from '@/api/errand'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import DetailModal from '@/components/DetailModal.vue'

const errands = ref<Errand[]>([])
const modalVisible = ref(false)
const selectedItem = ref<Errand | null>(null)

onMounted(async () => {
  errands.value = await getErrands()
})

function openDetail(item: Errand) {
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
  position: relative; padding: 40px 32px; border-radius: 16px; margin-bottom: 24px; overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%);
  opacity: 0.06; border-radius: 16px;
}
.hero-content { position: relative; text-align: center; }
.hero-content h1 {
  font-size: 30px; margin-bottom: 6px;
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.hero-content p { color: #6b7280; font-size: 15px; }

.errand-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }

.card-tag {
  font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px;
  background: #ede9fe; color: #7c3aed;
}
.urgency-badge { font-size: 11px; padding: 3px 10px; border-radius: 20px; font-weight: 600; }
.urgency-urgent { background: #fee2e2; color: #dc2626; }
.urgency-normal { background: #fef3c7; color: #d97706; }
.urgency-low { background: #f3f4f6; color: #6b7280; }

.errand-footer-row { display: flex; justify-content: space-between; align-items: center; }
.reward { font-size: 18px; font-weight: 700; color: #f59e0b; }
.publisher { font-size: 13px; color: #6b7280; }

.modal-subtitle { text-align: center; color: #7c3aed; font-size: 13px; font-weight: 600; margin: 4px 0 0; }

.meta-item { display: flex; flex-direction: column; gap: 2px; }
.meta-label { font-size: 11px; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }
.meta-value { font-size: 14px; color: #1f2937; font-weight: 600; }
.reward-highlight { color: #f59e0b; font-size: 16px; }

.urgency-text { font-weight: 700; }
.urg-urgent { color: #dc2626; }
.urg-normal { color: #d97706; }
.urg-low { color: #6b7280; }

.status-badge { display: inline-block; padding: 2px 10px; border-radius: 6px; font-size: 13px; }
.badge-open { background: #d1fae5; color: #059669; }
.badge-assigned { background: #fef3c7; color: #d97706; }
.badge-done { background: #dbeafe; color: #1d4ed8; }

.btn-primary { padding: 10px 24px; border-radius: 10px; border: none; background: linear-gradient(135deg, #8b5cf6, #7c3aed); color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-primary:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(139,92,246,0.3); }
.btn-secondary { padding: 10px 24px; border-radius: 10px; border: 1px solid #e5e7eb; background: #fff; color: #374151; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-secondary:hover { background: #f3f4f6; }
</style>
