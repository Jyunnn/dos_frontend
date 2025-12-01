<template>
  <div class="p-6 rounded-lg backdrop-blur-sm border dark:border-green-500/30 border-green-200/30 neon-glow" :class="isDark ? 'card-bg-dark' : 'card-bg-light'">
    <h3 class="text-lg font-semibold mb-4 dark:text-blue-100 text-gray-100">活動日誌</h3>
    
    <div class="space-y-3 max-h-48 overflow-y-auto">
      <div
        v-for="log in logs"
        :key="log.id"
        class="flex items-center space-x-3 p-3 rounded-lg dark:bg-blue-500/10 bg-blue-400/10 border border-blue-300/20 dark:border-blue-500/20 transition-all hover:bg-blue-400/20 dark:hover:bg-blue-500/20"
      >
        <!-- 狀態指示器 -->
        <div class="flex-shrink-0">
          <div 
            class="w-2 h-2 rounded-full"
            :class="{
              'bg-green-400': log.type === 'success',
              'bg-blue-400': log.type === 'info',
              'bg-yellow-400': log.type === 'warning',
              'bg-red-400': log.type === 'error'
            }"
          ></div>
        </div>
        
        <!-- 時間戳 -->
        <div class="flex-shrink-0 text-xs dark:text-blue-400 text-blue-600 font-mono">
          {{ log.timestamp }}
        </div>
        
        <!-- 消息 -->
        <div class="flex-1 text-sm dark:text-blue-200 text-blue-700">
          {{ log.message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTheme } from '../composables/useTheme.js'

const { isDark } = useTheme()

defineProps({
  logs: {
    type: Array,
    default: () => []
  }
})
</script>