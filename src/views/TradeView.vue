<template>
  <main class="page trade-page">
    <!-- 页面头部 -->
    <div class="page-hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1>🛒 二手交易</h1>
        <p>课本、数码、生活用品 —— 让闲置流转起来</p>
      </div>
    </div>

    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="搜索二手商品..." />
      </div>
      <div class="filter-tags">
        <span class="tag active">全部</span>
        <span class="tag">📚 教材教辅</span>
        <span class="tag">💻 数码电子</span>
        <span class="tag">🏠 生活用品</span>
        <span class="tag">🚲 出行工具</span>
      </div>
    </div>

    <!-- 列表 -->
    <EmptyState v-if="trades.length === 0" icon="🛒" title="暂无商品" description="还没有人发布二手商品，快来发布第一条吧~" />

    <div v-else class="trade-grid">
      <ItemCard
        v-for="item in trades"
        :key="item.id"
        :title="item.title"
        :description="item.description"
        :tag="item.category"
        :status="item.status"
        @click="openDetail(item)"
      >
        <template #info>
          <span>📍 {{ item.location }}</span>
          <span>👤 {{ item.seller }}</span>
          <span>🕐 {{ item.publishTime }}</span>
        </template>
        <template #footer>
          <div class="trade-price-row">
            <span class="price">¥{{ item.price }}</span>
            <span class="condition">{{ item.condition }}</span>
          </div>
        </template>
      </ItemCard>
    </div>

    <!-- 详情弹窗 -->
    <DetailModal
      :visible="modalVisible"
      :title="selectedItem?.title || ''"
      :description="selectedItem?.description || ''"
      :icon="categoryIcon(selectedItem?.category || '')"
      :status="selectedItem?.status"
      @close="modalVisible = false"
    >
      <template #subtitle>
        <p class="modal-subtitle">{{ selectedItem?.category }}</p>
      </template>
      <template #meta>
        <div class="meta-item">
          <span class="meta-label">价格</span>
          <span class="meta-value price-highlight">¥{{ selectedItem?.price }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">成色</span>
          <span class="meta-value">{{ selectedItem?.condition }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">卖家</span>
          <span class="meta-value">{{ selectedItem?.seller }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">地点</span>
          <span class="meta-value">{{ selectedItem?.location }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">发布时间</span>
          <span class="meta-value">{{ selectedItem?.publishTime }}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">状态</span>
          <span class="meta-value status-badge" :class="'badge-' + selectedItem?.status">
            {{ statusLabel(selectedItem?.status || '') }}
          </span>
        </div>
      </template>
      <template #actions>
        <button class="btn-secondary" @click="modalVisible = false">关闭</button>
        <button class="btn-primary">💬 联系卖家</button>
      </template>
    </DetailModal>
  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getTrades, type Trade } from '@/api/trade'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import DetailModal from '@/components/DetailModal.vue'

const trades = ref<Trade[]>([])
const modalVisible = ref(false)
const selectedItem = ref<Trade | null>(null)

onMounted(async () => {
  trades.value = await getTrades()
})

function openDetail(item: Trade) {
  selectedItem.value = item
  modalVisible.value = true
}

function categoryIcon(cat: string): string {
  const map: Record<string, string> = {
    '教材教辅': '📚',
    '数码电子': '💻',
    '生活用品': '🏠',
    '出行工具': '🚲',
  }
  return map[cat] || '📦'
}

function statusLabel(s: string): string {
  const map: Record<string, string> = {
    open: '在售',
    closed: '已下架',
    done: '已售出',
  }
  return map[s] || s
}
</script>

<style scoped>
.page { padding: 0; }

/* Hero */
.page-hero {
  position: relative;
  padding: 40px 32px;
  border-radius: 16px;
  margin-bottom: 24px;
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #2563eb 0%, #4f46e5 50%, #7c3aed 100%);
  opacity: 0.06;
  border-radius: 16px;
}
.hero-content {
  position: relative;
  text-align: center;
}
.hero-content h1 {
  font-size: 30px;
  margin-bottom: 6px;
  background: linear-gradient(135deg, #1d4ed8, #7c3aed);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-content p {
  color: #6b7280;
  font-size: 15px;
}

/* 筛选栏 */
.filter-bar { margin-bottom: 24px; }
.search-box {
  display: flex; align-items: center; gap: 8px;
  background: rgba(255,255,255,0.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(229,231,235,0.8);
  border-radius: 12px;
  padding: 12px 18px; margin-bottom: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}
.search-box input {
  border: none; outline: none; flex: 1; font-size: 14px; background: transparent;
}
.search-icon { font-size: 16px; }

.filter-tags { display: flex; gap: 8px; flex-wrap: wrap; }
.tag {
  padding: 7px 16px; border-radius: 20px; font-size: 13px;
  background: rgba(255,255,255,0.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(229,231,235,0.6);
  cursor: pointer; transition: all 0.2s;
}
.tag:hover { border-color: #2563eb; color: #2563eb; transform: translateY(-1px); }
.tag.active {
  background: linear-gradient(135deg, #2563eb, #4f46e5);
  color: #fff; border-color: transparent;
  box-shadow: 0 2px 8px rgba(37,99,235,0.3);
}

/* 网格 */
.trade-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }

.trade-price-row { display: flex; justify-content: space-between; align-items: center; }
.price { font-size: 22px; font-weight: 700; color: #e74c3c; }
.condition { font-size: 12px; color: #10b981; background: #d1fae5; padding: 3px 10px; border-radius: 6px; font-weight: 600; }

/* 弹窗 */
.modal-subtitle { text-align: center; color: #2563eb; font-size: 13px; font-weight: 600; margin: 4px 0 0; }

.meta-item {
  display: flex; flex-direction: column; gap: 2px;
}
.meta-label { font-size: 11px; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }
.meta-value { font-size: 14px; color: #1f2937; font-weight: 600; }
.price-highlight { color: #e74c3c; font-size: 18px; }

.status-badge { display: inline-block; padding: 2px 10px; border-radius: 6px; font-size: 13px; }
.badge-open { background: #d1fae5; color: #059669; }
.badge-closed { background: #f3f4f6; color: #6b7280; }
.badge-done { background: #dbeafe; color: #1d4ed8; }

.btn-primary {
  padding: 10px 24px; border-radius: 10px; border: none;
  background: linear-gradient(135deg, #2563eb, #4f46e5);
  color: #fff; font-size: 14px; font-weight: 600; cursor: pointer;
  transition: all 0.2s;
}
.btn-primary:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(37,99,235,0.3); }
.btn-secondary { padding: 10px 24px; border-radius: 10px; border: 1px solid #e5e7eb; background: #fff; color: #374151; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-secondary:hover { background: #f3f4f6; }
</style>
