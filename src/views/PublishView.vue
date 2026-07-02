<template>
  <main class="page">
    <!-- 页面头部 -->
    <div class="page-hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1>✏️ 发布信息</h1>
        <p>发布商品、失物招领、拼单或跑腿信息，让校园生活更便捷</p>
      </div>
    </div>

    <div class="publish-container">
      <!-- 类型选择 -->
      <div class="type-selector">
        <label class="section-label">📂 选择发布类型</label>
        <div class="type-grid">
          <button
            v-for="opt in typeOptions"
            :key="opt.value"
            type="button"
            class="type-card"
            :class="{ active: form.type === opt.value }"
            @click="onTypeChange(opt.value)"
          >
            <span class="type-icon">{{ opt.icon }}</span>
            <span class="type-name">{{ opt.label }}</span>
          </button>
        </div>
      </div>

      <!-- 表单 -->
      <form class="publish-form" @submit.prevent="handleSubmit">
        <!-- ===== 通用字段 ===== -->
        <FormField label="标题" :required="true" :error="errors.title">
          <input
            v-model="form.title"
            type="text"
            placeholder="请输入信息标题，简明扼要"
            @input="clearError('title')"
          />
        </FormField>

        <FormField label="所在校区" :required="true" :error="errors.location">
          <select v-model="form.location" @change="clearError('location')">
            <option value="">请选择校区</option>
            <option value="主校区">主校区</option>
            <option value="东校区">东校区</option>
            <option value="西校区">西校区</option>
            <option value="南校区">南校区</option>
          </select>
        </FormField>

        <!-- ===== 二手交易专属字段 ===== -->
        <template v-if="form.type === 'trade'">
          <div class="form-row">
            <FormField class="flex-1" label="分类" :required="true" :error="errors.category">
              <select v-model="form.category" @change="clearError('category')">
                <option value="">请选择分类</option>
                <option value="教材教辅">📚 教材教辅</option>
                <option value="数码电子">💻 数码电子</option>
                <option value="生活用品">🏠 生活用品</option>
                <option value="出行工具">🚲 出行工具</option>
                <option value="娱乐休闲">🎮 娱乐休闲</option>
                <option value="学习资料">📝 学习资料</option>
              </select>
            </FormField>
            <FormField class="flex-1" label="成色" :required="true" :error="errors.condition">
              <select v-model="form.condition" @change="clearError('condition')">
                <option value="">请选择成色</option>
                <option value="全新">全新</option>
                <option value="九九新">九九新</option>
                <option value="九五新">九五新</option>
                <option value="九成新">九成新</option>
                <option value="八成新">八成新</option>
                <option value="七成新">七成新及以下</option>
              </select>
            </FormField>
          </div>
          <FormField label="价格（¥）" :error="errors.price">
            <input
              v-model.number="form.price"
              type="number"
              min="0"
              step="0.01"
              placeholder="请输入价格，留空表示面议"
              @input="clearError('price')"
            />
          </FormField>
        </template>

        <!-- ===== 失物招领专属字段 ===== -->
        <template v-if="form.type === 'lostFound'">
          <div class="form-row">
            <FormField class="flex-1" label="类型" :required="true" :error="errors.lostFoundType">
              <select v-model="form.lostFoundType" @change="clearError('lostFoundType')">
                <option value="">请选择类型</option>
                <option value="lost">🔍 寻物启事</option>
                <option value="found">📦 失物招领</option>
              </select>
            </FormField>
            <FormField class="flex-1" label="物品名称" :required="true" :error="errors.itemName">
              <input
                v-model="form.itemName"
                type="text"
                placeholder="如：黑色钱包、校园卡"
                @input="clearError('itemName')"
              />
            </FormField>
          </div>
          <div class="form-row">
            <FormField class="flex-1" label="联系方式" :error="errors.contact">
              <input
                v-model="form.contact"
                type="text"
                placeholder="微信/QQ/手机号"
                @input="clearError('contact')"
              />
            </FormField>
            <FormField class="flex-1" label="酬谢金额（¥）" :error="errors.reward">
              <input
                v-model.number="form.reward"
                type="number"
                min="0"
                step="0.01"
                placeholder="选填"
                @input="clearError('reward')"
              />
            </FormField>
          </div>
        </template>

        <!-- ===== 拼单搭子专属字段 ===== -->
        <template v-if="form.type === 'groupBuy'">
          <div class="form-row">
            <FormField class="flex-1" label="拼单类型" :required="true" :error="errors.groupBuyType">
              <select v-model="form.groupBuyType" @change="clearError('groupBuyType')">
                <option value="">请选择类型</option>
                <option value="拼单">🛍️ 拼单</option>
                <option value="开黑">🎮 开黑</option>
                <option value="学习">📖 学习</option>
                <option value="运动">⚽ 运动</option>
              </select>
            </FormField>
            <FormField class="flex-1" label="目标人数" :required="true" :error="errors.targetCount">
              <input
                v-model.number="form.targetCount"
                type="number"
                min="2"
                placeholder="至少2人"
                @input="clearError('targetCount')"
              />
            </FormField>
          </div>
          <div class="form-row">
            <FormField class="flex-1" label="截止时间" :error="errors.deadline">
              <input
                v-model="form.deadline"
                type="text"
                placeholder="如：2026-07-05 18:00 或 长期有效"
                @input="clearError('deadline')"
              />
            </FormField>
            <FormField class="flex-1" label="人均费用（¥）" :error="errors.groupBuyPrice">
              <input
                v-model.number="form.groupBuyPrice"
                type="number"
                min="0"
                step="0.01"
                placeholder="免费填0"
                @input="clearError('groupBuyPrice')"
              />
            </FormField>
          </div>
        </template>

        <!-- ===== 跑腿委托专属字段 ===== -->
        <template v-if="form.type === 'errand'">
          <FormField label="任务类型" :required="true" :error="errors.taskType">
            <select v-model="form.taskType" @change="clearError('taskType')">
              <option value="">请选择任务类型</option>
              <option value="代取快递">📦 代取快递</option>
              <option value="代买">🛒 代买</option>
              <option value="代办">📋 代办</option>
              <option value="代还">📚 代还</option>
            </select>
          </FormField>
          <div class="form-row">
            <FormField class="flex-1" label="取件/出发地点" :required="true" :error="errors.pickupLocation">
              <input
                v-model="form.pickupLocation"
                type="text"
                placeholder="如：北门菜鸟驿站"
                @input="clearError('pickupLocation')"
              />
            </FormField>
            <FormField class="flex-1" label="送达/目的地点" :required="true" :error="errors.deliveryLocation">
              <input
                v-model="form.deliveryLocation"
                type="text"
                placeholder="如：7号宿舍楼"
                @input="clearError('deliveryLocation')"
              />
            </FormField>
          </div>
          <div class="form-row">
            <FormField class="flex-1" label="酬劳（¥）" :required="true" :error="errors.errandReward">
              <input
                v-model.number="form.errandReward"
                type="number"
                min="1"
                step="0.01"
                placeholder="请输入酬劳金额"
                @input="clearError('errandReward')"
              />
            </FormField>
            <FormField class="flex-1" label="紧急程度" :error="errors.urgency">
              <select v-model="form.urgency" @change="clearError('urgency')">
                <option value="normal">🟡 一般</option>
                <option value="urgent">🔴 紧急</option>
                <option value="low">🟢 不急</option>
              </select>
            </FormField>
          </div>
          <FormField label="截止时间" :error="errors.errandDeadline">
            <input
              v-model="form.errandDeadline"
              type="text"
              placeholder="如：2026-06-30 17:00"
              @input="clearError('errandDeadline')"
            />
          </FormField>
        </template>

        <!-- ===== 通用字段：描述 ===== -->
        <FormField label="详细描述" :required="true" :error="errors.description">
          <textarea
            v-model="form.description"
            rows="5"
            placeholder="详细描述你的商品或需求，越详细越容易成交哦~"
            @input="clearError('description')"
          ></textarea>
        </FormField>

        <!-- ===== 提示信息 ===== -->
        <div class="form-hint">
          <span>💡 发布人将显示为「{{ userStore.displayName }}」</span>
        </div>

        <!-- ===== 提交 & 重置按钮 ===== -->
        <div class="form-actions">
          <button type="submit" class="submit-btn" :disabled="submitting">
            {{ submitting ? '⏳ 发布中...' : '🚀 立即发布' }}
          </button>
          <button type="button" class="reset-btn" @click="resetForm">🔄 重置表单</button>
        </div>

        <!-- ===== 提交反馈消息 ===== -->
        <div v-if="successMsg" class="feedback success">{{ successMsg }}</div>
        <div v-if="errorMsg" class="feedback error">{{ errorMsg }}</div>
      </form>
    </div>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { createTrade, type TradeForm } from '@/api/trade'
import { createLostFound, type LostFoundForm } from '@/api/lostFound'
import { createGroupBuy, type GroupBuyForm } from '@/api/groupBuy'
import { createErrand, type ErrandForm } from '@/api/errand'
import { useUserStore } from '@/stores/user'
import FormField from '@/components/FormField.vue'

const router = useRouter()
const userStore = useUserStore()

// ===== 类型选项 =====
const typeOptions = [
  { value: 'trade', label: '二手商品', icon: '🛒' },
  { value: 'lostFound', label: '失物招领', icon: '🔍' },
  { value: 'groupBuy', label: '拼单搭子', icon: '🤝' },
  { value: 'errand', label: '跑腿委托', icon: '🏃' },
] as const

// ===== 表单数据 =====
const form = reactive({
  type: 'trade' as string,
  // 通用字段
  title: '',
  location: '',
  description: '',
  // 二手交易字段
  category: '',
  price: undefined as number | undefined,
  condition: '',
  // 失物招领字段
  lostFoundType: '' as string,
  itemName: '',
  contact: '',
  reward: undefined as number | undefined,
  // 拼单搭子字段
  groupBuyType: '',
  targetCount: undefined as number | undefined,
  deadline: '',
  groupBuyPrice: undefined as number | undefined,
  // 跑腿委托字段
  taskType: '',
  errandReward: undefined as number | undefined,
  pickupLocation: '',
  deliveryLocation: '',
  errandDeadline: '',
  urgency: 'normal' as string,
})

// ===== 校验错误 =====
const errors = reactive<Record<string, string>>({})

// ===== 提交状态 & 反馈 =====
const submitting = ref(false)
const successMsg = ref('')
const errorMsg = ref('')

// ===== 类型切换 =====
function onTypeChange(type: string) {
  form.type = type
  // 切换类型时清除错误和反馈
  Object.keys(errors).forEach((k) => delete errors[k])
  successMsg.value = ''
  errorMsg.value = ''
}

// ===== 清除单个字段错误 =====
function clearError(field: string) {
  delete errors[field]
}

// ===== 表单校验 =====
function validate(): boolean {
  Object.keys(errors).forEach((k) => delete errors[k])

  // 通用字段校验
  if (!form.title.trim()) {
    errors.title = '请输入标题'
  } else if (form.title.trim().length < 2) {
    errors.title = '标题至少需要2个字符'
  } else if (form.title.trim().length > 50) {
    errors.title = '标题不能超过50个字符'
  }

  if (!form.location) {
    errors.location = '请选择所在校区'
  }

  if (!form.description.trim()) {
    errors.description = '请输入详细描述'
  } else if (form.description.trim().length < 10) {
    errors.description = '描述至少需要10个字符'
  }

  // 二手交易字段校验
  if (form.type === 'trade') {
    if (!form.category) {
      errors.category = '请选择分类'
    }
    if (!form.condition) {
      errors.condition = '请选择成色'
    }
    if (form.price !== undefined && form.price !== null) {
      if (form.price < 0) {
        errors.price = '价格不能为负数'
      } else if (form.price > 99999) {
        errors.price = '价格不能超过99999'
      }
    }
  }

  // 失物招领字段校验
  if (form.type === 'lostFound') {
    if (!form.lostFoundType) {
      errors.lostFoundType = '请选择类型（寻物/招领）'
    }
    if (!form.itemName.trim()) {
      errors.itemName = '请输入物品名称'
    }
    if (form.reward !== undefined && form.reward !== null && form.reward < 0) {
      errors.reward = '酬谢金额不能为负数'
    }
  }

  // 拼单搭子字段校验
  if (form.type === 'groupBuy') {
    if (!form.groupBuyType) {
      errors.groupBuyType = '请选择拼单类型'
    }
    if (form.targetCount === undefined || form.targetCount === null) {
      errors.targetCount = '请输入目标人数'
    } else if (!Number.isInteger(form.targetCount)) {
      errors.targetCount = '目标人数必须为整数'
    } else if (form.targetCount < 2) {
      errors.targetCount = '目标人数至少为2人'
    } else if (form.targetCount > 100) {
      errors.targetCount = '目标人数不能超过100人'
    }
    if (form.groupBuyPrice !== undefined && form.groupBuyPrice !== null && form.groupBuyPrice < 0) {
      errors.groupBuyPrice = '费用不能为负数'
    }
  }

  // 跑腿委托字段校验
  if (form.type === 'errand') {
    if (!form.taskType) {
      errors.taskType = '请选择任务类型'
    }
    if (!form.pickupLocation.trim()) {
      errors.pickupLocation = '请输入取件/出发地点'
    }
    if (!form.deliveryLocation.trim()) {
      errors.deliveryLocation = '请输入送达/目的地点'
    }
    if (form.errandReward === undefined || form.errandReward === null) {
      errors.errandReward = '请输入酬劳金额'
    } else if (form.errandReward <= 0) {
      errors.errandReward = '酬劳必须大于0'
    } else if (form.errandReward > 9999) {
      errors.errandReward = '酬劳不能超过9999'
    }
  }

  return Object.keys(errors).length === 0
}

// ===== 构建提交数据 =====
function buildPayload() {
  if (form.type === 'trade') {
    return {
      title: form.title.trim(),
      category: form.category,
      price: form.price ?? 0,
      condition: form.condition,
      location: form.location,
      description: form.description.trim(),
    }
  }
  if (form.type === 'lostFound') {
    return {
      title: form.title.trim(),
      type: form.lostFoundType as 'lost' | 'found',
      itemName: form.itemName.trim(),
      location: form.location,
      contact: form.contact.trim() || '未填写',
      description: form.description.trim(),
      reward: form.reward ?? 0,
    }
  }
  if (form.type === 'groupBuy') {
    return {
      title: form.title.trim(),
      type: form.groupBuyType,
      targetCount: form.targetCount ?? 2,
      deadline: form.deadline.trim() || '长期有效',
      location: form.location,
      description: form.description.trim(),
      price: form.groupBuyPrice ?? 0,
    }
  }
  // errand
  return {
    title: form.title.trim(),
    taskType: form.taskType,
    reward: form.errandReward ?? 5,
    pickupLocation: form.pickupLocation.trim(),
    deliveryLocation: form.deliveryLocation.trim(),
    deadline: form.errandDeadline.trim() || '尽快',
    description: form.description.trim(),
    urgency: form.urgency as 'urgent' | 'normal' | 'low',
  }
}

// ===== 提交处理 =====
async function handleSubmit() {
  successMsg.value = ''
  errorMsg.value = ''

  // 未登录不能发布
  if (!userStore.isLoggedIn || !userStore.currentUser) {
    errorMsg.value = '⚠️ 请先登录后再发布信息'
    setTimeout(() => router.push('/login'), 1000)
    return
  }

  if (!validate()) {
    errorMsg.value = '请检查并修正表单中的错误后再提交'
    // 滚动到第一个错误字段
    return
  }

  submitting.value = true
  try {
    const payload = buildPayload()

    switch (form.type) {
      case 'trade':
        await createTrade(payload as TradeForm, userStore.displayName)
        break
      case 'lostFound':
        await createLostFound(payload as LostFoundForm)
        break
      case 'groupBuy':
        await createGroupBuy(payload as GroupBuyForm, userStore.displayName)
        break
      case 'errand':
        await createErrand(payload as ErrandForm, userStore.displayName)
        break
      default:
        throw new Error('未知的发布类型')
    }

    successMsg.value = '🎉 发布成功！即将跳转到对应列表页...'

    // 获取跳转路径
    const routeMap: Record<string, string> = {
      trade: '/trade',
      lostFound: '/lost-found',
      groupBuy: '/group-buy',
      errand: '/errand',
    }

    setTimeout(() => {
      router.push(routeMap[form.type] || '/')
    }, 1500)
  } catch (err) {
    console.error('发布失败:', err)
    errorMsg.value = '❌ 发布失败，请检查 Mock 服务是否已启动（npm run mock）'
  } finally {
    submitting.value = false
  }
}

// ===== 重置表单 =====
function resetForm() {
  form.title = ''
  form.location = ''
  form.description = ''
  form.category = ''
  form.price = undefined
  form.condition = ''
  form.lostFoundType = ''
  form.itemName = ''
  form.contact = ''
  form.reward = undefined
  form.groupBuyType = ''
  form.targetCount = undefined
  form.deadline = ''
  form.groupBuyPrice = undefined
  form.taskType = ''
  form.errandReward = undefined
  form.pickupLocation = ''
  form.deliveryLocation = ''
  form.errandDeadline = ''
  form.urgency = 'normal'
  // 清除所有错误和反馈
  Object.keys(errors).forEach((k) => delete errors[k])
  successMsg.value = ''
  errorMsg.value = ''
}
</script>

<style scoped>
.page { padding: 0; }

/* ===== Hero ===== */
.page-hero {
  position: relative;
  padding: 42px 36px;
  border-radius: 18px;
  margin-bottom: 28px;
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(66,133,244,0.07) 0%, rgba(167,139,250,0.05) 100%);
  border-radius: 18px;
}
.hero-content { position: relative; text-align: center; }
.hero-content h1 {
  font-size: 30px;
  margin-bottom: 6px;
  font-weight: 800;
  background: linear-gradient(135deg, #4285F4, #A78BFA);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-content p { color: #6B7280; font-size: 15px; }

/* ===== 容器 ===== */
.publish-container {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
}

/* ===== 类型选择 ===== */
.type-selector { margin-bottom: 24px; }
.section-label {
  display: block;
  font-weight: 700;
  font-size: 15px;
  color: #1F2937;
  margin-bottom: 12px;
}
.type-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
.type-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 16px 8px;
  border-radius: 12px;
  font-size: 14px;
  background: #fff;
  border: 2px solid #E5E7EB;
  cursor: pointer;
  transition: all 0.25s;
  font-family: inherit;
}
.type-card:hover {
  border-color: #4285F4;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66,133,244,0.1);
}
.type-card.active {
  background: linear-gradient(135deg, rgba(66,133,244,0.08), rgba(167,139,250,0.06));
  border-color: #4285F4;
  color: #4285F4;
  font-weight: 700;
  box-shadow: 0 2px 10px rgba(66,133,244,0.15);
}
.type-icon { font-size: 24px; }
.type-name { font-size: 13px; }

/* ===== 表单 ===== */
.publish-form {
  background: #fff;
  border: 1px solid #E5E7EB;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
}

.form-row {
  display: flex;
  gap: 16px;
}
.flex-1 { flex: 1; }

/* 表单控件基础样式 —— 作用于 publish-form 内的所有 input/select/textarea */
.publish-form input:not([type="button"]),
.publish-form textarea,
.publish-form select {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #D1D5DB;
  border-radius: 10px;
  font-size: 14px;
  background: #F9FAFB;
  transition: all 0.2s;
  box-sizing: border-box;
  font-family: inherit;
}
.publish-form input:focus:not([type="button"]),
.publish-form textarea:focus,
.publish-form select:focus {
  outline: none;
  border-color: #4285F4;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(66,133,244,0.1);
}
.publish-form textarea {
  resize: vertical;
  min-height: 100px;
}

/* ===== 提示 ===== */
.form-hint {
  text-align: center;
  color: #9CA3AF;
  font-size: 13px;
  margin: 20px 0 8px;
}

/* ===== 按钮 ===== */
.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}
.submit-btn {
  flex: 1;
  padding: 14px 24px;
  background: linear-gradient(135deg, #4285F4, #A78BFA);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s;
  font-family: inherit;
}
.submit-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(66,133,244,0.35);
}
.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.reset-btn {
  padding: 14px 24px;
  background: #fff;
  color: #6B7280;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}
.reset-btn:hover {
  background: #F3F4F6;
  border-color: #D1D5DB;
}

/* ===== 反馈消息 ===== */
.feedback {
  margin-top: 16px;
  padding: 12px 18px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-align: center;
}
.feedback.success {
  background: rgba(52,211,153,0.1);
  color: #059669;
  border: 1px solid rgba(52,211,153,0.3);
}
.feedback.error {
  background: rgba(239,68,68,0.08);
  color: #DC2626;
  border: 1px solid rgba(239,68,68,0.2);
}
</style>
