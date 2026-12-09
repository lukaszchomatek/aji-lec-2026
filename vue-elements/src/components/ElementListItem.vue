<script setup>

import { RouterLink } from 'vue-router';

defineProps({
  element: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete'])
</script>

<template>
  <tr :class="{'table-warning': element.isMetal }">
    <td>{{ element.atomicNumber }}</td>
    <td>{{ element.symbol }} ({{ element.name }})</td>
    <td>
      <RouterLink
        :to="{
          name: 'element-details',
          params: { atomicNumber: element.atomicNumber }
        }"
        class="btn btn-primary">
        Szczegóły
      </RouterLink>
    </td>
  </tr>
</template>

<style scoped>
.btn {
    margin: 2px;
}
</style>