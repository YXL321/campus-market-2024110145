<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
const itemId = route.params.id
</script>

<template>
  <div class="detail-view">
    <h1>📄 详情页</h1>
    <p>当前查看的商品 ID：<strong>{{ itemId }}</strong></p>

    <div class="detail-card">
      <h2>商品详情</h2>
      <p>这里是商品 #{{ itemId }} 的详细信息展示区域。</p>
      <ul>
        <li>商品名称：示例商品 {{ itemId }}</li>
        <li>价格：¥{{ (Number(itemId) * 50) % 500 || 99 }}</li>
        <li>发布者：用户{{ itemId }}</li>
        <li>发布时间：2026-06-28</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.detail-view {
  padding: 16px;
}

h1 {
  margin-bottom: 8px;
}

.detail-card {
  margin-top: 20px;
  padding: 24px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: #fafafa;
}

.detail-card h2 {
  margin-top: 0;
  font-size: 18px;
}

.detail-card ul {
  padding-left: 20px;
}

.detail-card li {
  margin: 8px 0;
  color: #555;
}
</style>
