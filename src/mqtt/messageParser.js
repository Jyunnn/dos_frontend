// MQTT 訊息解析器
// 依據 點位表解析設備傳送的 JSON 格式資料

/**
 * 解析狀態碼為對應的文字描述
 * @param {number} code - 狀態碼
 * @param {string} type - 狀態類型 (capacity, pressure, temperature, power, pause)
 * @returns {string} 狀態描述
 */
const parseStatusCode = (code, type) => {
  const statusMap = {
    // 容量狀態：0 正常, 1 異常
    capacity: { 0: '正常', 1: '異常' },
    
    // 壓力狀態：0 正常, 1 異常, 2 優化
    pressure: { 0: '正常', 1: '異常', 2: '優化' },
    
    // 溫度狀態：0 正常, 1 異常
    temperature: { 0: '正常', 1: '異常' },
    
    // 電源狀態：0 正常, 1 異常
    power: { 0: '正常', 1: '異常' },
    
    // 暫停狀態：0 正常, 1 暫停
    pause: { 0: '正常', 1: '暫停' }
  }
  
  return statusMap[type]?.[code] || `未知 (${code})`
}

/**
 * 解析循環設定
 * @param {number} type - 類型碼
 * @param {number} value - 設定值
 * @returns {string} 格式化的循環設定描述
 */
const parseCycleSetting = (type, value) => {
  // 月設定：1~12: 1~12月, 18: 18月, 19: 24月, 20: 36月
  if (type >= 1 && type <= 12) {
    return `${type}: ${type} 月`
  } else if (type === 18) {
    return `18: 18 月`
  } else if (type === 19) {
    return `19: 24 月`
  } else if (type === 20) {
    return `20: 36 月`
  } 
  // 15天設定
  else if (type === 16) {
    return `16: 15 天`
  } 
  // 60小時設定
  else if (type === 17) {
    return `17: 60 小時`
  }
  
  return `${type}: 未知設定`
}

/**
 * 解析設備類型
 * @param {number} deviceType - 設備類型碼
 * @returns {string} 設備類型描述
 */
const parseDeviceType = (deviceType) => {
  const typeMap = {
    1: 'LoRa',
    2: 'WiFi'
  }
  return typeMap[deviceType] || `未知 (${deviceType})`
}

/**
 * 解析時間戳記
 * @param {Object} timeData - 包含年月日時分秒的物件
 * @returns {string} 格式化的時間字串
 */
const parseTimestamp = (timeData) => {
  const { year, month, day, hour, minute, second } = timeData
  // 格式化為 YYYY-mm-DD HH:MM:SS
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`
}

/**
 * 解析 S/N 序號（8 碼 ASCII 組合）
 * @param {Array} snData - 8 個 S/N 碼的陣列
 * @returns {string} 組合後的序號
 */
const parseSerialNumber = (snData) => {
  if (!Array.isArray(snData) || snData.length < 8) {
    return '無效序號'
  }
  // 將每個碼轉換為 ASCII 字元並組合
  return snData.map(code => String.fromCharCode(code)).join('')
}

/**
 * 判斷設備整體狀態（normal/warning/error）
 * @param {Object} metrics - 設備指標資料
 * @returns {string} 設備狀態
 */
const calculateDeviceStatus = (metrics) => {
  const statusPriority = {
    'error': 3,
    'warning': 2,
    'normal': 1
  }
  
  let maxStatus = 'normal'
  let maxPriority = statusPriority.normal
  
  // 檢查各個指標狀態
  Object.entries(metrics).forEach(([key, value]) => {
    if (key.includes('Status') && typeof value === 'string') {
      // 從字串中提取狀態碼（如 "01: warning" 提取 "warning"）
      const statusMatch = value.match(/:\s*(\w+)/)
      if (statusMatch) {
        const status = statusMatch[1].toLowerCase()
        if (statusPriority[status] > maxPriority) {
          maxStatus = status
          maxPriority = statusPriority[status]
        }
      }
    }
  })
  
  return maxStatus
}

/**
 * 解析 MQTT 訊息並轉換為設備資料格式
 * @param {Object} message - MQTT 原始訊息（JSON 格式）
 * @param {number} equipmentId - 設備 ID
 * @returns {Object} 解析後的設備資料
 */
export const parseMqttMessage = (message, equipmentId) => {
  try {
    // 解析時間資訊
    const timestamp = parseTimestamp({
      year: message.ReceivingTime?.year || 2024,
      month: message.ReceivingTime?.month || 1,
      day: message.ReceivingTime?.day || 1,
      hour: message.ReceivingTime?.hour || 0,
      minute: message.ReceivingTime?.minute || 0,
      second: message.ReceivingTime?.second || 0
    })
    
    // 解析循環設定
    const cycleSetting = parseCycleSetting(
      message.CycleSetting?.type || 1,
      message.CycleSetting?.value || 0
    )
    
    // 解析 S/N 序號
    const serialNumber = parseSerialNumber(message.SN || [])
    
    // 解析版本號（保留位欄位）
    const version = message.Reserved?.version === 255 ? '25.5' : (message.Reserved?.version || 0) / 10
    
    // 解析設備類型
    const deviceType = parseDeviceType(message.DeviceType)
    
    // 構建設備指標資料
    const metrics = [
      { id: 1, label: 'InjectorSpecification', value: `${message.InjectorSpecification || 0}ml`, change: '規格' },
      { id: 2, label: 'CycleSetting', value: cycleSetting, change: '循環時間' },
      { id: 3, label: 'InjectionCount', value: `${message.InjectionCount || 0} time(s)`, change: '注射次數' },
      { id: 4, label: 'InspectionCount', value: `${message.InspectionCount || 0} time(s)`, change: '巡檢次數' },
      { id: 5, label: 'CapacityStatus', value: parseStatusCode(message.CapacityStatus, 'capacity'), change: '容量狀態' },
      { id: 6, label: 'PressureStatus', value: parseStatusCode(message.PressureStatus, 'pressure'), change: '壓力狀態' },
      { id: 7, label: 'TemperatureStatus', value: parseStatusCode(message.TemperatureStatus, 'temperature'), change: '溫度狀態' },
      { id: 8, label: 'PowerStatus', value: parseStatusCode(message.PowerStatus, 'power'), change: '電源狀態' },
      { id: 9, label: 'PauseStatus', value: parseStatusCode(message.PauseStatus, 'pause'), change: '暫停狀態' },
      { id: 10, label: 'ReportingTimes', value: `${message.ReportingTimes || 0} time(s)`, change: '報告次數' },
      { id: 11, label: 'Reserved', value: `版本: ${version}`, change: '保留位' },
      { id: 12, label: 'AuxiliaryCode', value: `${message.AuxiliaryCode?.first || 0}${message.AuxiliaryCode?.second || 0}`, change: '輔助代碼' },
      { id: 13, label: 'BatteryVoltage', value: `${(message.BatteryVoltage || 0) / 10} V`, change: '電池電壓' },
      { id: 14, label: 'RSSI', value: message.RSSI || 0, change: '訊號強度' },
      { id: 15, label: 'SNR', value: message.SNR || 0, change: '訊號雜訊比' },
      { id: 16, label: 'DeviceType', value: deviceType, change: '設備類型' },
      { id: 17, label: 'SerialNumber', value: serialNumber, change: '序號' }
    ]
    
    // 計算設備整體狀態
    const status = calculateDeviceStatus(metrics)
    
    // 構建並返回解析後的設備資料
    return {
      id: equipmentId,
      title: message.title || `注油機${String.fromCharCode(64 + equipmentId)}`,
      waterLevel: message.RemainingOil || 0,
      status: status,
      timestamp: timestamp,
      metrics: metrics
    }
  } catch (error) {
    console.error('解析 MQTT 訊息時發生錯誤:', error)
    return null
  }
}
