<template>
  <div v-if="selectedEquipment">
    <h2 class="text-2xl font-medium mb-6 mr-6 inline-block text-[color:var(--ink)]">{{ selectedEquipment.title }}資訊</h2>
    <span class="text-xl text-[color:var(--ink)]">收值時間: {{ receivingTime }}</span>
    <div class="gird-wapper custom-scrollbar">
      <!--資訊列表高度限制, 禁止瀏覽器出現scrollbar-->
      <div class="grid grid-cols-4 gap-4">
        <div
          v-for="metric in selectedEquipment.metrics"
          :key="metric.id"
          class="p-4 bg-[#00000020] flex-1 rounded-md shadow-md flex flex-col min-h-0 items-center"
        >
          <div class="text-base text-white uppercase tracking-wide font-bold">{{ metric.change }}</div>
          <div class="text-2xl font-bold mt-1" :class="getMetricColor(metric.value)">{{ typeof metric.value === 'number' ? Number(metric.value).toFixed(1) : metric.value }}</div>
          <div class="text-xs text-white mt-1 flex items-center">
            {{ metric.label }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useEquipmentStore } from '../stores/equipmentStore.js'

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

const receivingTime = computed(() => {
  const timestamp = selectedEquipment.value?.timestamp
  if (typeof timestamp !== 'string' || timestamp.trim() === '' || timestamp.trim() === '-') return '-'
  return timestamp
})

// 根據指標值獲取顏色
const getMetricColor = (value) => {
  if (typeof value === 'string') {
    if (value.includes('error') || value.includes('02')) {
      return 'text-red-600'
    }
    if (value.includes('warning') || value.includes('01')) {
      return 'text-orange-600'
    }
    if (value.includes('normal') || value.includes('00')) {
      return 'text-green-600'
    }
    if (value.includes('paused')) {
      return 'text-yellow-600'
    }
  }
  return 'text-white'
}
</script>

<style>
  .gird-wapper {
    height: 500px;
    overflow-y: scroll;
  }

</style>