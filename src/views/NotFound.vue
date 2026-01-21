<template>
  <Header />
  <div
    class="min-h-screen w-full bg-[#284258] text-white font-light flex items-center justify-center"
    style="--accent: rgb(255, 255, 255); --ink: rgb(255, 255, 255);"
  >
    <div class="text-center space-y-4">
      <h1 class="text-3xl font-semibold">找不到頁面</h1>
      <p class="text-base text-white/80">請確認網址是否正確，或回到首頁。</p>
      <router-link
        to="/"
        class="inline-flex items-center justify-center px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition"
      >
        回到首頁
      </router-link>
    </div>
  </div>
  <Footer />
</template>

<script setup>
import Header from '../components/Other/Header.vue'
import Footer from '../components/Other/Footer.vue'
</script>
