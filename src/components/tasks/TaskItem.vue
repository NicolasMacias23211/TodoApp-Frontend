<template>
  <div
    class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
  >
    <div class="flex items-start justify-between">
      <div class="flex items-start space-x-3 flex-1">
        <button
          @click="toggleStatus"
          :disabled="loading"
          class="mt-1 flex-shrink-0 focus:outline-none"
        >
          <div
            :class="[
              'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors',
              task.status === 'completada'
                ? 'bg-green-500 border-green-500 text-white'
                : 'border-gray-300 hover:border-green-400',
            ]"
          >
            <svg
              v-if="task.status === 'completada'"
              class="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
        </button>

        <div class="flex-1 min-w-0">
          <h3
            :class="[
              'text-sm font-medium',
              task.completed ? 'text-gray-500 line-through' : 'text-gray-900',
            ]"
          >
            {{ task.title }}
          </h3>

          <p
            v-if="task.description"
            :class="[
              'mt-1 text-sm',
              task.completed ? 'text-gray-400 line-through' : 'text-gray-600',
            ]"
          >
            {{ task.description }}
          </p>

          <div class="mt-2 flex items-center text-xs text-gray-500 space-x-4">
            <span>Creada: {{ formatDate(task.created_at) }}</span>
            <span v-if="task.updated_at !== task.created_at">
              Actualizada: {{ formatDate(task.updated_at) }}
            </span>
          </div>
        </div>
      </div>

      <div class="flex items-center space-x-2 ml-4">
        <BaseButton
          variant="ghost"
          size="sm"
          @click="$emit('edit', task)"
          :disabled="loading"
        >
          Editar
        </BaseButton>

        <BaseButton
          variant="danger"
          size="sm"
          @click="$emit('delete', task)"
          :disabled="loading"
        >
          Eliminar
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { Task } from "@/types";
import BaseButton from "@/components/ui/BaseButton.vue";
import { defineProps, defineEmits } from "vue";

interface Props {
  task: Task;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  edit: [task: Task];
  delete: [task: Task];
  toggleStatus: [task: Task];
}>();

const loading = ref(false);

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const toggleStatus = async () => {
  loading.value = true;
  emit("toggleStatus", props.task);
  // El loading se manejará desde el componente padre
  setTimeout(() => {
    loading.value = false;
  }, 1000);
};
</script>
