<script setup>
import { ref, watch } from 'vue';
import { RouterLink, useRouter } from 'vue-router';

import ElementDetails from '../components/ElementDetails.vue';
import { useElementStore } from '../stores/elementStore';

const props = defineProps({
  atomicNumber: {
    type: String,
    required: true
  }
});

const router = useRouter();
const elementStore = useElementStore();

const element = ref(null);
const loading = ref(false);
const error = ref(null);

async function fetchElement() {
  loading.value = true;
  error.value = null;
  element.value = null;

  try {
    element.value = await elementStore.fetchElement(
      props.atomicNumber
    );
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}

async function updateElement(data) {
  error.value = null;

  try {
    await elementStore.updateElement(props.atomicNumber, data);

    await router.push({
      name: 'element-details',
      params: { atomicNumber: props.atomicNumber }
    });
  } catch (e) {
    error.value = e.message;
  }
}

watch(
  () => props.atomicNumber,
  fetchElement,
  { immediate: true }
);
</script>

<template>
  <RouterLink
    :to="{
      name: 'element-details',
      params: { atomicNumber }
    }"
    class="btn btn-outline-secondary mb-3"
  >
    Anuluj edycję
  </RouterLink>

  <div v-if="error" class="alert alert-danger">
    {{ error }}
  </div>

  <div v-if="loading" class="spinner-border" role="status">
    <span class="visually-hidden">Ładowanie...</span>
  </div>

  <ElementDetails
    v-if="!loading && element"
    :element="element"
    mode="edit"
    @submit="updateElement"
  />
</template>