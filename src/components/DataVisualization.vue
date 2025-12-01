<template>
  <div class="p-6 rounded-lg backdrop-blur-sm border dark:border-purple-500/30 border-purple-200/30 neon-glow" :class="isDark ? 'card-bg-dark' : 'card-bg-light'">
    <h3 class="text-lg font-semibold mb-0 dark:text-blue-100 text-gray-100">系統性能</h3>
    
    <div class="space-y-4">
      <!-- CPU 使用率 -->
      <!-- <div>
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm dark:text-blue-300 text-gray-100">CPU 使用率</span>
          <span class="text-sm font-medium dark:text-blue-100 text-blue-900">{{ cpuUsage }}%</span>
        </div>
        <div class="w-full bg-gradient-to-r from-gray-700/40 to-gray-600/40 dark:bg-gray-800/50 rounded-full h-2">
          <div 
            class="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full transition-all duration-500 shadow-lg"
            :style="{ width: `${cpuUsage}%` }"
          ></div>
        </div>
      </div> -->

      <!-- 記憶體使用率 -->
      <div>
        <!-- <div class="flex justify-between items-center mb-2">
          <span class="text-sm dark:text-blue-300 text-blue-700">記憶體使用率</span>
          <span class="text-sm font-medium dark:text-blue-100 text-blue-900">{{ memoryUsage }}%</span>
        </div>
        <div class="w-full bg-gradient-to-r from-gray-700/40 to-gray-600/40 dark:bg-gray-800/50 rounded-full h-2">
          <div 
            class="bg-gradient-to-r from-purple-400 to-pink-500 h-2 rounded-full transition-all duration-500 shadow-lg"
            :style="{ width: `${memoryUsage}%` }"
          ></div>
        </div> -->
      </div>

      <!-- 磁碟使用率 -->
      <div>
        <!-- <div class="flex justify-between items-center mb-2">
          <span class="text-sm dark:text-blue-300 text-blue-700">磁碟使用率</span>
          <span class="text-sm font-medium dark:text-blue-100 text-blue-900">{{ diskUsage }}%</span>
        </div>
        <div class="w-full bg-gradient-to-r from-gray-700/40 to-gray-600/40 dark:bg-gray-800/50 rounded-full h-2">
          <div 
            class="bg-gradient-to-r from-emerald-400 to-green-500 h-2 rounded-full transition-all duration-500 shadow-lg"
            :style="{ width: `${diskUsage}%` }"
          ></div>
        </div> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useTheme } from '../composables/useTheme.js'

const { isDark } = useTheme()

const cpuUsage = ref(65)
const memoryUsage = ref(78)
const diskUsage = ref(42)

let interval

// 模擬數據更新
const updateMetrics = () => {
  cpuUsage.value = Math.max(20, Math.min(95, cpuUsage.value + (Math.random() - 0.5) * 10))
  memoryUsage.value = Math.max(30, Math.min(90, memoryUsage.value + (Math.random() - 0.5) * 8))
  diskUsage.value = Math.max(20, Math.min(85, diskUsage.value + (Math.random() - 0.5) * 5))
}

onMounted(() => {
  interval = setInterval(updateMetrics, 2000)
})

onUnmounted(() => {
  if (interval) {
    clearInterval(interval)
  }
})
</script>