<script setup>
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';

import ElementDetails from '../components/ElementDetails.vue';
import { useElementStore } from '../stores/elementStore';

const router = useRouter();
const elementStore = useElementStore();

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
    await elementStore.createElement(data);

    await router.push({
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