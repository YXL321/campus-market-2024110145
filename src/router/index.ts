import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

import HomeView from '../views/HomeView.vue'
import TradeView from '../views/TradeView.vue'
import LostFoundView from '../views/LostFoundView.vue'
import GroupBuyView from '../views/GroupBuyView.vue'
import ErrandView from '../views/ErrandView.vue'
import PublishView from '../views/PublishView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import MessageView from '../views/MessageView.vue'
import UserCenterView from '../views/UserCenterView.vue'
import AboutView from '../views/AboutView.vue'
import AgreementView from '../views/AgreementView.vue'
import HelpView from '../views/HelpView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: '首页',
      },
    },
    {
      path: '/trade',
      name: 'trade',
      component: TradeView,
      meta: {
        title: '二手交易',
      },
    },
    {
      path: '/lost-found',
      name: 'lostFound',
      component: LostFoundView,
      meta: {
        title: '失物招领',
      },
    },
    {
      path: '/group-buy',
      name: 'groupBuy',
      component: GroupBuyView,
      meta: {
        title: '拼单搭子',
      },
    },
    {
      path: '/errand',
      name: 'errand',
      component: ErrandView,
      meta: {
        title: '跑腿委托',
      },
    },
    {
      path: '/publish',
      name: 'publish',
      component: PublishView,
      meta: {
        title: '发布信息',
      },
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: {
        title: '登录',
      },
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView,
      meta: {
        title: '注册',
      },
    },
    {
      path: '/message',
      name: 'message',
      component: MessageView,
      meta: {
        title: '消息中心',
      },
    },
    {
      path: '/user',
      name: 'user',
      component: UserCenterView,
      meta: {
        title: '个人中心',
      },
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
      meta: {
        title: '关于我们',
      },
    },
    {
      path: '/agreement',
      name: 'agreement',
      component: AgreementView,
      meta: {
        title: '用户协议',
      },
    },
    {
      path: '/help',
      name: 'help',
      component: HelpView,
      meta: {
        title: '帮助中心',
      },
    },
  ],
})

// 公开路由（无需登录即可访问）
const PUBLIC_ROUTES = ['/login', '/register']

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()

  if (userStore.isLoggedIn) {
    // 已登录用户访问登录/注册页时重定向到首页
    if (PUBLIC_ROUTES.includes(to.path)) {
      next('/')
    } else {
      next()
    }
  } else {
    // 未登录用户只能访问公开路由
    if (PUBLIC_ROUTES.includes(to.path)) {
      next()
    } else {
      next({ path: '/login', query: { redirect: to.fullPath } })
    }
  }
})

export default router
