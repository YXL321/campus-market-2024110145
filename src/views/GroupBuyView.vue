<template>
  <main class="page">
    <div class="page-header">
      <h1>🤝 拼单搭子</h1>
      <p>拼单省钱、组队开黑、找学习搭子 —— 校园生活不孤单</p>
    </div>

    <!-- 分类切换 -->
    <div class="tabs">
      <span class="tab active">全部</span>
      <span class="tab">🛍️ 拼单团购</span>
      <span class="tab">🎮 开黑组队</span>
      <span class="tab">📖 学习搭子</span>
      <span class="tab">🏀 运动约伴</span>
    </div>

    <!-- 拼单列表 -->
    <EmptyState v-if="groupBuys.length === 0" icon="🤝" title="暂无拼单" description="还没有拼单活动，快来发起一个吧~" />

    <div v-else class="group-grid">
      <ItemCard
        v-for="item in groupBuys"
        :key="item.id"
        :title="item.title"
        :description="item.description"
        :tag="item.type"
        :status="item.status"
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
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getGroupBuys, type GroupBuy } from '@/api/groupBuy'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const groupBuys = ref<GroupBuy[]>([])

onMounted(async () => {
  groupBuys.value = await getGroupBuys()
})
</script>

<style scoped>
.page { padding: 0; }
.page-header { text-align: center; padding: 32px 0 8px; }
.page-header h1 { font-size: 28px; margin-bottom: 8px; }
.page-header p { color: #6b7280; font-size: 15px; }

.tabs { display: flex; gap: 8px; margin: 24px 0; flex-wrap: wrap; }
.tab {
  padding: 8px 16px; border-radius: 20px; font-size: 13px;
  background: #fff; border: 1px solid #e5e7eb; cursor: pointer; transition: all 0.2s;
}
.tab:hover { border-color: #2563eb; color: #2563eb; }
.tab.active { background: #2563eb; color: #fff; border-color: #2563eb; }

.group-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
}

/* 进度条 */
.progress-bar { height: 6px; background: #f3f4f6; border-radius: 3px; margin-bottom: 12px; overflow: hidden; }
.progress-fill { height: 100%; background: linear-gradient(90deg, #2563eb, #10b981); border-radius: 3px; transition: width 0.5s; }

.group-footer-row { display: flex; justify-content: space-between; align-items: center; }
.deadline { font-size: 12px; color: #9ca3af; }
.price { font-size: 18px; font-weight: 700; color: #e74c3c; }
.price.free { font-size: 14px; color: #10b981; }
</style>
