<template>
  <main class="page">
    <section class="hero">
      <h1>欢迎来到校园轻集市</h1>
      <p class="hero-desc">轻量、可信、面向校园生活的交易平台</p>
    </section>

    <section class="categories">
      <h2>业务分类</h2>
      <div class="category-grid">
        <div class="category-card">
          <span class="cat-icon">🛒</span>
          <span class="cat-name">二手交易</span>
          <span class="cat-desc">课本、数码、生活用品</span>
        </div>
        <div class="category-card">
          <span class="cat-icon">🔍</span>
          <span class="cat-name">失物招领</span>
          <span class="cat-desc">寻物启事与失物归还</span>
        </div>
        <div class="category-card">
          <span class="cat-icon">🤝</span>
          <span class="cat-name">拼单搭子</span>
          <span class="cat-desc">拼单、组队、找搭子</span>
        </div>
        <div class="category-card">
          <span class="cat-icon">🏃</span>
          <span class="cat-name">跑腿委托</span>
          <span class="cat-desc">代取快递、代办事务</span>
        </div>
      </div>
    </section>

    <section class="recommend">
      <h2>推荐信息</h2>
      <p class="placeholder-text">推荐商品和热门信息将在后续版本中展示。</p>
    </section>
  </main>
</template>

<script setup lang="ts">
</script>

<style scoped>
.page {
  padding: 24px;
}

.hero {
  text-align: center;
  padding: 48px 0 32px;
}

.hero h1 {
  font-size: 28px;
  margin-bottom: 12px;
}

.hero-desc {
  color: #6b7280;
  font-size: 16px;
}

.categories {
  margin-top: 32px;
}

.categories h2 {
  font-size: 20px;
  margin-bottom: 16px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.category-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 24px 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: box-shadow 0.2s;
  cursor: pointer;
}

.category-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.cat-icon {
  font-size: 32px;
}

.cat-name {
  font-size: 16px;
  font-weight: 600;
}

.cat-desc {
  font-size: 13px;
  color: #9ca3af;
}

.recommend {
  margin-top: 40px;
}

.recommend h2 {
  font-size: 20px;
  margin-bottom: 12px;
}

.placeholder-text {
  color: #9ca3af;
  font-size: 14px;
}
</style>
