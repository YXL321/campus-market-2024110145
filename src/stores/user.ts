import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  // ===== 模拟用户状态 =====
  const username = ref('校园用户')
  const nickname = ref('校园用户')
  const avatar = ref('🐱')
  const school = ref('示范大学')
  const department = ref('计算机科学')
  const grade = ref('2024级')
  const joinDate = ref('2026-03')
  const isLoggedIn = ref(true)

  // ===== Getters =====
  const displayName = computed(() => nickname.value || username.value)

  const fullSchool = computed(() => {
    if (school.value && department.value) {
      return `${school.value} · ${department.value}`
    }
    return school.value || department.value || ''
  })

  const schoolWithGrade = computed(() => {
    if (fullSchool.value && grade.value) {
      return `${fullSchool.value} · ${grade.value}`
    }
    return fullSchool.value || grade.value || ''
  })

  // ===== Actions =====
  function updateProfile(profile: Partial<{
    username: string
    nickname: string
    avatar: string
    school: string
    department: string
    grade: string
  }>) {
    if (profile.username !== undefined) username.value = profile.username
    if (profile.nickname !== undefined) nickname.value = profile.nickname
    if (profile.avatar !== undefined) avatar.value = profile.avatar
    if (profile.school !== undefined) school.value = profile.school
    if (profile.department !== undefined) department.value = profile.department
    if (profile.grade !== undefined) grade.value = profile.grade
  }

  return {
    // state
    username,
    nickname,
    avatar,
    school,
    department,
    grade,
    joinDate,
    isLoggedIn,
    // getters
    displayName,
    fullSchool,
    schoolWithGrade,
    // actions
    updateProfile,
  }
})
