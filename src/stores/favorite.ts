import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface FavoriteItem {
  type: 'trade' | 'lostFound' | 'groupBuy' | 'errand'
  id: number | string
  title: string
  addedAt: string
}

export const useFavoriteStore = defineStore('favorite', () => {
  // ===== 状态：收藏列表（前端内存，刷新丢失） =====
  const items = ref<FavoriteItem[]>([])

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
