<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-lg font-medium text-gray-900 mb-4">
      {{ isEditing ? "Editar Tarea" : "Nueva Tarea" }}
    </h3>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <BaseInput
        id="title"
        v-model="form.title"
        label="Título"
        placeholder="Título de la tarea"
        required
        :error="errors.title"
      />

      <BaseTextarea
        id="description"
        v-model="form.description"
        label="Descripción"
        placeholder="Describe tu tarea..."
        :rows="4"
        :error="errors.description"
      />

      <div class="flex justify-end space-x-3">
        <BaseButton type="button" variant="secondary" @click="$emit('cancel')">
          Cancelar
        </BaseButton>

        <BaseButton type="submit" :loading="loading">
          {{ isEditing ? "Actualizar" : "Crear" }} Tarea
        </BaseButton>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import type { Task, CreateTaskRequest } from "@/types";
import BaseInput from "@/components/ui/BaseInput.vue";
import BaseTextarea from "@/components/ui/BaseTextarea.vue";
import BaseButton from "@/components/ui/BaseButton.vue";

interface Props {
  task?: Task;
  loading?: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  submit: [data: CreateTaskRequest];
  cancel: [];
}>();

const isEditing = ref(!!props.task);

const form = reactive({
  title: "",
  description: "",
  user: null,
});

const errors = ref<Record<string, string>>({});

watch(
  () => props.task,
  (newTask) => {
    if (newTask) {
      form.title = newTask.title;
      form.description = newTask.description;
      isEditing.value = true;
    } else {
      form.title = "";
      form.description = "";
      isEditing.value = false;
    }
  },
  { immediate: true }
);

const validateForm = () => {
  errors.value = {};

  if (!form.title.trim()) {
    errors.value.title = "El título es requerido";
  } else if (form.title.trim().length < 3) {
    errors.value.title = "El título debe tener al menos 3 caracteres";
  }

  return Object.keys(errors.value).length === 0;
};

const handleSubmit = () => {
  if (!validateForm()) return;

  emit("submit", {
    title: form.title.trim(),
    description: form.description.trim(),
    user: form.user,
  });
};
</script>
