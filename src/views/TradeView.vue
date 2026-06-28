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
    <div class="trade-grid">
      <div class="trade-card" v-for="item in tradeItems" :key="item.id">
        <div class="trade-img">{{ item.emoji }}</div>
        <div class="trade-body">
          <h3>{{ item.title }}</h3>
          <p class="trade-desc">{{ item.desc }}</p>
          <div class="trade-meta">
            <span class="seller">👤 {{ item.seller }}</span>
            <span class="time">{{ item.time }}</span>
          </div>
          <div class="trade-bottom">
            <span class="price">¥{{ item.price }}</span>
            <span class="condition">{{ item.condition }}</span>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const tradeItems = [
  { id: 1, emoji: '📘', title: '高等数学（第七版）', desc: '九成新，笔记工整，考研复习必备', price: 25, seller: '数院小王', time: '10分钟前', condition: '九成新' },
  { id: 2, emoji: '⌨️', title: 'Cherry MX 机械键盘', desc: '红轴，使用半年，配件包装齐全', price: 150, seller: '计科老张', time: '30分钟前', condition: '九五新' },
  { id: 3, emoji: '🚲', title: '二手山地自行车', desc: '26寸，21速，代步通勤首选', price: 300, seller: '体院小李', time: '1小时前', condition: '七成新' },
  { id: 4, emoji: '💡', title: 'LED 护眼台灯', desc: '三档调光，USB充电，宿舍神器', price: 45, seller: '文学院小雨', time: '2小时前', condition: '全新' },
  { id: 5, emoji: '📚', title: '考研英语真题全套', desc: '2025版，含解析，几乎没写过', price: 35, seller: '外院学姐', time: '3小时前', condition: '九五新' },
  { id: 6, emoji: '🎧', title: 'AirPods Pro 二代', desc: '在保到年底，箱说全，无划痕', price: 850, seller: '工管阿杰', time: '5小时前', condition: '九九新' },
  { id: 7, emoji: '🪑', title: '人体工学椅', desc: '宿舍用了一年，毕业出手，自提', price: 200, seller: '化院老刘', time: '6小时前', condition: '八成新' },
  { id: 8, emoji: '📷', title: '佳能 200D II 单反', desc: '入门神机，快门5000，送相机包', price: 2800, seller: '艺院小陈', time: '昨天', condition: '九五新' },
]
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

/* 商品卡片 */
.trade-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.trade-card {
  background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;
  overflow: hidden; transition: all 0.25s; cursor: pointer;
}
.trade-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }

.trade-img {
  height: 140px; display: flex; align-items: center; justify-content: center;
  font-size: 56px; background: #f9fafb;
}
.trade-body { padding: 16px; }
.trade-body h3 { font-size: 15px; margin-bottom: 6px; }
.trade-desc { font-size: 12px; color: #6b7280; margin-bottom: 10px; line-height: 1.5; }
.trade-meta { display: flex; justify-content: space-between; font-size: 12px; color: #9ca3af; margin-bottom: 10px; }
.trade-bottom { display: flex; justify-content: space-between; align-items: center; }
.price { font-size: 22px; font-weight: 700; color: #e74c3c; }
.condition { font-size: 12px; color: #10b981; background: #d1fae5; padding: 2px 8px; border-radius: 4px; }
</style>
