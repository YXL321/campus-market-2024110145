import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface FavoriteItem {
  type: 'trade' | 'lostFound' | 'groupBuy' | 'errand'
  id: number | string
  title: string
  addedAt: string
}

const STORAGE_KEY = 'campus-market-favorites'

/** 从 localStorage 读取收藏数据 */
function loadFromStorage(): FavoriteItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // 数据损坏则丢弃
  }
  return []
}

/** 保存收藏数据到 localStorage */
function saveToStorage(items: FavoriteItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // localStorage 满或其他异常，静默忽略
  }
}

export const useFavoriteStore = defineStore('favorite', () => {
  // ===== 状态：收藏列表（localStorage 持久化） =====
  const items = ref<FavoriteItem[]>(loadFromStorage())

  // ===== 自动持久化：items 变化时写入 localStorage =====
  watch(
    items,
    (val) => saveToStorage(val),
    { deep: true },
  )

  // ===== Getters =====
  const count = computed(() => items.value.length)

  /**
   * 判断某个项目是否已收藏
   * @param type 业务类型
   * @param id   项目 ID
   */
  function isFavorite(type: FavoriteItem['type'], id: number | string): boolean {
    return items.value.some((item) => item.type === type && item.id === id)
  }

  /** 按类型分组的收藏数量 */
  const countByType = computed(() => {
    const map: Record<string, number> = { trade: 0, lostFound: 0, groupBuy: 0, errand: 0 }
    items.value.forEach((item) => {
      map[item.type] = (map[item.type] || 0) + 1
    })
    return map
  })

  // ===== Actions =====

  /**
   * 切换收藏状态：已收藏则取消，未收藏则添加
   */
  function toggleFavorite(
    type: FavoriteItem['type'],
    id: number | string,
    title: string = '',
  ) {
    const index = items.value.findIndex(
      (item) => item.type === type && item.id === id,
    )
    if (index >= 0) {
      items.value.splice(index, 1)
    } else {
      const now = new Date()
      const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      items.value.push({
        type,
        id,
        title: title || `项目 #${id}`,
        addedAt: timeStr,
      })
    }
  }

  /**
   * 移除指定收藏
   */
  function removeFavorite(type: FavoriteItem['type'], id: number | string) {
    const index = items.value.findIndex(
      (item) => item.type === type && item.id === id,
    )
    if (index >= 0) {
      items.value.splice(index, 1)
    }
  }

  /** 清空所有收藏 */
  function clearAll() {
    items.value = []
  }

  return {
    // state
    items,
    // getters
    count,
    isFavorite,
    countByType,
    // actions
    toggleFavorite,
    removeFavorite,
    clearAll,
  }
})
