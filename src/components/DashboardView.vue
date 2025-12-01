<template>
  <div class="space-y-6">
    <div class="bg-white dark:bg-gradient-to-br dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 rounded-lg shadow-lg p-6 dark:shadow-2xl dark:shadow-blue-500/20">
      <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-4">儀表板</h2>
      
      <!-- 統計卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">房間總數</p>
              <p class="text-3xl font-bold mt-1">7</p>
            </div>
            <div class="text-4xl opacity-80">🏢</div>
          </div>
        </div>
        
        <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">感測器數量</p>
              <p class="text-3xl font-bold mt-1">4</p>
            </div>
            <div class="text-4xl opacity-80">🌡️</div>
          </div>
        </div>
        
        <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">系統狀態</p>
              <p class="text-xl font-bold mt-1">正常運行</p>
            </div>
            <div class="text-4xl opacity-80">✅</div>
          </div>
        </div>
      </div>

      <!-- 快速操作 -->
      <div class="mt-8">
        <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">快速操作</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button class="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 transition-colors text-left">
            <div class="flex items-center space-x-3">
              <span class="text-2xl">🗺️</span>
              <div>
                <p class="font-medium text-gray-800 dark:text-white">編輯地圖</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">調整辦公室平面圖配置</p>
              </div>
            </div>
          </button>
          
          <button class="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 transition-colors text-left">
            <div class="flex items-center space-x-3">
              <span class="text-2xl">📊</span>
              <div>
                <p class="font-medium text-gray-800 dark:text-white">查看報表</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">分析系統使用數據</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- 最近活動 -->
    <div class="bg-white dark:bg-gradient-to-br dark:from-gray-900 dark:via-indigo-900 dark:to-gray-900 rounded-lg shadow-lg p-6 dark:shadow-2xl dark:shadow-indigo-500/20">
      <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">最近活動</h3>
      <div class="space-y-3">
        <div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gradient-to-r dark:from-blue-900/40 dark:to-indigo-900/40 rounded-lg dark:border dark:border-blue-700/30">
          <div class="w-2 h-2 bg-green-400 rounded-full"></div>
          <span class="text-sm text-gray-700 dark:text-gray-300">系統啟動成功</span>
          <span class="text-xs text-gray-500 dark:text-gray-400 ml-auto">剛剛</span>
        </div>
        <div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gradient-to-r dark:from-purple-900/40 dark:to-indigo-900/40 rounded-lg dark:border dark:border-purple-700/30">
          <div class="w-2 h-2 bg-blue-400 rounded-full"></div>
          <span class="text-sm text-gray-700 dark:text-gray-300">管理員登入</span>
          <span class="text-xs text-gray-500 dark:text-gray-400 ml-auto">1 分鐘前</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 儀表板視圖
</script>
