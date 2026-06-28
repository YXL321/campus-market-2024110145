<script setup lang="ts"></script>

<template>
  <div class="app">
    <header class="app-header">
      <h1 class="app-title">🏪 校园轻集市</h1>
    </header>

    <nav class="app-nav">
      <router-link to="/home" class="nav-link" active-class="nav-link--active">
        <span class="nav-icon">🏠</span>
        <span class="nav-label">首页</span>
      </router-link>
      <router-link to="/list" class="nav-link" active-class="nav-link--active">
        <span class="nav-icon">📋</span>
        <span class="nav-label">列表</span>
      </router-link>
      <router-link to="/publish" class="nav-link" active-class="nav-link--active">
        <span class="nav-icon">✏️</span>
        <span class="nav-label">发布</span>
      </router-link>
      <router-link to="/message" class="nav-link" active-class="nav-link--active">
        <span class="nav-icon">💬</span>
        <span class="nav-label">消息</span>
      </router-link>
      <router-link to="/profile" class="nav-link" active-class="nav-link--active">
        <span class="nav-icon">👤</span>
        <span class="nav-label">我的</span>
      </router-link>
    </nav>

    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<style>
/* 全局 reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
    'Helvetica Neue', Arial, sans-serif;
  background-color: #f8f9fa;
  color: #333;
}

#app {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  background-color: #fff;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
}
</style>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  background: linear-gradient(135deg, #409eff, #337ecc);
  color: white;
  padding: 16px 20px;
  text-align: center;
}

.app-title {
  font-size: 18px;
  font-weight: 600;
}

.app-nav {
  display: flex;
  justify-content: space-around;
  background: white;
  border-bottom: 1px solid #f0f0f0;
  padding: 0;
}

.nav-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 8px 8px;
  text-decoration: none;
  color: #888;
  font-size: 12px;
  transition: color 0.2s;
  flex: 1;
  text-align: center;
}

.nav-link:hover {
  color: #409eff;
}

.nav-link--active {
  color: #409eff;
}

.nav-icon {
  font-size: 20px;
  margin-bottom: 2px;
}

.nav-label {
  font-size: 11px;
}

.app-main {
  flex: 1;
  overflow-y: auto;
}
</style>
