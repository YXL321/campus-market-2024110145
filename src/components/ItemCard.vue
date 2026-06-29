<template>
  <div class="item-card" @click="$emit('click')">
    <div class="card-accent"></div>
    <div class="card-header">
      <slot name="header">
        <span class="card-tag">{{ tag }}</span>
        <span class="card-status" :class="statusClass">{{ statusText }}</span>
      </slot>
    </div>
    <h3 class="card-title">{{ title }}</h3>
    <p class="card-desc">{{ description }}</p>
    <div class="card-info">
      <slot name="info"></slot>
    </div>
    <div class="card-footer">
      <slot name="footer"></slot>
    </div>
    <div class="card-hint">
      <span>点击查看详情 →</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  description: string
  tag?: string
  status?: string
}>()

defineEmits<{
  click: []
}>()

const statusClass = computed(() => {
  if (!props.status) return ''
  const map: Record<string, string> = {
    open: 'status-open',
    closed: 'status-closed',
    done: 'status-done',
    assigned: 'status-assigned',
  }
  return map[props.status] || ''
})

const statusText = computed(() => {
  if (!props.status) return ''
  const map: Record<string, string> = {
    open: '进行中',
    closed: '已关闭',
    done: '已完成',
    assigned: '已接单',
  }
  return map[props.status] || props.status
})
</script>

<style scoped>
.item-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 20px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.card-accent {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #2563eb, #7c3aed, #f59e0b);
  opacity: 0;
  transition: opacity 0.3s;
}

.item-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(37, 99, 235, 0.1);
  border-color: #c7d2fe;
}

.item-card:hover .card-accent {
  opacity: 1;
}

.item-card:hover .card-hint {
  opacity: 1;
  transform: translateY(0);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.card-tag {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 20px;
  background: #eff6ff;
  color: #2563eb;
}

.card-status {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
}

.status-open {
  background: #d1fae5;
  color: #059669;
}
.status-closed {
  background: #f3f4f6;
  color: #6b7280;
}
.status-done {
  background: #dbeafe;
  color: #1d4ed8;
}
.status-assigned {
  background: #fef3c7;
  color: #d97706;
}

.card-title {
  font-size: 16px;
  margin-bottom: 8px;
  color: #1f2937;
}

.card-desc {
  font-size: 13px;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 12px;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-info {
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
}

.card-footer {
  padding-top: 12px;
  border-top: 1px solid #f3f4f6;
}

.card-hint {
  text-align: center;
  font-size: 12px;
  color: #2563eb;
  margin-top: 10px;
  opacity: 0;
  transform: translateY(-4px);
  transition: all 0.3s;
  font-weight: 500;
}
</style>
