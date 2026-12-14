<script setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();


const username = ref('');
const password = ref('');
const error = ref(null);

import { useAuthStore } from '../stores/authStore';

const authStore = useAuthStore();

async function login() {
  error.value = null;

  try {
    await authStore.login(username.value, password.value);

    const redirect = route.query.redirect;

    await router.replace(
      typeof redirect === 'string' &&
      redirect.startsWith('/') &&
      !redirect.startsWith('//')
        ? redirect
        : '/'
    );
  } catch (e) {
    error.value = e.message;
  }
}
</script>

<template>
  <h2>Logowanie</h2>

  <form @submit.prevent="login" class="col-md-4">
    <div class="mb-3">
      <label for="username" class="form-label">Login</label>
      <input
        id="username"
        v-model="username"
        class="form-control"
        autocomplete="username"
        required
      />
    </div>

    <div class="mb-3">
      <label for="password" class="form-label">Hasło</label>
      <input
        id="password"
        v-model="password"
        type="password"
        class="form-control"
        autocomplete="current-password"
        required
      />
    </div>

    <div v-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <button type="submit" class="btn btn-primary">
      Zaloguj
    </button>
  </form>
</template>