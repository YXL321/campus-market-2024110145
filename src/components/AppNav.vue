<template>
  <nav class="app-nav">
    <RouterLink to="/" class="nav-item">
      <span class="nav-icon">🏠</span>
      <span class="nav-label">首页</span>
    </RouterLink>
    <RouterLink to="/trade" class="nav-item">
      <span class="nav-icon">🛒</span>
      <span class="nav-label">二手交易</span>
    </RouterLink>
    <RouterLink to="/lost-found" class="nav-item">
      <span class="nav-icon">🔍</span>
      <span class="nav-label">失物招领</span>
    </RouterLink>
    <RouterLink to="/group-buy" class="nav-item">
      <span class="nav-icon">🤝</span>
      <span class="nav-label">拼单搭子</span>
    </RouterLink>
    <RouterLink to="/errand" class="nav-item">
      <span class="nav-icon">🏃</span>
      <span class="nav-label">跑腿委托</span>
    </RouterLink>
    <RouterLink to="/publish" class="nav-item publish-btn">
      <span class="nav-icon">➕</span>
      <span class="nav-label">发布</span>
    </RouterLink>
    <RouterLink to="/message" class="nav-item">
      <span class="nav-icon">💬</span>
      <span class="nav-label">消息</span>
    </RouterLink>
    <RouterLink to="/user" class="nav-item">
      <span class="nav-icon">👤</span>
      <span class="nav-label">我的</span>
    </RouterLink>
  </nav>
</template>

<script setup lang="ts">
</script>

<style scoped>
.app-nav {
  display: flex;
  gap: 4px;
  align-items: center;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  color: #4b5563;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  white-space: nowrap;
}

.nav-item:hover {
  background: #f3f4f6;
  color: #1f2937;
}

.nav-item.router-link-active {
  background: #eff6ff;
  color: #2563eb;
  font-weight: 600;
}

.nav-icon {
  font-size: 16px;
}

.nav-label {
  font-size: 13px;
}

.publish-btn {
  background: linear-gradient(135deg, #2563eb, #4f46e5);
  color: #fff !important;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
}

.publish-btn:hover {
  background: linear-gradient(135deg, #1d4ed8, #4338ca);
  color: #fff !important;
}

.publish-btn.router-link-active {
  background: linear-gradient(135deg, #1d4ed8, #4338ca);
  color: #fff !important;
}
</style>
