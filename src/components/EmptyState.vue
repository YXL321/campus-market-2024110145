<template>
  <div class="empty-state">
    <span class="empty-icon">{{ icon }}</span>
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    icon?: string
    title?: string
    description?: string
  }>(),
  {
    icon: '📭',
    title: '暂无数据',
    description: '这里还没有内容，快去发布第一条吧~',
  },
)
</script>

<style scoped>
.empty-state {
  text-align: center;
  padding: 64px 24px;
  color: #9ca3af;
}

.empty-icon {
  font-size: 64px;
  display: block;
  margin-bottom: 16px;
}

.empty-state h3 {
  font-size: 18px;
  color: #6b7280;
  margin-bottom: 6px;
  margin-top: 0;
}

.empty-state p {
  font-size: 14px;
  margin: 0;
}
</style>
