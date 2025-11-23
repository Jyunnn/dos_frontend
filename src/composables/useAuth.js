import { ref } from 'vue'

// 使用者認證狀態
const isAuthenticated = ref(false)
const currentUser = ref(null)

export function useAuth() {
  // 登入函數
  const login = (username, password) => {
    // 這裡應該呼叫後端 API,目前使用簡單的驗證
    // 實際專案中應該替換為真實的 API 呼叫
    if (username === 'admin' && password === 'admin123') {
      isAuthenticated.value = true
      currentUser.value = {
        username: username,
        role: 'admin'
      }
      // 儲存到 localStorage
      localStorage.setItem('auth', JSON.stringify({
        isAuthenticated: true,
        user: currentUser.value
      }))
      return { success: true }
    }
    return { success: false, message: '帳號或密碼錯誤' }
  }

  // 登出函數
  const logout = () => {
    isAuthenticated.value = false
    currentUser.value = null
    localStorage.removeItem('auth')
  }

  // 檢查登入狀態
  const checkAuth = () => {
    const authData = localStorage.getItem('auth')
    if (authData) {
      try {
        const { isAuthenticated: authStatus, user } = JSON.parse(authData)
        if (authStatus) {
          isAuthenticated.value = true
          currentUser.value = user
        }
      } catch (e) {
        console.error('解析認證資料失敗', e)
      }
    }
  }

  return {
    isAuthenticated,
    currentUser,
    login,
    logout,
    checkAuth
  }
}
