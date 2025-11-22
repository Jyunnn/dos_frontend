<template>
  <div class="p-6 rounded-lg backdrop-blur-sm border transition-all duration-300 hover:scale-105 cursor-pointer neon-glow dark:bg-gray-800/30 dark:border-gray-700/50 dark:hover:bg-gray-800/50 bg-white/30 border-gray-200/50 hover:bg-white/50">
    <div class="flex items-start space-x-4">
      <!-- 圖標 -->
      <div class="flex-shrink-0">
        <div class="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
            <!-- 圖表圖標 (預設) -->
            <path v-if="icon === 'chart'" d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
            <path v-if="icon === 'chart'" d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
            
            <!-- 監控圖標 -->
            <path v-if="icon === 'monitor'" fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v8a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm2 2v6h10V6H5z" clip-rule="evenodd" />
            
            <!-- 自動化圖標 -->
            <path v-if="icon === 'automation'" fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd" />
          </svg>
        </div>
      </div>
      
      <!-- 內容 -->
      <div class="flex-1">
        <h3 class="text-lg font-semibold mb-2 dark:text-white text-gray-800">{{ title }}</h3>
        <p class="text-sm dark:text-gray-300 text-gray-600">{{ description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  description: String,
  icon: String
})
</script>