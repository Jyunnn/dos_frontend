<script setup>
import LeftPanel from './components/LeftPanel.vue'
import RightPanel from './components/RightPanel.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import { useTheme } from './composables/useTheme.js'

// 初始化主題
const { isDark } = useTheme()
</script>

<template>
  <div class="h-screen w-full tech-gradient transition-all duration-300 overflow-hidden">
    <!-- 主題切換按鈕 -->
    <ThemeToggle />
    
    <!-- 主要版型 -->
    <div class="flex h-screen">
      <!-- 左側面板 (50% 寬度) -->
      <div class="w-1/2 border-r dark:border-gray-700/50 border-gray-200/50">
        <LeftPanel />
      </div>
      
      <!-- 右側面板 (50% 寬度) -->
      <div class="w-1/2">
        <RightPanel />
      </div>
    </div>
    
    <!-- 裝飾性網格背景 -->
    <div class="fixed inset-0 pointer-events-none opacity-5">
      <div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0); background-size: 20px 20px;"></div>
    </div>
  </div>
</template>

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
