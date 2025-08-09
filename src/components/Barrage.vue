<template>
  <div class="barrage-container">
    <div
      v-for="(group, idx) in mergedMessages"
      :key="idx"
      class="barrage-row"
      :style="rowStyle(idx)"
    >
      <span
        v-for="(msg, mIdx) in group"
        :key="mIdx"
        class="barrage-text"
        :style="textStyle(idx)"
      >{{ msg }}<template v-if="mIdx !== group.length - 1">{{ randomSpaces() }}</template></span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
function randomSpaces() {
  const n = 20 + Math.floor(Math.random() * 31) // 20~50
  return '\u00A0'.repeat(n)
}
// 生成每行弹幕的随机动画时长（20~32秒）
function randomDuration() {
  return 20 + Math.random() * 12
}
const props = defineProps({
  messages: {
    type: Array,
    default: () => [],
  },
  speed: {
    type: Number,
    default: 80, // px/s
  },
})
const container = ref(null)
// 弹幕区域高度（悬浮窗上方），每行高度
const barrageAreaHeight = 260
const rowHeight = 40
const maxRows = Math.floor(barrageAreaHeight / rowHeight)
// 合并超出行数的弹幕
const mergedMessages = computed(() => {
  if (props.messages.length <= maxRows) return props.messages.map(m => [m])
  const groups = Array.from({ length: maxRows }, () => [])
  props.messages.forEach((msg, i) => {
    groups[i % maxRows].push(msg)
  })
  return groups
})
// 为每一行生成一个随机动画时长，且每次渲染都不同
const rowDurations = ref([])
const updateDurations = () => {
  rowDurations.value = mergedMessages.value.map(() => randomDuration())
}
// 监听弹幕内容变化时重新生成时长
import { watch } from 'vue'
watch(mergedMessages, updateDurations, { immediate: true })
const rowStyle = idx => ({
  top: `${idx * rowHeight + 20}px`,
  height: `${rowHeight}px`,
})
const textStyle = idx => ({
  animation: `barrage-move linear infinite`,
  animationDuration: `${rowDurations.value[idx] ? rowDurations.value[idx].toFixed(2) : 24}s`,
  animationDelay: '-100s',
})
</script>

<style scoped>
.barrage-container {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 260px;
  pointer-events: none;
  z-index: 9999;
  overflow: hidden;
}
.barrage-row {
  position: absolute;
  left: 0;
  width: 100vw;
  display: flex;
  align-items: center;
  pointer-events: none;
}
.barrage-text {
  font-size: 1.12rem;
  font-weight: 600;
  color: #181818;
  white-space: nowrap;
  pointer-events: none;
  text-shadow: 0 2px 8px rgba(80,80,120,0.08);
  will-change: transform;
}
</style>

<style>
@keyframes barrage-move {
  0% {
    transform: translateX(100vw);
  }
  100% {
    transform: translateX(-100vw);
  }
}
</style> 