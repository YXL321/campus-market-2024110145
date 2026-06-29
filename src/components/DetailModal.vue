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

// ESC 关闭 + 背景滚动锁定
watch(
  () => props.visible,
  (val) => {
    if (val) {
      const handler = (e: KeyboardEvent) => {
        if (e.key === 'Escape') close()
      }
      document.addEventListener('keydown', handler)
      document.body.style.overflow = 'hidden'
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
  background: rgba(31, 41, 55, 0.35);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 24px;
}

/* 容器 */
.modal-container {
  position: relative;
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: #FFFFFF;
  border-radius: 20px;
  box-shadow:
    0 24px 56px rgba(0, 0, 0, 0.12),
    0 0 0 1px rgba(255, 255, 255, 0.6) inset;
  padding: 36px 32px 28px;
}

/* 关闭按钮 */
.modal-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #F3F4F6;
  color: #6B7280;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  line-height: 1;
}
.modal-close:hover {
  background: #FEE2E2;
  color: #EF4444;
}

/* 头部 */
.modal-header {
  text-align: center;
  margin-bottom: 24px;
}

.modal-icon {
  font-size: 56px;
  margin-bottom: 12px;
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.08));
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
  color: #1F2937;
  margin: 0;
  font-weight: 700;
}

.modal-status {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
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

/* 正文 */
.modal-body {
  margin-bottom: 20px;
}

.modal-desc {
  font-size: 15px;
  color: #4B5563;
  line-height: 1.8;
  margin: 0;
}

/* Meta 网格 */
.modal-meta {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 24px;
  padding: 18px;
  background: #F8F9FF;
  border-radius: 14px;
  border: 1px solid #F3F4F6;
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
  border: 1px solid #E5E7EB;
  background: #FFFFFF;
  color: #4B5563;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-secondary:hover {
  background: #F3F4F6;
  border-color: #D1D5DB;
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
  transform: scale(0.92) translateY(24px);
}

.modal-leave-to {
  opacity: 0;
}
.modal-leave-to .modal-container {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}
</style>
