<script setup>
import ElementList from './components/ElementList.vue'
</script>

<template>
  <header>
    <h1>Encyklopedia pierwiastków</h1>
  </header>

  <main>
    <ElementList />
  </main>
</template>

<style scoped>
header {
  margin-bottom: 2rem;
}

main {
  padding: 1rem;
}
</style>