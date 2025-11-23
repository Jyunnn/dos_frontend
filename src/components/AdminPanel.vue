<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- 頂部導航欄 -->
    <nav class="bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              DORCAS 後台管理
            </h1>
          </div>
          
          <div class="flex items-center space-x-4">
            <!-- 主題切換 -->
            <ThemeToggle />
            
            <!-- 使用者資訊 -->
            <div class="flex items-center space-x-3">
              <div class="text-right">
                <p class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ currentUser?.username }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">管理員</p>
              </div>
              
              <!-- 返回前台按鈕 -->
              <button
                @click="goToFrontend"
                class="px-4 py-2 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                返回前台
              </button>
              
              <!-- 登出按鈕 -->
              <button
                @click="handleLogout"
                class="px-4 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                登出
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <div class="flex h-[calc(100vh-4rem)]">
      <!-- 側邊欄 -->
      <aside class="w-64 bg-white dark:bg-gray-800 shadow-lg border-r border-gray-200 dark:border-gray-700">
        <nav class="p-4 space-y-2">
          <button
            v-for="item in menuItems"
            :key="item.id"
            @click="activeTab = item.id"
            class="w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center space-x-3"
            :class="activeTab === item.id 
              ? 'bg-blue-500 text-white' 
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
          >
            <span class="text-xl">{{ item.icon }}</span>
            <span class="font-medium">{{ item.label }}</span>
          </button>
        </nav>
      </aside>

      <!-- 主要內容區 -->
      <main class="flex-1 overflow-auto p-6">
        <component :is="currentComponent" />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'
import ThemeToggle from './ThemeToggle.vue'
import MapEditor from './MapEditor.vue'
import DashboardView from './DashboardView.vue'

const router = useRouter()
const { currentUser, logout, isAuthenticated } = useAuth()

const activeTab = ref('dashboard')

const menuItems = [
  { id: 'dashboard', label: '儀表板', icon: '📊', component: 'DashboardView' },
  { id: 'map-editor', label: '地圖編輯器', icon: '🗺️', component: 'MapEditor' },
  { id: 'settings', label: '系統設定', icon: '⚙️', component: 'DashboardView' }
]

const currentComponent = computed(() => {
  const item = menuItems.find(m => m.id === activeTab.value)
  return item?.id === 'map-editor' ? MapEditor : DashboardView
})

const goToFrontend = () => {
  router.push('/')
}

const handleLogout = () => {
  logout()
  router.push('/')
}

// 檢查登入狀態
onMounted(() => {
  if (!isAuthenticated.value) {
    router.push('/')
  }
})
</script>
