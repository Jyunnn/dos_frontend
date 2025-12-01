<template>
  <div v-if="selectedEquipment">
    <h2 class="text-2xl font-semibold mb-6 dark:text-blue-100 text-gray-100">{{ selectedEquipment.title }}資訊</h2>
    <div class="grid grid-cols-4 gap-4">
      <div
        v-for="metric in selectedEquipment.metrics"
        :key="metric.id"
        class="p-4 rounded-lg backdrop-blur-sm border dark:border-cyan-500/30 border-cyan-200/30 neon-glow transition-all duration-300" :class="isDark ? 'card-bg-dark' : 'card-bg-light'"
      >
        <div class="text-xs dark:text-blue-400 text-white uppercase tracking-wide">{{ metric.label }}</div>
        <div class="text-2xl font-bold mt-1" :class="getMetricColor(metric.value)">{{ typeof metric.value === 'number' ? Number(metric.value).toFixed(1) : metric.value }}</div>
        <div class="text-xs mt-1 flex items-center" :class="metric.trend === 'up' ? 'text-green-400' : 'text-red-400'">
          <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path v-if="metric.trend === 'up'" fillRule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            <path v-else fillRule="evenodd" d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          {{ metric.change }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '../composables/useTheme.js'
import { useEquipmentStore } from '../stores/equipmentStore.js'

const { isDark } = useTheme()
const equipmentStore = useEquipmentStore()

const props = defineProps({
  selectedEquipmentId: {
    type: Number,
    required: true
  }
})

// 根據選定的設備 ID 獲取設備資訊
const selectedEquipment = computed(() => {
  return equipmentStore.getEquipmentById(props.selectedEquipmentId)
})

// 根據指標值獲取顏色
const getMetricColor = (value) => {
  if (typeof value === 'string') {
    if (value.includes('error') || value.includes('02')) {
      return 'text-red-400'
    }
    if (value.includes('warning') || value.includes('01')) {
      return 'text-orange-400'
    }
    if (value.includes('normal') || value.includes('00')) {
      return 'text-green-400'
    }
    if (value.includes('paused')) {
      return 'text-yellow-400'
    }
  }
  return 'text-blue-400'
}
</script>