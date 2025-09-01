<template>
  <div class="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-bold text-center text-gray-900 mb-6">
      Iniciar Sesión
    </h2>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <BaseInput
        id="login-email"
        v-model="form.email"
        type="email"
        label="Correo electrónico"
        placeholder="tu@email.com"
        required
        :error="errors.email"
      />

      <BaseInput
        id="login-password"
        v-model="form.password"
        type="password"
        label="Contraseña"
        placeholder="••••••••"
        required
        :error="errors.password"
      />

      <div
        v-if="authStore.error"
        class="p-3 bg-red-50 border border-red-200 rounded-md"
      >
        <p class="text-sm text-red-600">{{ authStore.error }}</p>
      </div>

      <BaseButton type="submit" :loading="authStore.loading" full-width>
        Iniciar Sesión
      </BaseButton>
    </form>

    <div class="mt-6 text-center">
      <p class="text-sm text-gray-600">
        ¿No tienes cuenta?
        <router-link
          to="/register"
          class="font-medium text-blue-600 hover:text-blue-500"
        >
          Regístrate aquí
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import BaseInput from "@/components/ui/BaseInput.vue";
import BaseButton from "@/components/ui/BaseButton.vue";

const router = useRouter();
const authStore = useAuthStore();

const form = reactive({
  email: "",
  password: "",
});

const errors = ref<Record<string, string>>({});

const validateForm = () => {
  errors.value = {};

  if (!form.email) {
    errors.value.email = "El correo electrónico es requerido";
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    errors.value.email = "El correo electrónico no es válido";
  }

  if (!form.password) {
    errors.value.password = "La contraseña es requerida";
  } else if (form.password.length < 6) {
    errors.value.password = "La contraseña debe tener al menos 6 caracteres";
  }

  return Object.keys(errors.value).length === 0;
};

const handleSubmit = async () => {
  if (!validateForm()) return;

  const result = await authStore.login({
    email: form.email,
    password: form.password,
  });

  if (result.success === true) {
    router.push("/dashboard");
  }
};
</script>
