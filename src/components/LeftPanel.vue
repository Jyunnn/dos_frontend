<template>
  <div class="h-screen p-6 relative overflow-hidden">
    <!-- 背景裝飾 -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-3xl pulse-slow"></div>
      <div class="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-2xl pulse-slow" style="animation-delay: 1s;"></div>
    </div>

    <!-- 主要内容 -->
    <div class="relative z-10 h-full flex flex-col max-h-screen">
      <!-- 標題區域 -->
      <div class="mb-4">
        <h1 class="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          LOGO + 專案名稱
        </h1>
        <p class="text-base opacity-90 dark:text-blue-200 text-blue-700">
          輔助說明內容..
        </p>
      </div>

      <!-- 主要內容區域 -->
      <div class="flex-1 flex flex-col min-h-0">
        <!-- 辦公室地圖 -->
        <div class="flex-1 min-h-0">
          <OfficeMap />
        </div>
      </div>

      <!-- 狀態指示器 -->
      <div class="mt-3 p-3 rounded-lg backdrop-blur-sm border dark:border-emerald-500/30 border-emerald-200/30 neon-glow transition-all duration-300" :class="isDark ? 'card-bg-dark' : 'card-bg-light'">
        <div class="flex items-center justify-between">
          <span class="text-sm dark:text-blue-300 text-blue-700">系統狀態</span>
          <div class="flex items-center space-x-2">
            <div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span class="text-sm text-green-400">線上</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import OfficeMap from './OfficeMap.vue'
import { useTheme } from '../composables/useTheme.js'

const { isDark } = useTheme()
</script>