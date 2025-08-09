// HTTP客户端配置
const API_BASE_URL = 'http://localhost:8123/api'
// 创建通用的fetch函数，自动携带cookie
export const httpClient = {
  async request(url, options = {}) {
    const defaultOptions = {
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include' // 自动携带cookie
    }
    const finalOptions = {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...options.headers
      }
    }
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, finalOptions)
      // 检查响应状态
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Request failed:', error)
      throw error
    }
  },
  // GET请求
  async get(url, options = {}) {
    return this.request(url, { ...options, method: 'GET' })
  },
  // POST请求
  async post(url, data, options = {}) {
    return this.request(url, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data)
    })
  },
  // PUT请求
  async put(url, data, options = {}) {
    return this.request(url, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(data)
    })
  },
  // DELETE请求
  async delete(url, options = {}) {
    return this.request(url, { ...options, method: 'DELETE' })
  }
}
// 创建EventSource，确保携带cookie
export const createEventSource = (url) => {
  // 构建完整URL
  const fullUrl = `${API_BASE_URL}${url}`;

  console.log('Creating EventSource with URL:', fullUrl);
  return new EventSource(`/api/${url}`);
}