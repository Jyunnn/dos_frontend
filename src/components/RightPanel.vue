<template>
  <div class="h-screen w-full relative overflow-hidden">
    <!-- 背景裝飾 -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-1/3 right-1/3 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-3xl pulse-slow" style="animation-delay: 0.5s;"></div>
      <div class="absolute bottom-1/3 left-1/3 w-56 h-56 bg-gradient-to-r from-indigo-400 to-cyan-500 rounded-full blur-2xl pulse-slow" style="animation-delay: 2s;"></div>
    </div>

    <!-- 可滾動的主要內容 -->
    <div class="relative z-10 h-full overflow-y-auto custom-scrollbar p-8">
      <div class="space-y-6">
        <!-- 控制台 -->
        <div>
          <h2 class="text-2xl font-semibold mb-6 dark:text-blue-100 text-gray-100">注油設備</h2>
          
          <!-- 快速操作按鈕 (已註解) -->
          <!-- <div class="grid grid-cols-2 gap-4">
            <ActionButton
              v-for="action in quickActions"
              :key="action.id"
              :title="action.title"
              :color="action.color"
              @click="handleAction(action.id)"
            />
          </div> -->

          <!-- 水塔監控區域 -->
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

        <!-- 數據視覺化區域 -->
        <div class="space-y-6">
          <!-- <DataVisualization /> -->
          <MetricsPanel :selectedEquipmentId="selectedEquipmentId" />
        </div>

        <!-- 活動日誌 -->
        <!-- <div>
          <ActivityLog :logs="activityLogs" />
        </div> -->

        <!-- 功能卡片區域 (單行三列) -->
        <!-- <div>
          <h3 class="text-lg font-semibold mb-4 dark:text-blue-100 text-blue-900">系統功能</h3>
          <div class="grid grid-cols-3 gap-4">
            <FeatureCard
              v-for="feature in features"
              :key="feature.id"
              :title="feature.title"
              :description="feature.description"
              :icon="feature.icon"
            />
          </div>
        </div> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import ActionButton from './ActionButton.vue'
import DataVisualization from './DataVisualization.vue'
import MetricsPanel from './MetricsPanel.vue'
import ActivityLog from './ActivityLog.vue'
import FeatureCard from './FeatureCard.vue'
import WaterTank from './WaterTank.vue'
import { ref, onMounted, onUnmounted } from 'vue'
import { useEquipmentStore } from '../stores/equipmentStore.js'

const equipmentStore = useEquipmentStore()

// 快速操作按鈕 (已註解)
// const quickActions = [
//   { id: 'deploy', title: '部署', color: 'blue' },
//   { id: 'backup', title: '備份', color: 'green' },
//   { id: 'restart', title: '重啟', color: 'orange' },
//   { id: 'optimize', title: '優化', color: 'purple' }
// ]

// 水塔監控數據
const waterTanks = ref([
  { id: 1, title: '注油機A', waterLevel: 85, status: 'normal' },
  { id: 2, title: '注油機B', waterLevel: 65, status: 'normal' },
  { id: 3, title: '注油機C', waterLevel: 32, status: 'warning' },
  { id: 4, title: '注油機D', waterLevel: 15, status: 'error' }
])

// 選定的設備 ID
const selectedEquipmentId = ref(1)

const activityLogs = ref([
  { id: 1, timestamp: '14:32', message: '系統自動備份完成', type: 'success' },
  { id: 2, timestamp: '14:15', message: '用戶登入系統', type: 'info' },
  { id: 3, timestamp: '14:01', message: '數據同步完成', type: 'success' },
  { id: 4, timestamp: '13:45', message: '系統性能優化', type: 'warning' }
])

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

// 模擬水塔數據更新
const updateWaterTanks = () => {
  waterTanks.value.forEach(tank => {
    // 模擬水位變化 (每次更新減少 1-3%)
    const decrease = Math.random() * 3 + 1
    tank.waterLevel = Math.max(0, Math.round((tank.waterLevel - decrease) * 10) / 10)
    
    // 根據水位更新狀態
    if (tank.waterLevel < 20) {
      tank.status = 'error'
    } else if (tank.waterLevel < 40) {
      tank.status = 'warning'
    } else {
      tank.status = 'normal'
    }
    
    // 如果水位太低，模擬補水 (20% 機率)
    if (tank.waterLevel < 10 && Math.random() < 0.2) {
      tank.waterLevel = Math.min(100, tank.waterLevel + Math.random() * 30 + 50)
      tank.status = 'normal'
    }
  })
}

// 選擇設備
const selectEquipment = (equipmentId) => {
  selectedEquipmentId.value = equipmentId
  equipmentStore.setSelectedEquipmentId(equipmentId)
}

// 註解掉的處理函數
// const handleAction = (actionId) => {
//   console.log(`執行操作: ${actionId}`)
//   // 這裡可以添加具體的操作邏輯
// }

// 定期更新水塔數據
let waterTankInterval

onMounted(() => {
  // 初始化 - 預設選擇第一台設備
  selectedEquipmentId.value = 1
  equipmentStore.setSelectedEquipmentId(1)
  
  // 每10秒更新一次水塔數據
  waterTankInterval = setInterval(updateWaterTanks, 10000)
})

onUnmounted(() => {
  if (waterTankInterval) {
    clearInterval(waterTankInterval)
  }
})
</script>

<style scoped>
/* 自定義滾動條樣式 */
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: rgba(99, 102, 241, 0.5) transparent;
}

/* Webkit 瀏覽器滾動條樣式 */
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.6), rgba(139, 92, 246, 0.6));
  border-radius: 4px;
  transition: all 0.3s ease;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.8), rgba(139, 92, 246, 0.8));
  box-shadow: 0 0 10px rgba(99, 102, 241, 0.3);
}

/* 深色模式下的滾動條 */
.dark .custom-scrollbar {
  scrollbar-color: rgba(59, 130, 246, 0.6) transparent;
}

.dark .custom-scrollbar::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.6), rgba(147, 51, 234, 0.6));
}

.dark .custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(147, 51, 234, 0.8));
  box-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
}
</style>