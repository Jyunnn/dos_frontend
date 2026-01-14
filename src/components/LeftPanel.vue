<template>
  <div class="h-full p-6 bg-white">
    <div class="h-full flex flex-col max-h-screen">
      <!-- 標題區域 -->
      <div class="mb-4">
        <h1 class="text-3xl font-medium mb-2 text-[color:var(--ink)]">
          LOGO + 專案名稱
        </h1>
        <p class="text-base text-slate-500">
          輔助說明內容..
        </p>
      </div>

      <!-- 主要內容區域 -->
      <div class="flex-1 flex flex-col min-h-0">
        <!-- 辦公室地圖 -->
        <div class="flex-1 min-h-0">
          <OfficeMap />
        </div>
      </div>

      <!-- 狀態指示器 -->
      <div class="mt-3 p-3 rounded-lg border border-slate-200">
        <div class="flex items-center justify-between">
          <span class="text-sm text-[color:var(--ink)]">系統狀態</span>
          <div class="flex items-center space-x-2">
            <div class="w-2 h-2 rounded-full" style="background-color: var(--accent);"></div>
            <span class="text-sm text-[color:var(--accent)]">線上</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import OfficeMap from './OfficeMap.vue'
import { useTheme } from '../composables/useTheme.js'

const { isDark } = useTheme()
</script>
