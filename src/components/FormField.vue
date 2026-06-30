<template>
  <div class="form-field">
    <label class="field-label">
      {{ label }}
      <span v-if="required" class="required-mark">*</span>
    </label>
    <slot></slot>
    <p v-if="error" class="field-error">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  required?: boolean
  error?: string
}>()
</script>

<style scoped>
.form-field {
  margin-bottom: 20px;
}

.field-label {
  display: block;
  font-weight: 600;
  font-size: 14px;
  color: #374151;
  margin-bottom: 6px;
}

.required-mark {
  color: #EF4444;
  margin-left: 2px;
}

.field-error {
  margin: 4px 0 0;
  font-size: 12px;
  color: #EF4444;
  line-height: 1.4;
}
</style>
