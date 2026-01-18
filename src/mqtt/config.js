// MQTT Broker 
// 用於存放連線相關的設定資訊

// MQTT Broker 連線設定
export const mqttConfig = {
  // Broker 位址（WebSocket 格式，適用於瀏覽器環境）
  brokerUrl: import.meta.env.VITE_MQTT_BROKER_URL || 'ws://localhost:8083/mqtt',
  
  // 連線選項
  options: {
    // 連線 ID，用於識別客戶端
    clientId: `vue_mqtt_client_${Math.random().toString(16).substr(2, 8)}`,
    
    // 乾淨會話：true 表示每次連線都是新會話
    clean: true,
    
    // 連線超時時間（毫秒）
    connectTimeout: 4000,
    
    // 重連間隔（毫秒）
    reconnectPeriod: 5000,
    
    // 使用者名稱（可選）
    username: import.meta.env.VITE_MQTT_USERNAME || '',
    
    // 密碼（可選）
    password: import.meta.env.VITE_MQTT_PASSWORD || ''
  },
  
  // Topic 前綴（暫時使用通用格式，後續可根據實際情況調整）
  topicPrefix: import.meta.env.VITE_MQTT_TOPIC_PREFIX + '#' || "GIOT-GW/FIVEGIOT/UL/#",
  
  // QoS 等級（0: 最多一次, 1: 至少一次, 2: 恰好一次）
  qos: 1
}
