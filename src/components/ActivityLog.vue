<template>
  <div class="p-6 rounded-lg backdrop-blur-sm border dark:bg-gray-800/30 dark:border-gray-700/50 bg-white/30 border-gray-200/50">
    <h3 class="text-lg font-semibold mb-4 dark:text-white text-gray-800">活動日誌</h3>
    
    <div class="space-y-3 max-h-48 overflow-y-auto">
      <div
        v-for="log in logs"
        :key="log.id"
        class="flex items-center space-x-3 p-3 rounded-lg dark:bg-gray-700/30 bg-white/50"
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
        <div class="flex-shrink-0 text-xs dark:text-gray-400 text-gray-500 font-mono">
          {{ log.timestamp }}
        </div>
        
        <!-- 消息 -->
        <div class="flex-1 text-sm dark:text-gray-300 text-gray-600">
          {{ log.message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  logs: {
    type: Array,
    default: () => []
  }
})
</script>