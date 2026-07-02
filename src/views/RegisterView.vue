<template>
  <main class="auth-page">
    <div class="auth-card">
      <div class="auth-header">
        <h1>📝 注册校园轻集市</h1>
        <p>创建账号后，可以发布信息、收藏内容并进入个人中心</p>
      </div>

      <form class="auth-form" @submit.prevent="handleRegister">
        <FormField label="用户名" :required="true" :error="errors.username">
          <input
            v-model.trim="form.username"
            type="text"
            placeholder="请输入用户名"
            @input="clearErrors"
          />
        </FormField>

        <FormField label="密码" :required="true" :error="errors.password">
          <input
            v-model.trim="form.password"
            type="password"
            placeholder="至少6位密码"
            @input="clearErrors"
          />
        </FormField>

        <FormField label="显示名称" :required="true" :error="errors.name">
          <input
            v-model.trim="form.name"
            type="text"
            placeholder="发布信息时对外显示的名称"
            @input="clearErrors"
          />
        </FormField>

        <FormField label="学院" :required="true" :error="errors.college">
          <input
            v-model.trim="form.college"
            type="text"
            placeholder="例如：计算机学院"
            @input="clearErrors"
          />
        </FormField>

        <FormField label="年级" :required="true" :error="errors.grade">
          <input
            v-model.trim="form.grade"
            type="text"
            placeholder="例如：2023级"
            @input="clearErrors"
          />
        </FormField>

        <p v-if="submitError" class="submit-error">{{ submitError }}</p>

        <button class="btn-primary" type="submit" :disabled="submitting">
          {{ submitting ? '⏳ 注册中...' : '注册' }}
        </button>
      </form>

      <p class="switch-hint">
        已有账号？
        <RouterLink to="/login">去登录</RouterLink>
      </p>
    </div>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import FormField from '@/components/FormField.vue'
import { createUser, getUsers } from '@/api/user'

const router = useRouter()

const submitting = ref(false)
const submitError = ref('')

const form = reactive({
  username: '',
  password: '',
  name: '',
  college: '',
  grade: '',
})

const errors = reactive<Record<string, string>>({})

function clearErrors() {
  Object.keys(errors).forEach((k) => (errors[k] = ''))
  submitError.value = ''
}

function validateForm(): boolean {
  clearErrors()
  if (!form.username) errors.username = '请输入用户名'
  if (!form.password) errors.password = '请输入密码'
  else if (form.password.length < 6) errors.password = '密码长度不能少于6位'
  if (!form.name) errors.name = '请输入显示名称'
  if (!form.college) errors.college = '请输入学院'
  if (!form.grade) errors.grade = '请输入年级'
  return Object.values(errors).every((v) => !v)
}

async function handleRegister() {
  if (!validateForm()) return

  submitting.value = true
  try {
    // 检查用户名是否已存在
    const res = await getUsers()
    const exists = res.data.some((u) => u.username === form.username)
    if (exists) {
      errors.username = '用户名已存在，请换一个'
      return
    }

    await createUser({
      username: form.username,
      password: form.password,
      name: form.name,
      college: form.college,
      grade: form.grade,
      avatar: '',
      bio: '这个同学还没有填写个人简介。',
    })

    alert('🎉 注册成功！请登录')
    router.push('/login')
  } catch (err) {
    console.error(err)
    submitError.value = '注册失败，请检查 Mock 服务是否正常运行'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: calc(100vh - 120px);
  display: grid;
  place-items: center;
  padding: 24px;
}

.auth-card {
  width: 440px;
  background: #fff;
  border: 1px solid #E5E7EB;
  border-radius: 16px;
  padding: 36px 32px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
}

.auth-header {
  text-align: center;
  margin-bottom: 28px;
}
.auth-header h1 {
  font-size: 24px;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #4285F4, #A78BFA);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.auth-header p {
  color: #6B7280;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
}

.auth-form { display: flex; flex-direction: column; gap: 18px; }

.auth-form :deep(input) {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #D1D5DB;
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 14px;
  background: #F9FAFB;
  transition: all 0.2s;
  font-family: inherit;
}
.auth-form :deep(input:focus) {
  outline: none;
  border-color: #4285F4;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(66,133,244,0.1);
}

.submit-error {
  margin: 0;
  color: #DC2626;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
}

.btn-primary {
  border: none;
  border-radius: 12px;
  padding: 13px;
  cursor: pointer;
  background: linear-gradient(135deg, #4285F4, #A78BFA);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  transition: all 0.25s;
  font-family: inherit;
}
.btn-primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(66,133,244,0.35);
}
.btn-primary:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.switch-hint {
  margin: 20px 0 0;
  text-align: center;
  color: #6B7280;
  font-size: 14px;
}
.switch-hint a {
  color: #4285F4;
  font-weight: 600;
  text-decoration: none;
}
</style>
