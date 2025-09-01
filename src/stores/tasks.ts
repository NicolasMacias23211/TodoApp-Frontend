import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { apiService } from "@/services/api";
import type { Task, CreateTaskRequest, UpdateTaskRequest } from "@/types";

export const useTasksStore = defineStore("tasks", () => {
  const tasks = ref<Task[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const currentUserId = computed(() =>
    Number(localStorage.getItem("auth_token"))
  );

  const userTasks = computed(() =>
    tasks.value.filter((task) => task.user === currentUserId.value)
  );

  const completedTasks = computed(() =>
    userTasks.value.filter((task) => task.status === "completada")
  );

  const pendingTasks = computed(() =>
    userTasks.value.filter((task) => task.status === "pendiente")
  );

  const tasksCount = computed(() => ({
    total: userTasks.value.length,
    completed: completedTasks.value.length,
    pending: pendingTasks.value.length,
  }));

  const fetchTasks = async () => {
    try {
      loading.value = true;
      error.value = null;
      tasks.value = [];
      const tasksData = await apiService.getTasks();
      tasks.value = tasksData;
    } catch (err: any) {
      error.value = err.response?.data?.message || "Error al cargar las tareas";
    } finally {
      loading.value = false;
    }
  };

  const createTask = async (taskData: CreateTaskRequest) => {
    try {
      loading.value = true;
      error.value = null;

      const newTask = await apiService.createTask({
        ...taskData,
        status: taskData.status ?? "pendiente",
      });

      tasks.value.unshift(newTask);

      return { success: true, task: newTask };
    } catch (err: any) {
      error.value = err.response?.data?.message || "Error al crear la tarea";
      return { success: false, error: error.value };
    } finally {
      loading.value = false;
    }
  };

  const updateTask = async (id: number, taskData: UpdateTaskRequest) => {
    try {
      loading.value = true;
      error.value = null;

      const updatedTask = await apiService.updateTask(id, taskData);
      const index = tasks.value.findIndex((task) => task.id === id);

      if (index !== -1) {
        tasks.value[index] = updatedTask;
      }

      return { success: true, task: updatedTask };
    } catch (err: any) {
      error.value =
        err.response?.data?.message || "Error al actualizar la tarea";
      return { success: false, error: error.value };
    } finally {
      loading.value = false;
    }
  };

  const deleteTask = async (id: number) => {
    try {
      loading.value = true;
      error.value = null;

      await apiService.deleteTask(id);
      tasks.value = tasks.value.filter((task) => task.id !== id);

      return { success: true };
    } catch (err: any) {
      error.value = err.response?.data?.message || "Error al eliminar la tarea";
      return { success: false, error: error.value };
    } finally {
      loading.value = false;
    }
  };

  const toggleTaskStatus = async (id: number) => {
    const task = tasks.value.find((t) => t.id === id);
    if (!task) return { success: false, error: "Tarea no encontrada" };

    task.status = task.status === "pendiente" ? "completada" : "pendiente";

    const updatePayload: UpdateTaskRequest = {
      user: task.user,
      title: task.title,
      description: task.description,
      status: task.status,
    };

    return await updateTask(id, updatePayload);
  };

  const clearTasks = () => {
    tasks.value = [];
    error.value = null;
  };

  return {
    tasks: computed(() => tasks.value),
    userTasks,
    completedTasks,
    pendingTasks,
    tasksCount,
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    clearTasks,
  };
});
