<template>
  <div class="sidebar-flex">
    <el-menu :default-active="$route.path" class="el-menu-vertical-demo" @select="onSelect" router>
      <el-tooltip content="Go to home" placement="right" effect="dark" :hide-after="0">
        <el-menu-item index="/">
          <span>Home</span>
        </el-menu-item>
      </el-tooltip>
      <el-tooltip content="Aggregated AI agents capable of accomplishing many tasks." placement="right" effect="dark" :hide-after="0">
        <el-menu-item index="/chat-agent">
          <span>SuperManus</span>
        </el-menu-item>
      </el-tooltip>
      <el-tooltip content="AI assistant focused on hotel promotion copywriting." placement="right" effect="dark" :hide-after="0">
        <el-menu-item index="/xhs-hotel">
          <span>HotelPromotion AI</span>
        </el-menu-item>
      </el-tooltip>
      <el-tooltip content="AI assistant focused on travel promotion copywriting." placement="right" effect="dark" :hide-after="0">
        <el-menu-item index="/xhs-travel">
          <span>TravelPromotion AI</span>
        </el-menu-item>
      </el-tooltip>
      <el-tooltip content="AI assistant focused on short video script writing." placement="right" effect="dark" :hide-after="0">
        <el-menu-item index="/video-script">
          <span>VideoScript AI</span>
        </el-menu-item>
      </el-tooltip>
    </el-menu>
    
    <!-- 用户头像区域 -->
    <div class="user-section">
      <UserAvatar 
        :user-info="userInfo" 
        @login="showLoginDialog = true"
        @logout="handleLogout"
      />
    </div>
    
    <div class="beian-info-abs">
      <a href="https://beian.miit.gov.cn/#/Integrated/index" target="_blank" rel="noopener">
        闽ICP备2025106239号-1
      </a>
    </div>
  </div>
  
  <!-- 登录对话框 -->
  <LoginDialog 
    v-model:visible="showLoginDialog"
    @login-success="handleLoginSuccess"
  />
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import UserAvatar from './UserAvatar.vue'
import LoginDialog from './LoginDialog.vue'
import { userInfo, logout } from '../utils/userStore.js'

const router = useRouter()
const showLoginDialog = ref(false)

function onSelect(index) {
  router.push(index)
}

const handleLoginSuccess = () => {
  showLoginDialog.value = false
}

const handleLogout = async () => {
  await logout()
}
</script>

<style scoped>
.el-menu-vertical-demo {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  flex: 1;
  overflow-y: auto;
}
.el-menu-vertical-demo .el-menu-item span {
  font-weight: bold;
}
.sidebar-flex {
  position: fixed; /* 让侧边栏固定在页面左侧 */
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  width: 220px;
  height: 100vh;
  background: #fff;
  z-index: 100;
}

.user-section {
  position: absolute;
  bottom: 60px;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px 0 8px 0;
  border-top: 1px solid #f3f4f6;
  z-index: 2;
  box-sizing: border-box;
}
.beian-info-abs {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  text-align: center;
  font-size: 12px;
  color: #888;
  padding: 8px 0 12px 0;
  z-index: 1;
  box-sizing: border-box;
}
.beian-info-abs a {
  color: #888;
  text-decoration: none;
}
.beian-info-abs a:hover {
  text-decoration: underline;
}
</style>