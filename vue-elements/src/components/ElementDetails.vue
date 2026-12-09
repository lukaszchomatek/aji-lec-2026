<script setup>
import DiscovererList from './DiscovererList.vue';

defineProps({
  element: {
    type: Object,
    required: true
  }
});


</script>

<template>
    <h1>Element details</h1>
  <div class="card">
    <div class="card-header">
      <h3>{{ element.name }} ({{ element.symbol }})</h3>
    </div>

    <div class="card-body">
      <dl class="row">
        <dt class="col-sm-4">Liczba atomowa</dt>
        <dd class="col-sm-8">{{ element.atomicNumber }}</dd>

        <dt class="col-sm-4">Symbol</dt>
        <dd class="col-sm-8">{{ element.symbol }}</dd>

        <dt class="col-sm-4">Metal</dt>
        <dd class="col-sm-8">
          {{ element.isMetal ? 'Tak' : 'Nie' }}
        </dd>

        <dt class="col-sm-4">Gęstość</dt>
        <dd class="col-sm-8">{{ element.density }} g/cm³</dd>

        <dt class="col-sm-4">Data odkrycia</dt>
        <dd class="col-sm-8">
          {{ element.discoveredOn ?? 'Nieznana' }}
        </dd>
      </dl>

      <DiscovererList :discoverers="element.Discoverers" />
    </div>
  </div>
</template>