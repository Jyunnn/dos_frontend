import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
import { useMqtt } from './composables/useMqtt.js'

const app = createApp(App)
const pinia = createPinia()

app.use(router)
app.use(pinia)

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
