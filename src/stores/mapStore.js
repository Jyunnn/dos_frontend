import { ref } from 'vue'

// 地圖資料狀態
const mapData = ref({
  rooms: [
    { id: 'meeting-1', name: '會議室 1', x: 70, y: 70, width: 150, height: 100, color: '#064e3b' },
    { id: 'meeting-2', name: '會議室 2', x: 70, y: 190, width: 150, height: 100, color: '#064e3b' },
    { id: 'open-office', name: '開放辦公區', x: 250, y: 70, width: 300, height: 220, color: '#1e40af' },
    { id: 'ceo-office', name: 'CEO 辦公室', x: 570, y: 70, width: 160, height: 120, color: '#5b21b6' },
    { id: 'kitchen', name: '茶水間', x: 250, y: 310, width: 120, height: 120, color: '#b45309' },
    { id: 'lounge', name: '休息區', x: 390, y: 310, width: 140, height: 120, color: '#065f46' },
    { id: 'server-room', name: '伺服器機房', x: 570, y: 210, width: 160, height: 220, color: '#374151' }
  ],
  desks: [
    { id: 'desk-1', x: 270, y: 90, width: 40, height: 25 },
    { id: 'desk-2', x: 320, y: 90, width: 40, height: 25 },
    { id: 'desk-3', x: 370, y: 90, width: 40, height: 25 },
    { id: 'desk-4', x: 420, y: 90, width: 40, height: 25 },
    { id: 'desk-5', x: 470, y: 90, width: 40, height: 25 },
    { id: 'desk-6', x: 270, y: 140, width: 40, height: 25 },
    { id: 'desk-7', x: 320, y: 140, width: 40, height: 25 },
    { id: 'desk-8', x: 370, y: 140, width: 40, height: 25 },
    { id: 'desk-9', x: 420, y: 140, width: 40, height: 25 },
    { id: 'desk-10', x: 470, y: 140, width: 40, height: 25 }
  ],
  sensors: [
    { id: 1, x: 145, y: 120, temperature: 22.5 },
    { id: 2, x: 400, y: 180, temperature: 24.2 },
    { id: 3, x: 650, y: 130, temperature: 20.8 },
    { id: 4, x: 650, y: 320, temperature: 18.5 }
  ]
})

export function useMapStore() {
  // 更新房間資料
  const updateRoom = (roomId, updates) => {
    const room = mapData.value.rooms.find(r => r.id === roomId)
    if (room) {
      Object.assign(room, updates)
      saveToLocalStorage()
    }
  }

  // 新增房間
  const addRoom = (room) => {
    mapData.value.rooms.push({
      id: `room-${Date.now()}`,
      ...room
    })
    saveToLocalStorage()
  }

  // 刪除房間
  const deleteRoom = (roomId) => {
    const index = mapData.value.rooms.findIndex(r => r.id === roomId)
    if (index !== -1) {
      mapData.value.rooms.splice(index, 1)
      saveToLocalStorage()
    }
  }

  // 更新感測器
  const updateSensor = (sensorId, updates) => {
    const sensor = mapData.value.sensors.find(s => s.id === sensorId)
    if (sensor) {
      Object.assign(sensor, updates)
      saveToLocalStorage()
    }
  }

  // 新增感測器
  const addSensor = (sensor) => {
    const maxId = Math.max(...mapData.value.sensors.map(s => s.id), 0)
    mapData.value.sensors.push({
      id: maxId + 1,
      ...sensor
    })
    saveToLocalStorage()
  }

  // 刪除感測器
  const deleteSensor = (sensorId) => {
    const index = mapData.value.sensors.findIndex(s => s.id === sensorId)
    if (index !== -1) {
      mapData.value.sensors.splice(index, 1)
      saveToLocalStorage()
    }
  }

  // 儲存到 localStorage
  const saveToLocalStorage = () => {
    localStorage.setItem('mapData', JSON.stringify(mapData.value))
  }

  // 從 localStorage 載入
  const loadFromLocalStorage = () => {
    const savedData = localStorage.getItem('mapData')
    if (savedData) {
      try {
        mapData.value = JSON.parse(savedData)
      } catch (e) {
        console.error('載入地圖資料失敗', e)
      }
    }
  }

  // 重置為預設值
  const resetToDefault = () => {
    localStorage.removeItem('mapData')
    location.reload()
  }

  return {
    mapData,
    updateRoom,
    addRoom,
    deleteRoom,
    updateSensor,
    addSensor,
    deleteSensor,
    loadFromLocalStorage,
    resetToDefault
  }
}
