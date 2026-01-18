import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
import { useMqtt } from './composables/useMqtt.js'
import { useDeviceSettingsStore } from './stores/deviceSettingsStore.js'
import { useEquipmentStore } from './stores/equipmentStore.js'


const app = createApp(App)
const pinia = createPinia()

app.use(router)
app.use(pinia)

try {
  const deviceSettingsStore = useDeviceSettingsStore(pinia)
  deviceSettingsStore.loadFromLocalStorage()

  const equipmentStore = useEquipmentStore(pinia)
  equipmentStore.ensureEquipmentsForDevices(deviceSettingsStore.devices)
} catch (error) {
  console.error('初始化本機設定失敗:', error)
}

// 掛載應用
const mountedApp = app.mount('#app')


// 應用掛載後初始化 MQTT 連線
;(async () => {
  try {
    const mqtt = useMqtt()
    await mqtt.initMqtt()
    console.log('MQTT 初始化成功')
  } catch (error) {
    console.error('MQTT 初始化失敗:', error)
  }
})()
