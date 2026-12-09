<script setup>
import { ref, onMounted } from 'vue';
import { storeToRefs } from 'pinia';

import ElementListItem from './ElementListItem.vue';
import ElementFilter from './ElementFilter.vue';
import { useElementStore } from '../stores/elementStore';

const elementStore = useElementStore();

const { filteredElements, filters, elementCount } =
  storeToRefs(elementStore);

const loading = ref(false);
const error = ref(null);

async function fetchElements(force = false) {
  loading.value = true;
  error.value = null;

  try {
    await elementStore.fetchElements(force);
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}

onMounted(() => fetchElements());
</script>

<template>
  <div>
    <h2>Pierwiastki chemiczne ({{ elements.length }} pierwiastków w bazie danych)</h2>

    <button
      class="btn btn-outline-secondary"
      :disabled="loading"
      @click="fetchElements(true)"
    >
      Odśwież listę
    </button>
  </div>

  <ElementFilter
    v-model:search="filters.search"
    v-model:metal="filters.metal"
  />

  <div v-if="error" class="alert alert-danger mt-3">
    {{ error }}
  </div>

  <div v-if="loading" class="spinner-border" role="status">
    <span class="visually-hidden">Ładowanie...</span>
  </div>

  <div v-else>
  <table class="table table-striped table-hover align-middle">
    <thead>
        <tr>
        <th>Liczba atomowa</th>
        <th>Nazwa (symbol)</th>
        <th>Akcje</th>
        </tr>
    </thead>
    <tbody>
        <ElementListItem
            v-for="element in filteredElements"
            :key="element.atomicNumber"
            :element="element"
        />
    </tbody>
    </table>
    </div>
</template>