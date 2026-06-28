<script setup lang="ts">
import { ref } from 'vue'

const title = ref('')
const description = ref('')
const price = ref('')

function handlePublish() {
  if (title.value && description.value) {
    alert(`发布成功！\n标题：${title.value}\n价格：¥${price.value || '面议'}`)
    title.value = ''
    description.value = ''
    price.value = ''
  } else {
    alert('请填写标题和描述')
  }
}
</script>

<template>
  <div class="publish-view">
    <h1>✏️ 发布页</h1>
    <p>发布您的商品或信息</p>

    <form class="publish-form" @submit.prevent="handlePublish">
      <div class="form-group">
        <label for="title">标题</label>
        <input
          id="title"
          v-model="title"
          type="text"
          placeholder="请输入商品标题"
          required
        />
      </div>

      <div class="form-group">
        <label for="price">价格（¥）</label>
        <input
          id="price"
          v-model="price"
          type="number"
          placeholder="请输入价格，留空表示面议"
        />
      </div>

      <div class="form-group">
        <label for="desc">描述</label>
        <textarea
          id="desc"
          v-model="description"
          rows="5"
          placeholder="请描述您的商品或信息"
          required
        ></textarea>
      </div>

      <button type="submit" class="submit-btn">发布</button>
    </form>
  </div>
</template>

<style scoped>
.publish-view {
  padding: 16px;
}

h1 {
  margin-bottom: 8px;
}

.publish-form {
  margin-top: 20px;
  max-width: 480px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-weight: 500;
  color: #333;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background-color: #409eff;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-btn:hover {
  background-color: #337ecc;
}
</style>
