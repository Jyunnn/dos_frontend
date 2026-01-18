<template>
  <div class="min-h-screen w-full bg-[#284258] text-slate-700 font-light overflow-hidden" style="--accent: rgb(255, 255, 255); --ink: rgb(255, 255, 255);">
    <div class="max-w-5xl mx-auto px-6 py-10">
      <div class="flex flex-col gap-2 mb-8">
        <h1 class="text-3xl font-semibold text-[color:var(--ink)]">設備設定</h1>
        <p class="text-sm text-slate-200/90">設定要顯示的注油器清單（S/N），並按「儲存」套用到主畫面。</p>
      </div>

      <div class="bg-[#00000020] rounded-xl border border-white/10 shadow-lg p-6">
        <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div class="flex flex-col gap-2">
            <label for="device-count" class="text-sm font-medium text-slate-100">注油器數量</label>
            <div class="flex items-center gap-3">
              <input
                id="device-count"
                v-model.number="draftCount"
                type="number"
                min="1"
                max="100"
                class="w-28 px-3 py-2 rounded-lg bg-white/10 text-slate-100 border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <span class="text-xs text-slate-200/80">1 ~ 100</span>
            </div>
          </div>

          <div class="flex items-center gap-3 justify-end">
            <button
              type="button"
              class="px-4 py-2 rounded-lg bg-white/10 text-slate-100 border border-white/10 hover:bg-white/15 transition-colors"
              @click="handleCancel"
              :disabled="!isDirty"
            >
              取消
            </button>
            <button
              type="button"
              class="px-4 py-2 rounded-lg bg-amber-500/80 text-white hover:bg-amber-500 transition-colors"
              @click="handleReset"
            >
              重置
            </button>
            <button
              type="button"
              class="px-4 py-2 rounded-lg bg-emerald-500/80 text-white hover:bg-emerald-500 transition-colors"
              @click="handleSave"
              :disabled="!isDirty"
            >
              儲存
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div
            v-for="(device, index) in draftDevices"
            :key="index"
            class="p-4 rounded-lg border border-white/10 bg-white/5"
          >
            <div class="flex items-center justify-between gap-3 mb-3">
              <div class="text-sm font-semibold text-slate-100">注油器 {{ index + 1 }}</div>
              <div class="text-xs text-slate-200/80">S/N 建議填 8 碼</div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="flex flex-col gap-1">
                <label class="text-xs text-slate-200/90" :for="`device-name-${index}`">名稱</label>
                <input
                  :id="`device-name-${index}`"
                  v-model="device.name"
                  type="text"
                  class="px-3 py-2 rounded-lg bg-white/10 text-slate-100 border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="例如：注油器1"
                />
              </div>

              <div class="flex flex-col gap-1">
                <label class="text-xs text-slate-200/90" :for="`device-serial-${index}`">S/N</label>
                <input
                  :id="`device-serial-${index}`"
                  v-model="device.serial"
                  type="text"
                  class="px-3 py-2 rounded-lg bg-white/10 text-slate-100 border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="例如：0043018"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="mt-6 text-xs text-slate-200/80">
          小提醒：只要有填任何一筆 S/N，主畫面將以這份清單為準顯示 WaterTank。
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useDeviceSettingsStore } from '../stores/deviceSettingsStore.js'
import { useEquipmentStore } from '../stores/equipmentStore.js'

const deviceSettingsStore = useDeviceSettingsStore()
const equipmentStore = useEquipmentStore()

const draftCount = ref(4)
const draftDevices = ref([])
const initialSnapshot = ref('')

const clampCount = (value) => {
  const n = Number(value)
  if (!Number.isFinite(n)) return 1
  return Math.max(1, Math.min(100, Math.trunc(n)))
}

const normalizeDraftDevices = (devices) => {
  if (!Array.isArray(devices)) return []

  return devices.map((d, index) => ({
    name: typeof d?.name === 'string' ? d.name : `注油器${index + 1}`,
    serial: typeof d?.serial === 'string' ? d.serial : ''
  }))
}

const syncDraftSize = (nextCount) => {
  const target = clampCount(nextCount)
  draftCount.value = target

  const next = [...draftDevices.value]

  if (target > next.length) {
    const startIndex = next.length
    for (let i = 0; i < target - startIndex; i++) {
      next.push({ name: `注油器${startIndex + i + 1}`, serial: '' })
    }
  } else if (target < next.length) {
    next.splice(target)
  }

  draftDevices.value = next
}

const snapshot = computed(() => JSON.stringify({ count: draftCount.value, devices: draftDevices.value }))
const isDirty = computed(() => snapshot.value !== initialSnapshot.value)

const loadFromStore = () => {
  deviceSettingsStore.loadFromLocalStorage()

  const normalized = normalizeDraftDevices(deviceSettingsStore.devices)
  draftDevices.value = normalized
  syncDraftSize(normalized.length || 4)

  initialSnapshot.value = JSON.stringify({ count: draftCount.value, devices: draftDevices.value })
}

const handleSave = () => {
  deviceSettingsStore.persistDevices(draftDevices.value)
  equipmentStore.ensureEquipmentsForDevices(deviceSettingsStore.devices)
  initialSnapshot.value = snapshot.value
}

const handleCancel = () => {
  loadFromStore()
}

const handleReset = () => {
  const defaults = Array.from({ length: 4 }, (_, index) => ({ name: `注油器${index + 1}`, serial: '' }))
  draftDevices.value = defaults
  syncDraftSize(4)
}

onMounted(() => {
  loadFromStore()
})

watch(draftCount, (next) => {
  syncDraftSize(next)
})
</script>

<style scoped></style>
