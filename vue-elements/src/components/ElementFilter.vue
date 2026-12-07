<script setup>
const search = defineModel('search', { type: String })
const metal = defineModel('metal', { type: String })
</script>

<template>
  <div class="row g-3 mb-3">
    <div class="col-md-8">
      <label class="form-label">Nazwa lub symbol</label>
      <input
        v-model="search"
        type="text"
        class="form-control"
        placeholder="Szukaj pierwiastka..."
      />
    </div>

    <div class="col-md-4">
      <label class="form-label">Rodzaj pierwiastka</label>
      <select v-model="metal" class="form-select">
        <option value="all">Wszystkie</option>
        <option value="metal">Metale</option>
        <option value="nonmetal">Niemetale</option>
      </select>
    </div>
  </div>
</template>