<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const username = ref('');
const password = ref('');
const error = ref(null);

async function login() {
  error.value = null;

  try {
    const response = await fetch('http://localhost:3001/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: username.value,
        password: password.value
      })
    });

    if (!response.ok) {
      throw new Error(`Błąd logowania: ${response.status}`);
    }

    const data = await response.json();

    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);

    router.push({ name: 'home' });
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