<template>
  <div class="search-bar">
    <span class="search-icon">🔍</span>
    <input
      :value="modelValue"
      type="text"
      :placeholder="placeholder"
      @input="handleInput"
    />
    <button
      v-if="modelValue"
      type="button"
      class="clear-btn"
      @click="$emit('update:modelValue', '')"
    >
      ✕ 清空
    </button>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
  }>(),
  {
    placeholder: '请输入关键词搜索',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  border-radius: 12px;
  background: #fff;
  border: 1px solid #F3F4F6;
  margin-bottom: 20px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
  transition: border-color 0.2s;
}
.search-bar:focus-within {
  border-color: #4285F4;
}

.search-icon {
  font-size: 16px;
  flex-shrink: 0;
}

.search-bar input {
  flex: 1;
  border: none;
  outline: none;
  padding: 4px 0;
  font-size: 14px;
  background: transparent;
  font-family: inherit;
}

.clear-btn {
  border: none;
  border-radius: 8px;
  padding: 5px 12px;
  cursor: pointer;
  background: #F3F4F6;
  color: #6B7280;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s;
  font-family: inherit;
  flex-shrink: 0;
}
.clear-btn:hover {
  background: #E5E7EB;
  color: #374151;
}
</style>
