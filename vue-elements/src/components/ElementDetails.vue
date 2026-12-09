<script setup>
import { reactive, computed, watch } from 'vue';
import DiscovererList from './DiscovererList.vue';

const props = defineProps({
  element: {
    type: Object,
    required: true
  },
  mode: {
    type: String,
    default: 'details',
    validator: value => ['details', 'edit', 'create'].includes(value)
  }
});

const emit = defineEmits(['submit']);

const form = reactive({
  atomicNumber: null,
  symbol: '',
  name: '',
  isMetal: false,
  discoveredOn: '',
  density: null
});

const readonly = computed(() => props.mode === 'details');

watch(
  () => props.element,
  element => {
    Object.assign(form, {
      atomicNumber: element.atomicNumber ?? null,
      symbol: element.symbol ?? '',
      name: element.name ?? '',
      isMetal: element.isMetal ?? false,
      discoveredOn: element.discoveredOn ?? '',
      density: element.density ?? null
    });
  },
  { immediate: true }
);

function submit() {
  if (readonly.value) {
    return;
  }

  emit('submit', {
    ...form,
    discoveredOn: form.discoveredOn || null
  });
}
</script>

<template>
  <div class="card">
    <div class="card-header">
      <h3 v-if="mode === 'create'">Nowy pierwiastek</h3>

      <h3 v-else>
        {{ element.name }} ({{ element.symbol }})
      </h3>
    </div>

    <div class="card-body">
      <form @submit.prevent="submit">
        <div class="mb-3">
          <label for="atomicNumber" class="form-label">
            Liczba atomowa
          </label>
          <input
            id="atomicNumber"
            v-model.number="form.atomicNumber"
            type="number"
            class="form-control"
            :readonly="mode !== 'create'"
            required
          />
        </div>

        <div class="mb-3">
          <label for="symbol" class="form-label">Symbol</label>
          <input
            id="symbol"
            v-model="form.symbol"
            class="form-control"
            :readonly="readonly"
            required
          />
        </div>

        <div class="mb-3">
          <label for="name" class="form-label">Nazwa</label>
          <input
            id="name"
            v-model="form.name"
            class="form-control"
            :readonly="readonly"
            required
          />
        </div>

        <div class="mb-3 form-check">
          <input
            id="isMetal"
            v-model="form.isMetal"
            type="checkbox"
            class="form-check-input"
            :disabled="readonly"
          />
          <label for="isMetal" class="form-check-label">
            Metal
          </label>
        </div>

        <div class="mb-3">
          <label for="discoveredOn" class="form-label">
            Data odkrycia
          </label>
          <input
            id="discoveredOn"
            v-model="form.discoveredOn"
            type="date"
            class="form-control"
            :readonly="readonly"
          />
        </div>

        <div class="mb-3">
          <label for="density" class="form-label">
            Gęstość [g/cm³]
          </label>
          <input
            id="density"
            v-model.number="form.density"
            type="number"
            step="any"
            class="form-control"
            :readonly="readonly"
            required
          />
        </div>

        <button
          v-if="!readonly"
          type="submit"
          class="btn btn-primary"
        >
          {{ mode === 'create' ? 'Dodaj' : 'Zapisz zmiany' }}
        </button>
      </form>

      <div v-if="mode !== 'create'" class="mt-4">
        <DiscovererList :discoverers="element.Discoverers" />
      </div>
    </div>
  </div>
</template>