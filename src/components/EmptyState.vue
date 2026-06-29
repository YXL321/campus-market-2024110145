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
  padding: 72px 24px;
}

.empty-icon {
  font-size: 64px;
  display: block;
  margin-bottom: 18px;
  filter: grayscale(0.2);
  opacity: 0.85;
}

.empty-state h3 {
  font-size: 18px;
  color: #6B7280;
  margin-bottom: 8px;
  margin-top: 0;
  font-weight: 600;
}

.empty-state p {
  font-size: 14px;
  color: #9CA3AF;
  margin: 0;
}
</style>
