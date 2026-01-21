<template>
  <div v-if="selectedEquipment">
    <h2 class="text-2xl font-medium mb-6 mr-6 inline-block text-[color:var(--ink)]">{{ selectedEquipment.title }}資訊</h2>
    <span class="text-xl text-[color:var(--ink)]">收值時間: {{ receivingTime }}</span>
    <div class="gird-wapper custom-scrollbar">
      <!--資訊列表高度限制, 禁止瀏覽器出現scrollbar-->
      <div ref="gridRef" class="grid-stack">
        <div
          v-for="metric in selectedEquipment.metrics"
          :key="metric.id"
          class="grid-stack-item"
          :gs-id="String(metric.id)"
          :gs-x="layoutMap[String(metric.id)]?.x ?? 0"
          :gs-y="layoutMap[String(metric.id)]?.y ?? 0"
          :gs-w="layoutMap[String(metric.id)]?.w ?? 1"
          :gs-h="layoutMap[String(metric.id)]?.h ?? 1"
        >
          <div class="grid-stack-item-content p-4 bg-[#00000020] flex-1 rounded-md shadow-md flex flex-col min-h-0 items-center">
            <div class="text-base text-white uppercase tracking-wide font-bold">{{ metric.change }}</div>
            <div class="text-2xl font-bold mt-1" :class="getMetricColor(metric.value)">{{ typeof metric.value === 'number' ? Number(metric.value).toFixed(1) : metric.value }}</div>
            <div class="text-xs text-white mt-1 flex items-center">
              {{ metric.label }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { GridStack } from 'gridstack'
import 'gridstack/dist/gridstack.min.css'
import { useEquipmentStore } from '../stores/equipmentStore.js'

const equipmentStore = useEquipmentStore()

const props = defineProps({
  selectedEquipmentId: {
    type: Number,
    required: true
  }
})

const gridRef = ref(null)
const gridInstance = ref(null)
const layoutItems = ref([])

const layoutKey = computed(() => `metrics-layout-${props.selectedEquipmentId}`)

// 根據選定的設備 ID 獲取設備資訊
const selectedEquipment = computed(() => {
  return equipmentStore.getEquipmentById(props.selectedEquipmentId)
})

const receivingTime = computed(() => {
  const timestamp = selectedEquipment.value?.timestamp
  if (typeof timestamp !== 'string' || timestamp.trim() === '' || timestamp.trim() === '-') return '-'
  return timestamp
})

const layoutMap = computed(() => {
  const entries = layoutItems.value.map((item) => [String(item.id), item])
  return Object.fromEntries(entries)
})

const findNextAvailableCell = (occupied, columns) => {
  let row = 0
  while (true) {
    for (let col = 0; col < columns; col += 1) {
      const key = `${col},${row}`
      if (!occupied.has(key)) {
        occupied.add(key)
        return { x: col, y: row }
      }
    }
    row += 1
  }
}

const normalizeStoredLayout = (stored) => {
  if (!Array.isArray(stored)) return []
  return stored
    .filter((item) => item && item.id !== undefined && item.id !== null)
    .map((item) => ({
      id: String(item.id),
      x: Number.isFinite(item.x) ? item.x : 0,
      y: Number.isFinite(item.y) ? item.y : 0,
      w: Number.isFinite(item.w) ? item.w : 1,
      h: Number.isFinite(item.h) ? item.h : 1
    }))
}

const buildLayout = (metrics) => {
  const storedRaw = localStorage.getItem(layoutKey.value)
  const storedLayout = normalizeStoredLayout(storedRaw ? JSON.parse(storedRaw) : [])
  const storedMap = new Map(storedLayout.map((item) => [String(item.id), item]))
  const occupied = new Set(storedLayout.map((item) => `${item.x},${item.y}`))

  return metrics.map((metric) => {
    const id = String(metric.id)
    const storedItem = storedMap.get(id)
    if (storedItem) return storedItem

    const { x, y } = findNextAvailableCell(occupied, 4)
    return {
      id,
      x,
      y,
      w: 1,
      h: 1
    }
  })
}

const saveLayout = () => {
  if (!gridInstance.value) return
  const saved = gridInstance.value.save().map((item) => {
    const elementId = item.el?.getAttribute('gs-id') || item.el?.dataset?.gsId
    const resolvedId = item.id ?? elementId
    return {
      id: String(resolvedId),
      x: item.x ?? 0,
      y: item.y ?? 0,
      w: item.w ?? 1,
      h: item.h ?? 1
    }
  })
  layoutItems.value = saved
  localStorage.setItem(layoutKey.value, JSON.stringify(saved))
}

const setupGrid = async () => {
  if (!selectedEquipment.value) return
  layoutItems.value = buildLayout(selectedEquipment.value.metrics ?? [])
  await nextTick()

  if (gridInstance.value) {
    gridInstance.value.destroy(false)
    gridInstance.value = null
  }

  gridInstance.value = GridStack.init(
    {
      column: 4,
      margin: 16,
      float: true,
      disableResize: true,
      cellHeight: '135px',
      sizeToContent: true
    },
    gridRef.value
  )

  gridInstance.value.on('change', saveLayout)
}

onMounted(() => {
  setupGrid()
})

watch(
  () => props.selectedEquipmentId,
  () => {
    setupGrid()
  }
)

onBeforeUnmount(() => {
  if (gridInstance.value) {
    gridInstance.value.destroy(false)
    gridInstance.value = null
  }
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
