<template>
  <div class="h-full flex flex-col p-4 rounded-lg backdrop-blur-sm border dark:border-blue-500/30 border-blue-200/30 neon-glow" :class="isDark ? 'card-bg-dark' : 'card-bg-light'">
    <div class="flex items-center justify-between mb-3">
      <h3 class="text-base font-semibold dark:text-blue-100 text-blue-900">辦公室地圖</h3>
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
        <!-- 動態渲染所有房間 -->
        <g
          v-for="room in mapData.rooms"
          :key="room.id"
          class="room"
          :data-room="room.id"
        >
          <rect
            :x="room.x"
            :y="room.y"
            :width="room.width"
            :height="room.height"
            :fill="getRoomColor(room)"
            :stroke="isDark ? '#4b5563' : '#9ca3af'"
            stroke-width="1"
          />
          <text
            :x="room.x + room.width / 2"
            :y="room.y + room.height / 2"
            text-anchor="middle"
            :fill="isDark ? '#f3f4f6' : '#374151'"
            font-size="12"
            font-family="Arial, sans-serif"
          >
            {{ room.name }}
          </text>
          <!-- 佔用指示燈 (特定房間) -->
          <circle
            v-if="roomStatus[room.id] !== undefined"
            :cx="room.x + room.width - 20"
            :cy="room.y + 20"
            r="4"
            :fill="roomStatus[room.id] ? '#ef4444' : '#10b981'"
            class="pulse-slow"
          />
        </g>
        
        <!-- 辦公桌 -->
        <g v-if="mapData.desks">
          <rect
            v-for="desk in mapData.desks"
            :key="desk.id"
            :x="desk.x"
            :y="desk.y"
            :width="desk.width"
            :height="desk.height"
            :fill="isDark ? '#6b7280' : '#e5e7eb'"
            stroke="none"
          />
        </g>
        
        <!-- 門口 -->
        <rect x="45" y="240" width="10" height="20" :fill="isDark ? '#92400e' : '#f59e0b'" />
        <text x="30" y="255" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="10" font-family="Arial, sans-serif">入口</text>
        
        <!-- 溫度感測器 -->
        <g v-for="sensor in mapData.sensors" :key="sensor.id" class="cursor-pointer" @click="showSensorInfo(sensor)">
          <circle :cx="sensor.x" :cy="sensor.y" r="6" :fill="getSensorColor(sensor.temperature)" class="hover:stroke-2" :stroke="isDark ? '#f3f4f6' : '#374151'" />
          <text :x="sensor.x" :y="sensor.y + 20" text-anchor="middle" :fill="isDark ? '#f3f4f6' : '#374151'" font-size="8">{{ sensor.temperature }}°C</text>
        </g>
      </svg>
      
      <!-- 圖例 -->
      <!-- <div class="absolute bottom-2 left-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded p-2">
        <div class="text-xs font-medium dark:text-blue-100 text-blue-900 mb-1">圖例</div>
        <div class="flex space-x-3">
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-green-400 rounded-full"></div>
            <span class="text-xs dark:text-blue-300 text-blue-700">空閒</span>
          </div>
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-red-400 rounded-full"></div>
            <span class="text-xs dark:text-blue-300 text-blue-700">使用中</span>
          </div>
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span class="text-xs dark:text-blue-300 text-blue-700">溫度</span>
          </div>
        </div>
      </div> -->
    </div>
    
    <!-- 控制按鈕 -->
    <!-- <div class="mt-2 flex justify-between items-center">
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
      <div class="text-xs dark:text-blue-400 text-blue-600">
        {{ lastUpdate }}
      </div>
    </div> -->
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useTheme } from '../composables/useTheme.js'
import { useMapStore } from '../stores/mapStore.js'

const { isDark } = useTheme()
const { mapData, loadFromLocalStorage } = useMapStore()

// 房間狀態
const roomStatus = ref({
  'meeting-1': false,
  'meeting-2': true,
  'ceo-office': true,
  'server-room': true
})

// 顯示選項
const showRoomStatus = ref(true)
const showTemperature = ref(true)

// 最後更新時間
const lastUpdate = ref('')

// 房間顏色配置
const getRoomColor = (room) => {
  const status = roomStatus.value[room.id]
  
  // 特殊房間的顏色邏輯
  if (room.id === 'meeting-1' || room.id === 'meeting-2') {
    return status 
      ? (isDark.value ? '#7f1d1d' : '#fecaca') 
      : (isDark.value ? '#064e3b' : '#d1fae5')
  }
  
  if (room.id === 'ceo-office') {
    return status 
      ? (isDark.value ? '#7f1d1d' : '#fecaca') 
      : (isDark.value ? '#5b21b6' : '#e9d5ff')
  }
  
  // 其他房間使用預設顏色
  return room.color || (isDark.value ? '#374151' : '#f3f4f6')
}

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
    const rooms = ['meeting-1', 'meeting-2', 'ceo-office']
    const randomRoom = rooms[Math.floor(Math.random() * rooms.length)]
    roomStatus.value[randomRoom] = !roomStatus.value[randomRoom]
  }
  
  // 隨機更新溫度
  if (mapData.value.sensors) {
    mapData.value.sensors.forEach(sensor => {
      const change = (Math.random() - 0.5) * 0.5
      sensor.temperature = Math.round((sensor.temperature + change) * 10) / 10
    })
  }
  
  updateLastUpdateTime()
}

let interval

onMounted(() => {
  loadFromLocalStorage()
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