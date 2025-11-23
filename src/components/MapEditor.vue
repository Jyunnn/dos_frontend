<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 h-full">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800 dark:text-white">地圖編輯器</h2>
      <div class="flex space-x-2">
        <button
          @click="loadFromLocalStorage"
          class="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
        >
          重新載入
        </button>
        <button
          @click="resetToDefault"
          class="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition-colors"
        >
          重置預設
        </button>
        <button
          @click="saveChanges"
          class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
        >
          儲存變更
        </button>
      </div>
    </div>

    <!-- 編輯模式選擇 -->
    <div class="mb-4 flex space-x-2">
      <button
        v-for="mode in editModes"
        :key="mode.id"
        @click="currentMode = mode.id"
        class="px-4 py-2 rounded-lg transition-colors"
        :class="currentMode === mode.id 
          ? 'bg-purple-500 text-white' 
          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'"
      >
        {{ mode.icon }} {{ mode.label }}
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- 地圖預覽區 -->
      <div class="lg:col-span-2">
        <div class="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-3">地圖預覽</h3>
          
          <!-- SVG 地圖 -->
          <div class="relative bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
            <svg
              class="w-full"
              viewBox="0 0 800 500"
              xmlns="http://www.w3.org/2000/svg"
              @click="handleMapClick"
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
              
              <!-- 房間 -->
              <g
                v-for="room in mapData.rooms"
                :key="room.id"
                class="cursor-pointer hover:opacity-80 transition-opacity"
                @click.stop="selectRoom(room)"
              >
                <rect
                  :x="room.x"
                  :y="room.y"
                  :width="room.width"
                  :height="room.height"
                  :fill="selectedRoom?.id === room.id ? '#3b82f6' : room.color"
                  :stroke="isDark ? '#4b5563' : '#9ca3af'"
                  stroke-width="2"
                />
                <text
                  :x="room.x + room.width / 2"
                  :y="room.y + room.height / 2"
                  text-anchor="middle"
                  :fill="isDark ? '#f3f4f6' : '#374151'"
                  font-size="12"
                  font-family="Arial, sans-serif"
                  class="pointer-events-none"
                >
                  {{ room.name }}
                </text>
              </g>
              
              <!-- 辦公桌 -->
              <g v-if="currentMode === 'desks'">
                <rect
                  v-for="desk in mapData.desks"
                  :key="desk.id"
                  :x="desk.x"
                  :y="desk.y"
                  :width="desk.width"
                  :height="desk.height"
                  :fill="selectedDesk?.id === desk.id ? '#10b981' : (isDark ? '#6b7280' : '#e5e7eb')"
                  stroke="none"
                  class="cursor-pointer hover:opacity-80 transition-opacity"
                  @click.stop="selectDesk(desk)"
                />
              </g>
              
              <!-- 感測器 -->
              <g v-if="currentMode === 'sensors'">
                <g
                  v-for="sensor in mapData.sensors"
                  :key="sensor.id"
                  class="cursor-pointer hover:opacity-80 transition-opacity"
                  @click.stop="selectSensor(sensor)"
                >
                  <circle
                    :cx="sensor.x"
                    :cy="sensor.y"
                    r="8"
                    :fill="selectedSensor?.id === sensor.id ? '#f59e0b' : '#3b82f6'"
                    :stroke="isDark ? '#f3f4f6' : '#374151'"
                    stroke-width="2"
                  />
                  <text
                    :x="sensor.x"
                    :y="sensor.y + 20"
                    text-anchor="middle"
                    :fill="isDark ? '#f3f4f6' : '#374151'"
                    font-size="10"
                    class="pointer-events-none"
                  >
                    {{ sensor.temperature }}°C
                  </text>
                </g>
              </g>
            </svg>
          </div>
          
          <div class="mt-3 space-y-1">
            <p class="text-sm text-gray-600 dark:text-gray-400">
              💡 點擊元素進行編輯，或點擊空白處新增
            </p>
            <p class="text-sm text-blue-600 dark:text-blue-400 font-medium">
              ⌨️ 使用方向鍵 ← ↑ → ↓ 移動選中元素 (按住 Shift 加速)
            </p>
          </div>
        </div>
      </div>

      <!-- 屬性編輯區 -->
      <div class="lg:col-span-1">
        <div class="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-3">屬性編輯</h3>
          
          <!-- 房間編輯 -->
          <div v-if="currentMode === 'rooms' && selectedRoom" class="space-y-3">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                房間名稱
              </label>
              <input
                v-model="selectedRoom.name"
                type="text"
                class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>
            
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">X</label>
                <input
                  v-model.number="selectedRoom.x"
                  type="number"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Y</label>
                <input
                  v-model.number="selectedRoom.y"
                  type="number"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
            </div>
            
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">寬度</label>
                <input
                  v-model.number="selectedRoom.width"
                  type="number"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">高度</label>
                <input
                  v-model.number="selectedRoom.height"
                  type="number"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">顏色</label>
              <input
                v-model="selectedRoom.color"
                type="color"
                class="w-full h-10 rounded-lg border border-gray-300 dark:border-gray-600"
              />
            </div>
            
            <button
              @click="deleteSelectedRoom"
              class="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
            >
              刪除房間
            </button>
          </div>
          
          <!-- 感測器編輯 -->
          <div v-else-if="currentMode === 'sensors' && selectedSensor" class="space-y-3">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                感測器 ID
              </label>
              <input
                v-model.number="selectedSensor.id"
                type="number"
                disabled
                class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
              />
            </div>
            
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">X</label>
                <input
                  v-model.number="selectedSensor.x"
                  type="number"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Y</label>
                <input
                  v-model.number="selectedSensor.y"
                  type="number"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">溫度</label>
              <input
                v-model.number="selectedSensor.temperature"
                type="number"
                step="0.1"
                class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>
            
            <button
              @click="deleteSelectedSensor"
              class="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
            >
              刪除感測器
            </button>
          </div>
          
          <!-- 未選擇時的提示 -->
          <div v-else class="text-center py-8 text-gray-500 dark:text-gray-400">
            <p class="text-sm">請選擇一個元素進行編輯</p>
            <p class="text-xs mt-2">或點擊地圖空白處新增</p>
          </div>
        </div>

        <!-- 元素列表 -->
        <div class="mt-4 bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-3">
            {{ currentMode === 'rooms' ? '房間列表' : currentMode === 'sensors' ? '感測器列表' : '辦公桌列表' }}
          </h3>
          
          <div class="space-y-2 max-h-64 overflow-y-auto">
            <!-- 房間列表 -->
            <div
              v-if="currentMode === 'rooms'"
              v-for="room in mapData.rooms"
              :key="room.id"
              @click="selectRoom(room)"
              class="p-2 rounded-lg cursor-pointer transition-colors"
              :class="selectedRoom?.id === room.id 
                ? 'bg-blue-100 dark:bg-blue-900' 
                : 'bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              <div class="flex items-center justify-between">
                <span class="text-sm font-medium text-gray-800 dark:text-white">{{ room.name }}</span>
                <div class="w-4 h-4 rounded" :style="{ backgroundColor: room.color }"></div>
              </div>
            </div>
            
            <!-- 感測器列表 -->
            <div
              v-if="currentMode === 'sensors'"
              v-for="sensor in mapData.sensors"
              :key="sensor.id"
              @click="selectSensor(sensor)"
              class="p-2 rounded-lg cursor-pointer transition-colors"
              :class="selectedSensor?.id === sensor.id 
                ? 'bg-blue-100 dark:bg-blue-900' 
                : 'bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              <div class="flex items-center justify-between">
                <span class="text-sm font-medium text-gray-800 dark:text-white">感測器 {{ sensor.id }}</span>
                <span class="text-xs text-gray-600 dark:text-gray-400">{{ sensor.temperature }}°C</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useMapStore } from '../stores/mapStore.js'
import { useTheme } from '../composables/useTheme.js'

const { isDark } = useTheme()
const { 
  mapData, 
  updateRoom, 
  deleteRoom, 
  updateSensor, 
  deleteSensor,
  addRoom,
  addSensor,
  loadFromLocalStorage: loadData,
  resetToDefault: resetData
} = useMapStore()

const currentMode = ref('rooms')
const selectedRoom = ref(null)
const selectedSensor = ref(null)
const selectedDesk = ref(null)

const editModes = [
  { id: 'rooms', label: '房間', icon: '🏢' },
  { id: 'sensors', label: '感測器', icon: '🌡️' },
  { id: 'desks', label: '辦公桌', icon: '🪑' }
]

const selectRoom = (room) => {
  selectedRoom.value = room
  selectedSensor.value = null
  selectedDesk.value = null
}

const selectSensor = (sensor) => {
  selectedSensor.value = sensor
  selectedRoom.value = null
  selectedDesk.value = null
}

const selectDesk = (desk) => {
  selectedDesk.value = desk
  selectedRoom.value = null
  selectedSensor.value = null
}

const deleteSelectedRoom = () => {
  if (selectedRoom.value && confirm(`確定要刪除房間「${selectedRoom.value.name}」嗎?`)) {
    deleteRoom(selectedRoom.value.id)
    selectedRoom.value = null
  }
}

const deleteSelectedSensor = () => {
  if (selectedSensor.value && confirm(`確定要刪除感測器 ${selectedSensor.value.id} 嗎?`)) {
    deleteSensor(selectedSensor.value.id)
    selectedSensor.value = null
  }
}

const handleMapClick = (event) => {
  const svg = event.currentTarget
  const rect = svg.getBoundingClientRect()
  const x = Math.round((event.clientX - rect.left) / rect.width * 800)
  const y = Math.round((event.clientY - rect.top) / rect.height * 500)
  
  if (currentMode.value === 'rooms') {
    const newRoom = {
      name: '新房間',
      x: x - 50,
      y: y - 40,
      width: 100,
      height: 80,
      color: '#3b82f6'
    }
    addRoom(newRoom)
  } else if (currentMode.value === 'sensors') {
    const newSensor = {
      x,
      y,
      temperature: 22.0
    }
    addSensor(newSensor)
  }
}

const saveChanges = () => {
  alert('變更已儲存!')
}

const loadFromLocalStorage = () => {
  loadData()
  selectedRoom.value = null
  selectedSensor.value = null
  selectedDesk.value = null
}

const resetToDefault = () => {
  if (confirm('確定要重置為預設設定嗎? 這將清除所有自訂變更。')) {
    resetData()
  }
}

// 鍵盤控制
const handleKeyDown = (event) => {
  // 只有在有選中元素時才處理方向鍵
  if (!selectedRoom.value && !selectedSensor.value && !selectedDesk.value) {
    return
  }

  // 檢查是否按下方向鍵
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
    event.preventDefault() // 防止頁面滾動
    
    const step = event.shiftKey ? 10 : 1 // 按住 Shift 鍵時移動更快
    
    if (selectedRoom.value) {
      // 移動房間
      switch (event.key) {
        case 'ArrowUp':
          selectedRoom.value.y = Math.max(50, selectedRoom.value.y - step)
          break
        case 'ArrowDown':
          selectedRoom.value.y = Math.min(450 - selectedRoom.value.height, selectedRoom.value.y + step)
          break
        case 'ArrowLeft':
          selectedRoom.value.x = Math.max(50, selectedRoom.value.x - step)
          break
        case 'ArrowRight':
          selectedRoom.value.x = Math.min(750 - selectedRoom.value.width, selectedRoom.value.x + step)
          break
      }
    } else if (selectedSensor.value) {
      // 移動感測器
      switch (event.key) {
        case 'ArrowUp':
          selectedSensor.value.y = Math.max(50, selectedSensor.value.y - step)
          break
        case 'ArrowDown':
          selectedSensor.value.y = Math.min(450, selectedSensor.value.y + step)
          break
        case 'ArrowLeft':
          selectedSensor.value.x = Math.max(50, selectedSensor.value.x - step)
          break
        case 'ArrowRight':
          selectedSensor.value.x = Math.min(750, selectedSensor.value.x + step)
          break
      }
    } else if (selectedDesk.value) {
      // 移動辦公桌
      switch (event.key) {
        case 'ArrowUp':
          selectedDesk.value.y = Math.max(50, selectedDesk.value.y - step)
          break
        case 'ArrowDown':
          selectedDesk.value.y = Math.min(450 - selectedDesk.value.height, selectedDesk.value.y + step)
          break
        case 'ArrowLeft':
          selectedDesk.value.x = Math.max(50, selectedDesk.value.x - step)
          break
        case 'ArrowRight':
          selectedDesk.value.x = Math.min(750 - selectedDesk.value.width, selectedDesk.value.x + step)
          break
      }
    }
  }
}

onMounted(() => {
  loadData()
  // 綁定鍵盤事件
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  // 移除鍵盤事件監聽
  window.removeEventListener('keydown', handleKeyDown)
})
</script>
