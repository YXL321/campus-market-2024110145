<template>
  <main class="page">
    <div class="page-header">
      <h1>🔍 失物招领</h1>
      <p>丢东西别慌，捡到了也别愁 —— 让失物早日回家</p>
    </div>

    <!-- Tab 切换 -->
    <div class="tabs">
      <span class="tab active">🔴 寻物启事</span>
      <span class="tab">🟢 失物招领</span>
    </div>

    <!-- 失物列表 -->
    <div class="lost-grid">
      <div class="lost-card" v-for="item in lostItems" :key="item.id">
        <div class="lost-type" :class="item.type === '寻物' ? 'lost' : 'found'">
          {{ item.type === '寻物' ? '🔴 寻物' : '🟢 招领' }}
        </div>
        <h3>{{ item.title }}</h3>
        <p class="lost-desc">{{ item.desc }}</p>
        <div class="lost-info">
          <span>📍 {{ item.location }}</span>
          <span>🕐 {{ item.time }}</span>
        </div>
        <div class="lost-contact">
          <span>📞 {{ item.contact }}</span>
          <span class="reward" v-if="item.reward">💰 酬谢{{ item.reward }}元</span>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const lostItems = [
  { id: 1, type: '寻物', title: '黑色皮质钱包', desc: '内有校园卡、身份证和若干现金，对本人非常重要', location: '第二教学楼 301', time: '6月27日 下午', contact: '张三 138xxxx1234', reward: 50 },
  { id: 2, type: '招领', title: '校园卡一张', desc: '在一食堂门口捡到，姓名：李XX，学号2024XXXX', location: '第一食堂门口', time: '6月28日 中午', contact: '好心人 156xxxx5678', reward: 0 },
  { id: 3, type: '寻物', title: '银色蓝牙耳机仓', desc: 'AirPods 充电仓，白色外壳上面贴了猫咪贴纸', location: '图书馆三楼', time: '6月26日 晚上', contact: '王五 189xxxx9012', reward: 30 },
  { id: 4, type: '招领', title: '钥匙串（3把钥匙+U盘）', desc: '在操场跑道边捡到，U盘是金士顿32G蓝色', location: '北操场', time: '6月28日 早上', contact: '赵六 177xxxx3456', reward: 0 },
  { id: 5, type: '寻物', title: '灰色双肩包', desc: '内有笔记本电脑和几本教材，忘在教室了', location: '第一教学楼 205', time: '6月27日 上午', contact: '陈七 133xxxx7890', reward: 100 },
  { id: 6, type: '招领', title: '水杯（膳魔师 黑色）', desc: '在篮球场边捡到，保温效果很好', location: '篮球场', time: '6月27日 傍晚', contact: '周八 188xxxx2345', reward: 0 },
]
</script>

<style scoped>
.page { padding: 0; }

.page-header {
  text-align: center; padding: 32px 0 8px;
}
.page-header h1 { font-size: 28px; margin-bottom: 8px; }
.page-header p { color: #6b7280; font-size: 15px; }

/* Tabs */
.tabs { display: flex; gap: 0; margin: 24px 0; border-radius: 8px; overflow: hidden; border: 1px solid #e5e7eb; }
.tab {
  flex: 1; text-align: center; padding: 12px; font-size: 15px; font-weight: 600;
  background: #fff; cursor: pointer; transition: all 0.2s;
}
.tab:hover { background: #f0f7ff; }
.tab.active { background: #2563eb; color: #fff; }

/* 卡片 */
.lost-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.lost-card {
  background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;
  padding: 20px; transition: all 0.2s; cursor: pointer;
}
.lost-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.06); }

.lost-type {
  display: inline-block; font-size: 12px; font-weight: 700; padding: 3px 10px;
  border-radius: 20px; margin-bottom: 10px;
}
.lost-type.lost { background: #fee2e2; color: #dc2626; }
.lost-type.found { background: #d1fae5; color: #059669; }

.lost-card h3 { font-size: 16px; margin-bottom: 8px; }
.lost-desc { font-size: 13px; color: #6b7280; line-height: 1.6; margin-bottom: 12px; }
.lost-info { display: flex; justify-content: space-between; font-size: 12px; color: #9ca3af; margin-bottom: 8px; }
.lost-contact { display: flex; justify-content: space-between; font-size: 13px; color: #374151; }
.reward { color: #f59e0b; font-weight: 600; }
</style>
