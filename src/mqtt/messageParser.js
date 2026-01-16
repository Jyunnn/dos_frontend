// MQTT 訊息解析器
// 依據 點位表解析設備傳送的 JSON 格式資料（扁平格式）

/**
 * 點位映射表
 * 將 MQTT 點位（"001", "002"...）映射到欄位名稱
 */
const POINT_MAPPING = {
  '001': 'year',
  '002': 'month',
  '003': 'day',
  '004': 'hour',
  '005': 'minute',
  '006': 'second',
  '007': 'RemainingOil',
  '008': 'InjectorSpecification',
  '009': 'CycleSettingType',
  '010': 'CycleSetting1',
  '011': 'CycleSetting2',
  '012': 'InjectionCount',
  '013': 'InspectionCount',
  '014': 'CapacityStatus',
  '015': 'PressureStatus',
  '016': 'TemperatureStatus',
  '017': 'PowerStatus',
  '018': 'PauseStatus',
  '019': 'BatteryVoltage',
  '020': 'DeviceType',
  '021': 'RSSI',
  '022': 'SNR',
  '023': 'ReportingTimes',
  '024': 'AuxiliaryCode1',
  '025': 'AuxiliaryCode2',
  '026': 'SN1',
  '027': 'SN2',
  '028': 'SN3',
  '029': 'SN4',
  '030': 'SN5',
  '031': 'SN6',
  '032': 'SN7',
  '033': 'SN8',
  '034': 'Version',
  '035': 'Reserved1',
  '036': 'Reserved2'
}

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
 * @param {number} type - 類型碼 (009)
 * @param {number} value1 - 設定值1 (010)
 * @param {number} value2 - 設定值2 (011)
 * @returns {string} 格式化的循環設定描述
 */
const parseCycleSetting = (type, value1, value2) => {
  // 月設定：1~12: 1~12月, 18: 18月, 19: 24月, 20: 36月
  if (type >= 1 && type <= 12) {
    return `${type} 個月`
  } else if (type === 18) {
    return `18 個月`
  } else if (type === 19) {
    return `24 個月`
  } else if (type === 20) {
    return `36 個月`
  } 
  // 15天設定
  else if (type === 16) {
    return `15 天`
  } 
  // 60小時設定
  else if (type === 17) {
    return `60 小時`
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
 * @param {Object} data - 包含年月日時分秒的扁平物件
 * @returns {string} 格式化的時間字串
 */
const parseTimestamp = (data) => {
  const { year = 2024, month = 1, day = 1, hour = 0, minute = 0, second = 0 } = data
  // 格式化為 YYYY-mm-DD HH:MM:SS
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`
}

/**
 * 解析 S/N 序號（8 碼 ASCII 組合）
 * @param {Object} data - 包含 SN1-SN8 的物件
 * @returns {string} 組合後的序號
 */
const parseSerialNumber = (data) => {
  const snCodes = [
    data.SN1, data.SN2, data.SN3, data.SN4,
    data.SN5, data.SN6, data.SN7, data.SN8
  ]
  
  // 檢查是否所有 S/N 碼都存在
  const hasAllCodes = snCodes.every(code => code !== undefined && code !== null)
  
  if (!hasAllCodes) {
    console.warn('S/N 資料不完整:', snCodes)
    return '未知序號'
  }
  
  // 將每個碼轉換為 ASCII 字元並組合
  return snCodes.map(code => String.fromCharCode(code)).join('')
}

/**
 * 判斷設備整體狀態（normal/warning/error）
 * @param {Array} metrics - 設備指標資料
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
  metrics.forEach(metric => {
    if (metric.label.includes('Status') && typeof metric.value === 'string') {
      // 從字串中提取狀態碼（如 "01: warning" 提取 "warning"）
      const statusMatch = metric.value.match(/:\s*(\w+)/)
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
 * 將扁平格式的 MQTT 訊息轉換為結構化物件
 * @param {Object} flatMessage - 扁平格式的 MQTT 訊息
 * @returns {Object} 結構化的訊息物件
 */
const flatToStructured = (flatMessage) => {
  const structured = {}
  
  // 遍歷點位映射表
  Object.entries(POINT_MAPPING).forEach(([point, field]) => {
    structured[field] = flatMessage[point]
  })
  
  return structured
}

/**
 * 解析 MQTT 訊息並轉換為設備資料格式
 * @param {Object} message - MQTT 原始訊息（扁平 JSON 格式）
 * @param {number} equipmentId - 設備 ID
 * @returns {Object} 解析後的設備資料
 */
export const parseMqttMessage = (message, equipmentId) => {
  try {
    console.log('開始解析 MQTT 訊息:', message)
    
    // 將扁平格式轉換為結構化物件
    const data = flatToStructured(message)
    
    // 解析時間資訊
    const timestamp = parseTimestamp({
      year: data.year,
      month: data.month,
      day: data.day,
      hour: data.hour,
      minute: data.minute,
      second: data.second
    })
    
    // 解析循環設定
    const cycleSetting = parseCycleSetting(
      data.CycleSettingType || 1,
      data.CycleSetting1 || 0,
      data.CycleSetting2 || 0
    )
    
    // 解析 S/N 序號
    const serialNumber = parseSerialNumber(data)
    
    // 解析版本號（保留位欄位）
    const version = data.Version === 255 ? '25.5' : (data.Version || 0) / 10
    
    // 解析設備類型
    const deviceType = parseDeviceType(data.DeviceType)
    
    // 構建設備指標資料
    const metrics = [
      { id: 1, label: 'InjectorSpecification', value: `${data.InjectorSpecification || 0}ml`, change: '規格' },
      { id: 2, label: 'CycleSetting', value: cycleSetting, change: '循環時間' },
      { id: 3, label: 'InjectionCount', value: `${data.InjectionCount || 0} time(s)`, change: '注射次數' },
      { id: 4, label: 'InspectionCount', value: `${data.InspectionCount || 0} time(s)`, change: '巡檢次數' },
      { id: 5, label: 'CapacityStatus', value: parseStatusCode(data.CapacityStatus, 'capacity'), change: '容量狀態' },
      { id: 6, label: 'PressureStatus', value: parseStatusCode(data.PressureStatus, 'pressure'), change: '壓力狀態' },
      { id: 7, label: 'TemperatureStatus', value: parseStatusCode(data.TemperatureStatus, 'temperature'), change: '溫度狀態' },
      { id: 8, label: 'PowerStatus', value: parseStatusCode(data.PowerStatus, 'power'), change: '電源狀態' },
      { id: 9, label: 'PauseStatus', value: parseStatusCode(data.PauseStatus, 'pause'), change: '暫停狀態' },
      { id: 10, label: 'ReportingTimes', value: `${data.ReportingTimes || 0} time(s)`, change: '報告次數' },
      { id: 11, label: 'Reserved', value: `${version}`, change: '版本' },
      { id: 12, label: 'AuxiliaryCode', value: `${data.AuxiliaryCode1 || 0}${data.AuxiliaryCode2 || 0}`, change: '輔助代碼' },
      { id: 13, label: 'BatteryVoltage', value: `${(data.BatteryVoltage || 0) / 10} V`, change: '電池電壓' },
      { id: 14, label: 'RSSI', value: data.RSSI || 0, change: '訊號強度' },
      { id: 15, label: 'SNR', value: data.SNR || 0, change: '訊號雜訊比' },
      { id: 16, label: 'DeviceType', value: deviceType, change: '設備類型' },
      { id: 17, label: 'SerialNumber', value: serialNumber, change: '序號' }
    ]
    
    // 計算設備整體狀態
    const status = calculateDeviceStatus(metrics)
    
    // 計算水位百分比 (剩餘量 / 規格容量 * 100)
    const waterLevel = data.InjectorSpecification > 0
      ? Math.round((data.RemainingOil / data.InjectorSpecification) * 100 * 10) / 10
      : 0
    
    // 構建並返回解析後的設備資料
    const result = {
      id: equipmentId,
      title: `注油機${equipmentId}`, // 使用 equipmentId 作為標題，後續可用 S/N 或其他方式識別
      waterLevel: waterLevel,
      status: status,
      timestamp: timestamp,
      metrics: metrics,
      // 保留原始資料供調試
      rawData: data
    }
    
    console.log('解析完成，設備資料:', result)
    return result
  } catch (error) {
    console.error('解析 MQTT 訊息時發生錯誤:', error)
    console.error('原始訊息:', message)
    return null
  }
}
