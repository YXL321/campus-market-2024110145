<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 模拟列表数据
const items = ref([
  { id: 1, title: '二手教材 - 高等数学', price: 25, seller: '张三', time: '2026-06-27' },
  { id: 2, title: '机械键盘 - Cherry MX', price: 150, seller: '李四', time: '2026-06-26' },
  { id: 3, title: '二手自行车', price: 300, seller: '王五', time: '2026-06-25' },
  { id: 4, title: '考研资料全套', price: 80, seller: '赵六', time: '2026-06-24' },
  { id: 5, title: '台灯 LED 护眼', price: 45, seller: '孙七', time: '2026-06-23' },
])

function goToDetail(id: number) {
  router.push({ name: 'Detail', params: { id } })
}
</script>

<template>
  <div class="list-view">
    <h1>📋 列表页</h1>
    <p>浏览校园集市中的商品与信息</p>

    <div class="list-container">
      <div
        v-for="item in items"
        :key="item.id"
        class="list-item"
        @click="goToDetail(item.id)"
      >
        <div class="item-info">
          <h3>{{ item.title }}</h3>
          <span class="item-seller">{{ item.seller }} · {{ item.time }}</span>
        </div>
        <div class="item-price">¥{{ item.price }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.list-view {
  padding: 16px;
}

h1 {
  margin-bottom: 8px;
}

.list-container {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.list-item:hover {
  background-color: #f5f5f5;
}

.item-info h3 {
  margin: 0 0 4px 0;
  font-size: 16px;
}

.item-seller {
  font-size: 13px;
  color: #888;
}

.item-price {
  font-size: 18px;
  font-weight: bold;
  color: #e74c3c;
}
</style>
