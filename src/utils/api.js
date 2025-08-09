import { httpClient } from './http.js'

// 登录接口
export const login = async (loginData) => {
  return await httpClient.post('/user/login', loginData)
}

// 验证session状态（通过尝试访问一个需要权限的接口来验证）
export const checkSession = async () => {
  try {
    // 尝试访问一个需要登录的接口来验证session
    // 这里使用一个简单的测试请求
    const response = await httpClient.get('/user/session-check')
    return response.code === 0
  } catch (error) {
    console.error('Session check failed:', error)
    return false
  }
}

// 登出接口 - 使用直接的fetch调用
export const logout = async () => {
  try {
    const response = await fetch('http://localhost:8123/api/user/logout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include'
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('Logout failed:', error)
    throw error
  }
} 