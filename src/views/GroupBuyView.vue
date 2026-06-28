<template>
  <main class="page">
    <div class="page-header">
      <h1>🤝 拼单搭子</h1>
      <p>拼单省钱、组队开黑、找学习搭子 —— 校园生活不孤单</p>
    </div>

    <!-- 分类切换 -->
    <div class="tabs">
      <span class="tab active">全部</span>
      <span class="tab">🛍️ 拼单团购</span>
      <span class="tab">🎮 开黑组队</span>
      <span class="tab">📖 学习搭子</span>
      <span class="tab">🏀 运动约伴</span>
    </div>

    <div class="group-grid">
      <div class="group-card" v-for="item in groupItems" :key="item.id">
        <div class="card-top">
          <span class="group-tag" :class="item.tagColor">{{ item.tag }}</span>
          <span class="group-count">👥 {{ item.joined }}/{{ item.needed }}人</span>
        </div>
        <h3>{{ item.title }}</h3>
        <p class="group-desc">{{ item.desc }}</p>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: (item.joined / item.needed * 100) + '%' }"></div>
        </div>
        <div class="group-footer">
          <span class="deadline">⏰ {{ item.deadline }}</span>
          <span class="price" v-if="item.price">¥{{ item.price }}/人</span>
          <span class="price free" v-else>免费</span>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const groupItems = [
  { id: 1, tag: '拼单', tagColor: 'green', title: 'A4打印纸 5包拼团', desc: '比单独买便宜30%，宿舍一起囤', joined: 3, needed: 5, deadline: '今晚截止', price: 18 },
  { id: 2, tag: '开黑', tagColor: 'purple', title: '王者荣耀五排车队', desc: '缺射手和辅助，钻石段位，心态好', joined: 3, needed: 5, deadline: '随时', price: 0 },
  { id: 3, tag: '学习', tagColor: 'blue', title: '考研搭子 图书馆每日打卡', desc: '互相监督，早起占座，资源共享', joined: 2, needed: 4, deadline: '长期有效', price: 0 },
  { id: 4, tag: '拼单', tagColor: 'green', title: '水果拼单 草莓+车厘子', desc: '批发市场直购，5斤起拼，新鲜便宜', joined: 4, needed: 6, deadline: '本周五', price: 35 },
  { id: 5, tag: '运动', tagColor: 'orange', title: '羽毛球双打约伴', desc: '每周三/五晚上体育馆，自带拍子', joined: 2, needed: 4, deadline: '长期', price: 0 },
  { id: 6, tag: '拼单', tagColor: 'green', title: '洗衣液+柔顺剂组合', desc: '大促囤货，宿舍楼一起拼超划算', joined: 5, needed: 8, deadline: '还剩2天', price: 22 },
  { id: 7, tag: '开黑', tagColor: 'purple', title: 'LOL灵活组排', desc: '一区艾欧尼亚，白银黄金段，娱乐为主', joined: 4, needed: 5, deadline: '今晚8点', price: 0 },
  { id: 8, tag: '学习', tagColor: 'blue', title: '四六级冲刺小组', desc: '刷真题+互相批改作文，目标550+', joined: 3, needed: 6, deadline: '考前30天', price: 0 },
]
</script>

<style scoped>
.page { padding: 0; }
.page-header { text-align: center; padding: 32px 0 8px; }
.page-header h1 { font-size: 28px; margin-bottom: 8px; }
.page-header p { color: #6b7280; font-size: 15px; }

.tabs { display: flex; gap: 8px; margin: 24px 0; flex-wrap: wrap; }
.tab {
  padding: 8px 16px; border-radius: 20px; font-size: 13px;
  background: #fff; border: 1px solid #e5e7eb; cursor: pointer; transition: all 0.2s;
}
.tab:hover { border-color: #2563eb; color: #2563eb; }
.tab.active { background: #2563eb; color: #fff; border-color: #2563eb; }

.group-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
}
.group-card {
  background: #fff; border: 1px solid #e5e7eb; border-radius: 12px;
  padding: 20px; transition: all 0.2s; cursor: pointer;
}
.group-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }

.card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.group-tag { font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; }
.group-tag.green { background: #d1fae5; color: #059669; }
.group-tag.purple { background: #ede9fe; color: #7c3aed; }
.group-tag.blue { background: #dbeafe; color: #1d4ed8; }
.group-tag.orange { background: #fef3c7; color: #d97706; }
.group-count { font-size: 13px; color: #6b7280; font-weight: 600; }

.group-card h3 { font-size: 15px; margin-bottom: 8px; }
.group-desc { font-size: 13px; color: #6b7280; line-height: 1.5; margin-bottom: 14px; }

.progress-bar { height: 6px; background: #f3f4f6; border-radius: 3px; margin-bottom: 12px; overflow: hidden; }
.progress-fill { height: 100%; background: linear-gradient(90deg, #2563eb, #10b981); border-radius: 3px; transition: width 0.5s; }

.group-footer { display: flex; justify-content: space-between; align-items: center; }
.deadline { font-size: 12px; color: #9ca3af; }
.price { font-size: 18px; font-weight: 700; color: #e74c3c; }
.price.free { font-size: 14px; color: #10b981; }
</style>
