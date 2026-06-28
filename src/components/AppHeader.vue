<template>
  <header class="app-header">
    <RouterLink to="/" class="brand">
      <span class="logo-icon">🏪</span>
      <span class="logo-text">校园轻集市</span>
      <span class="slogan">轻量 · 可信 · 面向校园</span>
    </RouterLink>

    <AppNav />

    <div class="header-right">
      <span class="header-action">🔔</span>
      <span class="header-action">👤</span>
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
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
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
}

.logo-text {
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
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
  transition: background 0.2s;
}

.header-action:hover {
  background: #f3f4f6;
}
</style>
