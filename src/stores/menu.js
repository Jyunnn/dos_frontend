import { ref, watch } from "vue";
import { defineStore } from "pinia";
import { menuAPI } from '@/api';
import { useToastShow } from "@/composables/useToast";
export const useMenuStore = defineStore("menu", () => {

    const headerMenu = ref([]);
    const sidebarMenu = ref([]);
    const activeHeader = ref({});
    const activeSidebar = ref({});
    const { clear } = useToastShow();
    const fetchHeaderMenu = async () => {
        try {
            const userName = localStorage.getItem("userName");
            const reqData = {
                User: userName,
            };
            const response = await menuAPI.getHeaderMenu(reqData);
            if(response.data.rt_code === 0){
                headerMenu.value = response.data.data || [];
            }

        } catch (error) {
            console.log('Error fetching header menu:', error);
        }
    };
    
    const fetchSidebarMenu = async () => {
        try {
            const reqData = {
                mainId: activeHeader.value.id,
                userNo: localStorage.getItem("userName"),
            }
            const response = await menuAPI.getSidebarMenu(reqData);
            if(response.data.rt_code === 0){
                sidebarMenu.value = response.data.data || [];
            }

        } catch (error) {
            console.log("Error fetching sidebar menu:", error);
        }

    };

    const setActiveSidebar = (item) => {
        activeSidebar.value = item;
    }

    const setActiveHeader = (header) => {
        activeHeader.value = header;
        clear()
    }


    return {
        headerMenu, sidebarMenu, fetchHeaderMenu, fetchSidebarMenu, setActiveSidebar, setActiveHeader, activeSidebar,activeHeader
    };
});

