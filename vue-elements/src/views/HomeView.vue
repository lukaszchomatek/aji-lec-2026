<script setup>
import { RouterLink } from 'vue-router';

import ElementList from '../components/ElementList.vue';
import { useAuthStore } from '../stores/authStore';

const authStore = useAuthStore();
</script>

<template>
  <div class="d-flex justify-content-between align-items-center mb-3">
    <h2>Lista pierwiastków</h2>

    <RouterLink
      v-if="authStore.isLoggedIn"
      :to="{ name: 'element-create' }"
      class="btn btn-success"
    >
      Dodaj pierwiastek
    </RouterLink>
  </div>

  <ElementList />
</template>