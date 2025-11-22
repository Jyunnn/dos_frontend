<template>
  <div class="h-full p-8 relative overflow-hidden">
    <!-- 背景裝飾 -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-3xl pulse-slow"></div>
      <div class="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-2xl pulse-slow" style="animation-delay: 1s;"></div>
    </div>

    <!-- 主要内容 -->
    <div class="relative z-10 h-full flex flex-col">
      <!-- 標題區域 -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          DORCAS
        </h1>
        <p class="text-lg opacity-80 dark:text-gray-300 text-gray-600">
          Advanced Technology Platform
        </p>
      </div>

      <!-- 主要內容區域 -->
      <div class="flex-1 flex flex-col justify-center">
        <!-- 可以在這裡添加其他左側內容 -->
        <div class="text-center">
          <div class="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
            <div class="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd" />
              </svg>
            </div>
          </div>
          <p class="text-lg dark:text-gray-300 text-gray-600 mb-4">
            智能化管理平台
          </p>
          <p class="text-sm dark:text-gray-400 text-gray-500">
            提供全方位的系統監控與數據分析解決方案
          </p>
        </div>
      </div>

      <!-- 狀態指示器 -->
      <div class="mt-8 p-4 rounded-lg backdrop-blur-sm border dark:bg-gray-800/30 dark:border-gray-700/50 bg-white/30 border-gray-200/50">
        <div class="flex items-center justify-between">
          <span class="text-sm dark:text-gray-300 text-gray-600">系統狀態</span>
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
// 左側面板現在專注於品牌展示和概述
</script>