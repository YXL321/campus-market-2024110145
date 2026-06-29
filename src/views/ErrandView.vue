<template>
  <main class="page">
    <div class="page-header">
      <h1>🏃 跑腿委托</h1>
      <p>代取快递、代买物品、代办事务 —— 闲时接单赚杯奶茶钱</p>
    </div>

    <!-- 跑腿列表 -->
    <EmptyState v-if="errands.length === 0" icon="🏃" title="暂无委托" description="还没有跑腿委托，快来发布第一条吧~" />

    <div v-else class="errand-grid">
      <ItemCard
        v-for="item in errands"
        :key="item.id"
        :title="item.title"
        :description="item.description"
        :tag="item.taskType"
        :status="item.status"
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
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getErrands, type Errand } from '@/api/errand'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const errands = ref<Errand[]>([])

onMounted(async () => {
  errands.value = await getErrands()
})
</script>

<style scoped>
.page { padding: 0; }
.page-header { text-align: center; padding: 32px 0 8px; }
.page-header h1 { font-size: 28px; margin-bottom: 8px; }
.page-header p { color: #6b7280; font-size: 15px; }

.errand-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 24px;
}

.card-tag {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 20px;
  background: #eff6ff;
  color: #2563eb;
}

.urgency-badge {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 20px;
  font-weight: 600;
}
.urgency-urgent { background: #fee2e2; color: #dc2626; }
.urgency-normal { background: #fef3c7; color: #d97706; }
.urgency-low { background: #f3f4f6; color: #6b7280; }

.errand-footer-row { display: flex; justify-content: space-between; align-items: center; }
.reward { font-size: 18px; font-weight: 700; color: #f59e0b; }
.publisher { font-size: 13px; color: #6b7280; }
</style>
