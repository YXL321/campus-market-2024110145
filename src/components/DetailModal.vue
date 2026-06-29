<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="visible" class="modal-overlay" @click.self="close">
        <div class="modal-container">
          <!-- 关闭按钮 -->
          <button class="modal-close" @click="close" title="关闭">✕</button>

          <!-- 头部 -->
          <div class="modal-header">
            <div class="modal-icon">{{ icon }}</div>
            <div class="modal-title-row">
              <h2>{{ title }}</h2>
              <span class="modal-status" :class="statusClass">{{ statusText }}</span>
            </div>
            <slot name="subtitle"></slot>
          </div>

          <!-- 内容区 -->
          <div class="modal-body">
            <slot name="body">
              <p class="modal-desc">{{ description }}</p>
            </slot>
          </div>

          <!-- Meta 信息网格 -->
          <div class="modal-meta">
            <slot name="meta"></slot>
          </div>

          <!-- 底部操作区 -->
          <div class="modal-footer">
            <slot name="actions">
              <button class="btn-secondary" @click="close">关闭</button>
            </slot>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'

const props = defineProps<{
  visible: boolean
  title: string
  description?: string
  icon?: string
  status?: string
}>()

const emit = defineEmits<{
  close: []
}>()

function close() {
  emit('close')
}

// ESC 关闭
watch(
  () => props.visible,
  (val) => {
    if (val) {
      const handler = (e: KeyboardEvent) => {
        if (e.key === 'Escape') close()
      }
      document.addEventListener('keydown', handler)
      // 阻止背景滚动
      document.body.style.overflow = 'hidden'
      // 清理
      watch(
        () => props.visible,
        (v) => {
          if (!v) {
            document.removeEventListener('keydown', handler)
            document.body.style.overflow = ''
          }
        },
        { once: true },
      )
    }
  },
)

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
/* 遮罩 */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  padding: 24px;
}

/* 容器 */
.modal-container {
  position: relative;
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: #fff;
  border-radius: 20px;
  box-shadow:
    0 25px 60px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(255, 255, 255, 0.5) inset;
  padding: 36px 32px 28px;
}

/* 关闭按钮 */
.modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #f3f4f6;
  color: #6b7280;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  line-height: 1;
}
.modal-close:hover {
  background: #fee2e2;
  color: #dc2626;
}

/* 头部 */
.modal-header {
  text-align: center;
  margin-bottom: 24px;
}

.modal-icon {
  font-size: 56px;
  margin-bottom: 12px;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
}

.modal-title-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.modal-title-row h2 {
  font-size: 22px;
  color: #1f2937;
  margin: 0;
}

.modal-status {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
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

/* 正文 */
.modal-body {
  margin-bottom: 20px;
}

.modal-desc {
  font-size: 15px;
  color: #4b5563;
  line-height: 1.8;
  margin: 0;
}

/* Meta 网格 */
.modal-meta {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 24px;
  padding: 16px;
  background: #f9fafb;
  border-radius: 12px;
}

/* 底部 */
.modal-footer {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.btn-secondary {
  padding: 10px 24px;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  background: #fff;
  color: #374151;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-secondary:hover {
  background: #f3f4f6;
  border-color: #d1d5db;
}

/* 过渡动画 */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-enter-from {
  opacity: 0;
}
.modal-enter-from .modal-container {
  opacity: 0;
  transform: scale(0.9) translateY(20px);
}

.modal-leave-to {
  opacity: 0;
}
.modal-leave-to .modal-container {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}
</style>
