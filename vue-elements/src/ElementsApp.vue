<script setup>
import { ref } from 'vue';
import { RouterLink, RouterView, useRouter } from 'vue-router';

const router = useRouter();
const message = ref(null);
const error = ref(null);

async function refreshToken() {
  message.value = null;
  error.value = null;

  try {
    const response = await fetch('http://localhost:3001/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        token: localStorage.getItem('refreshToken')
      })
    });

    if (!response.ok) {
      throw new Error(`Błąd odświeżania: ${response.status}`);
    }

    const data = await response.json();
    localStorage.setItem('accessToken', data.accessToken);

    message.value = 'Token został odświeżony.';
  } catch (e) {
    error.value = e.message;
  }
}

async function logout() {
  message.value = null;
  error.value = null;

  try {
    const response = await fetch('http://localhost:3001/logout', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        token: localStorage.getItem('refreshToken')
      })
    });

    if (!response.ok) {
      throw new Error(`Błąd wylogowania: ${response.status}`);
    }

    message.value = 'Wylogowano.';
  } catch (e) {
    error.value = e.message;
  } finally {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');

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
          class="nav-link"
          :to="{ name: 'login' }"
          exact-active-class="active"
        >
          Logowanie
        </RouterLink>
      </div>

      <div class="d-flex gap-2">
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