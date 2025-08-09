<template>
  <div class="user-avatar-container" @mouseenter="showMenu = true" @mouseleave="showMenu = false">
    <!-- 用户头像 -->
    <div class="user-avatar" @click="handleAvatarClick">
      <img
        v-if="userInfo"
        :src="userInfo.avatar || '/src/assets/robot.png'"
        :alt="userInfo.account || userInfo.name"
        class="avatar-image"
      />
      <div v-else class="avatar-placeholder">
        <el-icon><User /></el-icon>
      </div>
    </div>
    <!-- 菜单 -->
    <transition name="menu-fade">
      <div v-if="showMenu && userInfo" class="user-menu">
        <div class="menu-item">
          <i class="el-icon-user"></i>
          <span>{{ userInfo.name || userInfo.account }}</span>
        </div>
        <div class="menu-item" @click="handleLogout">
          <i class="el-icon-switch-button"></i>
          <span>Logout</span>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { User } from '@element-plus/icons-vue'

const props = defineProps({
  userInfo: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['login', 'logout'])

const showMenu = ref(false)

const handleAvatarClick = () => {
  if (props.userInfo) {
    // 已登录，显示菜单
    showMenu.value = !showMenu.value
  } else {
    // 未登录，触发登录事件
    emit('login')
  }
}

const handleLogout = () => {
  showMenu.value = false
  emit('logout')
}

// 点击外部关闭菜单
const closeMenu = () => {
  showMenu.value = false
}

// 监听点击事件
document.addEventListener('click', (e) => {
  const container = document.querySelector('.user-avatar-container')
  if (container && !container.contains(e.target)) {
    closeMenu()
  }
})
</script>

<style scoped>
.user-avatar-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  overflow: hidden;
  border: 2px solid #e0e7ff;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: black;
}

.user-avatar:hover {
  border-color: #6366f1;
  transform: scale(1.05);
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000000;
  color: white;
  font-size: 18px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.user-menu {
  position: absolute;
  bottom: 50px;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  padding: 8px 0;
  min-width: 120px;
  z-index: 1000;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  transition: background-color 0.2s;
  color: #374151;
}

.menu-item:hover {
  background-color: #f3f4f6;
}

.menu-item i {
  margin-right: 8px;
  font-size: 16px;
}

.menu-item span {
  font-size: 14px;
}

.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(10px);
}

.menu-fade-enter-to,
.menu-fade-leave-from {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
</style>