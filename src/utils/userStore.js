import { ref } from 'vue'
import { logout as apiLogout, checkSession } from './api.js'
import { ElMessage } from 'element-plus'

// 用户状态管理
const userInfo = ref(null)
const isLoading = ref(false)

// 本地存储键名
const USER_STORAGE_KEY = 'ai_agent_user_info'
const SESSION_CHECK_KEY = 'ai_agent_session_check'

// 设置用户信息
const setUserInfo = (user) => {
  console.log('setUserInfo called with:', user) // 调试信息
  userInfo.value = user
  // 保存到本地存储
  if (user) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
    localStorage.setItem(SESSION_CHECK_KEY, Date.now().toString())
    console.log('用户信息已保存到localStorage') // 调试信息
    console.log('localStorage内容:', {
      userInfo: localStorage.getItem(USER_STORAGE_KEY),
      sessionCheck: localStorage.getItem(SESSION_CHECK_KEY)
    })
  } else {
    localStorage.removeItem(USER_STORAGE_KEY)
    localStorage.removeItem(SESSION_CHECK_KEY)
    console.log('用户信息已从localStorage清除') // 调试信息
  }
}

// 清除用户信息
const clearUserInfo = () => {
  userInfo.value = null
  localStorage.removeItem(USER_STORAGE_KEY)
  localStorage.removeItem(SESSION_CHECK_KEY)
}

// 从本地存储恢复用户信息
const restoreUserInfo = () => {
  try {
    const storedUser = localStorage.getItem(USER_STORAGE_KEY)
    const sessionCheckTime = localStorage.getItem(SESSION_CHECK_KEY)
    
    if (storedUser && sessionCheckTime) {
      const user = JSON.parse(storedUser)
      const checkTime = parseInt(sessionCheckTime)
      const now = Date.now()
      
      // 如果session检查时间在24小时内，认为session可能还有效
      if (now - checkTime < 24 * 60 * 60 * 1000) {
        userInfo.value = user
        return user
      }
    }
  } catch (error) {
    console.error('Failed to restore user info:', error)
  }
  return null
}

// 验证session状态
const validateSession = async () => {
  try {
    isLoading.value = true
    
    // 首先尝试从本地存储恢复
    const restoredUser = restoreUserInfo()
    
    if (restoredUser) {
      // 验证session是否仍然有效
      const isValid = await checkSession()
      if (isValid) {
        // 更新session检查时间
        localStorage.setItem(SESSION_CHECK_KEY, Date.now().toString())
        return restoredUser
      } else {
        // session无效，清除本地存储
        clearUserInfo()
        return null
      }
    }
    
    return null
  } catch (error) {
    console.error('Session validation failed:', error)
    clearUserInfo()
    return null
  } finally {
    isLoading.value = false
  }
}

// 初始化用户状态
const initUserState = async () => {
  const user = await validateSession()
  if (user) {
    console.log('Session restored successfully')
  } else {
    console.log('No valid session found')
  }
  return user
}

// 登出
const logout = async () => {
  try {
    await apiLogout()
  } catch (error) {
    console.error('Logout failed:', error)
  } finally {
    clearUserInfo()
    ElMessage.success('Log out successfully')
  }
}

export {
  userInfo,
  isLoading,
  setUserInfo,
  clearUserInfo,
  validateSession,
  initUserState,
  logout
}