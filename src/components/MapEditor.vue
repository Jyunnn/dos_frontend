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
              
              <!-- 設備 -->
              <g v-if="currentMode === 'desks'">
                <g
                  v-for="desk in mapData.desks"
                  :key="desk.id"
                  class="cursor-pointer hover:opacity-80 transition-opacity"
                  @click.stop="selectDesk(desk)"
                >
                  <rect
                    :x="desk.x"
                    :y="desk.y"
                    :width="desk.width"
                    :height="desk.height"
                    :fill="selectedDesk?.id === desk.id ? '#10b981' : (isDark ? '#6b7280' : '#e5e7eb')"
                    :stroke="isDark ? '#4b5563' : '#9ca3af'"
                    stroke-width="1"
                  />
                  <text
                    :x="desk.x + desk.width / 2"
                    :y="desk.y + desk.height / 2 + 2"
                    text-anchor="middle"
                    :fill="isDark ? '#f3f4f6' : '#374151'"
                    font-size="8"
                    font-family="Arial, sans-serif"
                    class="pointer-events-none"
                  >
                    {{ desk.name?.substring(0, 4) }}
                  </text>
                </g>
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
          
          <!-- 設備編輯 -->
          <div v-else-if="currentMode === 'desks' && selectedDesk" class="space-y-3">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                設備名稱
              </label>
              <input
                v-model="selectedDesk.name"
                type="text"
                class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>
            
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">X</label>
                <input
                  v-model.number="selectedDesk.x"
                  type="number"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Y</label>
                <input
                  v-model.number="selectedDesk.y"
                  type="number"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
            </div>
            
            <!-- 注油器管理 -->
            <div class="border-t pt-3 mt-3">
              <div class="flex justify-between items-center mb-2">
                <h4 class="text-sm font-semibold text-gray-700 dark:text-gray-300">注油器列表 ({{ selectedDesk.injectors?.length || 0 }})</h4>
                <button
                  @click="showAddInjectorForm = !showAddInjectorForm"
                  class="px-2 py-1 text-xs bg-green-500 hover:bg-green-600 text-white rounded transition-colors"
                >
                  {{ showAddInjectorForm ? '取消' : '新增' }}
                </button>
              </div>
              
              <!-- 新增注油器表單 -->
              <div v-if="showAddInjectorForm" class="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg mb-3 space-y-2">
                <div>
                  <label class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">注油器名稱</label>
                  <input
                    v-model="newInjector.name"
                    type="text"
                    placeholder="例: 注油機A"
                    class="w-full px-2 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>
                
                <div class="grid grid-cols-2 gap-2">
                  <div>
                    <label class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">規格</label>
                    <input
                      v-model="newInjector.specification"
                      type="text"
                      placeholder="例: 02: 200ml"
                      class="w-full px-2 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    />
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">循環時間</label>
                    <input
                      v-model="newInjector.cycleSetting"
                      type="text"
                      placeholder="例: 11: 60 hours"
                      class="w-full px-2 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    />
                  </div>
                </div>
                
                <button
                  @click="addNewInjector"
                  class="w-full px-2 py-1 text-sm bg-green-500 hover:bg-green-600 text-white rounded transition-colors"
                >
                  確認新增
                </button>
              </div>
              
              <!-- 注油器列表 -->
              <div class="space-y-2 max-h-48 overflow-y-auto">
                <div
                  v-if="selectedDesk.injectors && selectedDesk.injectors.length > 0"
                  v-for="injector in selectedDesk.injectors"
                  :key="injector.id"
                  @click="selectInjector(injector)"
                  class="p-2 rounded-lg cursor-pointer transition-colors border"
                  :class="selectedInjector?.id === injector.id
                    ? 'bg-green-100 dark:bg-green-900 border-green-300 dark:border-green-700'
                    : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'"
                >
                  <div class="flex justify-between items-start">
                    <div class="flex-1">
                      <span class="text-sm font-medium text-gray-800 dark:text-white">{{ injector.name }}</span>
                      <div class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        <div>規格: {{ injector.specification }}</div>
                        <div>循環: {{ injector.cycleSetting }}</div>
                      </div>
                    </div>
                    <button
                      @click.stop="deleteInjectorConfirm(injector.id)"
                      class="px-2 py-1 text-xs bg-red-500 hover:bg-red-600 text-white rounded"
                    >
                      刪除
                    </button>
                  </div>
                </div>
                <div v-else class="text-center py-3 text-gray-400 text-sm">
                  暫無注油器，點擊「新增」按鈕添加
                </div>
              </div>
            </div>
            
            <!-- 編輯選中的注油器 -->
            <div v-if="selectedInjector" class="border-t pt-3 mt-3">
              <h5 class="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">編輯注油器: {{ selectedInjector.name }}</h5>
              
              <div class="space-y-2 max-h-40 overflow-y-auto">
                <div>
                  <label class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">名稱</label>
                  <input
                    v-model="selectedInjector.name"
                    type="text"
                    class="w-full px-2 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">規格</label>
                  <input
                    v-model="selectedInjector.specification"
                    type="text"
                    class="w-full px-2 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">循環時間</label>
                  <input
                    v-model="selectedInjector.cycleSetting"
                    type="text"
                    class="w-full px-2 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">注射次數</label>
                  <input
                    v-model.number="selectedInjector.injectionCount"
                    type="number"
                    class="w-full px-2 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">容量狀態</label>
                  <input
                    v-model="selectedInjector.capacityStatus"
                    type="text"
                    class="w-full px-2 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">電池電壓</label>
                  <input
                    v-model="selectedInjector.batteryVoltage"
                    type="text"
                    class="w-full px-2 py-1 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>
              </div>
            </div>
            
            <button
              @click="deleteSelectedDesk"
              class="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors mt-3"
            >
              刪除設備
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
            
            <!-- 設備列表 -->
            <div
              v-if="currentMode === 'desks'"
              v-for="desk in mapData.desks"
              :key="desk.id"
              @click="selectDesk(desk)"
              class="p-2 rounded-lg cursor-pointer transition-colors"
              :class="selectedDesk?.id === desk.id 
                ? 'bg-blue-100 dark:bg-blue-900' 
                : 'bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-sm font-medium text-gray-800 dark:text-white">{{ desk.name }}</span>
                  <span v-if="desk.injectors && desk.injectors.length > 0" class="text-xs text-green-600 dark:text-green-400 ml-2">
                    🔧 {{ desk.injectors.length }} 台
                  </span>
                  <span v-else class="text-xs text-gray-500 dark:text-gray-400 ml-2">未配置</span>
                </div>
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
  addInjector,
  updateInjector,
  deleteInjector,
  loadFromLocalStorage: loadData,
  resetToDefault: resetData
} = useMapStore()

const currentMode = ref('rooms')
const selectedRoom = ref(null)
const selectedSensor = ref(null)
const selectedDesk = ref(null)
const selectedInjector = ref(null)
const showAddInjectorForm = ref(false)
const newInjector = ref({
  name: '',
  specification: '',
  cycleSetting: '',
  injectionCount: 1,
  inspectionCount: 1,
  capacityStatus: '正常',
  pressureStatus: '正常',
  temperatureStatus: '正常',
  powerStatus: '正常',
  pauseStatus: '正常',
  reportingTimes: 1,
  reserved: 'ffff30',
  auxiliaryCode: '18',
  batteryVoltage: '6.0 V'
})

const editModes = [
  { id: 'rooms', label: '空間', icon: '🏢' },
  { id: 'desks', label: '設備', icon: '⚙️' }
]

const selectRoom = (room) => {
  selectedRoom.value = room
  selectedSensor.value = null
  selectedDesk.value = null
  selectedInjector.value = null
}

const selectSensor = (sensor) => {
  selectedSensor.value = sensor
  selectedRoom.value = null
  selectedDesk.value = null
  selectedInjector.value = null
}

const selectDesk = (desk) => {
  selectedDesk.value = desk
  selectedRoom.value = null
  selectedSensor.value = null
  selectedInjector.value = null
  showAddInjectorForm.value = false
}

const selectInjector = (injector) => {
  selectedInjector.value = injector
}

const addNewInjector = () => {
  if (!newInjector.value.name || !newInjector.value.specification) {
    alert('請填入注油器名稱和規格')
    return
  }
  
  addInjector(selectedDesk.value.id, {
    name: newInjector.value.name,
    specification: newInjector.value.specification,
    cycleSetting: newInjector.value.cycleSetting,
    injectionCount: newInjector.value.injectionCount,
    inspectionCount: newInjector.value.inspectionCount,
    capacityStatus: newInjector.value.capacityStatus,
    pressureStatus: newInjector.value.pressureStatus,
    temperatureStatus: newInjector.value.temperatureStatus,
    powerStatus: newInjector.value.powerStatus,
    pauseStatus: newInjector.value.pauseStatus,
    reportingTimes: newInjector.value.reportingTimes,
    reserved: newInjector.value.reserved,
    auxiliaryCode: newInjector.value.auxiliaryCode,
    batteryVoltage: newInjector.value.batteryVoltage
  })
  
  // 重置表單
  newInjector.value = {
    name: '',
    specification: '',
    cycleSetting: '',
    injectionCount: 1,
    inspectionCount: 1,
    capacityStatus: '正常',
    pressureStatus: '正常',
    temperatureStatus: '正常',
    powerStatus: '正常',
    pauseStatus: '正常',
    reportingTimes: 1,
    reserved: 'ffff30',
    auxiliaryCode: '18',
    batteryVoltage: '6.0 V'
  }
  showAddInjectorForm.value = false
  selectedInjector.value = null
}

const deleteInjectorConfirm = (injectorId) => {
  if (confirm('確定要刪除此注油器嗎?')) {
    deleteInjector(selectedDesk.value.id, injectorId)
    if (selectedInjector.value?.id === injectorId) {
      selectedInjector.value = null
    }
  }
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

const deleteSelectedDesk = () => {
  if (selectedDesk.value && confirm(`確定要刪除設備「${selectedDesk.value.name}」嗎?`)) {
    const index = mapData.value.desks.findIndex(d => d.id === selectedDesk.value.id)
    if (index !== -1) {
      mapData.value.desks.splice(index, 1)
    }
    selectedDesk.value = null
    selectedInjector.value = null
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
  } else if (currentMode.value === 'desks') {
    // 新增設備 (只有位置和名稱)
    const newDesk = {
      name: '新設備',
      x: x - 20,
      y: y - 12,
      width: 40,
      height: 25,
      injectors: []
    }
    mapData.value.desks.push(newDesk)
    selectedDesk.value = newDesk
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
  selectedInjector.value = null
}

const resetToDefault = () => {
  if (confirm('確定要重置為預設設定嗎? 這將清除所有自訂變更。')) {
    resetData()
  }
}

// 鍵盤控制
const handleKeyDown = (event) => {
  if (!selectedRoom.value && !selectedSensor.value && !selectedDesk.value) {
    return
  }

  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
    event.preventDefault()
    const step = event.shiftKey ? 10 : 1
    
    if (selectedRoom.value) {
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
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
})
</script>
