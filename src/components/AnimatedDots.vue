<template>
  <span class="animated-dots">{{ displayDots }}</span>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
const step = ref(1)
let timer = null
const dotArr = ['.  ', '. . ', '. . .']
const displayDots = computed(() => dotArr[step.value - 1])
onMounted(() => {
  timer = setInterval(() => {
    step.value = step.value < 3 ? step.value + 1 : 1
  }, 500)
})
onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.animated-dots {
  display: inline-block;
  width: 32px;
  text-align: left;
  letter-spacing: 2px;
}
</style> 