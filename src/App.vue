<script setup>
import { useTheme } from './composables/useTheme.js'

// 初始化主題
const { isDark } = useTheme()
</script>

<template>
  <router-view />
</template>

<style scoped>
@media (min-width: 1920px) {
  .w-1\/2 {
    width: 50%;
  }
}

* {
  transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
}
</style>
