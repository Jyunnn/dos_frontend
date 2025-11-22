<template>
  <div class="grid grid-cols-2 gap-4">
    <div
      v-for="metric in metrics"
      :key="metric.id"
      class="p-4 rounded-lg backdrop-blur-sm border dark:bg-gray-800/30 dark:border-gray-700/50 bg-white/30 border-gray-200/50"
    >
      <div class="text-xs dark:text-gray-400 text-gray-500 uppercase tracking-wide">{{ metric.label }}</div>
      <div class="text-2xl font-bold mt-1" :class="metric.color">{{ metric.value }}</div>
      <div class="text-xs mt-1 flex items-center" :class="metric.trend === 'up' ? 'text-green-400' : 'text-red-400'">
        <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path v-if="metric.trend === 'up'" fillRule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
          <path v-else fillRule="evenodd" d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        {{ metric.change }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const metrics = ref([
  {
    id: 1,
    label: '活躍用戶',
    value: '2,847',
    change: '+12%',
    trend: 'up',
    color: 'text-blue-400'
  },
  {
    id: 2,
    label: '系統負載',
    value: '0.73',
    change: '-5%',
    trend: 'down',
    color: 'text-green-400'
  },
  {
    id: 3,
    label: '響應時間',
    value: '245ms',
    change: '+8%',
    trend: 'up',
    color: 'text-orange-400'
  },
  {
    id: 4,
    label: '成功率',
    value: '99.8%',
    change: '+0.2%',
    trend: 'up',
    color: 'text-purple-400'
  }
])
</script>