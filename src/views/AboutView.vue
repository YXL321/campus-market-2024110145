<template>
  <main class="page">
    <div class="page-header">
      <h1>🏫 关于我们</h1>
      <p>校园轻集市 — 让校园生活更简单、更温暖</p>
    </div>

    <div class="content-card">
      <section class="section">
        <h2>📖 平台简介</h2>
        <p>
          校园轻集市是一个专为在校大学生打造的一站式校园生活服务平台。
          我们致力于为同学们提供<strong>安全、便捷、高效</strong>的校内信息交流与交易体验，
          让每一件闲置物品找到新主人，让每一次拼单都轻松愉快，让每一次求助都能快速响应。
        </p>
      </section>

      <section class="section">
        <h2>🎯 核心功能</h2>
        <div class="feature-grid">
          <div class="feature-item">
            <span class="feature-icon">🔄</span>
            <div>
              <h3>二手交易</h3>
              <p>课本、数码、生活用品——闲置变宝，绿色环保</p>
            </div>
          </div>
          <div class="feature-item">
            <span class="feature-icon">🔍</span>
            <div>
              <h3>失物招领</h3>
              <p>丢了东西别着急，捡到东西别犹豫——让失物早日回家</p>
            </div>
          </div>
          <div class="feature-item">
            <span class="feature-icon">🤝</span>
            <div>
              <h3>拼单搭子</h3>
              <p>外卖拼单、团购凑单、组队学习——一起更划算</p>
            </div>
          </div>
          <div class="feature-item">
            <span class="feature-icon">🏃</span>
            <div>
              <h3>跑腿委托</h3>
              <p>取快递、代买日用品——忙不过来时，总有同学愿意帮忙</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <h2>💡 我们的理念</h2>
        <ul class="value-list">
          <li><strong>轻量简洁：</strong>不做大而全，只做小而美。界面清爽，操作简单，上手即用。</li>
          <li><strong>真实可信：</strong>基于校园实名认证，营造诚信友善的社区氛围。</li>
          <li><strong>服务校园：</strong>由在校学生发起，为在校学生服务，更懂你的校园生活。</li>
          <li><strong>连接你我：</strong>不只是交易平台，更是连接同学之间的温暖纽带。</li>
        </ul>
      </section>

      <section class="section">
        <h2>📧 联系我们</h2>
        <p>如有任何建议、反馈或合作意向，欢迎通过以下方式联系我们：</p>
        <div class="contact-list">
          <div class="contact-item">
            <span class="contact-label">📮 邮箱</span>
            <span>campusmarket@example.com</span>
          </div>
          <div class="contact-item">
            <span class="contact-label">📱 微信公众号</span>
            <span>校园轻集市</span>
          </div>
          <div class="contact-item">
            <span class="contact-label">🕐 值班时间</span>
            <span>周一至周五 9:00 - 18:00</span>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
</script>

<style scoped>
.page { padding: 0; }
.page-header {
  text-align: center;
  padding: 32px 0 8px;
}
.page-header h1 {
  font-size: 28px;
  margin-bottom: 8px;
}
.page-header p {
  color: #6b7280;
  font-size: 15px;
}

.content-card {
  max-width: 800px;
  margin: 24px auto 40px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 40px 48px;
}

.section {
  margin-bottom: 36px;
}
.section:last-child {
  margin-bottom: 0;
}
.section h2 {
  font-size: 20px;
  margin-bottom: 16px;
  color: #1f2937;
}
.section p {
  font-size: 15px;
  line-height: 1.8;
  color: #4b5563;
}

.feature-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.feature-item {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #f9fafb;
  border-radius: 10px;
  align-items: flex-start;
}
.feature-icon {
  font-size: 28px;
  flex-shrink: 0;
  line-height: 1;
}
.feature-item h3 {
  font-size: 15px;
  margin-bottom: 4px;
  color: #1f2937;
}
.feature-item p {
  font-size: 13px;
  color: #6b7280;
  line-height: 1.5;
}

.value-list {
  list-style: none;
  padding: 0;
}
.value-list li {
  padding: 10px 0;
  font-size: 15px;
  color: #4b5563;
  border-bottom: 1px solid #f3f4f6;
  line-height: 1.7;
}
.value-list li:last-child {
  border-bottom: none;
}
.value-list strong {
  color: #1f2937;
}

.contact-list {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.contact-item {
  display: flex;
  gap: 16px;
  font-size: 15px;
  color: #4b5563;
}
.contact-label {
  font-weight: 600;
  color: #1f2937;
  min-width: 120px;
}

@media (max-width: 768px) {
  .content-card {
    padding: 24px 20px;
    margin: 16px;
  }
  .feature-grid {
    grid-template-columns: 1fr;
  }
  .contact-item {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
