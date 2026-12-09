<script setup>
import { ref, watch } from 'vue';
import { RouterLink, useRouter } from 'vue-router';

import ElementDetails from '../components/ElementDetails.vue';
import { useElementStore } from '../stores/elementStore';
import { useAuthStore } from '../stores/authStore';

const props = defineProps({
  atomicNumber: {
    type: String,
    required: true
  }
});

const router = useRouter();
const elementStore = useElementStore();
const authStore = useAuthStore();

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

async function deleteElement() {
  if (!confirm('Czy na pewno usunąć pierwiastek?')) {
    return;
  }

  error.value = null;

  try {
    await elementStore.deleteElement(props.atomicNumber);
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

  <div v-if="authStore.isLoggedIn" class="d-flex gap-2 mt-3">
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