<template>
  <div class="h-screen w-full tech-gradient transition-all duration-300 overflow-hidden">
    <!-- 主題切換按鈕 -->
    <div class="fixed top-4 right-4 z-50 flex items-center space-x-3">
      <!-- 後台連結 (登入後顯示) -->
      <!-- <router-link
        v-if="isAuthenticated"
        to="/admin"
        class="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm font-medium rounded-lg transition-colors shadow-lg"
      >
        後台管理
      </router-link> -->
      
      <!-- 登入按鈕 (未登入時顯示) -->
      <!-- <button
        v-else
        @click="showLoginModal = true"
        class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors shadow-lg"
      >
        後台登入
      </button> -->
      
      <!-- <ThemeToggle /> -->
    </div>
    
    <!-- 主要版型 -->
    <div class="flex h-screen">
      <!-- 左側面板 (50% 寬度) -->
      <!-- <div class="w-1/2 border-r dark:border-gray-700/50 border-gray-200/50">
        <LeftPanel />
      </div> -->
      
      <!-- 右側面板 (50% 寬度) -->
      <!-- <div class="w-1/2"> -->
        <RightPanel />
      <!-- </div> -->
    </div>
    
    <!-- 裝飾性網格背景 -->
    <div class="fixed inset-0 pointer-events-none opacity-5">
      <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0); background-size: 20px 20px;"></div>
    </div>
    
    <!-- 登入對話框 -->
    <LoginModal 
      :show="showLoginModal" 
      @close="showLoginModal = false"
      @login-success="handleLoginSuccess"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import LeftPanel from '../components/LeftPanel.vue'
import RightPanel from '../components/RightPanel.vue'
import ThemeToggle from '../components/ThemeToggle.vue'
import LoginModal from '../components/LoginModal.vue'
import { useTheme } from '../composables/useTheme.js'
import { useAuth } from '../composables/useAuth.js'

// 初始化主題
const { isDark } = useTheme()
const { isAuthenticated, checkAuth } = useAuth()

const showLoginModal = ref(false)

const handleLoginSuccess = () => {
  console.log('登入成功!')
}

onMounted(() => {
  checkAuth()
})
</script>

<style scoped>
/* 響應式設計 - 確保在 1920x1080 解析度下完美顯示 */
@media (min-width: 1920px) {
  .w-1\/2 {
    width: 50%;
  }
}

/* 平滑的過渡效果 */
* {
  transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
}
</style>
