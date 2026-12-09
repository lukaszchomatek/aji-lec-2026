<script setup>
defineProps({
  discoverers: {
    type: Array,
    default: () => []
  }
});
</script>

<template>
  <h5>Odkrywcy</h5>

  <p v-if="discoverers.length === 0" class="text-muted">
    Brak informacji o odkrywcach.
  </p>

  <ul v-else class="list-group">
    <li
      v-for="discoverer in discoverers"
      :key="discoverer.id"
      class="list-group-item"
    >
      {{ discoverer.firstName }} {{ discoverer.lastName }}
    </li>
  </ul>
</template>