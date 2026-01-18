<template>
  <div class="h-full w-full">
    <div class="h-full overflow-y-auto p-6">
      <div class="space-y-6">
        <!-- 控制台 -->
        <div>
          <h2 class="text-2xl font-medium mb-6 text-[color:var(--ink)]">注油設備</h2>
          <!-- 設備列表 -->
          <div class="grid grid-cols-4 gap-4">
            <WaterTank
              v-for="tank in waterTanks"
              :key="tank.id"
              :id="tank.id"
              :title="tank.title"
              :waterLevel="tank.waterLevel"
              :status="tank.status"
              :isSelected="selectedEquipmentId === tank.id"
              @select="selectEquipment"
            />
          </div>
        </div>

        <!-- 數值顯示區域 -->
        <div class="space-y-6">
          <MetricsPanel :selectedEquipmentId="selectedEquipmentId" />
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import MetricsPanel from './MetricsPanel.vue'
import WaterTank from './WaterTank.vue'
import { ref, computed, onMounted, watch } from 'vue'
import { useEquipmentStore } from '../stores/equipmentStore.js'
import { useDeviceSettingsStore } from '../stores/deviceSettingsStore.js'

const equipmentStore = useEquipmentStore()
const deviceSettingsStore = useDeviceSettingsStore()

const waterTanks = computed(() => {
  if (deviceSettingsStore.configuredDevices.length > 0) {
    return deviceSettingsStore.configuredDevices
      .map(device => equipmentStore.ensureEquipmentForSerial(device.serial, device.name))
      .filter(Boolean)
  }

  const allEquipment = equipmentStore.getAllEquipment()

  // 過濾掉 S/N 未知的設備
  return allEquipment.filter(equipment => {
    const serialMetric = equipment.metrics?.find(m => m.label === 'SerialNumber')
    return serialMetric && serialMetric.value !== '未知序號'
  })
})

// 選定的設備 ID
const selectedEquipmentId = ref(1)

// 選擇設備
const selectEquipment = (equipmentId) => {
  selectedEquipmentId.value = equipmentId
  equipmentStore.setSelectedEquipmentId(equipmentId)
}

// 監聽設備列表變化，自動選擇第一個設備
watch(waterTanks, (newTanks) => {
  if (newTanks.length > 0 && !waterTanks.value.find(t => t.id === selectedEquipmentId.value)) {
    selectedEquipmentId.value = newTanks[0].id
    equipmentStore.setSelectedEquipmentId(newTanks[0].id)
  }
}, { immediate: true })

onMounted(() => {
  if (waterTanks.value.length > 0) {
    selectedEquipmentId.value = waterTanks.value[0].id
    equipmentStore.setSelectedEquipmentId(waterTanks.value[0].id)
  }
})
</script>

<style scoped>
</style>
