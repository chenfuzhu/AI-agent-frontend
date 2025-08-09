<template>
  <transition name="barrage-fade">
    <Barrage v-if="!showSidebar" :messages="barrageMessages" />
  </transition>
  <div class="home-absolute-center" :style="centerStyle">
    <transition name="fade-slide">
      <AnimatedCard :mode="'home'" v-if="showCard" :welcomeText="welcomeText" />
    </transition>
    <button v-if="!showSidebar" class="show-sidebar-btn below-card portal-btn" @click="handleStart">
      <span class="portal-effect"></span>
      <span class="start-text">Start</span>
    </button>
  </div>
  <a class="github-float-btn" href="https://www.github.com/chenfuzhu" target="_blank" rel="noopener" title="Go to github (chenfuzhu)">
  <img src="/src/assets/github-mark.svg" alt="GitHub" />
</a>
</template>

<script setup>
import { ref, onMounted, inject, computed } from 'vue'
import AnimatedCard from '../components/AnimatedCard.vue'
import Barrage from '../components/Barrage.vue'
const showCard = ref(false)
const showSidebar = inject('showSidebar')
const welcomeText = ref('')
const barrageMessages = [
  'Please click the start button!!',
  'AI assistants are ready!',
  'Please tell us your problems!',
  'We will help you solve your problems!',
  'Click start to begin your journey!',
  'Start your experience by clicking the button!',
  'Ready to go? Hit the start button!',
  'Your adventure starts with a click on start!',
  'Don\'t hesitate, just click start!',
  'Unlock more features by clicking start!',
  'Your smart assistant journey is one click away!',
  'Start now and discover new possibilities!',
  'Your solution is just a click away!',
  'Let AI assistants make your life easier!',
  'Click start and let us help you!',
  'Experience the future with one click!',
  'Start your smart journey today!',
  'The answer to your question is one click away!',
  'Empower yourself, click start!',
  'Let\'s solve your problems together, click start!',
  'Your personal AI helper is waiting for you!',
  'Start exploring the power of AI now!',
  'Every journey begins with a single click on start!',
  'Let AI guide you to smarter solutions!',
  'Start and see what AI can do for you!',
]
const centerStyle = computed(() => showSidebar.value
  ? { left: '220px', width: 'calc(100vw - 220px)' }
  : { left: '0', width: '100vw' })
function handleStart() {
  showSidebar.value = true
  welcomeText.value = 'Please click sidebar to choose your AI assistant.'
}
onMounted(() => {
  showSidebar.value = false
  setTimeout(() => { showCard.value = true }, 80)
  welcomeText.value = ''
})
</script>

<style scoped>
.home-absolute-center {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  pointer-events: none;
  transition: left 0.7s cubic-bezier(.4,0,.2,1), width 0.7s cubic-bezier(.4,0,.2,1);
}
.home-absolute-center > * {
  pointer-events: auto;
}
.show-sidebar-btn {
  position: absolute;
  left: 50%;
  top: 60%;
  transform: translate(-50%, 0);
  padding: 12px 32px;
  font-size: 1.1rem;
  background: linear-gradient(135deg, #6366f1 0%, #818cf8 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  box-shadow: 0 2px 8px 0 rgba(80, 80, 120, 0.08);
  cursor: pointer;
  transition: background 0.2s;
  z-index: 200;
}
.show-sidebar-btn:hover {
  background: linear-gradient(135deg, #818cf8 0%, #6366f1 100%);
}
.fade-slide-enter-active {
  transition: opacity 0.7s cubic-bezier(.4,0,.2,1), transform 0.7s cubic-bezier(.4,0,.2,1);
}
.fade-slide-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}
.fade-slide-enter-from, .fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-40px);
}
.fade-slide-enter-to, .fade-slide-leave-from {
  opacity: 1;
  transform: translateX(0);
}
.barrage-fade-enter-active, .barrage-fade-leave-active {
  transition: opacity 0.7s cubic-bezier(.4,0,.2,1);
}
.barrage-fade-enter-from, .barrage-fade-leave-to {
  opacity: 0;
}
.barrage-fade-enter-to, .barrage-fade-leave-from {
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
.below-card {
  position: absolute;
  left: 50%;
  top: calc(50% + 180px); /* 向上移动40px */
  transform: translate(-50%, 0);
  margin-top: 32px;
  z-index: 201;
}
.portal-btn {
  position: absolute;
  left: 50%;
  top: calc(50% + 180px);
  transform: translate(-50%, 0);
  margin-top: 32px;
  z-index: 201;
  width: 64px;
  height: 64px;
  padding: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 60% 40%, #6366f1 60%, #312e81 100%);
  color: #fff;
  font-size: 0;
  box-shadow: 0 0 32px 8px #6366f1aa;
  border: none;
  outline: none;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(.4,0,.2,1);
  display: flex;
  align-items: center;
  justify-content: center;
}
.portal-btn .portal-effect {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 40px;
  height: 40px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 4px solid #a5b4fc;
  border-top: 4px solid #6366f1;
  opacity: 1;
  animation: portal-spin 1.2s linear infinite;
  pointer-events: none;
  transition: opacity 0.3s;
}
.portal-btn .start-text {
  opacity: 0;
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 1px;
  transition: opacity 0.3s;
  z-index: 2;
}
.portal-btn:hover {
  width: 120px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1 0%, #818cf8 100%);
  font-size: 1.1rem;
  box-shadow: 0 2px 8px 0 rgba(80, 80, 120, 0.08);
  padding: 0 32px;
}
.portal-btn:hover .portal-effect {
  opacity: 0;
  animation: none;
}
.portal-btn:hover .start-text {
  opacity: 1;
}
@keyframes portal-spin {
  0% { transform: translate(-50%, -50%) rotate(0deg); }
  100% { transform: translate(-50%, -50%) rotate(360deg); }
}
</style> 