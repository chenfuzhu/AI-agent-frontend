<script setup>
import { ref, provide, onMounted } from 'vue'
import Sidebar from './components/Sidebar.vue'
import { initUserState } from './utils/userStore.js'

const showSidebar = ref(true)
provide('showSidebar', showSidebar)

// 应用启动时初始化用户状态
onMounted(async () => {
  try {
    await initUserState()
  } catch (error) {
    console.error('Failed to initialize user state:', error)
  }
})
</script>

<template>
  <div class="app-root-bg">
    <div class="app-layout">
      <transition name="slide-right" mode="out-in">
        <Sidebar class="sidebar-fixed" v-if="showSidebar" />
      </transition>
      <div class="main-content">
        <div class="main-inner">
          <router-view />
        </div>
      </div>
    </div>
    <a class="github-float-btn" href="https://www.github.com/chenfuzhu" target="_blank" rel="noopener" title="Go to github (chenfuzhu)">
      <img src="/src/assets/github-mark.svg" alt="GitHub" />
    </a>
  </div>
</template>

<style scoped>
.app-root-bg {
  min-height: 100vh;
  min-width: 100vw;
  background: linear-gradient(135deg, #e0e7ff 0%, #f5f7fa 100%);
  display: flex;
  align-items: stretch;
  justify-content: stretch;
  overflow-x: hidden;
}
.app-layout {
  display: flex;
  min-height: 100vh;
  width: 100vw;
  overflow-x: hidden;
}
.sidebar-fixed {
  position: fixed;
  left: 0;
  top: 0;
  width: 220px;
  min-width: 220px;
  height: 100vh;
  background: #fff;
  border-right: 1px solid #ebeef5;
  box-shadow: 2px 0 8px 0 rgba(80, 80, 120, 0.04);
  z-index: 10;
  padding: 0;
  margin: 0;
}
.main-content {
  flex: 1;
  min-height: 100vh;
  display: flex;
  align-items: stretch;
  justify-content: stretch;
  background: transparent;
  overflow-x: hidden;
}
.main-inner {
  width: 100%;
  min-height: 100vh;
  background: #fff;
  border-radius: 0;
  box-shadow: none;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: stretch;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}
@media (max-width: 1000px) {
  .main-inner {
    max-width: 100vw;
    margin: 0;
    border-radius: 0;
    box-shadow: none;
  }
  .sidebar-fixed {
    width: 60px;
    min-width: 60px;
  }
}
@media (max-width: 700px) {
  .main-inner {
    margin: 0;
    border-radius: 0;
    box-shadow: none;
  }
  .sidebar-fixed {
    width: 48px;
    min-width: 48px;
  }
}
.slide-right-enter-active, .slide-right-leave-active {
  transition: transform 0.5s cubic-bezier(.4,0,.2,1), opacity 0.5s cubic-bezier(.4,0,.2,1);
}
.slide-right-enter-from, .slide-right-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}
.slide-right-enter-to, .slide-right-leave-from {
  transform: translateX(0);
  opacity: 1;
}
.github-float-btn {
  position: fixed;
  right: 24px;
  bottom: 24px;
  width: 48px;
  height: 48px;
  z-index: 99999;
  background: rgba(255,255,255,0.85);
  border-radius: 50%;
  box-shadow: 0 2px 8px 0 rgba(80,80,120,0.10);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: box-shadow 0.2s;
}
.github-float-btn:hover {
  box-shadow: 0 4px 16px 0 rgba(80,80,120,0.18);
  background: #f5f7fa;
}
.github-float-btn img {
  width: 60%;
  height: 60%;
  display: block;
}
</style>

<style>
html, body {
  width: 100vw;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  overflow-x: hidden !important;
  box-sizing: border-box;
}
#app {
  width: 100vw;
  min-height: 100vh;
  overflow-x: hidden;
}
</style>

