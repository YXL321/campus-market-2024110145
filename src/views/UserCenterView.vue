<template>
  <main class="page">
    <div class="page-header">
      <h1>👤 个人中心</h1>
      <p>管理你的发布、收藏和个人信息</p>
    </div>

    <div class="user-layout">
      <!-- 左侧用户卡片 -->
      <div class="user-sidebar">
        <div class="user-card">
          <div class="avatar-section">
            <div class="avatar">🐱</div>
            <h2>校园用户</h2>
            <p class="school">🎓 示范大学 · 计算机科学</p>
            <p class="join-date">📅 2026年3月加入</p>
          </div>

          <div class="stats-grid">
            <div class="stat-item">
              <span class="stat-num">12</span>
              <span class="stat-label">已发布</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">8</span>
              <span class="stat-label">已售出</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">4.8</span>
              <span class="stat-label">评分</span>
            </div>
          </div>

          <button class="edit-btn">✏️ 编辑资料</button>
        </div>
      </div>

      <!-- 右侧内容区 -->
      <div class="user-content">
        <!-- 功能菜单 -->
        <div class="menu-section">
          <h3>我的交易</h3>
          <div class="menu-grid">
            <div class="menu-item">📦<span>我的发布</span></div>
            <div class="menu-item">❤️<span>我的收藏</span></div>
            <div class="menu-item">📋<span>浏览记录</span></div>
            <div class="menu-item">🤝<span>我的拼单</span></div>
          </div>
        </div>

        <div class="menu-section">
          <h3>消息与互动</h3>
          <div class="menu-grid">
            <div class="menu-item">💬<span>私信</span></div>
            <div class="menu-item">🔔<span>系统通知</span></div>
            <div class="menu-item">👍<span>我的评价</span></div>
            <div class="menu-item">⭐<span>信誉分</span></div>
          </div>
        </div>

        <div class="menu-section">
          <h3>设置</h3>
          <div class="menu-grid">
            <div class="menu-item">⚙️<span>账号设置</span></div>
            <div class="menu-item">🔒<span>隐私管理</span></div>
            <div class="menu-item">📞<span>联系客服</span></div>
            <div class="menu-item">❓<span>帮助中心</span></div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
</script>

<style scoped>
.page { padding: 0; }
.page-header { text-align: center; padding: 32px 0 8px; }
.page-header h1 { font-size: 28px; margin-bottom: 8px; }
.page-header p { color: #6b7280; font-size: 15px; }

.user-layout { display: flex; gap: 24px; margin-top: 24px; align-items: flex-start; }

/* 左侧卡片 */
.user-sidebar { width: 280px; flex-shrink: 0; }
.user-card {
  background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;
  padding: 28px 24px; text-align: center;
}
.avatar-section { margin-bottom: 20px; }
.avatar {
  width: 80px; height: 80px; border-radius: 50%;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  display: flex; align-items: center; justify-content: center;
  font-size: 40px; margin: 0 auto 12px;
}
.avatar-section h2 { font-size: 20px; margin-bottom: 4px; }
.school { font-size: 13px; color: #6b7280; margin-bottom: 2px; }
.join-date { font-size: 12px; color: #9ca3af; }

.stats-grid {
  display: flex; justify-content: space-around; padding: 16px 0;
  border-top: 1px solid #f3f4f6; border-bottom: 1px solid #f3f4f6; margin-bottom: 16px;
}
.stat-item { text-align: center; }
.stat-num { display: block; font-size: 20px; font-weight: 700; color: #2563eb; }
.stat-label { font-size: 12px; color: #9ca3af; }

.edit-btn {
  width: 100%; padding: 10px; background: #f3f4f6; border: none; border-radius: 8px;
  font-size: 14px; cursor: pointer; transition: all 0.2s; font-weight: 600;
}
.edit-btn:hover { background: #e5e7eb; }

/* 右侧内容 */
.user-content { flex: 1; }
.menu-section { margin-bottom: 24px; }
.menu-section h3 { font-size: 16px; margin-bottom: 12px; color: #374151; }

.menu-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px;
}
.menu-item {
  background: #fff; border: 1px solid #e5e7eb; border-radius: 10px;
  padding: 20px 12px; text-align: center; cursor: pointer; transition: all 0.2s;
  display: flex; flex-direction: column; align-items: center; gap: 8px; font-size: 24px;
}
.menu-item span { font-size: 13px; font-weight: 600; color: #374151; }
.menu-item:hover { border-color: #2563eb; box-shadow: 0 4px 12px rgba(0,0,0,0.06); }
</style>
