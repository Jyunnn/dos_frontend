import { ref } from 'vue'
import { defineStore } from 'pinia'
import mqttClientInstance from '../mqtt/mqttClient.js'
import { parseMqttMessage } from '../mqtt/messageParser.js'

export const useEquipmentStore = defineStore('equipment', () => {
  // S/N 到設備 ID 的映射
  const serialIdMap = new Map()
  let nextEquipmentId = 1

  /**
   * 根據 S/N 序號獲取或生成設備 ID
   * @param {string} serialNumber - S/N 序號
   * @returns {number} 設備 ID
   */
  const getOrCreateEquipmentId = (serialNumber) => {
    if (serialIdMap.has(serialNumber)) {
      return serialIdMap.get(serialNumber)
    }

    const newId = nextEquipmentId++
    serialIdMap.set(serialNumber, newId)
    // console.log(`為 S/N "${serialNumber}" 創建新設備 ID: ${newId}`)
    return newId
  }

  const createPlaceholderMetrics = (serialNumber) => {
    const safeSerial = typeof serialNumber === 'string' && serialNumber.trim() ? serialNumber.trim() : '未知序號'

    return [
      { id: 1, label: 'InjectorSpecification', value: '0ml', change: '規格' },
      { id: 2, label: 'CycleSetting', value: '-', change: '循環時間' },
      { id: 3, label: 'InjectionCount', value: '0 time(s)', change: '注射次數' },
      { id: 4, label: 'InspectionCount', value: '0 time(s)', change: '巡檢次數' },
      { id: 5, label: 'CapacityStatus', value: '未知', change: '容量狀態' },
      { id: 6, label: 'PressureStatus', value: '未知', change: '壓力狀態' },
      { id: 7, label: 'TemperatureStatus', value: '未知', change: '溫度狀態' },
      { id: 8, label: 'PowerStatus', value: '未知', change: '電源狀態' },
      { id: 9, label: 'PauseStatus', value: '未知', change: '暫停狀態' },
      { id: 10, label: 'ReportingTimes', value: '0 time(s)', change: '報告次數' },
      { id: 11, label: 'Reserved', value: '-', change: '版本' },
      { id: 12, label: 'AuxiliaryCode', value: '-', change: '輔助代碼' },
      { id: 13, label: 'BatteryVoltage', value: '0 V', change: '電池電壓' },
      { id: 14, label: 'RSSI', value: 0, change: '訊號強度' },
      { id: 15, label: 'SNR', value: 0, change: '訊號雜訊比' },
      { id: 16, label: 'DeviceType', value: '-', change: '設備類型' },
      { id: 17, label: 'SerialNumber', value: safeSerial, change: '序號' }
    ]
  }

  const ensureEquipmentForSerial = (serialNumber, displayName) => {
    const safeSerial = typeof serialNumber === 'string' ? serialNumber.trim() : ''
    if (!safeSerial) return null

    const equipmentId = getOrCreateEquipmentId(safeSerial)

    if (!equipmentData.value[equipmentId]) {
      equipmentData.value[equipmentId] = {
        id: equipmentId,
        title: displayName ? `${displayName} (${safeSerial})` : `注油機${equipmentId} (${safeSerial})`,
        waterLevel: 0,
        status: 'normal',
        timestamp: '-',
        metrics: createPlaceholderMetrics(safeSerial)
      }

      return equipmentData.value[equipmentId]
    }

    const equipment = equipmentData.value[equipmentId]

    if (displayName) {
      equipment.title = `${displayName} (${safeSerial})`
    }

    if (!Array.isArray(equipment.metrics)) {
      equipment.metrics = createPlaceholderMetrics(safeSerial)
      return equipment
    }

    const serialMetric = equipment.metrics.find(m => m.label === 'SerialNumber')
    if (serialMetric) {
      serialMetric.value = safeSerial
    } else {
      equipment.metrics.push({ id: 17, label: 'SerialNumber', value: safeSerial, change: '序號' })
    }

    return equipment
  }

  // 定義設備資訊結構
  const equipmentData = ref({
    // 1: {
    //   id: 1,
    //   title: '注油機A',
    //   waterLevel: 85,
    //   status: 'normal',
    //   metrics: [
    //     { id: 1, label: 'InjectorSpecification', value: '200ml', change: '規格' },
    //     { id: 2, label: 'CycleSetting', value: '60 hours', change: '循環時間' },
    //     { id: 3, label: 'InjectionCount', value: '1 time(s)', change: '注射次數' },
    //     { id: 4, label: 'InspectionCount', value: '1 time(s)', change: '巡檢次數' },
    //     { id: 5, label: 'CapacityStatus', value: '正常', change: '容量狀態' },
    //     { id: 6, label: 'PressureStatus', value: '正常', change: '壓力狀態' },
    //     { id: 7, label: 'TemperatureStatus', value: '正常', change: '溫度狀態' },
    //     { id: 8, label: 'PowerStatus', value: '正常', change: '電源狀態' },
    //     { id: 9, label: 'PauseStatus', value: '正常', change: '暫停狀態' },
    //     { id: 10, label: 'ReportingTimes', value: '1 time(s)', change: '報告次數' },
    //     { id: 11, label: 'Reserved', value: 'ffff30', change: '保留位' },
    //     { id: 12, label: 'AuxiliaryCode', value: '18', change: '輔助代碼' },
    //     { id: 13, label: 'BatteryVoltage', value: '6.0 V', change: '電池電壓' },
    //     { id: 14, label: 'RSSI', value: '-61', change: '訊號強度' },
    //     { id: 15, label: 'SNR', value: '9.8', change: '訊號雜訊比' },
    //     { id: 16, label: 'DeviceType', value: 'LoRa', change: '設備類型' },
    //     { id: 17, label: 'SerialNumber', value: '0043018', change: '序號' }
    //   ],
    //   rawData: {
    //     InjectorSpecification: 200,
    //     RemainingOil: 64
    //   }
    // },
    // 2: {
    //   id: 2,
    //   title: '注油機B',
    //   waterLevel: 65,
    //   status: 'normal',
    //   metrics: [
    //     { id: 1, label: 'InjectorSpecification', value: '200ml', change: '規格' },
    //     { id: 2, label: 'CycleSetting', value: '72 hours', change: '循環時間' },
    //     { id: 3, label: 'InjectionCount', value: '2 time(s)', change: '注射次數' },
    //     { id: 4, label: 'InspectionCount', value: '2 time(s)', change: '巡檢次數' },
    //     { id: 5, label: 'CapacityStatus', value: '正常', change: '容量狀態' },
    //     { id: 6, label: 'PressureStatus', value: 'warning', change: '壓力狀態' },
    //     { id: 7, label: 'TemperatureStatus', value: '正常', change: '溫度狀態' },
    //     { id: 8, label: 'PowerStatus', value: '正常', change: '電源狀態' },
    //     { id: 9, label: 'PauseStatus', value: '正常', change: '暫停狀態' },
    //     { id: 10, label: 'ReportingTimes', value: '2 time(s)', change: '報告次數' },
    //     { id: 11, label: 'Reserved', value: 'ffff31', change: '保留位' },
    //     { id: 12, label: 'AuxiliaryCode', value: '19', change: '輔助代碼' },
    //     { id: 13, label: 'BatteryVoltage', value: '5.8 V', change: '電池電壓' },
    //     { id: 14, label: 'RSSI', value: '-61', change: '訊號強度' },
    //     { id: 15, label: 'SNR', value: '9.8', change: '訊號雜訊比' },
    //     { id: 16, label: 'DeviceType', value: 'LoRa', change: '設備類型' },
    //     { id: 17, label: 'SerialNumber', value: '0043018', change: '序號' }
    //   ],
    //   rawData: {
    //     InjectorSpecification: 200,
    //     RemainingOil: 64
    //   }
    // },
    // 3: {
    //   id: 3,
    //   title: '注油機C',
    //   waterLevel: 32,
    //   status: 'warning',
    //   metrics: [
    //     { id: 1, label: 'InjectorSpecification', value: '180ml', change: '規格' },
    //     { id: 2, label: 'CycleSetting', value: '48 hours', change: '循環時間' },
    //     { id: 3, label: 'InjectionCount', value: '3 time(s)', change: '注射次數' },
    //     { id: 4, label: 'InspectionCount', value: '3 time(s)', change: '巡檢次數' },
    //     { id: 5, label: 'CapacityStatus', value: 'warning', change: '容量狀態' },
    //     { id: 6, label: 'PressureStatus', value: '正常', change: '壓力狀態' },
    //     { id: 7, label: 'TemperatureStatus', value: 'warning', change: '溫度狀態' },
    //     { id: 8, label: 'PowerStatus', value: '正常', change: '電源狀態' },
    //     { id: 9, label: 'PauseStatus', value: '正常', change: '暫停狀態' },
    //     { id: 10, label: 'ReportingTimes', value: '3 time(s)', change: '報告次數' },
    //     { id: 11, label: 'Reserved', value: 'ffff32', change: '保留位' },
    //     { id: 12, label: 'AuxiliaryCode', value: '1a', change: '輔助代碼' },
    //     { id: 13, label: 'BatteryVoltage', value: '5.5 V', change: '電池電壓' },
    //     { id: 14, label: 'RSSI', value: '-61', change: '訊號強度' },
    //     { id: 15, label: 'SNR', value: '9.8', change: '訊號雜訊比' },
    //     { id: 16, label: 'DeviceType', value: 'LoRa', change: '設備類型' },
    //     { id: 17, label: 'SerialNumber', value: '0043018', change: '序號' }
    //   ],
    //   rawData: {
    //     InjectorSpecification: 200,
    //     RemainingOil: 64
    //   }
    // },
    // 4: {
    //   id: 4,
    //   title: '注油機D',
    //   waterLevel: 15,
    //   status: 'error',
    //   metrics: [
    //     { id: 1, label: 'InjectorSpecification', value: '220ml', change: '規格' },
    //     { id: 2, label: 'CycleSetting', value: '84 hours', change: '循環時間' },
    //     { id: 3, label: 'InjectionCount', value: '4 time(s)', change: '注射次數' },
    //     { id: 4, label: 'InspectionCount', value: '1 time(s)', change: '巡檢次數' },
    //     { id: 5, label: 'CapacityStatus', value: 'error', change: '容量狀態' },
    //     { id: 6, label: 'PressureStatus', value: 'error', change: '壓力狀態' },
    //     { id: 7, label: 'TemperatureStatus', value: 'error', change: '溫度狀態' },
    //     { id: 8, label: 'PowerStatus', value: '正常', change: '電源狀態' },
    //     { id: 9, label: 'PauseStatus', value: 'paused', change: '暫停狀態' },
    //     { id: 10, label: 'ReportingTimes', value: '4 time(s)', change: '報告次數' },
    //     { id: 11, label: 'Reserved', value: 'ffff33', change: '保留位' },
    //     { id: 12, label: 'AuxiliaryCode', value: '1b', change: '輔助代碼' },
    //     { id: 13, label: 'BatteryVoltage', value: '5.5 V', change: '電池電壓' },
    //     { id: 14, label: 'RSSI', value: '-61', change: '訊號強度' },
    //     { id: 15, label: 'SNR', value: '9.8', change: '訊號雜訊比' },
    //     { id: 16, label: 'DeviceType', value: 'LoRa', change: '設備類型' },
    //     { id: 17, label: 'SerialNumber', value: '0043018', change: '序號' }
    //   ],
    //   rawData: {
    //     InjectorSpecification: 200,
    //     RemainingOil: 64
    //   }
    // }
  })

  const selectedEquipmentId = ref(1)

  const getAllEquipment = () => {
    return Object.values(equipmentData.value)
  }

  const getEquipmentById = (id) => {
    return equipmentData.value[id]
  }

  const getSelectedEquipment = () => {
    return equipmentData.value[selectedEquipmentId.value]
  }

  const getSelectedEquipmentId = () => {
    return selectedEquipmentId.value
  }

  const setSelectedEquipmentId = (id) => {
    if (equipmentData.value[id]) {
      selectedEquipmentId.value = id
    }
  }

  const updateEquipment = (id, updates) => {
    if (equipmentData.value[id]) {
      Object.assign(equipmentData.value[id], updates)
    }
  }

  const updateEquipmentMetric = (equipmentId, metricId, newValue) => {
    const equipment = equipmentData.value[equipmentId]
    if (equipment && equipment.metrics) {
      const metric = equipment.metrics.find(m => m.id === metricId)
      if (metric) {
        metric.value = newValue
      }
    }
  }

  const updateEquipmentFromMqtt = (equipmentId, mqttMessage) => {
    try {
      const parsedData = parseMqttMessage(mqttMessage, 0)
      
      if (!parsedData) {
        console.error('MQTT 訊息解析失敗')
        return false
      }
      
      const serialNumber = parsedData.metrics.find(m => m.label === 'SerialNumber')?.value
      const safeSerialNumber = typeof serialNumber === 'string' ? serialNumber.trim() : ''

      if (!safeSerialNumber || safeSerialNumber === '未知序號') {
        console.error('無法獲取設備 S/N，無法更新設備資料')
        return false
      }

      const actualEquipmentId = getOrCreateEquipmentId(safeSerialNumber)
      
      if (!equipmentData.value[actualEquipmentId]) {
        equipmentData.value[actualEquipmentId] = {
          id: actualEquipmentId,
          title: `注油機${actualEquipmentId} (${safeSerialNumber})`,
          waterLevel: parsedData.waterLevel,
          status: parsedData.status,
          timestamp: parsedData.timestamp,
          metrics: parsedData.metrics
        }
        console.log(`創建新設備資料: ID=${actualEquipmentId}, S/N=${safeSerialNumber}`)
        return true
      }
      
      const equipment = equipmentData.value[actualEquipmentId]
      equipment.waterLevel = parsedData.waterLevel
      equipment.status = parsedData.status
      equipment.timestamp = parsedData.timestamp
      
      if (parsedData.metrics && parsedData.metrics.length > 0) {
        if (!equipment.metrics) {
          equipment.metrics = []
        }
        
        parsedData.metrics.forEach(newMetric => {
          const existingMetric = equipment.metrics.find(m => m.id === newMetric.id)
          if (existingMetric) {
            existingMetric.label = newMetric.label
            existingMetric.value = newMetric.value
            existingMetric.change = newMetric.change
          } else {
            equipment.metrics.push({ ...newMetric })
          }
        })
      }
      
      console.log(`成功更新設備資料: ID=${actualEquipmentId}, S/N=${safeSerialNumber}`)
      return true
    } catch (error) {
      console.error('更新設備資料時發生錯誤:', error)
      return false
    }
  }

  const batchUpdateEquipmentsFromMqtt = (updates) => {
    const results = []
    updates.forEach(update => {
      const result = updateEquipmentFromMqtt(update.equipmentId, update.mqttMessage)
      results.push({ equipmentId: update.equipmentId, success: result })
    })
    return results
  }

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

  const subscribeAllEquipmentsToMqtt = (topicTemplate) => {
    const equipmentIds = Object.keys(equipmentData.value).map(id => parseInt(id))
    equipmentIds.forEach(equipmentId => {
      const topic = topicTemplate.replace('{id}', equipmentId)
      subscribeToEquipmentTopic(equipmentId, topic)
    })
  }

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

  const ensureEquipmentsForDevices = (devices) => {
    if (!Array.isArray(devices)) return []

    return devices
      .map(device => ensureEquipmentForSerial(device?.serial, device?.name))
      .filter(Boolean)
      .map(equipment => equipment.id)
  }

  const getEquipmentBySerial = (serialNumber) => {
    const safeSerial = typeof serialNumber === 'string' ? serialNumber.trim() : ''
    if (!safeSerial) return null

    const equipmentId = serialIdMap.get(safeSerial)
    if (!equipmentId) return null

    return equipmentData.value[equipmentId] || null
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
    unsubscribeFromEquipmentTopic,
    ensureEquipmentForSerial,
    ensureEquipmentsForDevices,
    getEquipmentBySerial
  }
})
