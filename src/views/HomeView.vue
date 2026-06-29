<template>
  <main class="page">
    <!-- Hero 横幅区域 -->
    <section class="hero">
      <div class="hero-glow"></div>
      <div class="hero-content">
        <h1 class="hero-title">🏪 校园轻集市</h1>
        <p class="hero-desc">轻量、可信、面向校园生活的交易平台</p>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-icon">📦</span>
            <span class="stat-num">3,420</span>
            <span class="stat-label">在售</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-icon">👥</span>
            <span class="stat-num">1,256</span>
            <span class="stat-label">用户</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-icon">🤝</span>
            <span class="stat-num">38</span>
            <span class="stat-label">今日成交</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 业务分类四大卡片 -->
    <section class="categories">
      <div class="section-header">
        <h2>📋 业务分类</h2>
        <p>选择你需要的服务，开启校园便捷生活</p>
      </div>
      <div class="category-grid">
        <RouterLink to="/trade" class="category-card card-trade">
          <span class="cat-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="14" fill="rgba(66,133,244,0.1)"/>
              <path d="M14 18h20l-2 14H16l-2-14z" fill="#4285F4" opacity="0.7"/>
              <circle cx="18" cy="36" r="2.5" fill="#4285F4"/>
              <circle cx="30" cy="36" r="2.5" fill="#4285F4"/>
              <path d="M22 14v-4h4v4" stroke="#4285F4" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="cat-name">二手交易</span>
          <span class="cat-desc">课本、数码、生活用品</span>
        </RouterLink>

        <RouterLink to="/lost-found" class="category-card card-lost">
          <span class="cat-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="14" fill="rgba(251,146,60,0.1)"/>
              <circle cx="24" cy="22" r="8" stroke="#FB923C" stroke-width="2"/>
              <path d="M18 30c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#FB923C" stroke-width="2" stroke-linecap="round"/>
              <circle cx="22" cy="20" r="1.5" fill="#FB923C"/>
              <circle cx="26" cy="20" r="1.5" fill="#FB923C"/>
            </svg>
          </span>
          <span class="cat-name">失物招领</span>
          <span class="cat-desc">寻物启事与失物归还</span>
        </RouterLink>

        <RouterLink to="/group-buy" class="category-card card-group">
          <span class="cat-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="14" fill="rgba(52,211,153,0.1)"/>
              <circle cx="16" cy="20" r="4" stroke="#34D399" stroke-width="2"/>
              <circle cx="32" cy="20" r="4" stroke="#34D399" stroke-width="2"/>
              <path d="M10 32c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
              <path d="M26 32c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="cat-name">拼单搭子</span>
          <span class="cat-desc">拼单、组队、找搭子</span>
        </RouterLink>

        <RouterLink to="/errand" class="category-card card-errand">
          <span class="cat-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="14" fill="rgba(167,139,250,0.1)"/>
              <path d="M16 14h10l6 6v14a2 2 0 01-2 2H16a2 2 0 01-2-2V16a2 2 0 012-2z" stroke="#A78BFA" stroke-width="2"/>
              <path d="M26 14v6h6" stroke="#A78BFA" stroke-width="2" stroke-linecap="round"/>
              <path d="M20 24h8M20 28h5" stroke="#A78BFA" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="cat-name">跑腿委托</span>
          <span class="cat-desc">代取快递、代办事务</span>
        </RouterLink>
      </div>
    </section>

    <!-- 最新发布 -->
    <section class="latest">
      <div class="section-header">
        <h2>🔥 最新发布</h2>
        <p>看看校园里大家都在发布什么</p>
      </div>
      <div class="item-grid">
        <div class="item-card" v-for="item in latestItems" :key="item.id">
          <div class="item-tag" :class="item.tagColor">{{ item.tag }}</div>
          <h3 class="item-title">{{ item.title }}</h3>
          <p class="item-desc">{{ item.desc }}</p>
          <div class="item-footer">
            <span class="item-price" :class="item.priceClass" v-if="item.price">¥{{ item.price }}</span>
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
  { id: 1, title: '高等数学（第七版）', desc: '九成新，笔记工整，考研必备', price: 25, time: '10分钟前', tag: '二手', tagColor: 'tag-trade', priceClass: 'price-trade' },
  { id: 2, title: '【寻物】黑色钱包', desc: '昨天在二教301丢失，内有校园卡', price: 0, time: '30分钟前', tag: '失物', tagColor: 'tag-lost', priceClass: '' },
  { id: 3, title: '拼单：打印纸 A4 5包装', desc: '还差2人成团，比单买便宜30%', price: 18, time: '1小时前', tag: '拼单', tagColor: 'tag-group', priceClass: 'price-group' },
  { id: 4, title: '代取快递 北门驿站', desc: '大件需要帮忙，酬劳可商议', price: 5, time: '2小时前', tag: '跑腿', tagColor: 'tag-errand', priceClass: 'price-errand' },
  { id: 5, title: '机械键盘 Cherry MX', desc: '红轴，使用半年，配件齐全', price: 150, time: '3小时前', tag: '二手', tagColor: 'tag-trade', priceClass: 'price-trade' },
  { id: 6, title: '【招领】校园卡一张', desc: '在一食堂门口捡到，失主速联', price: 0, time: '4小时前', tag: '招领', tagColor: 'tag-lost', priceClass: '' },
]
</script>

<style scoped>
.page {
  padding: 0;
}

/* ========== 区域标题 ========== */
.section-header {
  text-align: center;
  margin-bottom: 28px;
}
.section-header h2 {
  font-size: 22px;
  color: #1F2937;
  margin-bottom: 6px;
  font-weight: 700;
}
.section-header p {
  font-size: 14px;
  color: #9CA3AF;
  margin: 0;
}

/* ========== Hero 横幅 ========== */
.hero {
  position: relative;
  background: linear-gradient(135deg, rgba(66,133,244,0.06) 0%, rgba(167,139,250,0.08) 50%, rgba(251,146,60,0.04) 100%);
  border-radius: 20px;
  padding: 52px 40px;
  margin-bottom: 44px;
  overflow: hidden;
  box-shadow: 0 2px 24px rgba(66, 133, 244, 0.06);
}

.hero-glow {
  position: absolute;
  top: -60%;
  right: -20%;
  width: 60%;
  height: 200%;
  background: radial-gradient(ellipse, rgba(66,133,244,0.06) 0%, transparent 70%);
  pointer-events: none;
}

.hero-content {
  position: relative;
  text-align: center;
}

.hero-title {
  font-size: 38px;
  font-weight: 800;
  margin-bottom: 10px;
  background: linear-gradient(135deg, #4285F4 0%, #A78BFA 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.5px;
}

.hero-desc {
  font-size: 17px;
  color: #6B7280;
  margin-bottom: 28px;
  font-weight: 400;
}

.hero-stats {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 36px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-icon {
  font-size: 22px;
  margin-bottom: 2px;
}

.stat-num {
  font-size: 26px;
  font-weight: 700;
  color: #4285F4;
  line-height: 1;
}

.stat-label {
  font-size: 13px;
  color: #9CA3AF;
  font-weight: 500;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: rgba(229, 231, 235, 0.6);
}

/* ========== 业务分类卡片 ========== */
.categories {
  margin-bottom: 48px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.category-card {
  background: #FFFFFF;
  border: 1px solid #F3F4F6;
  border-radius: 16px;
  padding: 36px 20px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}

.category-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(66, 133, 244, 0.1);
  border-color: #E5E7EB;
}

.cat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.cat-name {
  font-size: 17px;
  font-weight: 700;
  color: #1F2937;
}

.cat-desc {
  font-size: 13px;
  color: #9CA3AF;
  line-height: 1.4;
}

/* ========== 最新发布卡片 ========== */
.latest {
  margin-bottom: 24px;
}

.item-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.item-card {
  background: #FFFFFF;
  border: 1px solid #F3F4F6;
  border-radius: 12px;
  padding: 22px 24px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}

.item-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.07);
  border-color: #E5E7EB;
}

.item-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 6px;
  margin-bottom: 10px;
  letter-spacing: 0.3px;
}

.tag-trade { background: rgba(66,133,244,0.08); color: #4285F4; }
.tag-lost { background: rgba(251,146,60,0.08); color: #FB923C; }
.tag-group { background: rgba(52,211,153,0.08); color: #34D399; }
.tag-errand { background: rgba(167,139,250,0.08); color: #A78BFA; }

.item-title {
  font-size: 16px;
  font-weight: 600;
  color: #1F2937;
  margin-bottom: 6px;
  line-height: 1.4;
}

.item-desc {
  font-size: 13px;
  color: #6B7280;
  margin-bottom: 16px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.item-price {
  font-size: 22px;
  font-weight: 700;
}

.price-trade { color: #FB923C; }
.price-group { color: #4285F4; }
.price-errand { color: #A78BFA; }
.item-price.free {
  color: #34D399;
  font-size: 15px;
  font-weight: 600;
}

.item-time {
  font-size: 12px;
  color: #9CA3AF;
}
</style>
