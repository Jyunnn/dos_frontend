<template>
    <div class="h-dvh flex flex-col min-h-0">
        <MainHeader />
        <div class="flex flex-1 bg-background min-h-0">
            <!-- TODO: Sidebar 元件暫時未建立，等待後續實作 -->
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
import ReminderModal from "@/components/Modal/ReminderModal.vue";
import LoginUserModal from "@/components/Modal/LoginUserModal.vue";
import Tooltip from '@/components/Other/Tooltip.vue';
</script>
