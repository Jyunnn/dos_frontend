<template>
  <Transition name="modal">
    <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4" @click.self="closeModal">
      <!-- 背景遮罩 -->
      <div class="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      
      <!-- 登入框 -->
      <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-8 transform transition-all">
        <!-- 關閉按鈕 -->
        <button
          @click="closeModal"
          class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- 標題 -->
        <div class="text-center mb-8">
          <h2 class="text-3xl font-medium text-[color:var(--ink)] mb-2">
            後台登入
          </h2>
          <p class="text-sm text-slate-500">請輸入您的帳號密碼</p>
        </div>

        <!-- 登入表單 -->
        <form @submit.prevent="handleLogin">
          <!-- 帳號欄位 -->
          <div class="mb-4">
            <label class="block text-sm font-medium text-[color:var(--ink)] mb-2">
              帳號
            </label>
            <input
              v-model="username"
              type="text"
              required
              class="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-700 focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent transition-all"
              placeholder="請輸入帳號"
            />
          </div>

          <!-- 密碼欄位 -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-[color:var(--ink)] mb-2">
              密碼
            </label>
            <input
              v-model="password"
              type="password"
              required
              class="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-700 focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent transition-all"
              placeholder="請輸入密碼"
            />
          </div>

          <!-- 錯誤訊息 -->
          <div v-if="errorMessage" class="mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
            <p class="text-sm text-red-600">{{ errorMessage }}</p>
          </div>

          <!-- 登入按鈕 -->
          <button
            type="submit"
            class="w-full py-3 px-4 text-white font-medium rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            style="background-color: var(--accent);"
          >
            登入
          </button>
        </form>

        <!-- 提示訊息 -->
        <div class="mt-6 text-center">
          <p class="text-xs text-slate-500">
            測試帳號: admin / 密碼: admin123
          </p>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth.js'

const props = defineProps({
  show: Boolean
})

const emit = defineEmits(['close', 'login-success'])

const { login } = useAuth()

const username = ref('')
const password = ref('')
const errorMessage = ref('')

const handleLogin = () => {
  errorMessage.value = ''
  
  const result = login(username.value, password.value)
  
  if (result.success) {
    emit('login-success')
    closeModal()
  } else {
    errorMessage.value = result.message
  }
}

const closeModal = () => {
  username.value = ''
  password.value = ''
  errorMessage.value = ''
  emit('close')
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .relative,
.modal-leave-active .relative {
  transition: transform 0.3s ease;
}

.modal-enter-from .relative,
.modal-leave-to .relative {
  transform: scale(0.9);
}
</style>
