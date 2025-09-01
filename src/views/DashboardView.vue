<template>
  <div class="min-h-screen bg-gray-50">
    <AppHeader />

    <main class="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div class="space-y-6">
        <!-- Page Header -->
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Mis Tareas</h2>
            <p class="text-gray-600">Gestiona tus tareas pendientes</p>
          </div>

          <BaseButton @click="showTaskForm = true"> Nueva Tarea </BaseButton>
        </div>

        <!-- Task Form -->
        <div v-if="showTaskForm" class="mb-6">
          <TaskForm
            :task="editingTask"
            :loading="tasksStore.loading"
            @submit="handleTaskSubmit"
            @cancel="cancelTaskForm"
          />
        </div>

        <!-- Error Message -->
        <div
          v-if="tasksStore.error"
          class="p-4 bg-red-50 border border-red-200 rounded-md"
        >
          <p class="text-sm text-red-600">{{ tasksStore.error }}</p>
        </div>

        <!-- Tasks List -->
        <TaskList
          @edit="handleEditTask"
          @delete="handleDeleteTask"
          @toggle-status="handleToggleStatus"
        />
      </div>
    </main>

    <!-- Delete Confirmation Modal -->
    <div
      v-if="taskToDelete"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <h3 class="text-lg font-medium text-gray-900 mb-4">
          Confirmar eliminación
        </h3>
        <p class="text-gray-600 mb-6">
          ¿Estás seguro de que quieres eliminar la tarea "{{
            taskToDelete.title
          }}"? Esta acción no se puede deshacer.
        </p>

        <div class="flex justify-end space-x-3">
          <BaseButton variant="secondary" @click="taskToDelete = null">
            Cancelar
          </BaseButton>

          <BaseButton
            variant="danger"
            :loading="tasksStore.loading"
            @click="confirmDelete"
          >
            Eliminar
          </BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useTasksStore } from "@/stores/tasks";
import type { Task, CreateTaskRequest } from "@/types";
import AppHeader from "@/components/layout/AppHeader.vue";
import TaskForm from "@/components/tasks/TaskForm.vue";
import TaskList from "@/components/tasks/TaskList.vue";
import BaseButton from "@/components/ui/BaseButton.vue";

const tasksStore = useTasksStore();

const showTaskForm = ref(false);
const editingTask = ref<Task | undefined>(undefined);
const taskToDelete = ref<Task | null>(null);

onMounted(() => {
  tasksStore.fetchTasks();
});

const handleTaskSubmit = async (taskData: CreateTaskRequest) => {
  let result;

  if (editingTask.value) {
    taskData.user = localStorage.getItem("auth_token");
    result = await tasksStore.updateTask(editingTask.value.id, taskData);
  } else {
    taskData.status = "pendiente";
    taskData.user = localStorage.getItem("auth_token");
    result = await tasksStore.createTask(taskData);
  }

  if (result.success) {
    cancelTaskForm();
  }
};

const handleEditTask = (task: Task) => {
  editingTask.value = task;
  showTaskForm.value = true;
};

const handleDeleteTask = (task: Task) => {
  taskToDelete.value = task;
};

const handleToggleStatus = async (task: Task) => {
  await tasksStore.toggleTaskStatus(task.id);
};

const cancelTaskForm = () => {
  showTaskForm.value = false;
  editingTask.value = undefined;
};

const confirmDelete = async () => {
  if (!taskToDelete.value) return;

  const result = await tasksStore.deleteTask(taskToDelete.value.id);

  if (result.success) {
    taskToDelete.value = null;
  }
};
</script>
