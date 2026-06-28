<template>
  <main class="page">
    <div class="page-header">
      <h1>🏃 跑腿委托</h1>
      <p>代取快递、代买物品、代办事务 —— 闲时接单赚杯奶茶钱</p>
    </div>

    <div class="errand-grid">
      <div class="errand-card" v-for="item in errandItems" :key="item.id">
        <div class="card-urgency" :class="item.urgency">
          {{ item.urgency === 'urgent' ? '🔥 急' : item.urgency === 'normal' ? '🕐 正常' : '⏳ 不急' }}
        </div>
        <div class="card-icon">{{ item.icon }}</div>
        <h3>{{ item.title }}</h3>
        <p class="errand-desc">{{ item.desc }}</p>
        <div class="errand-info">
          <span>📍 {{ item.location }}</span>
          <span>🕐 {{ item.deadline }}</span>
        </div>
        <div class="errand-bottom">
          <span class="reward">💰 酬劳 ¥{{ item.reward }}</span>
          <span class="publisher">👤 {{ item.publisher }}</span>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const errandItems = [
  { id: 1, icon: '📦', title: '代取快递 北门驿站', desc: '大件包裹，大概10kg，需要小推车最好', location: '北门菜鸟驿站', deadline: '今天17:00前', reward: 8, publisher: '小李', urgency: 'urgent' },
  { id: 2, icon: '🛒', title: '代买早餐 二食堂', desc: '一份豆浆+两个包子+一个茶叶蛋', location: '二食堂 → 7号楼', deadline: '每天早上7:30', reward: 5, publisher: '小张', urgency: 'normal' },
  { id: 3, icon: '📋', title: '帮忙交材料到教务处', desc: '就一张表格，盖个章交到行政楼', location: '行政楼 302', deadline: '本周五16:00前', reward: 10, publisher: '学姐小王', urgency: 'normal' },
  { id: 4, icon: '📚', title: '图书馆还书代跑', desc: '3本书，在图书馆二楼自助机还就行', location: '图书馆', deadline: '明天闭馆前', reward: 5, publisher: '小赵', urgency: 'low' },
  { id: 5, icon: '💊', title: '校医院代买药', desc: '感冒冲剂+退烧贴，需要校园卡挂号', location: '校医院', deadline: '今天下午', reward: 12, publisher: '小刘', urgency: 'urgent' },
  { id: 6, icon: '🔧', title: '帮忙搬宿舍', desc: '从3号楼搬到7号楼，有电梯，东西不多', location: '3号楼 → 7号楼', deadline: '周末', reward: 30, publisher: '陈同学', urgency: 'normal' },
]
</script>

<style scoped>
.page { padding: 0; }
.page-header { text-align: center; padding: 32px 0 8px; }
.page-header h1 { font-size: 28px; margin-bottom: 8px; }
.page-header p { color: #6b7280; font-size: 15px; }

.errand-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 24px;
}
.errand-card {
  background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;
  padding: 20px; transition: all 0.2s; cursor: pointer; position: relative;
}
.errand-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }

.card-urgency {
  position: absolute; top: 12px; right: 12px; font-size: 11px;
  padding: 3px 10px; border-radius: 20px; font-weight: 600;
}
.card-urgency.urgent { background: #fee2e2; color: #dc2626; }
.card-urgency.normal { background: #fef3c7; color: #d97706; }
.card-urgency.low { background: #f3f4f6; color: #6b7280; }

.card-icon { font-size: 40px; margin-bottom: 10px; }
.errand-card h3 { font-size: 16px; margin-bottom: 8px; }
.errand-desc { font-size: 13px; color: #6b7280; line-height: 1.6; margin-bottom: 12px; }
.errand-info { display: flex; justify-content: space-between; font-size: 12px; color: #9ca3af; margin-bottom: 10px; }
.errand-bottom { display: flex; justify-content: space-between; align-items: center; padding-top: 12px; border-top: 1px solid #f3f4f6; }
.reward { font-size: 18px; font-weight: 700; color: #f59e0b; }
.publisher { font-size: 13px; color: #6b7280; }
</style>
