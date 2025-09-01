<template>
  <header class="bg-white shadow-sm border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo/Title -->
        <div class="flex items-center">
          <router-link to="/dashboard" class="flex items-center space-x-2">
            <div
              class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center"
            >
              <svg
                class="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <h1 class="text-xl font-bold text-gray-900">TodoApp</h1>
          </router-link>
        </div>

        <!-- User Menu -->
        <div class="flex items-center space-x-4">
          <div class="text-sm text-gray-700">
            Hola, <span class="font-medium">{{ displayName }}</span>
          </div>

          <BaseButton
            variant="ghost"
            size="sm"
            @click="handleLogout"
            :loading="loggingOut"
          >
            Cerrar Sesión
          </BaseButton>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useTasksStore } from "@/stores/tasks";
import BaseButton from "@/components/ui/BaseButton.vue";

const router = useRouter();
const authStore = useAuthStore();
const tasksStore = useTasksStore();
const loggingOut = ref(false);

const displayName = computed(() => {
  const user = authStore.user;
  if (!user) return "Usuario";

  return user.email.split("@")[0];
});

const handleLogout = async () => {
  loggingOut.value = true;

  try {
    await authStore.logout();
    tasksStore.clearTasks();
    localStorage.removeItem("auth_token");
    router.push("/login");
  } finally {
    loggingOut.value = false;
  }
};
</script>
