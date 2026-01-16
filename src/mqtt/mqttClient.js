// MQTT Client 管理器
// 負責建立、管理 MQTT 連線及訂閱主題

import mqtt from 'mqtt'
import { mqttConfig } from './config.js'

/**
 * MQTT Client 類別
 * 封裝 MQTT 連線、訂閱、訊息接收等功能
 */
class MqttClient {
  constructor() {
    // MQTT 客戶端實例
    this.client = null
    // 連線狀態
    this.isConnected = false
    // 訂閱的主題列表
    this.subscribedTopics = new Set()
    // 訊息處理器（訊息到達時的回呼）
    this.messageHandlers = new Map()
    // 連線狀態監聽器
    this.connectionListeners = []
    // 重連計數
    this.reconnectCount = 0
    // 最大重連次數（0 表示無限制）
    this.maxReconnectAttempts = 0
  }

  /**
   * 連線到 MQTT Broker
   * @returns {Promise<boolean>} 連線是否成功
   */
  connect() {
    return new Promise((resolve, reject) => {
      if (this.client && this.isConnected) {
        console.log('MQTT 已連線，無需重複連線')
        resolve(true)
        return
      }

      console.log('正在連線到 MQTT Broker:', mqttConfig.brokerUrl)
      
      try {
        // 建立 MQTT 客戶端連線
        this.client = mqtt.connect(mqttConfig.brokerUrl, mqttConfig.options)

        // 連線成功事件
        this.client.on('connect', () => {
          this.isConnected = true
          this.reconnectCount = 0
          console.log('MQTT 連線成功')
          
          // 通知所有連線狀態監聽器
          this.notifyConnectionListeners(true)
          
          // 重新訂閱之前的主題
          this.resubscribeTopics()
          
          resolve(true)
        })

        // 連線錯誤事件
        this.client.on('error', (err) => {
          console.error('MQTT 連線錯誤:', err)
          this.isConnected = false
          this.notifyConnectionListeners(false, err)
          reject(err)
        })

        // 連線中斷事件
        this.client.on('close', () => {
          this.isConnected = false
          console.log('MQTT 連線已關閉')
          this.notifyConnectionListeners(false)
        })

        // 重新連線事件
        this.client.on('reconnect', () => {
          this.reconnectCount++
          console.log(`MQTT 正在重連... (第 ${this.reconnectCount} 次)`)
        })

        // 離線事件
        this.client.on('offline', () => {
          this.isConnected = false
          console.log('MQTT 連線離線')
          this.notifyConnectionListeners(false)
        })

        // 訊息到達事件
        this.client.on('message', (topic, message) => {
          try {
            // 將 Buffer 轉換為字串並解析 JSON
            const messageString = message.toString()
            const messageData = JSON.parse(messageString)
            console.log( messageData);
            
            
            // 處理訊息
            this.handleMessage(topic, messageData)
          } catch (error) {
            console.error('解析 MQTT 訊息失敗:', error)
          }
        })

      } catch (error) {
        console.error('建立 MQTT 連線時發生錯誤:', error)
        reject(error)
      }
    })
  }

  /**
   * 中斷 MQTT 連線
   */
  disconnect() {
    if (this.client) {
      console.log('正在中斷 MQTT 連線...')
      this.client.end()
      this.client = null
      this.isConnected = false
      this.subscribedTopics.clear()
      this.notifyConnectionListeners(false)
    }
  }

  /**
   * 訂閱主題
   * @param {string} topic - 要訂閱的主題（支援萬用字元，如 devices/+）
   * @param {Function} handler - 訊息處理器
   * @returns {boolean} 是否訂閱成功
   */
  subscribe(topic, handler) {
    if (!this.client || !this.isConnected) {
      console.error('MQTT 未連線，無法訂閱主題')
      return false
    }

    try {
      // 註冊訊息處理器
      this.messageHandlers.set(topic, handler)
      
      // 訂閱主題
      this.client.subscribe(topic, { qos: mqttConfig.qos }, (err) => {
        if (err) {
          console.error(`訂閱主題失敗: ${topic}`, err)
          return
        }
        console.log(`成功訂閱主題: ${topic}`)
        this.subscribedTopics.add(topic)
      })
      
      return true
    } catch (error) {
      console.error('訂閱主題時發生錯誤:', error)
      return false
    }
  }

  /**
   * 取消訂閱主題
   * @param {string} topic - 要取消訂閱的主題
   */
  unsubscribe(topic) {
    if (!this.client || !this.isConnected) {
      return
    }

    try {
      this.client.unsubscribe(topic, (err) => {
        if (err) {
          console.error(`取消訂閱主題失敗: ${topic}`, err)
          return
        }
        console.log(`成功取消訂閱主題: ${topic}`)
      })
      
      this.subscribedTopics.delete(topic)
      this.messageHandlers.delete(topic)
    } catch (error) {
      console.error('取消訂閱主題時發生錯誤:', error)
    }
  }

  /**
   * 重新訂閱所有主題
   */
  resubscribeTopics() {
    if (!this.client || !this.isConnected) {
      return
    }

    console.log(`正在重新訂閱 ${this.subscribedTopics.size} 個主題...`)
    
    this.subscribedTopics.forEach(topic => {
      const handler = this.messageHandlers.get(topic)
      if (handler) {
        this.client.subscribe(topic, { qos: mqttConfig.qos }, (err) => {
          if (err) {
            console.error(`重新訂閱主題失敗: ${topic}`, err)
          } else {
            console.log(`重新訂閱成功: ${topic}`)
          }
        })
      }
    })
  }

  /**
   * 處理接收到的訊息
   * @param {string} topic - 主題
   * @param {Object} message - 訊息內容
   */
  handleMessage(topic, message) {
    // 尋找符合的處理器
    for (const [subscribedTopic, handler] of this.messageHandlers) {
      // 簡單的主題比對（支援完全匹配）
      if (topic === subscribedTopic || this.topicMatches(topic, subscribedTopic)) {
        try {
          handler(topic, message)
        } catch (error) {
          console.error(`訊息處理器執行失敗 (${subscribedTopic}):`, error)
        }
      }
    }
  }

  /**
   * 判斷主題是否符合訂閱模式（支援 + 和 # 萬用字元）
   * @param {string} topic - 實際主題
   * @param {string} pattern - 訂閱模式
   * @returns {boolean} 是否匹配
   */
  topicMatches(topic, pattern) {
    // 將主題分割為層級
    const topicParts = topic.split('/')
    const patternParts = pattern.split('/')
    
    // 層級數必須相同（除非包含 # 萬用字元）
    if (patternParts.includes('#')) {
      // # 可以匹配多個層級
      const hashIndex = patternParts.indexOf('#')
      if (hashIndex < patternParts.length - 1) {
        return false // # 必須在最後
      }
      if (topicParts.length < patternParts.length - 1) {
        return false
      }
    } else if (topicParts.length !== patternParts.length) {
      return false
    }
    
    // 逐層比對
    const maxIndex = Math.min(topicParts.length, patternParts.length)
    for (let i = 0; i < maxIndex; i++) {
      const patternPart = patternParts[i]
      
      // # 匹配剩餘所有層級
      if (patternPart === '#') {
        return true
      }
      
      // + 匹配任意單一層級
      if (patternPart !== '+' && patternPart !== topicParts[i]) {
        return false
      }
    }
    
    return true
  }

  /**
   * 發布訊息到指定主題
   * @param {string} topic - 主題
   * @param {Object} message - 訊息內容（物件會轉換為 JSON）
   * @returns {boolean} 是否發布成功
   */
  publish(topic, message) {
    if (!this.client || !this.isConnected) {
      console.error('MQTT 未連線，無法發布訊息')
      return false
    }

    try {
      const messageString = JSON.stringify(message)
      this.client.publish(topic, messageString, { qos: mqttConfig.qos }, (err) => {
        if (err) {
          console.error(`發布訊息失敗 (${topic}):`, err)
        } else {
          console.log(`發布訊息成功 (${topic})`)
        }
      })
      return true
    } catch (error) {
      console.error('發布訊息時發生錯誤:', error)
      return false
    }
  }

  /**
   * 新增連線狀態監聽器
   * @param {Function} listener - 監聽器函式，參數為 (isConnected, error)
   */
  addConnectionListener(listener) {
    this.connectionListeners.push(listener)
  }

  /**
   * 移除連線狀態監聽器
   * @param {Function} listener - 要移除的監聽器
   */
  removeConnectionListener(listener) {
    const index = this.connectionListeners.indexOf(listener)
    if (index > -1) {
      this.connectionListeners.splice(index, 1)
    }
  }

  /**
   * 通知所有連線狀態監聽器
   * @param {boolean} isConnected - 是否已連線
   * @param {Error} error - 錯誤訊息（如有）
   */
  notifyConnectionListeners(isConnected, error = null) {
    this.connectionListeners.forEach(listener => {
      try {
        listener(isConnected, error)
      } catch (err) {
        console.error('連線狀態監聽器執行失敗:', err)
      }
    })
  }

  /**
   * 獲取連線狀態
   * @returns {boolean} 是否已連線
   */
  getConnectionState() {
    return this.isConnected
  }

  /**
   * 獲取已訂閱的列表
   * @returns {Array<string>} 
   */
  getSubscribedTopics() {
    return Array.from(this.subscribedTopics)
  }
}

// 導出單例實例
export const mqttClientInstance = new MqttClient()
export default mqttClientInstance
