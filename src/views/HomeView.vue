<template>
  <main class="page">
    <!-- Hero 区域 -->
    <section class="hero">
      <div class="hero-content">
        <h1>🏪 校园轻集市</h1>
        <p class="hero-desc">轻量、可信、面向校园生活的交易平台</p>
        <div class="hero-stats">
          <span>📦 3,420 在售</span>
          <span>👥 1,256 用户</span>
          <span>🤝 今日成交 38 单</span>
        </div>
      </div>
    </section>

    <!-- 业务分类 - 可点击跳转 -->
    <section class="categories">
      <h2>📋 业务分类</h2>
      <div class="category-grid">
        <RouterLink to="/trade" class="category-card trade">
          <span class="cat-icon">🛒</span>
          <span class="cat-name">二手交易</span>
          <span class="cat-desc">课本、数码、生活用品</span>
        </RouterLink>
        <RouterLink to="/lost-found" class="category-card lost">
          <span class="cat-icon">🔍</span>
          <span class="cat-name">失物招领</span>
          <span class="cat-desc">寻物启事与失物归还</span>
        </RouterLink>
        <RouterLink to="/group-buy" class="category-card group">
          <span class="cat-icon">🤝</span>
          <span class="cat-name">拼单搭子</span>
          <span class="cat-desc">拼单、组队、找搭子</span>
        </RouterLink>
        <RouterLink to="/errand" class="category-card errand">
          <span class="cat-icon">🏃</span>
          <span class="cat-name">跑腿委托</span>
          <span class="cat-desc">代取快递、代办事务</span>
        </RouterLink>
      </div>
    </section>

    <!-- 最新发布 -->
    <section class="latest">
      <h2>🔥 最新发布</h2>
      <div class="item-grid">
        <div class="item-card" v-for="item in latestItems" :key="item.id">
          <div class="item-tag" :class="item.tagColor">{{ item.tag }}</div>
          <h3>{{ item.title }}</h3>
          <p class="item-desc">{{ item.desc }}</p>
          <div class="item-footer">
            <span class="item-price" v-if="item.price">¥{{ item.price }}</span>
            <span class="item-price free" v-else>免费</span>
            <span class="item-time">{{ item.time }}</span>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const latestItems = [
  { id: 1, title: '高等数学（第七版）', desc: '九成新，笔记工整，考研必备', price: 25, time: '10分钟前', tag: '二手', tagColor: 'blue' },
  { id: 2, title: '【寻物】黑色钱包', desc: '昨天在二教301丢失，内有校园卡', price: 0, time: '30分钟前', tag: '失物', tagColor: 'orange' },
  { id: 3, title: '拼单：打印纸 A4 5包装', desc: '还差2人成团，比单买便宜30%', price: 18, time: '1小时前', tag: '拼单', tagColor: 'green' },
  { id: 4, title: '代取快递 北门驿站', desc: '大件需要帮忙，酬劳可商议', price: 5, time: '2小时前', tag: '跑腿', tagColor: 'purple' },
  { id: 5, title: '机械键盘 Cherry MX', desc: '红轴，使用半年，配件齐全', price: 150, time: '3小时前', tag: '二手', tagColor: 'blue' },
  { id: 6, title: '【招领】校园卡一张', desc: '在一食堂门口捡到，失主速联', price: 0, time: '4小时前', tag: '招领', tagColor: 'orange' },
]
</script>

<style scoped>
.page {
  padding: 0;
}

/* Hero */
.hero {
  background: linear-gradient(135deg, #2563eb 0%, #4f46e5 50%, #7c3aed 100%);
  color: #fff;
  padding: 56px 32px;
  border-radius: 12px;
  margin-bottom: 32px;
}

.hero-content {
  text-align: center;
}

.hero h1 {
  font-size: 36px;
  margin-bottom: 8px;
}

.hero-desc {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 20px;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 32px;
  font-size: 14px;
  opacity: 0.85;
}

/* 分类 */
.categories {
  margin-bottom: 32px;
}

.categories h2, .latest h2 {
  font-size: 20px;
  margin-bottom: 16px;
  padding-left: 4px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.category-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 28px 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: all 0.25s;
  cursor: pointer;
  text-decoration: none;
  color: inherit;
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.category-card.trade:hover { border-color: #2563eb; }
.category-card.lost:hover { border-color: #f59e0b; }
.category-card.group:hover { border-color: #10b981; }
.category-card.errand:hover { border-color: #8b5cf6; }

.cat-icon {
  font-size: 40px;
}

.cat-name {
  font-size: 16px;
  font-weight: 700;
}

.cat-desc {
  font-size: 13px;
  color: #9ca3af;
}

/* 最新发布 */
.item-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.item-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 20px;
  transition: all 0.2s;
  position: relative;
}

.item-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  border-color: #d1d5db;
}

.item-tag {
  display: inline-block;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  margin-bottom: 8px;
  font-weight: 600;
}

.item-tag.blue { background: #dbeafe; color: #1d4ed8; }
.item-tag.orange { background: #fef3c7; color: #d97706; }
.item-tag.green { background: #d1fae5; color: #059669; }
.item-tag.purple { background: #ede9fe; color: #7c3aed; }

.item-card h3 {
  font-size: 16px;
  margin-bottom: 6px;
}

.item-desc {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 12px;
  line-height: 1.5;
}

.item-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.item-price {
  font-size: 20px;
  font-weight: 700;
  color: #e74c3c;
}

.item-price.free {
  color: #10b981;
  font-size: 16px;
}

.item-time {
  font-size: 12px;
  color: #9ca3af;
}
</style>
