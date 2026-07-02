import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getUsers, type User } from '@/api/user'

const STORAGE_KEY = 'campus-market-current-user'

export const useUserStore = defineStore('user', () => {
  // ===== 状态 =====
  const isLoggedIn = ref(false)
  const currentUser = ref<User | null>(null)

  // ===== Getters =====
  const displayName = computed(() => currentUser.value?.name || '未登录')

  const userDescription = computed(() => {
    if (!currentUser.value) return '请先登录'
    return `${currentUser.value.college} · ${currentUser.value.grade}`
  })

  const userAvatar = computed(() => {
    if (!currentUser.value) return '👤'
    return currentUser.value.name.slice(0, 1)
  })

  const username = computed(() => currentUser.value?.username || '')

  // ===== Actions =====

  /** 登录：从 JSON Server 查询用户并校验密码 */
  async function login(inputUsername: string, password: string) {
    const res = await getUsers()
    const users: User[] = res.data

    const user = users.find(
      (u) => u.username === inputUsername && u.password === password,
    )

    if (!user) {
      throw new Error('账号或密码错误')
    }

    currentUser.value = user
    isLoggedIn.value = true
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  }

  /** 刷新页面后从 localStorage 恢复登录状态 */
  function restoreLogin() {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return

    try {
      const user: User = JSON.parse(raw)
      currentUser.value = user
      isLoggedIn.value = true
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  /** 退出登录：清空 Pinia 和 localStorage */
  function logout() {
    currentUser.value = null
    isLoggedIn.value = false
    localStorage.removeItem(STORAGE_KEY)
  }

  /** 更新个人资料（仅修改本地状态，不写回 JSON Server） */
  function updateProfile(profile: Partial<Pick<User, 'name' | 'college' | 'grade' | 'avatar' | 'bio'>>) {
    if (!currentUser.value) return
    if (profile.name !== undefined) currentUser.value.name = profile.name
    if (profile.college !== undefined) currentUser.value.college = profile.college
    if (profile.grade !== undefined) currentUser.value.grade = profile.grade
    if (profile.avatar !== undefined) currentUser.value.avatar = profile.avatar
    if (profile.bio !== undefined) currentUser.value.bio = profile.bio
    // 同步更新 localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser.value))
  }

  return {
    // state
    isLoggedIn,
    currentUser,
    // getters
    displayName,
    userDescription,
    userAvatar,
    username,
    // actions
    login,
    restoreLogin,
    logout,
    updateProfile,
  }
})
