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

      <!-- 功能卡片 -->
      <div class="space-y-6 flex-1">
        <FeatureCard
          v-for="feature in features"
          :key="feature.id"
          :title="feature.title"
          :description="feature.description"
          :icon="feature.icon"
        />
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
import FeatureCard from './FeatureCard.vue'

const features = [
  {
    id: 1,
    title: '數據分析',
    description: '實時數據處理與智能分析',
    icon: 'chart'
  },
  {
    id: 2,
    title: '系統監控',
    description: '全方位系統健康監控',
    icon: 'monitor'
  },
  {
    id: 3,
    title: '自動化流程',
    description: '智能化工作流程管理',
    icon: 'automation'
  }
]
</script>