<script setup lang="ts">
import { ref } from 'vue'

const user = ref({
  name: '校园用户',
  avatar: '👤',
  school: '示范大学',
  joinDate: '2026-03-15',
  publishCount: 12,
  soldCount: 8,
})
</script>

<template>
  <div class="profile-view">
    <h1>👤 个人中心</h1>

    <div class="profile-card">
      <div class="avatar-section">
        <div class="avatar">{{ user.avatar }}</div>
        <div class="user-info">
          <h2>{{ user.name }}</h2>
          <p>{{ user.school }} · 加入于 {{ user.joinDate }}</p>
        </div>
      </div>

      <div class="stats-row">
        <div class="stat-item">
          <span class="stat-value">{{ user.publishCount }}</span>
          <span class="stat-label">已发布</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ user.soldCount }}</span>
          <span class="stat-label">已售出</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">4.8</span>
          <span class="stat-label">评分</span>
        </div>
      </div>
    </div>

    <div class="menu-list">
      <div class="menu-item">📦 我的发布</div>
      <div class="menu-item">❤️ 我的收藏</div>
      <div class="menu-item">⚙️ 账号设置</div>
      <div class="menu-item">📞 联系客服</div>
    </div>
  </div>
</template>

<style scoped>
.profile-view {
  padding: 16px;
}

h1 {
  margin-bottom: 16px;
}

.profile-card {
  background: linear-gradient(135deg, #409eff, #337ecc);
  color: white;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
}

.avatar-section {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
}

.user-info h2 {
  margin: 0 0 4px 0;
  font-size: 20px;
}

.user-info p {
  margin: 0;
  font-size: 13px;
  opacity: 0.8;
}

.stats-row {
  display: flex;
  justify-content: space-around;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 22px;
  font-weight: bold;
}

.stat-label {
  font-size: 12px;
  opacity: 0.85;
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.menu-item {
  padding: 14px 16px;
  background-color: white;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.menu-item:hover {
  background-color: #f5f5f5;
}
</style>
