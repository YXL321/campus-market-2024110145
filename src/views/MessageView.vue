<script setup lang="ts">
import { ref } from 'vue'

const messages = ref([
  { id: 1, from: '张三', content: '你好，这个商品还在吗？', time: '10:30', unread: true },
  { id: 2, from: '李四', content: '可以便宜一点吗？', time: '昨天', unread: true },
  { id: 3, from: '系统通知', content: '您的商品已通过审核', time: '6月26日', unread: false },
  { id: 4, from: '王五', content: '好的，明天见！', time: '6月25日', unread: false },
])
</script>

<template>
  <div class="message-view">
    <h1>💬 消息页</h1>
    <p>查看与买/卖家的对话</p>

    <div class="message-list">
      <div
        v-for="msg in messages"
        :key="msg.id"
        class="message-item"
        :class="{ unread: msg.unread }"
      >
        <div class="msg-avatar">{{ msg.from.charAt(0) }}</div>
        <div class="msg-content">
          <div class="msg-header">
            <span class="msg-from">{{ msg.from }}</span>
            <span class="msg-time">{{ msg.time }}</span>
          </div>
          <p class="msg-preview">{{ msg.content }}</p>
        </div>
        <span v-if="msg.unread" class="unread-dot"></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.message-view {
  padding: 16px;
}

h1 {
  margin-bottom: 8px;
}

.message-list {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.message-item {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
  gap: 12px;
}

.message-item:hover {
  background-color: #f5f5f5;
}

.message-item.unread {
  background-color: #f0f7ff;
}

.msg-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #409eff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: bold;
  flex-shrink: 0;
}

.msg-content {
  flex: 1;
  min-width: 0;
}

.msg-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.msg-from {
  font-weight: 500;
  font-size: 15px;
}

.msg-time {
  font-size: 12px;
  color: #999;
}

.msg-preview {
  margin: 0;
  font-size: 13px;
  color: #666;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.unread-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #e74c3c;
  flex-shrink: 0;
}
</style>
