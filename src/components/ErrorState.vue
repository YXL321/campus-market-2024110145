<template>
  <div class="error-state">
    <span class="error-icon">⚠️</span>
    <h3>加载失败</h3>
    <p>{{ message }}</p>
    <button v-if="showRetry" type="button" @click="$emit('retry')">
      🔄 重新加载
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  message?: string
  showRetry?: boolean
}>()

defineEmits<{
  retry: []
}>()
</script>

<style scoped>
.error-state {
  padding: 40px 32px;
  text-align: center;
  background: #FEF2F2;
  border: 1px solid #FECACA;
  border-radius: 12px;
}

.error-icon {
  font-size: 36px;
  display: block;
  margin-bottom: 8px;
}

.error-state h3 {
  margin: 0 0 8px;
  color: #991B1B;
  font-size: 16px;
}

.error-state p {
  margin: 0 0 18px;
  color: #B91C1C;
  font-size: 14px;
}

.error-state button {
  border: none;
  border-radius: 10px;
  padding: 10px 20px;
  cursor: pointer;
  background: #DC2626;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s;
  font-family: inherit;
}
.error-state button:hover {
  background: #B91C1C;
}
</style>
