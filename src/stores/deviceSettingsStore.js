import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'deviceSettings'
const DEFAULT_DEVICE_COUNT = 4
const MAX_DEVICE_COUNT = 100

const createDefaultDevices = (count) => {
  const safeCount = Math.max(1, Math.min(MAX_DEVICE_COUNT, Number(count) || DEFAULT_DEVICE_COUNT))
  return Array.from({ length: safeCount }, (_, index) => ({
    name: `注油器${index + 1}`,
    serial: ''
  }))
}

const normalizeDevices = (maybeDevices) => {
  if (!Array.isArray(maybeDevices)) return createDefaultDevices(DEFAULT_DEVICE_COUNT)

  return maybeDevices.map((device, index) => {
    const name = typeof device?.name === 'string' ? device.name : `注油器${index + 1}`
    const serial = typeof device?.serial === 'string' ? device.serial : ''
    return {
      name,
      serial
    }
  })
}

export const useDeviceSettingsStore = defineStore('deviceSettings', () => {
  const devices = ref(createDefaultDevices(DEFAULT_DEVICE_COUNT))

  const deviceCount = computed(() => devices.value.length)
  const configuredDevices = computed(() => devices.value.filter(d => d.serial && d.serial.trim() !== ''))

  const loadFromLocalStorage = () => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return

    try {
      const parsed = JSON.parse(raw)
      devices.value = normalizeDevices(parsed?.devices)
    } catch (error) {
      console.error('載入 deviceSettings 失敗:', error)
    }
  }

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ devices: devices.value }))
    } catch (error) {
      console.error('儲存 deviceSettings 失敗:', error)
    }
  }

  const setDeviceCount = (count) => {
    const nextCount = Math.max(1, Math.min(MAX_DEVICE_COUNT, Number(count) || 1))

    if (nextCount === devices.value.length) return

    if (nextCount > devices.value.length) {
      const toAdd = nextCount - devices.value.length
      const startIndex = devices.value.length
      for (let i = 0; i < toAdd; i++) {
        devices.value.push({
          name: `注油器${startIndex + i + 1}`,
          serial: ''
        })
      }
    } else {
      devices.value = devices.value.slice(0, nextCount)
    }

    saveToLocalStorage()
  }

  const updateDevice = (index, updates) => {
    const device = devices.value[index]
    if (!device) return

    if (typeof updates?.name === 'string') device.name = updates.name
    if (typeof updates?.serial === 'string') device.serial = updates.serial

    saveToLocalStorage()
  }

  const setDevices = (nextDevices) => {
    devices.value = normalizeDevices(nextDevices)
  }

  const persistDevices = (nextDevices) => {
    setDevices(nextDevices)
    saveToLocalStorage()
  }

  const resetToDefault = () => {
    devices.value = createDefaultDevices(DEFAULT_DEVICE_COUNT)
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    devices,
    deviceCount,
    configuredDevices,
    loadFromLocalStorage,
    saveToLocalStorage,
    setDeviceCount,
    updateDevice,
    setDevices,
    persistDevices,
    resetToDefault
  }
})
