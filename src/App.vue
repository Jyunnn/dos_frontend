<script setup>
import { useTheme } from './composables/useTheme.js'

// 初始化主題
const { isDark } = useTheme()
</script>

<template>
  <router-view />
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
