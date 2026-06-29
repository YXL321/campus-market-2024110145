<template>
  <main class="page">
    <div class="page-header">
      <h1>🔍 失物招领</h1>
      <p>丢东西别慌，捡到了也别愁 —— 让失物早日回家</p>
    </div>

    <!-- Tab 切换 -->
    <div class="tabs">
      <span class="tab active">🔴 寻物启事</span>
      <span class="tab">🟢 失物招领</span>
    </div>

    <!-- 失物列表 -->
    <EmptyState v-if="lostFounds.length === 0" icon="🔍" title="暂无信息" description="还没有失物招领信息，有需要就发布吧~" />

    <div v-else class="lost-grid">
      <ItemCard
        v-for="item in lostFounds"
        :key="item.id"
        :title="item.title"
        :description="item.description"
        :tag="item.type === 'lost' ? '🔴 寻物' : '🟢 招领'"
        :status="item.status"
      >
        <template #info>
          <span>📍 {{ item.location }}</span>
          <span>🕐 {{ item.time }}</span>
        </template>
        <template #footer>
          <div class="lost-footer-row">
            <span>📞 {{ item.contact }}</span>
            <span class="reward" v-if="item.reward > 0">💰 酬谢{{ item.reward }}元</span>
          </div>
        </template>
      </ItemCard>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getLostFounds, type LostFound } from '@/api/lostFound'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const lostFounds = ref<LostFound[]>([])

onMounted(async () => {
  lostFounds.value = await getLostFounds()
})
</script>

<style scoped>
.page { padding: 0; }

.page-header {
  text-align: center; padding: 32px 0 8px;
}
.page-header h1 { font-size: 28px; margin-bottom: 8px; }
.page-header p { color: #6b7280; font-size: 15px; }

/* Tabs */
.tabs { display: flex; gap: 0; margin: 24px 0; border-radius: 8px; overflow: hidden; border: 1px solid #e5e7eb; }
.tab {
  flex: 1; text-align: center; padding: 12px; font-size: 15px; font-weight: 600;
  background: #fff; cursor: pointer; transition: all 0.2s;
}
.tab:hover { background: #f0f7ff; }
.tab.active { background: #2563eb; color: #fff; }

/* 卡片网格 */
.lost-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.lost-footer-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #374151;
}
.reward { color: #f59e0b; font-weight: 600; }
</style>
