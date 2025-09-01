<template>
  <div class="space-y-4">
    Task Stats
    <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div class="grid grid-cols-3 gap-4 text-center">
        <div>
          <p class="text-2xl font-bold text-blue-600">
            {{ tasksStore.tasksCount.total }}
          </p>
          <p class="text-sm text-gray-600">Total</p>
        </div>
        <div>
          <p class="text-2xl font-bold text-yellow-600">
            {{ tasksStore.tasksCount.pending }}
          </p>
          <p class="text-sm text-gray-600">Pendientes</p>
        </div>
        <div>
          <p class="text-2xl font-bold text-green-600">
            {{ tasksStore.tasksCount.completed }}
          </p>
          <p class="text-sm text-gray-600">Completadas</p>
        </div>
      </div>
    </div>

    Filter Tabs
    <div class="bg-white rounded-lg shadow-sm border border-gray-200">
      <div class="border-b border-gray-200">
        <nav class="-mb-px flex">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            @click="activeTab = tab.key"
            :class="[
              'py-2 px-4 text-sm font-medium border-b-2 transition-colors',
              activeTab === tab.key
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
            ]"
          >
            {{ tab.label }} ({{ tab.count }})
          </button>
        </nav>
      </div>

      <div class="p-4">
        <!-- Loading, Empty, and Tasks List States -->
        <template v-if="tasksStore.loading">
          <div class="text-center py-8">
            <div
              class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"
            ></div>
            <p class="mt-2 text-sm text-gray-600">Cargando tareas...</p>
          </div>
        </template>
        <template v-else-if="filteredTasks.length === 0">
          <div class="text-center py-8">
            <div class="text-gray-400 mb-4">
              <svg
                class="mx-auto h-12 w-12"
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
            <h3 class="text-lg font-medium text-gray-900 mb-2">
              {{ getEmptyMessage() }}
            </h3>
            <p class="text-gray-600">
              {{
                activeTab === "all"
                  ? "Crea tu primera tarea para comenzar"
                  : "Cambia el filtro para ver otras tareas"
              }}
            </p>
          </div>
        </template>
        <template v-else>
          <div class="space-y-3">
            <TaskItem
              v-for="task in filteredTasks"
              :key="task.id"
              :task="task"
              @edit="$emit('edit', task)"
              @delete="$emit('delete', task)"
              @toggle-status="$emit('toggleStatus', task)"
            />
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useTasksStore } from "@/stores/tasks";
import type { Task } from "@/types";
import TaskItem from "./TaskItem.vue";

const tasksStore = useTasksStore();
const activeTab = ref<"all" | "pending" | "completed">("pending");

const currentUserId = Number(localStorage.getItem("auth_token"));

const userTasks = computed(() =>
  tasksStore.tasks.filter((task: Task) => task.user === currentUserId)
);

// Tabs calculados en base a las tareas del usuario
const tabs = computed(() => [
  {
    key: "pending" as const,
    label: "Pendientes",
    count: userTasks.value.filter((t) => t.status === "pendiente").length,
  },
  {
    key: "completed" as const,
    label: "Completadas",
    count: userTasks.value.filter((t) => t.status === "completada").length,
  },
  { key: "all" as const, label: "Todas", count: userTasks.value.length },
]);

const filteredTasks = computed(() => {
  if (activeTab.value === "pending") {
    return userTasks.value.filter((t) => t.status === "pendiente");
  } else if (activeTab.value === "completed") {
    return userTasks.value.filter((t) => t.status === "completada");
  }
  return userTasks.value;
});

const getEmptyMessage = () => {
  switch (activeTab.value) {
    case "pending":
      return "No tienes tareas pendientes";
    case "completed":
      return "No tienes tareas completadas";
    default:
      return "No tienes tareas";
  }
};

defineEmits<{
  edit: [task: Task];
  delete: [task: Task];
  toggleStatus: [task: Task];
}>();
</script>
