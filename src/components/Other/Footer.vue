<!-- Footer 組件 -->
<!-- 顯示當前時間和 MQTT 連線狀態 -->

<template>
  <footer class="fixed bottom-0 left-0 right-0 h-12 bg-black/80 backdrop-blur-sm border-border flex items-center justify-between px-6 text-sm z-40 shadow-lg text-white">
    <!-- 左側：當前時間 -->
    <div class="flex items-center gap-2 text-tx-normal">
      <svg
        class="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span class="font-mono">{{ currentTime }}</span>
    </div>
    
    <!-- 右側：MQTT 連線狀態 -->
    <div class="flex items-center gap-3">
      <!-- 錯誤訊息顯示（僅在錯誤時顯示） -->
      <div
        v-if="useMqtt().errorMessage"
        class="text-tx-error flex items-center gap-1"
      >
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clip-rule="evenodd"
          />
        </svg>
        <span class="max-w-xs truncate">{{ useMqtt().errorMessage }}</span>
      </div>
      
      <!-- MQTT 狀態標籤 -->
      <div class="flex items-center gap-2 text-tx-normal">
        <span>MQTT:</span>
        <span class="font-medium">{{ statusText }}</span>
        
        <!-- 狀態燈號 -->
        <div
          class="w-2.5 h-2.5 rounded-full animate-pulse"
          :class="statusColor"
        />
      </div>
      
      <!-- 重新連線按鈕（僅在錯誤時顯示） -->
      <button
        v-if="useMqtt().isError()"
        @click="handleReconnect"
        class="px-3 py-1 bg-accent-2 hover:bg-accent-3 text-white rounded text-xs font-medium transition-colors"
        title="重新連線"
      >
        重新連線
      </button>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useMqtt } from '../../composables/useMqtt.js'

// MQTT composable
const mqtt = useMqtt()

// 當前時間
const currentTime = ref('')

/**
 * 更新當前時間
 * 格式：YYYY-MM-DD HH:mm:ss
 */
const updateTime = () => {
  const now = new Date()
  
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  
  currentTime.value = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

/**
 * 處理重新連線按鈕點擊
 */
const handleReconnect = async () => {
  await mqtt.reconnectMqtt()
}

// 定時器引用
let timeInterval = null

// 狀態文字
const statusText = computed(() => {
  return mqtt.getConnectionStatusText()
})

// 狀態燈號顏色
const statusColor = computed(() => {
  return mqtt.getConnectionStatusColor()
})

onMounted(() => {
  // 立即更新時間
  updateTime()
  
  // 每秒更新時間
  timeInterval = setInterval(updateTime, 1000)
})

// 生命週期卸載
onUnmounted(() => {
  // 清除定時器
  if (timeInterval) {
    clearInterval(timeInterval)
    timeInterval = null
  }
})
</script>
