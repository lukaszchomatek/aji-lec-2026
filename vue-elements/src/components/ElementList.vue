<script setup>
import { ref, onMounted, computed } from 'vue'
import ElementListItem from './ElementListItem.vue'
import ElementFilter from './ElementFilter.vue'

const elements = ref([])
const loading = ref(false)
const error = ref(null)
const search = ref('')
const metal = ref('all')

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

const filteredElements = computed(() => {
  const query = search.value.trim().toLowerCase()

  return elements.value.filter(element => {
    const matchesSearch =
      element.name.toLowerCase().includes(query) ||
      element.symbol.toLowerCase().includes(query)

    const matchesMetal =
      metal.value === 'all' ||
      (metal.value === 'metal' && element.isMetal) ||
      (metal.value === 'nonmetal' && !element.isMetal)

    return matchesSearch && matchesMetal
  })
})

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

    <div v-else>
        <ElementFilter
            v-model:search="search"
            v-model:metal="metal"
        />
        <table class="table table-striped table-hover align-middle">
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
                v-for="element in filteredElements"
                :key="element.atomicNumber"
                :element="element"
                @edit="editElement"
                @delete="deleteElement"
            />
        </tbody>
        </table>
    </div>
    
  </section>
</template>