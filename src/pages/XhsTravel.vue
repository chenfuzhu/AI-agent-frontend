<template>
  <div class="chat-absolute-center">
    <transition name="title-fade-in" @after-enter="onTitleFadeInEnd">
      <h1 v-if="showTitleFadeIn" class="supermanus-title" :class="{ 'to-corner': titleToCorner }">TravelPromotionAI</h1>
    </transition>
    <transition name="card-fade-in">
      <AnimatedCard v-if="showCard" :mode="'chat'" :visible="showCard" class="supermanus-card">
        <template #chat>
          <div class="chat-card-content">
            <div id="chat-history" ref="historyRef" class="chat-history">
              <!-- 欢迎区 -->
              <div v-if="showWelcome" class="welcome-area">
                <img :src="robotImg" class="welcome-robot" alt="robot" />
                <div class="welcome-text">I'm your Red Book travel promotion AI mentor. Feel free to ask me any questions!</div>
              </div>
              <div v-for="(msg, idx) in messages" :key="idx" :class="['msg-row', msg.role]">
                <img v-if="msg.role==='ai'" :src="robotImg" class="avatar" />
                <div class="msg-bubble" :class="msg.role">
                  <AnimatedDots v-if="msg.role==='ai' && msg.content==='...'" />
                  <template v-else>{{ msg.content }}</template>
                </div>
              </div>
            </div>
            <div class="chat-input-row">
              <input v-model="input" @keyup.enter="sendMessage" placeholder="Enter  Here" class="chat-input" />
              <button @click="sendMessage" class="chat-send">Send</button>
            </div>
          </div>
        </template>
      </AnimatedCard>
    </transition>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'
import AnimatedCard from '../components/AnimatedCard.vue'
import AnimatedDots from '../components/AnimatedDots.vue'
import robotImg from '../assets/TravelRobot.png'
import { createEventSource } from '../utils/http.js'
import { checkSession } from '../utils/api.js'
const input = ref('')
const messages = ref([])
const historyRef = ref(null)
const chatId = ref('vip001')
let eventSource = null
const showTitleFadeIn = ref(false)
const titleToCorner = ref(false)
const showCard = ref(false)
const showWelcome = ref(true)
function triggerTitleFadeIn() {
  showTitleFadeIn.value = false
  titleToCorner.value = false
  showCard.value = false
  setTimeout(() => {
    showTitleFadeIn.value = true
  })
}
function onTitleFadeInEnd() {
  setTimeout(() => {
    titleToCorner.value = true
    setTimeout(() => {
      showCard.value = true
    }, 700)
  }, 200)
}
onMounted(() => {
  triggerTitleFadeIn()
  showWelcome.value = true
})
function scrollToBottom() {
  nextTick(() => {
    if (historyRef.value) {
      historyRef.value.scrollTop = historyRef.value.scrollHeight
    }
  })
}
function sendMessage() {
  if (!input.value.trim()) return
  if (eventSource) eventSource.close()
  if (showWelcome.value) showWelcome.value = false
  const userMsg = { role: 'user', content: input.value }
  messages.value.push(userMsg)
  const msg = input.value
  input.value = ''
  scrollToBottom()
  const aiPlaceholder = { role: 'ai', content: '...' }
  messages.value.push(aiPlaceholder)
  scrollToBottom()
  let aiContent = ''
  
  // 确保总是传递必要的参数，避免空参数导致的错误
  const messageParam = encodeURIComponent(msg || '你好')
  const chatIdParam = encodeURIComponent(chatId.value)
  
  // 检查用户是否已登录
  checkSession().then(isLoggedIn => {
    if (isLoggedIn) {
      // 用户已登录，创建EventSource
      eventSource = createEventSource(`/ai/xhsTravel/chat/sse?message=${messageParam}&chatId=${chatIdParam}`)
      
      // 设置消息监听
      eventSource.onmessage = (e) => {
        aiContent += e.data
        messages.value[messages.value.length - 1].content = aiContent
        scrollToBottom()
      }

      // 设置错误处理
      eventSource.onerror = (e) => {
        console.error('EventSource error details:', {
          error: e,
          readyState: eventSource.readyState,
          url: eventSource.url
        })
        eventSource.close()
        scrollToBottom()
      }
    } else {
      // 用户未登录，提示登录
      console.error('User not logged in. Please login first.')
      messages.value[messages.value.length - 1].content = '请先登录才能发送消息'
    }
  }).catch(error => {
    console.error('Error checking session:', error)
    messages.value[messages.value.length - 1].content = '检查登录状态失败'
  })
}
</script>

<style scoped>
.chat-absolute-center {
  position: fixed;
  left: 220px; /* 侧边栏宽度 */
  top: 0;
  width: calc(100vw - 220px); /* 只覆盖主内容区 */
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  pointer-events: none;
}
.chat-absolute-center > * {
  pointer-events: auto;
}
.supermanus-card {
  width: 80%;
  height: 70vh !important;
  min-width: 340px;
  min-height: 340px;
  max-width: 1100px;
  max-height: 800px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: stretch;
  padding: 0;
  border-radius: 36px !important;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
  background: #f5f7fa;
  backdrop-filter: blur(16px);
  opacity: 1;
  transition: opacity 1.2s;
}
.card-fade-in-enter-active, .card-fade-in-leave-active {
  transition: opacity 1.2s, transform 1.2s;
}
.card-fade-in-enter-from, .card-fade-in-leave-to {
  opacity: 0;
  transform: translateY(120px);
}
.card-fade-in-enter-to, .card-fade-in-leave-from {
  opacity: 1;
  transform: translateY(0);
}
.chat-card-content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-end;
  padding: 0;
}
.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f5f7fa;
}
.chat-history {
  flex: 1 1 0;
  overflow-y: auto;
  padding: 0 0 0 0;
  min-height: 0;
  max-height: none;
  scrollbar-width: thin;
  scrollbar-color: #b3b3b3 #f5f7fa;
  background: #f5f7fa;
  border-radius: 28px;
}
.chat-history::-webkit-scrollbar {
  width: 6px;
  background: #f5f7fa;
}
.chat-history::-webkit-scrollbar-thumb {
  background: #b3b3b3;
  border-radius: 3px;
}
.msg-row {
  display: flex;
  align-items: flex-end;
  margin-bottom: 12px;
}
.msg-row.user {
  flex-direction: row-reverse;
}
.msg-row.ai {
  flex-direction: row;
}
.msg-row .avatar {
  margin-right: 8px;
}
.msg-row.user .avatar {
  margin-left: 8px;
  margin-right: 0;
}
.msg-bubble {
  max-width: 70%;
  padding: 10px 16px;
  border-radius: 20px 20px 20px 8px;
  font-size: 16px;
  line-height: 1.6;
  word-break: break-word;
  box-shadow: 0 2px 8px 0 rgba(80, 80, 120, 0.04);
  margin: 0 8px;
  text-align: left; /* 强制左对齐 */
}
.msg-row.user .msg-bubble {
  border-radius: 20px 20px 8px 20px;
}
.msg-bubble.user {
  background: linear-gradient(135deg, #a5b4fc 0%, #818cf8 100%);
  color: #fff;
}
.msg-bubble.ai {
  background: #f0f4ff;
  color: #333;
}
.chat-input-row {
  display: flex;
  gap: 10px;
  padding: 10px 16px 10px 16px;
  align-items: center;
  margin-bottom: 0;
  background: #fff;
  border-top: 1px solid #ececec;
}
.chat-input {
  flex: 1;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  font-size: 16px;
  outline: none;
  transition: border 0.2s;
}
.chat-input:focus {
  border: 1.5px solid #6366f1;
}
.chat-send {
  background: linear-gradient(135deg, #6366f1 0%, #818cf8 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 10px 22px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}
.chat-send:hover {
  background: linear-gradient(135deg, #818cf8 0%, #6366f1 100%);
}
.supermanus-title {
  font-size: 3.2rem;
  font-weight: 900;
  color: #111;
  letter-spacing: 2px;
  text-align: center;
  margin-bottom: 32px;
  opacity: 1;
  z-index: 200;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) scale(1);
  transition: transform 2.2s cubic-bezier(.4,0,.2,1), font-size 2.2s cubic-bezier(.4,0,.2,1), left 2.2s cubic-bezier(.4,0,.2,1), top 2.2s cubic-bezier(.4,0,.2,1), opacity 1.2s;
}
.supermanus-title.to-corner {
  left: 0;
  top: 20px;
  font-size: 1.6rem;
  text-align: left;
  transform: scale(0.7);
}
.title-fade-in-enter-active, .title-fade-in-leave-active {
  transition: opacity 1.2s, transform 1.2s;
}
.title-fade-in-enter-from {
  opacity: 0;
  transform: translate(-50%, calc(-50% + 40px)) scale(1);
}
.title-fade-in-enter-to {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}
.title-fade-in-leave-from {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}
.title-fade-in-leave-to {
  opacity: 0;
  transform: translate(-50%, calc(-50% - 40px)) scale(1);
}
.welcome-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 60px 0 40px 0;
  animation: fadeIn 0.8s;
}
.welcome-robot {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  margin-bottom: 18px;
  box-shadow: 0 2px 12px 0 rgba(80, 80, 120, 0.10);
  background: #f5f7fa;
}
.welcome-text {
  font-size: 1.1rem;
  color: #555;
  text-align: center;
  max-width: 80%;
  line-height: 1.7;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>