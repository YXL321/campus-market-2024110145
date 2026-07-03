import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

const pinia = createPinia()
app.use(pinia)
app.use(router)

// 路由守卫之前恢复登录状态，避免闪现登录页
import { useUserStore } from './stores/user'
const userStore = useUserStore()
userStore.restoreLogin()

app.mount('#app')
