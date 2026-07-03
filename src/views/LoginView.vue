<template>
  <main class="auth-page">
    <div class="auth-card">
      <div class="auth-header">
        <h1>🔐 登录校园轻集市</h1>
        <p>登录后可以发布信息、收藏内容并进入个人中心</p>
      </div>

      <form class="auth-form" @submit.prevent="handleLogin">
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
            placeholder="请输入密码"
            @input="clearErrors"
          />
        </FormField>

        <label class="remember-me">
          <input type="checkbox" v-model="rememberMe" />
          <span>记住此账号</span>
        </label>

        <p v-if="loginError" class="login-error">{{ loginError }}</p>

        <button class="btn-primary" type="submit" :disabled="submitting">
          {{ submitting ? '⏳ 登录中...' : '登录' }}
        </button>
      </form>

      <p class="switch-hint">
        还没有账号？
        <RouterLink to="/register">去注册</RouterLink>
      </p>

      <div class="test-hint">
        <p>💡 测试账号：student / 123456</p>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import FormField from '@/components/FormField.vue'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const REMEMBER_KEY = 'campus-market-remembered-username'

const submitting = ref(false)
const loginError = ref('')
const rememberMe = ref(false)

const form = reactive({
  username: '',
  password: '',
})

// 页面加载时恢复记住的账号
function loadRememberedUsername() {
  const saved = localStorage.getItem(REMEMBER_KEY)
  if (saved) {
    form.username = saved
    rememberMe.value = true
  }
}
loadRememberedUsername()

const errors = reactive<Record<string, string>>({})

function clearErrors() {
  errors.username = ''
  errors.password = ''
  loginError.value = ''
}

function validateForm(): boolean {
  clearErrors()
  if (!form.username) errors.username = '请输入用户名'
  if (!form.password) errors.password = '请输入密码'
  return !errors.username && !errors.password
}

async function handleLogin() {
  if (!validateForm()) return

  submitting.value = true
  try {
    await userStore.login(form.username, form.password)

    // 记住此账号
    if (rememberMe.value) {
      localStorage.setItem(REMEMBER_KEY, form.username)
    } else {
      localStorage.removeItem(REMEMBER_KEY)
    }

    // 登录后跳回之前想访问的页面，或默认到个人中心
    const redirect = (route.query.redirect as string) || '/user'
    router.push(redirect)
  } catch {
    loginError.value = '账号或密码错误，请检查后重试'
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
  width: 420px;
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

.login-error {
  margin: 0;
  color: #DC2626;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #6B7280;
  cursor: pointer;
  user-select: none;
}
.remember-me input[type='checkbox'] {
  width: 16px;
  height: 16px;
  accent-color: #4285F4;
  cursor: pointer;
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

.test-hint {
  margin-top: 12px;
  text-align: center;
  font-size: 12px;
  color: #9CA3AF;
}
.test-hint p { margin: 0; }
</style>
