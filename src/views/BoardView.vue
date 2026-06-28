<script setup lang="ts">
import { ref } from 'vue'

// 模拟统计数据
const stats = ref({
  totalUsers: 1256,
  totalItems: 3420,
  todayDeals: 38,
  activeUsers: 89,
})

const categories = ref([
  { name: '📚 教材教辅', count: 520 },
  { name: '💻 数码电子', count: 410 },
  { name: '🏠 生活用品', count: 680 },
  { name: '🚲 出行工具', count: 230 },
  { name: '🎮 娱乐休闲', count: 350 },
  { name: '📝 学习资料', count: 420 },
])
</script>

<template>
  <div class="board-view">
    <h1>📊 看板页</h1>
    <p>校园集市数据概览</p>

    <div class="stats-grid">
      <div class="stat-card">
        <span class="stat-icon">👥</span>
        <span class="stat-number">{{ stats.totalUsers.toLocaleString() }}</span>
        <span class="stat-title">注册用户</span>
      </div>
      <div class="stat-card">
        <span class="stat-icon">📦</span>
        <span class="stat-number">{{ stats.totalItems.toLocaleString() }}</span>
        <span class="stat-title">在售商品</span>
      </div>
      <div class="stat-card">
        <span class="stat-icon">🤝</span>
        <span class="stat-number">{{ stats.todayDeals }}</span>
        <span class="stat-title">今日成交</span>
      </div>
      <div class="stat-card">
        <span class="stat-icon">🟢</span>
        <span class="stat-number">{{ stats.activeUsers }}</span>
        <span class="stat-title">在线用户</span>
      </div>
    </div>

    <div class="category-section">
      <h2>分类统计</h2>
      <div class="category-list">
        <div v-for="cat in categories" :key="cat.name" class="category-item">
          <span class="cat-name">{{ cat.name }}</span>
          <div class="cat-bar-wrapper">
            <div
              class="cat-bar"
              :style="{ width: (cat.count / 680) * 100 + '%' }"
            ></div>
          </div>
          <span class="cat-count">{{ cat.count }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.board-view {
  padding: 16px;
}

h1 {
  margin-bottom: 4px;
}

h2 {
  font-size: 17px;
  margin-bottom: 12px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 20px;
  margin-bottom: 28px;
}

.stat-card {
  background: white;
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  padding: 20px 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.stat-icon {
  font-size: 28px;
}

.stat-number {
  font-size: 26px;
  font-weight: bold;
  color: #333;
}

.stat-title {
  font-size: 13px;
  color: #888;
}

.category-section {
  background: white;
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  padding: 20px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.cat-name {
  width: 110px;
  font-size: 14px;
  flex-shrink: 0;
}

.cat-bar-wrapper {
  flex: 1;
  height: 8px;
  background-color: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.cat-bar {
  height: 100%;
  background: linear-gradient(90deg, #409eff, #67c23a);
  border-radius: 4px;
  transition: width 0.5s;
}

.cat-count {
  width: 40px;
  text-align: right;
  font-size: 14px;
  color: #666;
}
</style>
