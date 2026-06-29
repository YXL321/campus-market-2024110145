<template>
  <header class="app-header">
    <RouterLink to="/" class="brand">
      <span class="logo-icon">🏪</span>
      <span class="logo-text">校园轻集市</span>
      <span class="slogan">轻量 · 可信 · 面向校园</span>
    </RouterLink>

    <AppNav />

    <div class="header-right">
      <span class="header-action" title="通知">🔔</span>
      <span class="header-action" title="个人中心">👤</span>
    </div>
  </header>
</template>

<script setup lang="ts">
import AppNav from './AppNav.vue'
</script>

<style scoped>
.app-header {
  height: 64px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(229, 231, 235, 0.4);
  position: sticky;
  top: 0;
  z-index: 100;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 2px 20px rgba(66, 133, 244, 0.06);
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
}

.logo-icon {
  font-size: 30px;
  filter: drop-shadow(0 2px 6px rgba(66, 133, 244, 0.15));
}

.logo-text {
  font-size: 19px;
  font-weight: 700;
  background: linear-gradient(135deg, #4285F4 0%, #A78BFA 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.slogan {
  font-size: 12px;
  color: #9CA3AF;
  margin-left: 4px;
  padding-left: 10px;
  border-left: 1px solid #E5E7EB;
}

.header-right {
  display: flex;
  gap: 14px;
  align-items: center;
  flex-shrink: 0;
}

.header-action {
  font-size: 20px;
  cursor: pointer;
  padding: 8px;
  border-radius: 10px;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.header-action:hover {
  background: rgba(66, 133, 244, 0.08);
  transform: scale(1.1);
}
</style>
