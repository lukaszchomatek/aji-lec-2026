<script setup>
import { ref, watch } from 'vue';
import ElementDetails from '../components/ElementDetails.vue';
import { RouterLink, useRouter } from 'vue-router';

const router = useRouter();

const props = defineProps({
  atomicNumber: {
    type: String,
    required: true
  }
});

const element = ref(null);
const loading = ref(false);
const error = ref(null);

async function fetchElement() {
  loading.value = true;
  error.value = null;
  element.value = null;

  try {
    const response = await fetch(
      `http://localhost:3000/api/elements/${props.atomicNumber}`
    );

    if (!response.ok) {
      throw new Error(`Błąd HTTP: ${response.status}`);
    }

    const result = await response.json();
    element.value = result;
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}

async function deleteElement() {
  if (!confirm('Czy na pewno usunąć pierwiastek?')) {
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:3000/api/elements/${props.atomicNumber}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Błąd HTTP: ${response.status}`);
    }

    router.push({ name: 'home' });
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

<template v-if="!loading && element">
  <ElementDetails
    :element="element"
    mode="details"
  />

  <div class="d-flex gap-2 mt-3">
    <RouterLink
      :to="{
        name: 'element-edit',
        params: { atomicNumber }
      }"
      class="btn btn-primary"
    >
      Edytuj
    </RouterLink>

    <button
      class="btn btn-danger"
      @click="deleteElement"
    >
      Usuń
    </button>
  </div>
</template>