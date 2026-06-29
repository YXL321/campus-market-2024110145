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
  background: #FFFFFF;
  border: 1px solid #F3F4F6;
  border-radius: 12px;
  padding: 22px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}

.card-accent {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #4285F4, #A78BFA, #FB923C);
  opacity: 0;
  transition: opacity 0.3s;
}

.item-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 32px rgba(66, 133, 244, 0.1);
  border-color: #E5E7EB;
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
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 6px;
  background: rgba(66, 133, 244, 0.08);
  color: #4285F4;
  letter-spacing: 0.3px;
}

.card-status {
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 6px;
  font-weight: 600;
}

.status-open {
  background: rgba(52, 211, 153, 0.1);
  color: #34D399;
}
.status-closed {
  background: #F3F4F6;
  color: #9CA3AF;
}
.status-done {
  background: rgba(66, 133, 244, 0.08);
  color: #4285F4;
}
.status-assigned {
  background: rgba(251, 146, 60, 0.1);
  color: #FB923C;
}

.card-title {
  font-size: 16px;
  margin-bottom: 6px;
  color: #1F2937;
  font-weight: 600;
  line-height: 1.4;
}

.card-desc {
  font-size: 13px;
  color: #6B7280;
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
  color: #9CA3AF;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  gap: 4px;
}

.card-footer {
  padding-top: 12px;
  border-top: 1px solid #F3F4F6;
}

.card-hint {
  text-align: center;
  font-size: 12px;
  color: #4285F4;
  margin-top: 10px;
  opacity: 0;
  transform: translateY(-4px);
  transition: all 0.3s;
  font-weight: 500;
}
</style>
