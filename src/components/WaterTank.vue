<template>
  <div 
    class="p-4 rounded-lg backdrop-blur-sm border transition-all duration-300 hover:scale-105 dark:border-blue-500/30 border-blue-200/30 neon-glow cursor-pointer" 
    :class="[isDark ? 'card-bg-dark' : 'card-bg-light', isSelected && 'ring-2 ring-blue-500']"
    @click="handleClick"
  >
    <!-- 設備名稱 -->
    <div class="text-center mb-3">
      <h4 class="text-sm font-semibold dark:text-blue-200 text-white">{{ title }}</h4>
      <div class="text-xs mt-1" :class="getStatusColor(status)">{{ getStatusText(status) }}</div>
    </div>

    <!-- 水塔 SVG -->
    <div class="flex justify-center mb-3">
      <svg width="100" height="80" viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg">
        <!-- 水塔外框 -->
        <rect 
          x="10" y="15" width="40" height="50" 
          rx="3" ry="3"
          :fill="isDark ? '#374151' : '#f3f4f6'" 
          :stroke="isDark ? '#6b7280' : '#9ca3af'" 
          stroke-width="2"
        />
        
        <!-- 水塔頂部 -->
        <rect 
          x="5" y="10" width="50" height="10" 
          rx="5" ry="5"
          :fill="isDark ? '#4b5563' : '#e5e7eb'"
          :stroke="isDark ? '#6b7280' : '#9ca3af'" 
          stroke-width="2"
        />
        
        <!-- 水塔底部支架 -->
        <rect 
          x="25" y="65" width="10" height="10" 
          :fill="isDark ? '#4b5563' : '#e5e7eb'"
          :stroke="isDark ? '#6b7280' : '#9ca3af'" 
          stroke-width="1"
        />
        
        <!-- 水位指示 (根據 waterLevel 動態顯示) -->
        <defs>
          <linearGradient id="waterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" :stop-color="getWaterColor(waterLevel)" stop-opacity="0.8"/>
            <stop offset="100%" :stop-color="getWaterColor(waterLevel)" stop-opacity="0.6"/>
          </linearGradient>
          <pattern id="waterWave" patternUnits="userSpaceOnUse" width="20" height="4">
            <path 
              d="M0,2 Q5,0 10,2 T20,2" 
              fill="none" 
              :stroke="getWaterColor(waterLevel)" 
              stroke-width="0.5" 
              opacity="0.3"
            />
          </pattern>
        </defs>
        
        <!-- 水位 (只有當 waterLevel > 0 時才顯示) -->
        <rect 
          v-if="waterLevel > 0"
          x="12" 
          :y="63 - (waterLevel / 100) * 46" 
          width="36" 
          :height="(waterLevel / 100) * 46" 
          fill="url(#waterGradient)"
          rx="1" ry="1"
        />
        
        <!-- 水波效果 -->
        <rect 
          v-if="waterLevel > 5"
          x="12" 
          :y="63 - (waterLevel / 100) * 46" 
          width="36" 
          height="3"
          fill="url(#waterWave)"
          opacity="0.6"
        />
        
        <!-- 水位刻度線 -->
        <g :stroke="isDark ? '#6b7280' : '#9ca3af'" stroke-width="0.5" opacity="0.7">
          <line x1="8" y1="28.5" x2="12" y2="28.5" /> <!-- 75% -->
          <line x1="8" y1="40" x2="12" y2="40" /> <!-- 50% -->
          <line x1="8" y1="51.5" x2="12" y2="51.5" /> <!-- 25% -->
        </g>
        
        <!-- 水位百分比標示 -->
        <text 
          x="55" y="21" 
          font-size="8" 
          :fill="isDark ? '#9ca3af' : '#6b7280'"
          font-family="Arial, sans-serif"
        >100%</text>
        <text 
          x="55" y="32" 
          font-size="8" 
          :fill="isDark ? '#9ca3af' : '#6b7280'"
          font-family="Arial, sans-serif"
        >75%</text>
        <text 
          x="55" y="44" 
          font-size="8" 
          :fill="isDark ? '#9ca3af' : '#6b7280'"
          font-family="Arial, sans-serif"
        >50%</text>
        <text 
          x="55" y="55" 
          font-size="8" 
          :fill="isDark ? '#9ca3af' : '#6b7280'"
          font-family="Arial, sans-serif"
        >25%</text>
      </svg>
    </div>

    <!-- 水位數值顯示 -->
    <div class="text-center">
      <div class="text-lg font-bold" :class="getWaterLevelColor(waterLevel)">
        {{ Number(waterLevel).toFixed(1) }}%
      </div>
      <div class="text-xs dark:text-blue-300 text-blue-600">
        剩餘油量
      </div>
    </div>

    <!-- 警告指示 -->
    <div v-if="waterLevel < 20" class="mt-2 flex items-center justify-center">
      <svg class="w-4 h-4 text-red-500 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
      </svg>
      <span class="text-xs text-red-500 ml-1">低油位</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTheme } from '../composables/useTheme.js'

const { isDark } = useTheme()

const props = defineProps({
  id: {
    type: Number,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  waterLevel: {
    type: Number,
    required: true,
    validator: (value) => value >= 0 && value <= 100
  },
  status: {
    type: String,
    default: 'normal',
    validator: (value) => ['normal', 'warning', 'error', 'maintenance'].includes(value)
  },
  isSelected: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select'])

// 處理點擊事件
const handleClick = () => {
  emit('select', props.id)
}

// 根據水位獲取水的顏色
const getWaterColor = (level) => {
  if (level >= 70) return '#3b82f6'      // 藍色 - 充足
  if (level >= 40) return '#10b981'      // 綠色 - 正常
  if (level >= 20) return '#f59e0b'      // 橙色 - 注意
  return '#ef4444'                       // 紅色 - 危險
}

// 根據水位獲取數值顏色
const getWaterLevelColor = (level) => {
  if (level >= 70) return 'text-blue-400'
  if (level >= 40) return 'text-green-400'
  if (level >= 20) return 'text-orange-400'
  return 'text-red-400'
}

// 根據狀態獲取狀態顏色
const getStatusColor = (status) => {
  const colors = {
    normal: 'text-green-400',
    warning: 'text-orange-400',
    error: 'text-red-400',
    maintenance: 'text-purple-400'
  }
  return colors[status] || 'text-gray-400'
}

// 根據狀態獲取狀態文字
const getStatusText = (status) => {
  const texts = {
    normal: '正常運行',
    warning: '注意',
    error: '異常',
    maintenance: '維護中'
  }
  return texts[status] || '未知'
}
</script>

<style scoped>
svg {
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

/* 水波動畫 */
/* @keyframes wave {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(-5px);
  }
}

rect[fill*="waterGradient"] {
  animation: wave 3s ease-in-out infinite;
} */
</style>