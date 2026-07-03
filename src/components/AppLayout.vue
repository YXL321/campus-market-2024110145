<template>
  <div class="app-layout">
    <AppHeader />

    <main class="app-main">
      <RouterView />
    </main>

    <footer class="app-footer">
      <div class="footer-content">
        <span>© 2026 校园轻集市 — 轻量、可信、面向校园生活</span>
        <span class="footer-links">
          <RouterLink to="/about">关于我们</RouterLink>
          <RouterLink to="/agreement">用户协议</RouterLink>
          <RouterLink to="/help">帮助中心</RouterLink>
        </span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import AppHeader from './AppHeader.vue'
</script>

<style>
/* 全局字体 */
* {
  font-family: 'Inter', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>

<style scoped>
.app-layout {
  min-height: 100vh;
  background: linear-gradient(170deg, #F8F9FF 0%, #F5F3FF 30%, #FFF7F0 60%, #F0F6FF 100%);
  background-attachment: fixed;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* 柔和光晕装饰 */
.app-layout::before {
  content: '';
  position: fixed;
  top: -250px;
  right: -180px;
  width: 640px;
  height: 640px;
  background: radial-gradient(circle, rgba(66, 133, 244, 0.04) 0%, transparent 65%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

.app-layout::after {
  content: '';
  position: fixed;
  bottom: -180px;
  left: -120px;
  width: 520px;
  height: 520px;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.04) 0%, transparent 65%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

.app-main {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 28px 32px;
  flex: 1;
  position: relative;
  z-index: 1;
}

.app-footer {
  border-top: 1px solid rgba(229, 231, 235, 0.5);
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  padding: 18px 32px;
  margin-top: 56px;
  position: relative;
  z-index: 1;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: #9CA3AF;
}

.footer-links {
  display: flex;
  gap: 24px;
}

.footer-links a {
  color: #9CA3AF;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: #4285F4;
}
</style>
