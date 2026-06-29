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
  gap: 2px;
  align-items: center;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 15px;
  border-radius: 10px;
  color: #4B5563;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  white-space: nowrap;
}

.nav-item:hover {
  background: rgba(66, 133, 244, 0.06);
  color: #4285F4;
}

.nav-item.router-link-active {
  background: rgba(66, 133, 244, 0.08);
  color: #4285F4;
  font-weight: 600;
}

.nav-icon {
  font-size: 17px;
  line-height: 1;
}

.nav-label {
  font-size: 13px;
}

/* 发布按钮 */
.publish-btn {
  background: linear-gradient(135deg, #4285F4 0%, #A78BFA 100%);
  color: #fff !important;
  padding: 9px 18px;
  border-radius: 22px;
  font-weight: 600;
  box-shadow: 0 2px 10px rgba(66, 133, 244, 0.25);
}

.publish-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(66, 133, 244, 0.35);
  color: #fff !important;
  background: linear-gradient(135deg, #5290F5 0%, #B49BFA 100%);
}

.publish-btn.router-link-active {
  background: linear-gradient(135deg, #3B7DE3 0%, #9B7EF0 100%);
  color: #fff !important;
  box-shadow: 0 4px 14px rgba(66, 133, 244, 0.3);
}
</style>
