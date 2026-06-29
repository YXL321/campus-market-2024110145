<template>
  <div class="item-card">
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
  border-radius: 12px;
  padding: 20px;
  transition: all 0.2s;
  cursor: pointer;
  display: flex;
  flex-direction: column;
}
.item-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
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
</style>
