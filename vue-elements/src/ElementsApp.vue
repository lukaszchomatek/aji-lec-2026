<script setup>
import { ref, watch } from 'vue';
import { RouterLink, RouterView, useRouter, useRoute } from 'vue-router';
import { useAuthStore } from './stores/authStore';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

watch(
  () => authStore.isLoggedIn,
  async isLoggedIn => {
    if (!isLoggedIn && route.meta.requiresAuth) {
      await router.replace({
        name: 'login',
        query: {
          redirect: route.fullPath
        }
      });
    }
  }
);

const message = ref(null);
const error = ref(null);

async function refreshToken() {
  message.value = null;
  error.value = null;

  try {
    await authStore.refresh();
    message.value = 'Token został odświeżony.';
  } catch (e) {
    error.value = e.message;
  }
}

async function logout() {
  message.value = null;
  error.value = null;

  try {
    await authStore.logout();
    message.value = 'Wylogowano.';
  } catch (e) {
    error.value = e.message;
  } finally {
    await router.push({ name: 'home' });
  }
}
</script>

<template>
  <nav class="navbar navbar-dark bg-dark navbar-expand">
    <div class="container-fluid">
      <RouterLink class="navbar-brand" to="/">
        Encyklopedia pierwiastków
      </RouterLink>

      <div class="navbar-nav me-auto">
        <RouterLink
          class="nav-link"
          :to="{ name: 'home' }"
          exact-active-class="active"
        >
          Pierwiastki
        </RouterLink>

        <RouterLink
          v-if="!authStore.isLoggedIn"
          class="nav-link"
          :to="{ name: 'login' }"
        >
          Logowanie
        </RouterLink>
      </div>

      <div v-if="authStore.isLoggedIn" class="d-flex gap-2">
        <button
          class="btn btn-outline-light"
          @click="refreshToken"
        >
          Odśwież token
        </button>

        <button
          class="btn btn-outline-danger"
          @click="logout"
        >
          Wyloguj
        </button>
      </div>
    </div>
  </nav>

  <main class="container mt-4">
    <div v-if="message" class="alert alert-success">
      {{ message }}
    </div>

    <div v-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <RouterView />
  </main>
</template>