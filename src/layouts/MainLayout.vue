<template>
    <div class="h-dvh flex flex-col min-h-0">
        <MainHeader />
        <div class="flex flex-1 bg-background min-h-0">
            <Sidebar class="basis-[200px] shrink-0" />
            <slot />
        </div>
    </div>
    <Teleport to="body">
        <ReminderModal />
        <LoginUserModal />
        <Tooltip />
    </Teleport>
</template>

<script setup>
import MainHeader from "@/components/Header.vue";
import Sidebar from "@/components/Other/SideBar.vue";
import ReminderModal from "@/components/Modal/ReminderModal.vue";
import LoginUserModal from "@/components/Modal/LoginUserModal.vue";
import Tooltip from '@/components/Other/Tooltip.vue';
</script>
