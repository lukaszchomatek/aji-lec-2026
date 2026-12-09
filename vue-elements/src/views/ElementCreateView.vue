<script setup>
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import ElementDetails from '../components/ElementDetails.vue';

const router = useRouter();
const error = ref(null);

const element = {
  atomicNumber: null,
  symbol: '',
  name: '',
  isMetal: false,
  discoveredOn: null,
  density: null
};

async function createElement(data) {
  error.value = null;

  try {
    const response = await fetch(
      'http://localhost:3000/api/elements',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`
        },
        body: JSON.stringify(data)
      }
    );

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Błąd HTTP ${response.status}: ${body}`);
    }

    router.push({
      name: 'element-details',
      params: { atomicNumber: data.atomicNumber }
    });
  } catch (e) {
    error.value = e.message;
  }
}
</script>

<template>
  <RouterLink
    :to="{ name: 'home' }"
    class="btn btn-outline-secondary mb-3"
  >
    Powrót do listy
  </RouterLink>

  <div v-if="error" class="alert alert-danger">
    {{ error }}
  </div>

  <ElementDetails
    :element="element"
    mode="create"
    @submit="createElement"
  />
</template>