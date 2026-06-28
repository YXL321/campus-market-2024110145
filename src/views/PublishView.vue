<template>
  <main class="page">
    <div class="page-header">
      <h1>✏️ 发布信息</h1>
      <p>发布商品、失物招领、拼单或跑腿信息，让校园生活更便捷</p>
    </div>

    <div class="publish-container">
      <!-- 类型选择 -->
      <div class="type-selector">
        <label>信息类型</label>
        <div class="type-grid">
          <span class="type-card active">🛒 二手商品</span>
          <span class="type-card">🔍 失物招领</span>
          <span class="type-card">🤝 拼单搭子</span>
          <span class="type-card">🏃 跑腿委托</span>
        </div>
      </div>

      <!-- 表单 -->
      <form class="publish-form" @submit.prevent>
        <div class="form-group">
          <label>标题</label>
          <input type="text" placeholder="请输入信息标题，简明扼要" />
        </div>

        <div class="form-row">
          <div class="form-group flex-2">
            <label>描述</label>
            <textarea rows="5" placeholder="详细描述你的商品或需求，越详细越容易成交哦~"></textarea>
          </div>
          <div class="form-group flex-1">
            <label>分类</label>
            <select>
              <option>请选择分类</option>
              <option>📚 教材教辅</option>
              <option>💻 数码电子</option>
              <option>🏠 生活用品</option>
              <option>🚲 出行工具</option>
              <option>🎮 娱乐休闲</option>
              <option>📝 学习资料</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group flex-1">
            <label>价格（¥）</label>
            <input type="number" placeholder="留空表示面议" />
          </div>
          <div class="form-group flex-1">
            <label>联系方式</label>
            <input type="text" placeholder="微信/QQ/手机号" />
          </div>
          <div class="form-group flex-1">
            <label>所在校区</label>
            <select>
              <option>主校区</option>
              <option>东校区</option>
              <option>西校区</option>
              <option>南校区</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>图片上传</label>
          <div class="upload-area">
            <span class="upload-icon">📷</span>
            <span>点击或拖拽上传图片（最多9张）</span>
          </div>
        </div>

        <button type="submit" class="submit-btn">🚀 立即发布</button>
      </form>
    </div>
  </main>
</template>

<script setup lang="ts">
</script>

<style scoped>
.page { padding: 0; display: flex; flex-direction: column; align-items: center; }

.page-header { text-align: center; padding: 32px 0 8px; }
.page-header h1 { font-size: 28px; margin-bottom: 8px; }
.page-header p { color: #6b7280; font-size: 15px; }

.publish-container {
  width: 100%; max-width: 720px; margin-top: 24px;
}

.type-selector { margin-bottom: 24px; }
.type-selector label { display: block; font-weight: 600; margin-bottom: 10px; font-size: 15px; }
.type-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.type-card {
  padding: 12px; text-align: center; border-radius: 8px; font-size: 14px;
  background: #fff; border: 1px solid #e5e7eb; cursor: pointer; transition: all 0.2s;
}
.type-card:hover { border-color: #2563eb; }
.type-card.active { background: #eff6ff; border-color: #2563eb; color: #2563eb; font-weight: 600; }

.publish-form {
  background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 28px;
}

.form-group { margin-bottom: 20px; }
.form-group label { display: block; font-weight: 600; margin-bottom: 6px; font-size: 14px; color: #374151; }

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%; padding: 10px 14px; border: 1px solid #d1d5db; border-radius: 8px;
  font-size: 14px; background: #f9fafb; transition: all 0.2s; box-sizing: border-box;
  font-family: inherit;
}
.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none; border-color: #2563eb; background: #fff; box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
}

.form-row { display: flex; gap: 16px; }
.flex-1 { flex: 1; }
.flex-2 { flex: 2; }

.upload-area {
  border: 2px dashed #d1d5db; border-radius: 8px; padding: 32px;
  text-align: center; color: #9ca3af; cursor: pointer; transition: all 0.2s;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
}
.upload-area:hover { border-color: #2563eb; color: #2563eb; }
.upload-icon { font-size: 36px; }

.submit-btn {
  width: 100%; padding: 14px; background: linear-gradient(135deg, #2563eb, #4f46e5);
  color: #fff; border: none; border-radius: 10px; font-size: 17px; font-weight: 600;
  cursor: pointer; transition: all 0.2s; margin-top: 8px;
}
.submit-btn:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(37,99,235,0.3); }
</style>
