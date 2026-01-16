// MQTT Composable
// 提供 MQTT 連線管理、狀態監控及與 equipmentStore 整合的功能

import { ref } from 'vue'
import mqttClientInstance from '../mqtt/mqttClient.js'
import { useEquipmentStore } from '../stores/equipmentStore.js'

// MQTT 連線狀態類型
const ConnectionStatus = {
  DISCONNECTED: 'disconnected',
  CONNECTING: 'connecting',
  CONNECTED: 'connected',
  ERROR: 'error'
}

// 全局連線狀態（確保多個組件共享同一狀態）
const connectionStatus = ref(ConnectionStatus.DISCONNECTED)
const errorMessage = ref(null)
const connectionCount = ref(0)

// S/N 到設備 ID 的映射（用於識別不同設備）
const serialIdMap = new Map()
let nextEquipmentId = 1

/**
 * 根據 S/N 序號獲取或生成設備 ID
 * @param {string} serialNumber - S/N 序號
 * @returns {number} 設備 ID
 */
const getOrCreateEquipmentId = (serialNumber) => {
  // 如果 S/N 已存在映射，返回對應的 ID
  if (serialIdMap.has(serialNumber)) {
    return serialIdMap.get(serialNumber)
  }
  
  // 否則創建新的 ID
  const newId = nextEquipmentId++
  serialIdMap.set(serialNumber, newId)
  console.log(`為 S/N "${serialNumber}" 創建新設備 ID: ${newId}`)
  return newId
}

/**
 * MQTT Composable
 * 提供 MQTT 初始化、連線管理和狀態監控功能
 */
export function useMqtt() {
  const equipmentStore = useEquipmentStore()
  
  /**
   * 初始化 MQTT 連線
   * 建立連線、訂閱設備主題、綁定 equipmentStore
   */
  const initMqtt = async () => {
    // 如果已連線，不重複連線
    if (mqttClientInstance.getConnectionState()) {
      console.log('MQTT 已連線，無需重複初始化')
      connectionStatus.value = ConnectionStatus.CONNECTED
      return true
    }
    
    try {
      // 設定連線中狀態
      connectionStatus.value = ConnectionStatus.CONNECTING
      errorMessage.value = null
      
      // 建立 MQTT 連線
      await mqttClientInstance.connect()
      
      // 訂閱設備主題（使用萬用字元訂閱所有設備）
      subscribeToEquipmentTopics()
      
      // 註冊連線狀態監聽器
      mqttClientInstance.addConnectionListener(handleConnectionStateChange)
      
      console.log('MQTT 初始化完成')
      return true
    } catch (error) {
      console.error('MQTT 初始化失敗:', error)
      connectionStatus.value = ConnectionStatus.ERROR
      errorMessage.value = error.message || '連線失敗'
      return false
    }
  }
  
  /**
   * 斷開 MQTT 連線
   */
  const disconnectMqtt = () => {
    try {
      // 移除連線狀態監聽器
      mqttClientInstance.removeConnectionListener(handleConnectionStateChange)
      
      // 斷開連線
      mqttClientInstance.disconnect()
      
      // 重置狀態
      connectionStatus.value = ConnectionStatus.DISCONNECTED
      errorMessage.value = null
      
      console.log('MQTT 連線已斷開')
    } catch (error) {
      console.error('斷開 MQTT 連線時發生錯誤:', error)
    }
  }
  
  /**
   * 訂閱設備主題
   * 使用萬用字元訂閱所有設備的資料
   */
  const subscribeToEquipmentTopics = () => {
    // 訂閱所有主題（當前已使用 GIOT-GW/FIVEGIOT/UL/#）
    const topic = '#'
    
    mqttClientInstance.subscribe(topic, (subscribedTopic, message) => {
      try {
        console.log(`收到訊息 - Topic: ${subscribedTopic}`)
        
        // 過濾：只處理 GIOT-GW/FIVEGIOT/UL/ 開頭的訊息
        if (!subscribedTopic.startsWith('GIOT-GW/FIVEGIOT/UL/')) {
          console.log(`忽略非設備訊息: ${subscribedTopic}`)
          return
        }
        
        // 從訊息中提取 S/N 序號（由 messageParser 解析）
        // 先使用預設 ID，messageParser 會在返回的資料中包含 SerialNumber
        // 暫時使用 1 作為預設 ID，後續可以根據 S/N 或 topic 調整
        
        // 傳遞訊息到 equipmentStore（暫時使用 ID 1，實際應該根據 S/N 或 topic 生成）
        // 設備 ID 將在 store 內部根據 S/N 重新分配
        equipmentStore.updateEquipmentFromMqtt(0, message)
      } catch (error) {
        console.error('處理 MQTT 訊息時發生錯誤:', error)
      }
    })
    
    console.log('已訂閱設備主題:', topic)
  }
  
  /**
   * 處理連線狀態變化
   * @param {boolean} isConnected - 是否已連線
   * @param {Error} error - 錯誤訊息（如有）
   */
  const handleConnectionStateChange = (isConnected, error) => {
    if (isConnected) {
      connectionStatus.value = ConnectionStatus.CONNECTED
      errorMessage.value = null
      connectionCount.value++
    } else {
      connectionStatus.value = ConnectionStatus.ERROR
      errorMessage.value = error ? error.message : '連線中斷'
    }
  }
  
  /**
   * 重新連線到 MQTT Broker
   */
  const reconnectMqtt = async () => {
    // 先斷開現有連線
    disconnectMqtt()
    
    // 等待一段時間後重新連線
    setTimeout(async () => {
      await initMqtt()
    }, 1000)
  }
  
  /**
   * 獲取連線狀態文字描述
   * @returns {string} 狀態描述
   */
  const getConnectionStatusText = () => {
    const statusTextMap = {
      [ConnectionStatus.DISCONNECTED]: '未連線',
      [ConnectionStatus.CONNECTING]: '連線中',
      [ConnectionStatus.CONNECTED]: '已連線',
      [ConnectionStatus.ERROR]: '連線錯誤'
    }
    return statusTextMap[connectionStatus.value] || '未知'
  }
  
  /**
   * 獲取連線狀態指示器顏色
   * @returns {string} 顏色類名
   */
  const getConnectionStatusColor = () => {
    const colorMap = {
      [ConnectionStatus.DISCONNECTED]: 'bg-red-500',
      [ConnectionStatus.CONNECTING]: 'bg-yellow-500',
      [ConnectionStatus.CONNECTED]: 'bg-green-500',
      [ConnectionStatus.ERROR]: 'bg-red-500'
    }
    return colorMap[connectionStatus.value] || 'bg-gray-500'
  }
  
  /**
   * 判斷是否為錯誤狀態
   * @returns {boolean}
   */
  const isError = () => {
    return connectionStatus.value === ConnectionStatus.ERROR
  }
  
  /**
   * 判斷是否已連線
   * @returns {boolean}
   */
  const isConnected = () => {
    return connectionStatus.value === ConnectionStatus.CONNECTED
  }
  
  /**
   * 獲取已訂閱的主題列表
   * @returns {Array<string>}
   */
  const getSubscribedTopics = () => {
    return mqttClientInstance.getSubscribedTopics()
  }
  
  /**
   * 獲取 S/N 到設備 ID 的映射（供外部查詢）
   * @returns {Object} 映射物件
   */
  const getSerialIdMap = () => {
    return Object.fromEntries(serialIdMap)
  }
  
  return {
    // 狀態
    connectionStatus,
    errorMessage,
    connectionCount,
    
    // 方法
    initMqtt,
    disconnectMqtt,
    reconnectMqtt,
    getConnectionStatusText,
    getConnectionStatusColor,
    isError,
    isConnected,
    getSubscribedTopics,
    getSerialIdMap,
    
    // 常量
    ConnectionStatus
  }
}
