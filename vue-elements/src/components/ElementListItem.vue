<script setup>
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
    <td>{{ element.symbol }}</td>
    <td>{{ element.name }}</td>
    <td>{{ element.isMetal ? 'Tak' : 'Nie' }}</td>
    <td>{{ element.discoveredOn }}</td>
    <td>{{ element.density }}</td>
    <td>
      <ul>
        <li v-for="discoverer in element.Discoverers" :key="discoverer.id">
          {{ discoverer.firstName }} {{ discoverer.lastName }}
        </li>
      </ul>
    </td>
    <td>
      <button class="btn btn-info" @click="emit('edit', element)">Edytuj</button>
      <button class="btn btn-danger" @click="emit('delete', element.atomicNumber)">Usuń</button>
    </td>
  </tr>
</template>

<style scoped>
.btn {
    margin: 2px;
}
</style>