<template>
  <div class="p-4 rounded-lg backdrop-blur-sm border transition-all duration-300 hover:scale-105 cursor-pointer neon-glow dark:border-pink-500/30 border-pink-200/30" :class="isDark ? 'card-bg-dark' : 'card-bg-light'">
    <!-- 圖標居中 -->
    <div class="flex flex-col items-center text-center">
      <div class="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-3">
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
      
      <!-- 內容 -->
      <div>
        <h3 class="text-base font-semibold mb-1 dark:text-blue-100 text-blue-900">{{ title }}</h3>
        <p class="text-xs dark:text-blue-300 text-blue-700">{{ description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTheme } from '../composables/useTheme.js'

const { isDark } = useTheme()

defineProps({
  title: String,
  description: String,
  icon: String
})
</script>