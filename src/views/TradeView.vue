<template>
  <main class="page">
    <div class="page-header">
      <h1>🛒 二手交易</h1>
      <p>课本、数码、生活用品 —— 让闲置流转起来</p>
    </div>

    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="搜索二手商品..." />
      </div>
      <div class="filter-tags">
        <span class="tag active">全部</span>
        <span class="tag">📚 教材教辅</span>
        <span class="tag">💻 数码电子</span>
        <span class="tag">🏠 生活用品</span>
        <span class="tag">🚲 出行工具</span>
      </div>
    </div>

    <!-- 商品列表 -->
    <EmptyState v-if="trades.length === 0" icon="🛒" title="暂无商品" description="还没有人发布二手商品，快来发布第一条吧~" />

    <div v-else class="trade-grid">
      <ItemCard
        v-for="item in trades"
        :key="item.id"
        :title="item.title"
        :description="item.description"
        :tag="item.category"
        :status="item.status"
      >
        <template #info>
          <span>📍 {{ item.location }}</span>
          <span>👤 {{ item.seller }}</span>
          <span>🕐 {{ item.publishTime }}</span>
        </template>
        <template #footer>
          <div class="trade-price-row">
            <span class="price">¥{{ item.price }}</span>
            <span class="condition">{{ item.condition }}</span>
          </div>
        </template>
      </ItemCard>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getTrades, type Trade } from '@/api/trade'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const trades = ref<Trade[]>([])

onMounted(async () => {
  trades.value = await getTrades()
})
</script>

<style scoped>
.page { padding: 0; }

.page-header {
  text-align: center;
  padding: 32px 0 8px;
}
.page-header h1 { font-size: 28px; margin-bottom: 8px; }
.page-header p { color: #6b7280; font-size: 15px; }

/* 筛选栏 */
.filter-bar { margin: 24px 0; }
.search-box {
  display: flex; align-items: center; gap: 8px;
  background: #fff; border: 1px solid #e5e7eb; border-radius: 8px;
  padding: 10px 16px; margin-bottom: 12px;
}
.search-box input {
  border: none; outline: none; flex: 1; font-size: 14px;
}
.search-icon { font-size: 16px; }

.filter-tags { display: flex; gap: 8px; flex-wrap: wrap; }
.tag {
  padding: 6px 14px; border-radius: 20px; font-size: 13px;
  background: #fff; border: 1px solid #e5e7eb; cursor: pointer; transition: all 0.2s;
}
.tag:hover { border-color: #2563eb; color: #2563eb; }
.tag.active { background: #2563eb; color: #fff; border-color: #2563eb; }

/* 商品网格 */
.trade-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.trade-price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.price { font-size: 22px; font-weight: 700; color: #e74c3c; }
.condition { font-size: 12px; color: #10b981; background: #d1fae5; padding: 2px 8px; border-radius: 4px; }
</style>
