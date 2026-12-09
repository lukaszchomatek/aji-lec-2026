<script setup>
const search = defineModel('search', {
  type: String,
  default: ''
});

const metal = defineModel('metal', {
  type: String,
  default: 'all'
});
</script>

<template>
  <div class="row g-2">
    <div class="col-md-8">
      <input
        v-model="search"
        class="form-control"
        placeholder="Szukaj według nazwy lub symbolu"
      />
    </div>

    <div class="col-md-4">
      <select v-model="metal" class="form-select">
        <option value="all">Wszystkie</option>
        <option value="metal">Metale</option>
        <option value="nonMetal">Niemetale</option>
      </select>
    </div>
  </div>
</template>