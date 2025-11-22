<template>
  <div class="p-6 rounded-lg backdrop-blur-sm border dark:bg-gray-800/30 dark:border-gray-700/50 bg-white/30 border-gray-200/50">
    <h3 class="text-lg font-semibold mb-4 dark:text-white text-gray-800">系統性能</h3>
    
    <div class="space-y-4">
      <!-- CPU 使用率 -->
      <div>
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm dark:text-gray-300 text-gray-600">CPU 使用率</span>
          <span class="text-sm font-medium dark:text-white text-gray-800">{{ cpuUsage }}%</span>
        </div>
        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div 
            class="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
            :style="{ width: `${cpuUsage}%` }"
          ></div>
        </div>
      </div>

      <!-- 記憶體使用率 -->
      <div>
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm dark:text-gray-300 text-gray-600">記憶體使用率</span>
          <span class="text-sm font-medium dark:text-white text-gray-800">{{ memoryUsage }}%</span>
        </div>
        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div 
            class="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
            :style="{ width: `${memoryUsage}%` }"
          ></div>
        </div>
      </div>

      <!-- 磁碟使用率 -->
      <div>
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm dark:text-gray-300 text-gray-600">磁碟使用率</span>
          <span class="text-sm font-medium dark:text-white text-gray-800">{{ diskUsage }}%</span>
        </div>
        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div 
            class="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
            :style="{ width: `${diskUsage}%` }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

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