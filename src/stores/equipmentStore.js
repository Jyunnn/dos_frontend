import { ref } from 'vue'
import mqttClientInstance from '../mqtt/mqttClient.js'
import { parseMqttMessage } from '../mqtt/messageParser.js'

// S/N 到設備 ID 的映射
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

// 定義設備資訊結構
const equipmentData = ref({
  1: {
    id: 1,
    title: '注油機A',
    waterLevel: 85,
    status: 'normal',
    metrics: [
      { id: 1, label: 'InjectorSpecification', value: '200ml', change: '規格' },
      { id: 2, label: 'CycleSetting', value: '11: 60 hours', change: '循環時間' },
      { id: 3, label: 'InjectionCount', value: '1 time(s)', change: '注射次數' },
      { id: 4, label: 'InspectionCount', value: '1 time(s)', change: '巡檢次數' },
      { id: 5, label: 'CapacityStatus', value: '正常', change: '容量狀態' },
      { id: 6, label: 'PressureStatus', value: '正常', change: '壓力狀態' },
      { id: 7, label: 'TemperatureStatus', value: '正常', change: '溫度狀態' },
      { id: 8, label: 'PowerStatus', value: '正常', change: '電源狀態' },
      { id: 9, label: 'PauseStatus', value: '正常', change: '暫停狀態' },
      { id: 10, label: 'ReportingTimes', value: '1 time(s)', change: '報告次數' },
      { id: 11, label: 'Reserved', value: 'ffff30', change: '保留位' },
      { id: 12, label: 'AuxiliaryCode', value: '18', change: '輔助代碼' },
      { id: 13, label: 'BatteryVoltage', value: '6.0 V', change: '電池電壓' },
      { id: 14, label: 'RSSI', value: '-61', change: '訊號強度' },
      { id: 15, label: 'SNR', value: '9.8', change: '訊號雜訊比' },
      { id: 16, label: 'DeviceType', value: 'LoRa', change: '設備類型' },
      { id: 17, label: 'SerialNumber', value: '0043018', change: '序號' }
    ],
    rawData: {
      InjectorSpecification: 200,
      RemainingOil: 64
    }
  },
  2: {
    id: 2,
    title: '注油機B',
    waterLevel: 65,
    status: 'normal',
    metrics: [
      { id: 1, label: 'InjectorSpecification', value: '200ml', change: '規格' },
      { id: 2, label: 'CycleSetting', value: '12: 72 hours', change: '循環時間' },
      { id: 3, label: 'InjectionCount', value: '2 time(s)', change: '注射次數' },
      { id: 4, label: 'InspectionCount', value: '2 time(s)', change: '巡檢次數' },
      { id: 5, label: 'CapacityStatus', value: '正常', change: '容量狀態' },
      { id: 6, label: 'PressureStatus', value: '01: warning', change: '壓力狀態' },
      { id: 7, label: 'TemperatureStatus', value: '正常', change: '溫度狀態' },
      { id: 8, label: 'PowerStatus', value: '正常', change: '電源狀態' },
      { id: 9, label: 'PauseStatus', value: '正常', change: '暫停狀態' },
      { id: 10, label: 'ReportingTimes', value: '2 time(s)', change: '報告次數' },
      { id: 11, label: 'Reserved', value: 'ffff31', change: '保留位' },
      { id: 12, label: 'AuxiliaryCode', value: '19', change: '輔助代碼' },
      { id: 13, label: 'BatteryVoltage', value: '5.8 V', change: '電池電壓' },
      { id: 14, label: 'RSSI', value: '-61', change: '訊號強度' },
      { id: 15, label: 'SNR', value: '9.8', change: '訊號雜訊比' },
      { id: 16, label: 'DeviceType', value: 'LoRa', change: '設備類型' },
      { id: 17, label: 'SerialNumber', value: '0043018', change: '序號' }
    ],
    rawData: {
      InjectorSpecification: 200,
      RemainingOil: 64
    }
  },
  3: {
    id: 3,
    title: '注油機C',
    waterLevel: 32,
    status: 'warning',
    metrics: [
      { id: 1, label: 'InjectorSpecification', value: '180ml', change: '規格' },
      { id: 2, label: 'CycleSetting', value: '10: 48 hours', change: '循環時間' },
      { id: 3, label: 'InjectionCount', value: '3 time(s)', change: '注射次數' },
      { id: 4, label: 'InspectionCount', value: '3 time(s)', change: '巡檢次數' },
      { id: 5, label: 'CapacityStatus', value: '01: warning', change: '容量狀態' },
      { id: 6, label: 'PressureStatus', value: '正常', change: '壓力狀態' },
      { id: 7, label: 'TemperatureStatus', value: '01: warning', change: '溫度狀態' },
      { id: 8, label: 'PowerStatus', value: '正常', change: '電源狀態' },
      { id: 9, label: 'PauseStatus', value: '正常', change: '暫停狀態' },
      { id: 10, label: 'ReportingTimes', value: '3 time(s)', change: '報告次數' },
      { id: 11, label: 'Reserved', value: 'ffff32', change: '保留位' },
      { id: 12, label: 'AuxiliaryCode', value: '1a', change: '輔助代碼' },
      { id: 13, label: 'BatteryVoltage', value: '5.5 V', change: '電池電壓' },
      { id: 14, label: 'RSSI', value: '-61', change: '訊號強度' },
      { id: 15, label: 'SNR', value: '9.8', change: '訊號雜訊比' },
      { id: 16, label: 'DeviceType', value: 'LoRa', change: '設備類型' },
      { id: 17, label: 'SerialNumber', value: '0043018', change: '序號' }
    ],
    rawData: {
      InjectorSpecification: 200,
      RemainingOil: 64
    }
  },
  4: {
    id: 4,
    title: '注油機D',
    waterLevel: 15,
    status: 'error',
    metrics: [
      { id: 1, label: 'InjectorSpecification', value: '220ml', change: '規格' },
      { id: 2, label: 'CycleSetting', value: '13: 84 hours', change: '循環時間' },
      { id: 3, label: 'InjectionCount', value: '4 time(s)', change: '注射次數' },
      { id: 4, label: 'InspectionCount', value: '1 time(s)', change: '巡檢次數' },
      { id: 5, label: 'CapacityStatus', value: '02: error', change: '容量狀態' },
      { id: 6, label: 'PressureStatus', value: '02: error', change: '壓力狀態' },
      { id: 7, label: 'TemperatureStatus', value: '02: error', change: '溫度狀態' },
      { id: 8, label: 'PowerStatus', value: '正常', change: '電源狀態' },
      { id: 9, label: 'PauseStatus', value: '01: paused', change: '暫停狀態' },
      { id: 10, label: 'ReportingTimes', value: '4 time(s)', change: '報告次數' },
      { id: 11, label: 'Reserved', value: 'ffff33', change: '保留位' },
      { id: 12, label: 'AuxiliaryCode', value: '1b', change: '輔助代碼' },
      { id: 13, label: 'BatteryVoltage', value: '5.5 V', change: '電池電壓' },
      { id: 14, label: 'RSSI', value: '-61', change: '訊號強度' },
      { id: 15, label: 'SNR', value: '9.8', change: '訊號雜訊比' },
      { id: 16, label: 'DeviceType', value: 'LoRa', change: '設備類型' },
      { id: 17, label: 'SerialNumber', value: '0043018', change: '序號' }
    ],
    rawData: {
      InjectorSpecification: 200,
      RemainingOil: 64
    }
  }
})

// 當前選定的設備 ID
const selectedEquipmentId = ref(1)

export function useEquipmentStore() {
  // 獲取所有設備
  const getAllEquipment = () => {
    return Object.values(equipmentData.value)
  }

  // 根據 ID 獲取設備資訊
  const getEquipmentById = (id) => {
    return equipmentData.value[id]
  }

  // 獲取當前選定的設備
  const getSelectedEquipment = () => {
    return equipmentData.value[selectedEquipmentId.value]
  }

  // 獲取當前選定的設備 ID
  const getSelectedEquipmentId = () => {
    return selectedEquipmentId.value
  }

  // 設定選定的設備
  const setSelectedEquipmentId = (id) => {
    if (equipmentData.value[id]) {
      selectedEquipmentId.value = id
    }
  }

  // 更新設備資訊
  const updateEquipment = (id, updates) => {
    if (equipmentData.value[id]) {
      Object.assign(equipmentData.value[id], updates)
    }
  }

  // 更新設備指標
  const updateEquipmentMetric = (equipmentId, metricId, newValue) => {
    const equipment = equipmentData.value[equipmentId]
    if (equipment && equipment.metrics) {
      const metric = equipment.metrics.find(m => m.id === metricId)
      if (metric) {
        metric.value = newValue
      }
    }
  }

  /**
   * 從 MQTT 訊息更新設備資料
   * @param {number} equipmentId - 設備 ID（暫時未使用，根據 S/N 自動識別）
   * @param {Object} mqttMessage - MQTT 原始訊息
   */
  const updateEquipmentFromMqtt = (equipmentId, mqttMessage) => {
    try {
      // 使用 messageParser 解析 MQTT 訊息（傳入 0，解析器會重新分配 ID）
      const parsedData = parseMqttMessage(mqttMessage, 0)
      
      if (!parsedData) {
        console.error('MQTT 訊息解析失敗')
        return false
      }
      
      // 從解析後的資料中獲取 SerialNumber
      const serialNumber = parsedData.metrics.find(m => m.label === 'SerialNumber')?.value
      
      if (!serialNumber || serialNumber === '未知序號') {
        console.error('無法獲取設備 S/N，無法更新設備資料')
        return false
      }
      
      // 根據 S/N 獲取或創建設備 ID
      const actualEquipmentId = getOrCreateEquipmentId(serialNumber)
      
      // 如果設備不存在，創建新設備資料
      if (!equipmentData.value[actualEquipmentId]) {
        equipmentData.value[actualEquipmentId] = {
          id: actualEquipmentId,
          title: `注油機${actualEquipmentId} (${serialNumber})`,
          waterLevel: parsedData.waterLevel,
          status: parsedData.status,
          timestamp: parsedData.timestamp,
          metrics: parsedData.metrics
        }
        console.log(`創建新設備資料: ID=${actualEquipmentId}, S/N=${serialNumber}`)
        return true
      }
      
      // 更新設備資料
      const equipment = equipmentData.value[actualEquipmentId]
      
      // 更新基本資訊
      equipment.waterLevel = parsedData.waterLevel
      equipment.status = parsedData.status
      equipment.timestamp = parsedData.timestamp
      
      // 更新指標資料
      if (parsedData.metrics && parsedData.metrics.length > 0) {
        // 確保 equipment.metrics 存在
        if (!equipment.metrics) {
          equipment.metrics = []
        }
        
        // 更新或添加每個指標
        parsedData.metrics.forEach(newMetric => {
          // 尋找對應的指標
          const existingMetric = equipment.metrics.find(m => m.id === newMetric.id)
          if (existingMetric) {
            // 更新現有指標
            existingMetric.label = newMetric.label
            existingMetric.value = newMetric.value
            existingMetric.change = newMetric.change
          } else {
            // 添加新指標
            equipment.metrics.push({ ...newMetric })
          }
        })
      }
      
      console.log(`成功更新設備資料: ID=${actualEquipmentId}, S/N=${serialNumber}`)
      return true
    } catch (error) {
      console.error('更新設備資料時發生錯誤:', error)
      return false
    }
  }

  /**
   * 批量更新多個設備的資料
   * @param {Array<Object>} updates - 更新資料陣列，格式為 [{ equipmentId: 1, mqttMessage: {...} }]
   */
  const batchUpdateEquipmentsFromMqtt = (updates) => {
    const results = []
    updates.forEach(update => {
      const result = updateEquipmentFromMqtt(update.equipmentId, update.mqttMessage)
      results.push({ equipmentId: update.equipmentId, success: result })
    })
    return results
  }

  /**
   * 為指定設備訂閱 MQTT 主題
   * @param {number} equipmentId - 設備 ID
   * @param {string} topic - MQTT 主題
   */
  const subscribeToEquipmentTopic = (equipmentId, topic) => {
    if (!mqttClientInstance.getConnectionState()) {
      console.error('MQTT 未連線，無法訂閱設備主題')
      return false
    }
    
    try {
      mqttClientInstance.subscribe(topic, (subscribedTopic, message) => {
        console.log(`收到設備 ${equipmentId} 的訊息:`, message)
        updateEquipmentFromMqtt(equipmentId, message)
      })
      
      console.log(`成功為設備 ${equipmentId} 訂閱主題: ${topic}`)
      return true
    } catch (error) {
      console.error(`訂閱設備 ${equipmentId} 主題失敗:`, error)
      return false
    }
  }

  /**
   * 為所有現有設備訂閱 MQTT 主題
   * @param {string} topicTemplate - 主題模板，使用 {id} 作為設備 ID 佔位符
   */
  const subscribeAllEquipmentsToMqtt = (topicTemplate) => {
    const equipmentIds = Object.keys(equipmentData.value).map(id => parseInt(id))
    equipmentIds.forEach(equipmentId => {
      const topic = topicTemplate.replace('{id}', equipmentId)
      subscribeToEquipmentTopic(equipmentId, topic)
    })
  }

  /**
   * 取消訂閱設備的 MQTT 主題
   * @param {string} topic - 要取消訂閱的主題
   */
  const unsubscribeFromEquipmentTopic = (topic) => {
    try {
      mqttClientInstance.unsubscribe(topic)
      console.log(`成功取消訂閱主題: ${topic}`)
      return true
    } catch (error) {
      console.error(`取消訂閱主題失敗:`, error)
      return false
    }
  }

  return {
    selectedEquipmentId,
    equipmentData,
    getAllEquipment,
    getEquipmentById,
    getSelectedEquipment,
    getSelectedEquipmentId,
    setSelectedEquipmentId,
    updateEquipment,
    updateEquipmentMetric,
    updateEquipmentFromMqtt,
    batchUpdateEquipmentsFromMqtt,
    subscribeToEquipmentTopic,
    subscribeAllEquipmentsToMqtt,
    unsubscribeFromEquipmentTopic
  }
}
