<template>
  <main class="page">
    <div class="page-header">
      <h1>💬 消息中心</h1>
      <p>私信、系统通知、互动消息 —— 不错过每一条重要信息</p>
    </div>

    <div class="message-layout">
      <!-- 左侧会话列表 -->
      <div class="conversation-list">
        <div class="list-header">
          <span class="header-title">会话</span>
          <span class="badge">3 未读</span>
        </div>
        <div class="conv-item" v-for="conv in conversations" :key="conv.id" :class="{ unread: conv.unread }">
          <div class="avatar">{{ conv.avatar }}</div>
          <div class="conv-body">
            <div class="conv-top">
              <span class="conv-name">{{ conv.name }}</span>
              <span class="conv-time">{{ conv.time }}</span>
            </div>
            <p class="conv-preview">{{ conv.preview }}</p>
          </div>
          <span class="unread-dot" v-if="conv.unread"></span>
        </div>
      </div>

      <!-- 右侧聊天区域 -->
      <div class="chat-area">
        <div class="chat-empty">
          <span class="chat-empty-icon">💬</span>
          <h3>选择一条消息开始聊天</h3>
          <p>点击左侧会话查看详情</p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const conversations = [
  { id: 1, avatar: '张', name: '张三', preview: '你好，高等数学还在吗？我想要', time: '10:30', unread: true },
  { id: 2, avatar: '李', name: '李四', preview: '可以便宜一点吗？诚心要', time: '昨天', unread: true },
  { id: 3, avatar: '系', name: '系统通知', preview: '您的商品"机械键盘"审核已通过', time: '6月26日', unread: true },
  { id: 4, avatar: '王', name: '王五', preview: '好的，明天下午三点图书馆门口见！', time: '6月25日', unread: false },
  { id: 5, avatar: '赵', name: '赵六', preview: '请问键盘还在吗？什么轴的？', time: '6月24日', unread: false },
  { id: 6, avatar: '陈', name: '陈同学', preview: '拼单还差一个人，你要来吗？', time: '6月23日', unread: false },
]
</script>

<style scoped>
.page { padding: 0; }
.page-header { text-align: center; padding: 32px 0 8px; }
.page-header h1 { font-size: 28px; margin-bottom: 8px; }
.page-header p { color: #6b7280; font-size: 15px; }

.message-layout {
  display: flex; gap: 16px; margin-top: 24px; height: 600px;
}

/* 左侧会话列表 */
.conversation-list {
  width: 340px; background: #fff; border: 1px solid #e5e7eb;
  border-radius: 12px; overflow: hidden; display: flex; flex-direction: column;
}
.list-header {
  padding: 16px 20px; border-bottom: 1px solid #f3f4f6;
  display: flex; justify-content: space-between; align-items: center;
}
.header-title { font-weight: 700; font-size: 16px; }
.badge { font-size: 12px; background: #fee2e2; color: #dc2626; padding: 3px 10px; border-radius: 12px; font-weight: 600; }

.conv-item {
  display: flex; align-items: center; padding: 14px 20px; gap: 12px;
  cursor: pointer; transition: background 0.15s; border-bottom: 1px solid #f9fafb;
}
.conv-item:hover { background: #f9fafb; }
.conv-item.unread { background: #f0f7ff; }

.avatar {
  width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: #fff; display: flex; align-items: center; justify-content: center;
  font-size: 16px; font-weight: 700; flex-shrink: 0;
}
.conv-body { flex: 1; min-width: 0; }
.conv-top { display: flex; justify-content: space-between; margin-bottom: 4px; }
.conv-name { font-weight: 600; font-size: 14px; }
.conv-time { font-size: 11px; color: #9ca3af; }
.conv-preview { font-size: 13px; color: #6b7280; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin: 0; }
.unread-dot { width: 8px; height: 8px; border-radius: 50%; background: #dc2626; flex-shrink: 0; }

/* 右侧聊天区 */
.chat-area {
  flex: 1; background: #fff; border: 1px solid #e5e7eb;
  border-radius: 12px; display: flex; align-items: center; justify-content: center;
}
.chat-empty { text-align: center; color: #9ca3af; }
.chat-empty-icon { font-size: 64px; display: block; margin-bottom: 16px; }
.chat-empty h3 { font-size: 18px; color: #6b7280; margin-bottom: 6px; }
.chat-empty p { font-size: 14px; }
</style>
