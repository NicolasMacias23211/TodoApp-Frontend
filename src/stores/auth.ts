import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { apiService } from "@/services/api";
import type { User, LoginRequest, RegisterRequest } from "@/types";
import router from "@/router";
import { useTasksStore } from "./tasks";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(localStorage.getItem("auth_token"));
  const loading = ref(false);
  const error = ref<string | null>(null);
  const tasksStore = useTasksStore();

  const isAuthenticated = computed(() => !!token.value && !!user.value);

  const setAuth = (userData: User) => {
    user.value = userData;
    token.value = userData.id.toString();
    localStorage.setItem("auth_token", userData.id.toString());
    error.value = null;
  };

  const clearAuth = () => {
    user.value = null;
    token.value = null;
    localStorage.removeItem("auth_token");
    tasksStore.clearTasks();
    error.value = null;
  };

  const login = async (credentials: LoginRequest) => {
    try {
      loading.value = true;
      error.value = null;

      const response = await apiService.login(credentials);

      if (!response.success) {
        error.value = response.error || "Error al iniciar sesión";
        return { success: false, error: error.value };
      } else {
        tasksStore.clearTasks();
        setAuth(response.user);
        return { success: true };
      }
    } catch (err: any) {
      error.value = err.response?.data?.error || "Error al iniciar sesión";
      return { success: false, error: error.value };
    } finally {
      loading.value = false;
    }
  };

  const register = async (userData: RegisterRequest) => {
    try {
      loading.value = true;
      error.value = null;

      const response = await apiService.register(userData);
      setAuth(response);

      return { success: true };
    } catch (err: any) {
      error.value = err.response?.data?.message || "Error al registrarse";
      return { success: false, error: error.value };
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    try {
      tasksStore.clearTasks();
      localStorage.removeItem("auth_token");
      router.push("/login");
    } finally {
      clearAuth();
    }
  };

  const fetchCurrentUser = async () => {
    if (!token.value) return;

    try {
      const userData = await apiService.getCurrentUser();
      user.value = userData;
    } catch (err) {
      clearAuth();
    }
  };

  return {
    user: computed(() => user.value),
    token: computed(() => token.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    isAuthenticated,
    login,
    register,
    logout,
    fetchCurrentUser,
    clearAuth,
  };
});
