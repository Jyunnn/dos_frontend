<template>
  <div class="h-full flex flex-col p-4 rounded-lg backdrop-blur-sm border dark:bg-gray-800/30 dark:border-gray-700/50 bg-white/30 border-gray-200/50">
    <div class="flex items-center justify-between mb-3">
      <h3 class="text-base font-semibold dark:text-white text-gray-800">辦公室地圖</h3>
      <div class="flex items-center space-x-2">
        <div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        <span class="text-xs text-green-400">即時</span>
      </div>
    </div>
    
    <!-- 地圖容器 -->
    <div class="relative bg-gray-50 dark:bg-gray-900/50 rounded-lg overflow-hidden flex-1">
      <svg
        class="w-full h-full"
        viewBox="0 0 800 500"
        xmlns="http://www.w3.org/2000/svg"
        ref="mapSvg"
      >
        <!-- 背景 -->
        <rect width="800" height="500" :fill="isDark ? '#1f2937' : '#f9fafb'" />
        
        <!-- 辦公室外牆 -->
        <rect
          x="50" y="50" width="700" height="400"
          fill="none"
          :stroke="isDark ? '#374151' : '#d1d5db'"
          stroke-width="3"
        />
        
        <!-- 房間區域 -->
        <!-- 會議室 1 -->
        <g class="room" data-room="meeting-1">
          <rect x="70" y="70" width="150" height="100" :fill="roomColors.meeting1" :stroke="isDark ? '#4b5563' : '#9ca3af'" stroke-width="1" />
          <text x="145" y="125" text-anchor="middle" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="12" font-family="Arial, sans-serif">會議室 1</text>
          <!-- 佔用指示燈 -->
          <circle cx="200" cy="90" r="4" :fill="roomStatus.meeting1 ? '#ef4444' : '#10b981'" class="pulse-slow" />
        </g>
        
        <!-- 會議室 2 -->
        <g class="room" data-room="meeting-2">
          <rect x="70" y="190" width="150" height="100" :fill="roomColors.meeting2" :stroke="isDark ? '#4b5563' : '#9ca3af'" stroke-width="1" />
          <text x="145" y="245" text-anchor="middle" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="12" font-family="Arial, sans-serif">會議室 2</text>
          <circle cx="200" cy="210" r="4" :fill="roomStatus.meeting2 ? '#ef4444' : '#10b981'" class="pulse-slow" />
        </g>
        
        <!-- 開放辦公區 -->
        <g class="room" data-room="open-office">
          <rect x="250" y="70" width="300" height="220" :fill="roomColors.openOffice" :stroke="isDark ? '#4b5563' : '#9ca3af'" stroke-width="1" />
          <text x="400" y="185" text-anchor="middle" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="14" font-family="Arial, sans-serif">開放辦公區</text>
          
          <!-- 辦公桌 -->
          <rect x="270" y="90" width="40" height="25" :fill="isDark ? '#6b7280' : '#e5e7eb'" stroke="none" />
          <rect x="320" y="90" width="40" height="25" :fill="isDark ? '#6b7280' : '#e5e7eb'" stroke="none" />
          <rect x="370" y="90" width="40" height="25" :fill="isDark ? '#6b7280' : '#e5e7eb'" stroke="none" />
          <rect x="420" y="90" width="40" height="25" :fill="isDark ? '#6b7280' : '#e5e7eb'" stroke="none" />
          <rect x="470" y="90" width="40" height="25" :fill="isDark ? '#6b7280' : '#e5e7eb'" stroke="none" />
          
          <rect x="270" y="140" width="40" height="25" :fill="isDark ? '#6b7280' : '#e5e7eb'" stroke="none" />
          <rect x="320" y="140" width="40" height="25" :fill="isDark ? '#6b7280' : '#e5e7eb'" stroke="none" />
          <rect x="370" y="140" width="40" height="25" :fill="isDark ? '#6b7280' : '#e5e7eb'" stroke="none" />
          <rect x="420" y="140" width="40" height="25" :fill="isDark ? '#6b7280' : '#e5e7eb'" stroke="none" />
          <rect x="470" y="140" width="40" height="25" :fill="isDark ? '#6b7280' : '#e5e7eb'" stroke="none" />
        </g>
        
        <!-- CEO 辦公室 -->
        <g class="room" data-room="ceo-office">
          <rect x="570" y="70" width="160" height="120" :fill="roomColors.ceoOffice" :stroke="isDark ? '#4b5563' : '#9ca3af'" stroke-width="1" />
          <text x="650" y="135" text-anchor="middle" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="12" font-family="Arial, sans-serif">CEO 辦公室</text>
          <circle cx="710" cy="90" r="4" :fill="roomStatus.ceoOffice ? '#ef4444' : '#10b981'" class="pulse-slow" />
        </g>
        
        <!-- 茶水間 -->
        <g class="room" data-room="kitchen">
          <rect x="250" y="310" width="120" height="120" :fill="roomColors.kitchen" :stroke="isDark ? '#4b5563' : '#9ca3af'" stroke-width="1" />
          <text x="310" y="375" text-anchor="middle" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="12" font-family="Arial, sans-serif">茶水間</text>
        </g>
        
        <!-- 休息區 -->
        <g class="room" data-room="lounge">
          <rect x="390" y="310" width="140" height="120" :fill="roomColors.lounge" :stroke="isDark ? '#4b5563' : '#9ca3af'" stroke-width="1" />
          <text x="460" y="375" text-anchor="middle" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="12" font-family="Arial, sans-serif">休息區</text>
        </g>
        
        <!-- 伺服器機房 -->
        <g class="room" data-room="server-room">
          <rect x="570" y="210" width="160" height="220" :fill="roomColors.serverRoom" :stroke="isDark ? '#4b5563' : '#9ca3af'" stroke-width="1" />
          <text x="650" y="325" text-anchor="middle" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="12" font-family="Arial, sans-serif">伺服器機房</text>
          <circle cx="710" cy="230" r="4" :fill="roomStatus.serverRoom ? '#10b981' : '#ef4444'" class="pulse-slow" />
          
          <!-- 伺服器機櫃 -->
          <rect x="590" y="250" width="20" height="40" :fill="isDark ? '#059669' : '#34d399'" stroke="none" />
          <rect x="620" y="250" width="20" height="40" :fill="isDark ? '#059669' : '#34d399'" stroke="none" />
          <rect x="650" y="250" width="20" height="40" :fill="isDark ? '#059669' : '#34d399'" stroke="none" />
          <rect x="680" y="250" width="20" height="40" :fill="isDark ? '#dc2626' : '#f87171'" stroke="none" />
        </g>
        
        <!-- 門口 -->
        <rect x="45" y="240" width="10" height="20" :fill="isDark ? '#92400e' : '#f59e0b'" />
        <text x="30" y="255" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="10" font-family="Arial, sans-serif">入口</text>
        
        <!-- 溫度感測器 -->
        <g v-for="sensor in temperatureSensors" :key="sensor.id" class="cursor-pointer" @click="showSensorInfo(sensor)">
          <circle :cx="sensor.x" :cy="sensor.y" r="6" :fill="getSensorColor(sensor.temperature)" class="hover:stroke-2" :stroke="isDark ? '#f3f4f6' : '#374151'" />
          <text :x="sensor.x" :y="sensor.y + 20" text-anchor="middle" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="8">{{ sensor.temperature }}°C</text>
        </g>
      </svg>
      
      <!-- 圖例 -->
      <div class="absolute bottom-2 left-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded p-2">
        <div class="text-xs font-medium dark:text-white text-gray-800 mb-1">圖例</div>
        <div class="flex space-x-3">
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-green-400 rounded-full"></div>
            <span class="text-xs dark:text-gray-300 text-gray-600">空閒</span>
          </div>
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-red-400 rounded-full"></div>
            <span class="text-xs dark:text-gray-300 text-gray-600">使用中</span>
          </div>
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span class="text-xs dark:text-gray-300 text-gray-600">溫度</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 控制按鈕 -->
    <div class="mt-2 flex justify-between items-center">
      <div class="flex space-x-1">
        <button
          @click="toggleRoomView"
          class="px-2 py-1 text-xs rounded transition-colors"
          :class="showRoomStatus ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-300 text-gray-700'"
        >
          房間
        </button>
        <button
          @click="toggleTemperatureView"
          class="px-2 py-1 text-xs rounded transition-colors"
          :class="showTemperature ? 'bg-purple-500 text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-300 text-gray-700'"
        >
          溫度
        </button>
      </div>
      <div class="text-xs dark:text-gray-400 text-gray-500">
        {{ lastUpdate }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useTheme } from '../composables/useTheme.js'

const { isDark } = useTheme()

// 房間狀態
const roomStatus = ref({
  meeting1: false,
  meeting2: true,
  ceoOffice: true,
  serverRoom: true
})

// 顯示選項
const showRoomStatus = ref(true)
const showTemperature = ref(true)

// 溫度感測器
const temperatureSensors = ref([
  { id: 1, x: 145, y: 120, temperature: 22.5 },
  { id: 2, x: 400, y: 180, temperature: 24.2 },
  { id: 3, x: 650, y: 130, temperature: 20.8 },
  { id: 4, x: 650, y: 320, temperature: 18.5 }
])

// 最後更新時間
const lastUpdate = ref('')

// 房間顏色配置
const roomColors = computed(() => ({
  meeting1: roomStatus.value.meeting1 
    ? (isDark.value ? '#7f1d1d' : '#fecaca') 
    : (isDark.value ? '#064e3b' : '#d1fae5'),
  meeting2: roomStatus.value.meeting2 
    ? (isDark.value ? '#7f1d1d' : '#fecaca') 
    : (isDark.value ? '#064e3b' : '#d1fae5'),
  openOffice: isDark.value ? '#1e40af' : '#dbeafe',
  ceoOffice: roomStatus.value.ceoOffice 
    ? (isDark.value ? '#7f1d1d' : '#fecaca') 
    : (isDark.value ? '#5b21b6' : '#e9d5ff'),
  kitchen: isDark.value ? '#b45309' : '#fed7aa',
  lounge: isDark.value ? '#065f46' : '#d1fae5',
  serverRoom: isDark.value ? '#374151' : '#f3f4f6'
}))

// 溫度感測器顏色
const getSensorColor = (temperature) => {
  if (temperature < 20) return '#3b82f6'      // 藍色 - 冷
  if (temperature < 25) return '#10b981'      // 綠色 - 適中
  return '#f59e0b'                            // 橙色 - 熱
}

// 切換房間狀態顯示
const toggleRoomView = () => {
  showRoomStatus.value = !showRoomStatus.value
}

// 切換溫度顯示
const toggleTemperatureView = () => {
  showTemperature.value = !showTemperature.value
}

// 顯示感測器資訊
const showSensorInfo = (sensor) => {
  alert(`溫度感測器 ${sensor.id}\n當前溫度: ${sensor.temperature}°C`)
}

// 更新時間格式
const updateLastUpdateTime = () => {
  const now = new Date()
  lastUpdate.value = now.toLocaleTimeString('zh-TW', { hour12: false })
}

// 模擬數據更新
const simulateDataUpdate = () => {
  // 隨機更新房間狀態
  if (Math.random() < 0.3) {
    const rooms = ['meeting1', 'meeting2', 'ceoOffice']
    const randomRoom = rooms[Math.floor(Math.random() * rooms.length)]
    roomStatus.value[randomRoom] = !roomStatus.value[randomRoom]
  }
  
  // 隨機更新溫度
  temperatureSensors.value.forEach(sensor => {
    const change = (Math.random() - 0.5) * 0.5
    sensor.temperature = Math.round((sensor.temperature + change) * 10) / 10
  })
  
  updateLastUpdateTime()
}

let interval

onMounted(() => {
  updateLastUpdateTime()
  interval = setInterval(simulateDataUpdate, 5000) // 每5秒更新一次
})

onUnmounted(() => {
  if (interval) {
    clearInterval(interval)
  }
})
</script>

<style scoped>
.room {
  transition: all 0.3s ease;
}

.room:hover {
  opacity: 0.8;
}

svg text {
  pointer-events: none;
  user-select: none;
}
</style>