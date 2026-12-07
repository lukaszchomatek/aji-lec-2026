<script setup>
import { ref, onMounted } from 'vue'

const elements = ref([])
const loading = ref(false)
const error = ref(null)

async function fetchElements() {
  loading.value = true
  error.value = null

  try {
    const response = await fetch('http://localhost:3000/api/elements')

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const result = await response.json()
    elements.value = result.data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

onMounted(fetchElements)
</script>

<template>
  <section>
    <h2>Pierwiastki chemiczne ({{ elements.length }} pierwiastków w bazie danych)</h2>

    <button @click="fetchElements" :disabled="loading">
      Odśwież
    </button>

    <p v-if="loading">Pobieranie danych...</p>

    <p v-else-if="error" class="error">
      Błąd: {{ error }}
    </p>

    <p v-else-if="elements.length === 0">
      Brak pierwiastków w bazie.
    </p>

    <table v-else>
      <thead>
        <tr>
          <th>Liczba atomowa</th>
          <th>Symbol</th>
          <th>Nazwa</th>
          <th>Metal</th>
          <th>Data odkrycia</th>
          <th>Gęstość</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="element in elements" :key="element.atomicNumber">
          <td>{{ element.atomicNumber }}</td>
          <td>{{ element.symbol }}</td>
          <td>{{ element.name }}</td>
          <td>{{ element.isMetal ? 'Tak' : 'Nie' }}</td>
          <td>{{ element.discoveredOn }}</td>
          <td>{{ element.density }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

th,
td {
  padding: 0.5rem;
  border: 1px solid #888;
  text-align: left;
}

th {
  font-weight: bold;
}

button {
  padding: 0.5rem 1rem;
  cursor: pointer;
}

.error {
  color: red;
}
</style>