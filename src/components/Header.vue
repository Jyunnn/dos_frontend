<template>
  <header class="h-[125px] bg-primary flex items-center gap-4">
    <div class="logo flex basis-[200px] shrink-0 justify-center items-center h-full">
      <img class="max-h-[60px]" src="/eMAPlogo.svg" alt="Logo" />
    </div>
    <div class="flex-1 flex flex-col h-full">
      <div class="panel flex ml-auto flex-1 px-5 pt-6 pb-2.5">
        <span class="text-tx-light font-semibold text-xl">{{
          userName 
        }}</span>
        <svg
          class="ml-8 cursor-pointer"
          width="30"
          height="30"
          viewBox="0 0 30 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          @click="openUserInfoModal"
        >
          <path
            d="M17.3123 26.875H12.6873C12.3998 26.875 12.1498 26.6625 12.1123 26.375L11.6748 23.225C10.9748 22.925 10.3123 22.5375 9.72479 22.0625L6.84979 23.25C6.78729 23.275 6.71229 23.2875 6.64979 23.2875C6.43729 23.2875 6.23729 23.175 6.13729 22.9875L3.81229 18.875C3.67479 18.625 3.73729 18.3125 3.96229 18.1125L6.39979 16.15C6.33729 15.7625 6.31229 15.375 6.31229 14.9875C6.31229 14.6 6.34979 14.2125 6.41229 13.825L3.96229 11.8625C3.72479 11.6875 3.67479 11.3625 3.82479 11.1L6.13729 6.98748C6.23729 6.79998 6.42479 6.68748 6.63729 6.68748C6.71229 6.68748 6.77479 6.69998 6.83729 6.72498L9.71229 7.91248C10.3123 7.43748 10.9748 7.04998 11.6748 6.74998L12.1123 3.59998C12.1498 3.31248 12.3873 3.09998 12.6748 3.09998H17.2998C17.5873 3.09998 17.8373 3.31248 17.8748 3.59998L18.3123 6.74998C19.0123 7.04998 19.6748 7.43748 20.2623 7.91248L23.1373 6.72498C23.1998 6.69998 23.2748 6.68748 23.3373 6.68748C23.5498 6.68748 23.7498 6.79998 23.8498 6.98748L26.1748 11.1C26.3123 11.35 26.2498 11.6625 26.0248 11.8625L23.5748 13.825C23.6373 14.2125 23.6623 14.6 23.6623 14.9875C23.6623 15.375 23.6373 15.7625 23.5873 16.15L25.9998 18.1125C26.2248 18.2875 26.2873 18.6125 26.1373 18.875L23.8248 22.9875C23.7248 23.175 23.5373 23.2875 23.3248 23.3C23.2498 23.3 23.1873 23.2875 23.1248 23.2625L20.2498 22.075C19.6498 22.55 18.9998 22.9375 18.2998 23.2375L17.8623 26.3875C17.8373 26.675 17.5873 26.8875 17.2998 26.8875L17.3123 26.875ZM14.9998 10.55C12.5373 10.625 10.5998 12.675 10.6748 15.1375C10.7373 17.5 12.6373 19.3875 14.9998 19.4625C17.4623 19.3875 19.3998 17.3375 19.3248 14.875C19.2623 12.5125 17.3623 10.625 14.9998 10.55Z"
            fill="white"
          />
        </svg>
      </div>
      <div class="menu basis-[46px] flex">
        <RouterLink
          v-for="item in menuStore.headerMenu"
          @click="menuStore.setActiveHeader(item)"
          :key="item.path"
          :to="item.path"
          class="text-xl font-medium min-w-40 text-center px-6"
          :class="
            (item.path === '/' ? route.path === '/' : route.path.startsWith(item.path))
              ? 'relative text-tx-accent-2 after:absolute after:left-0 after:bottom-0 after:h-[7px] after:w-full after:bg-accent-2'
              : 'text-tx-light'
          "
        >
          {{ item.title }}
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { useLoginUserStore } from "@/stores/loginUserModal";
import { useMenuStore } from "@/stores/menu";

const loginUserStore = useLoginUserStore();
const menuStore = useMenuStore();
const route = useRoute();

const userName = computed(() => localStorage.getItem("userName"));

const currentMenu = computed(() => {
    return menuStore.headerMenu.find(item => item.path === route.path) || {};
});

onMounted(async () => {
    await menuStore.fetchHeaderMenu();
    menuStore.setActiveHeader(currentMenu.value);
});

function openUserInfoModal() {
  loginUserStore.setShowState(true);
}
</script>
