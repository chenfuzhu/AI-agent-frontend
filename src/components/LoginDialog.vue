<template>
  <el-dialog
    :model-value="visible"
    @update:model-value="$emit('update:visible', $event)"
    :show-title="false"
    width="400px"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    class="login-dialog"
  >
    <div class="login-form">
      <div class="form-item">
        <label class="form-label">Account</label>
        <el-input
          v-model="loginForm.account"
          placeholder="Please input account"
          size="large"
          :prefix-icon="User"
          clearable
        />
      </div>
      
      <div class="form-item">
        <label class="form-label">Password</label>
        <el-input
          v-model="loginForm.password"
          type="password"
          placeholder="Please input password"
          size="large"
          :prefix-icon="Lock"
          show-password
          clearable
          @keyup.enter="handleLogin"
        />
      </div>
      
      <div v-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>
    </div>
    
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleCancel" size="large">Cancel</el-button>
        <el-button 
          type="primary" 
          size="large" 
          :loading="loading"
          @click="handleLogin"
        >
          Login
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { User, Lock } from '@element-plus/icons-vue'
import { setUserInfo } from '../utils/userStore.js'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:visible', 'login-success'])

const loading = ref(false)
const errorMessage = ref('')

const loginForm = reactive({
  account: '',
  password: ''
})

const handleLogin = async () => {
  if (!loginForm.account.trim()) {
    errorMessage.value = 'Please input account'
    return
  }
  
  if (!loginForm.password.trim()) {
    errorMessage.value = 'Please input password'
    return
  }
  
  loading.value = true
  errorMessage.value = ''
  
  try {
    // 直接使用fetch调用登录接口，参考VideoScript.vue的实现方式
    const response = await fetch('http://localhost:8123/api/user/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include', // 自动携带cookie
      body: JSON.stringify({
          account: loginForm.account,
          password: loginForm.password
        })
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const result = await response.json()
    console.log('登录响应:', result) // 调试信息
    
    // 根据后端接口的响应格式处理
    if (result.code === 0) {
      // 登录成功，设置用户信息并记录session时间
      const userInfo = {
        account: loginForm.account,
        name: 'VIP User',
        avatar: '/src/assets/robot.png',
        role: 'VIP'
      }
      console.log('设置用户信息:', userInfo) // 调试信息
      setUserInfo(userInfo)
      emit('login-success')
      handleCancel()
    } else {
      // 登录失败
      errorMessage.value = result.message || 'Login failed. Please check your account and password.'
    }
  } catch (error) {
    console.error('登录请求失败:', error)
    errorMessage.value = 'Network error. Please try again later.'
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  loginForm.account = ''
  loginForm.password = ''
  errorMessage.value = ''
  emit('update:visible', false)
}
</script>

<style scoped>
.login-dialog {
  border-radius: 16px;
  background-color: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
}

/* 隐藏关闭按钮 */
:deep(.el-dialog__headerbtn) {
  display: none;
}

.login-form {
  padding: 20px 0;
}

.form-item {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #000000;
}

.error-message {
  color: #ef4444;
  font-size: 14px;
  margin-top: 8px;
  text-align: center;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

:deep(.el-dialog__header) {
  padding: 24px 24px 0;
  border-bottom: none;
}

:deep(.el-dialog__body) {
  padding: 0 24px;
}

:deep(.el-dialog__footer) {
  padding: 0 24px 24px;
  border-top: none;
}

:deep(.el-input__wrapper) {
  border-radius: 8px;
}

:deep(.el-button) {
  border-radius: 8px;
  font-weight: 500;
  background-color: #000000;
  border-color: #000000;
  color: #ffffff;
}

:deep(.el-button:hover) {
  background-color: #333333;
  border-color: #333333;
}

:deep(.el-button--default) {
  background-color: #ffffff;
  border-color: #dddddd;
  color: #000000;
}

:deep(.el-button--default:hover) {
  background-color: #f5f5f5;
  border-color: #bbbbbb;
}
</style>