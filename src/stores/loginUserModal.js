import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { useRouter } from 'vue-router';

export const useLoginUserStore = defineStore("LoginUser", () => {
    const router = useRouter();
    const showState = ref(false);
    const remember = ref(localStorage.getItem('remember')); //記住帳號參數


    const setShowState = (state) => {
        showState.value = state;
    }

    const handleAction = (action) => {
        if (action === "confirm") {
            showState.value = false;
        }
    };

    const logout = () => {
        showState.value = false;
        sessionStorage.removeItem('token');
        remember.value = localStorage.getItem('remember');
        // 判斷有無記住帳號
        if (remember.value) {
            for (const key in localStorage) {
                if (key !== 'account') {
                    localStorage.removeItem(key);
                }
            }
        } else {
            localStorage.clear();
        }

        router.push({ path: "/login" });
    }

    return { showState, handleAction, setShowState, logout };
});

