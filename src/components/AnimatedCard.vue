<template>
  <transition :name="transitionName" @after-enter="onAfterEnter">
    <div
      v-if="visible"
      :class="['animated-card', mode]"
      :style="cardStyle"
    >
      <template v-if="mode === 'home'">
        <div class="home-logo-clip">
          <img class="home-logo" src="/src/assets/logo3.svg" alt="logo" />
        </div>
        <h1 class="home-title-overlap">FuZhuAI</h1>
        <transition name="welcome-fade-slide" mode="out-in">
          <p :key="props.welcomeText ? 'select' : 'welcome'">
            {{ props.welcomeText || 'Welcome to the FuZhuAI Intelligent Application Platform.' }}
          </p>
        </transition>
      </template>
      <template v-else-if="mode === 'chat'">
        <slot name="chat"></slot>
      </template>
    </div>
  </transition>
</template>

<script setup>
import { computed, watch, ref } from 'vue'
const props = defineProps({
  mode: { type: String, default: 'home' }, // 'home' | 'chat'
  visible: { type: Boolean, default: true },
  width: { type: [String, Number], default: undefined },
  height: { type: [String, Number], default: undefined },
  borderRadius: { type: [String, Number], default: undefined },
  transitionName: { type: String, default: 'card-morph' },
  welcomeText: { type: String, default: undefined },
})
const emit = defineEmits(['after-enter'])
const cardStyle = computed(() => {
  let style = {}
  if (props.width) style.width = typeof props.width === 'number' ? props.width + 'px' : props.width
  if (props.height) style.height = typeof props.height === 'number' ? props.height + 'px' : props.height
  if (props.borderRadius) style.borderRadius = typeof props.borderRadius === 'number' ? props.borderRadius + 'px' : props.borderRadius
  return style
})
const visible = ref(props.visible)
watch(() => props.visible, v => visible.value = v)
function onAfterEnter() {
  emit('after-enter')
}
</script>

<style scoped>
.animated-card {
  background: linear-gradient(135deg, #fff 0%, #e5e7eb 50%, #fff 100%);
  background-size: 200% 200%;
  animation: metallic-glow 3.5s linear infinite;
  box-shadow: 0 12px 48px 0 rgba(60,60,60,0.18), 0 2px 12px 0 rgba(60,60,60,0.10);
  border: none;
  min-width: 320px;
  max-width: 92vw;
  min-height: 180px;
  text-align: center;
  backdrop-filter: blur(16px);
  transition: box-shadow 0.3s, background 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  padding: 0;
}
@keyframes metallic-glow {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
.animated-card.home {
  border-radius: 64px;
  padding: 64px 80px;
  width: 780px;
  min-width: 780px;
  max-width: 780px;
  transition: width 0.6s cubic-bezier(.4,0,.2,1), min-width 0.6s cubic-bezier(.4,0,.2,1), max-width 0.6s cubic-bezier(.4,0,.2,1), height 0.6s cubic-bezier(.4,0,.2,1), min-height 0.6s cubic-bezier(.4,0,.2,1), max-height 0.6s cubic-bezier(.4,0,.2,1), padding 0.6s cubic-bezier(.4,0,.2,1);
}
.animated-card.chat {
  border-radius: 18px;
  padding: 0;
  min-width: 480px;
  min-height: 480px;
  max-width: 100vw;
  box-shadow: 0 4px 24px 0 rgba(80, 80, 120, 0.10);
}
.animated-card h1 {
  font-size: 2.6rem;
  font-weight: 800;
  margin-bottom: 24px;
  letter-spacing: 1.5px;
}
.animated-card p {
  font-size: 1.25rem;
  color: #333;
  margin: 0;
}
.welcome-fade-slide-enter-active, .welcome-fade-slide-leave-active {
  transition: opacity 0.6s, transform 0.6s;
}
.welcome-fade-slide-enter-from {
  opacity: 0;
  transform: translateX(-40px);
}
.welcome-fade-slide-enter-to {
  opacity: 1;
  transform: translateX(0);
}
.welcome-fade-slide-leave-from {
  opacity: 1;
  transform: translateX(0);
}
.welcome-fade-slide-leave-to {
  opacity: 0;
  transform: translateX(40px);
}
.home-logo-clip {
  width: 88px;
  height: 66px; /* 88px * 3/4, 只显示下方3/4 */
  margin: 0 auto;
  overflow: hidden;
  position: relative;
  z-index: 1;
}
.home-logo {
  display: block;
  margin: 0 auto -22px auto;
  width: 88px;
  height: 88px;
  object-fit: contain;
  z-index: 1;
  position: relative;
}
.home-title-overlap {
  position: relative;
  z-index: 2;
  margin-bottom: 24px;
  /* 让标题上移覆盖logo底部1/4 */
}
</style> 