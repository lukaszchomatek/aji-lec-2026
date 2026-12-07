<script setup>
import { ref, onMounted } from 'vue'
import ElementListItem from './ElementListItem.vue'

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

function editElement(element) {
  console.log('Edycja:', element)
}

async function deleteElement(atomicNumber) {
  try {
    const response = await fetch(
      `http://localhost:3000/api/elements/${atomicNumber}`,
      { method: 'DELETE' }
    )

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    await fetchElements()
  } catch (err) {
    error.value = err.message
  }
}

onMounted(fetchElements)
</script>

<template>
  <section>
    <h2>Pierwiastki chemiczne ({{ elements.length }} pierwiastków w bazie danych)</h2>

    <button @click="fetchElements" :disabled="loading"
    class="btn btn-info">
      Odśwież
    </button>

    <p v-if="loading">Pobieranie danych...</p>

    <p v-else-if="error" class="error">
      Błąd: {{ error }}
    </p>

    <p v-else-if="elements.length === 0">
      Brak pierwiastków w bazie.
    </p>

    <table v-else class="table table-striped table-hover align-middle">
      <thead>
        <tr>
          <th>Liczba atomowa</th>
          <th>Symbol</th>
          <th>Nazwa</th>
          <th>Metal</th>
          <th>Data odkrycia</th>
          <th>Gęstość</th>
          <th>Odkrywca</th>
          <th>Akcje</th>
        </tr>
      </thead>
      <tbody>
        <ElementListItem
            v-for="element in elements"
            :key="element.atomicNumber"
            :element="element"
            @edit="editElement"
            @delete="deleteElement"
        />
      </tbody>
    </table>
  </section>
</template>