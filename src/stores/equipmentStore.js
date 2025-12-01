import { ref } from 'vue'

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
      { id: 13, label: 'BatteryVoltage', value: '6.0 V', change: '電池電壓' }
    ]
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
      { id: 13, label: 'BatteryVoltage', value: '5.8 V', change: '電池電壓' }
    ]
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
      { id: 13, label: 'BatteryVoltage', value: '5.5 V', change: '電池電壓' }
    ]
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
      { id: 13, label: 'BatteryVoltage', value: '4.2 V', change: '電池電壓' }
    ]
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

  return {
    selectedEquipmentId,
    equipmentData,
    getAllEquipment,
    getEquipmentById,
    getSelectedEquipment,
    getSelectedEquipmentId,
    setSelectedEquipmentId,
    updateEquipment,
    updateEquipmentMetric
  }
}
