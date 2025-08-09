import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { ElMessage } from 'element-plus'
// 引入 Element Plus 图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { createRouter, createWebHistory } from 'vue-router'
import routes from './router/index.js'
// 导入用户状态管理
import { userInfo, validateSession } from './utils/userStore.js'

const app = createApp(App)
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 添加路由守卫
router.beforeEach(async (to, from, next) => {
  // 首页不需要登录
  if (to.path === '/') {
    next()
    return
  }

  // 检查用户是否已登录
  if (!userInfo.value) {
    // 尝试验证会话
    await validateSession()
  }

  // 如果登录了，继续访问
  if (userInfo.value) {
    next()
  } else {
    // 未登录，显示提示并重定向到首页
    ElMessage.warning('Please Log in to use FuzhuAI.')
    next('/')
  }
})

app.use(ElementPlus)
// 全局注册 Element Plus 图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.use(router)
app.mount('#app')
