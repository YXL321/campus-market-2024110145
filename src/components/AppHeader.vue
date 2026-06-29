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
  border-bottom: 1px solid rgba(229, 231, 235, 0.5);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
}

.logo-icon {
  font-size: 28px;
  filter: drop-shadow(0 2px 4px rgba(37, 99, 235, 0.2));
}

.logo-text {
  font-size: 18px;
  font-weight: 700;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.slogan {
  font-size: 12px;
  color: #9ca3af;
  margin-left: 4px;
  padding-left: 8px;
  border-left: 1px solid #e5e7eb;
}

.header-right {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-shrink: 0;
}

.header-action {
  font-size: 20px;
  cursor: pointer;
  padding: 6px;
  border-radius: 8px;
  transition: all 0.2s;
}

.header-action:hover {
  background: rgba(37, 99, 235, 0.08);
  transform: scale(1.1);
}
</style>
