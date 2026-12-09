<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <header>
    <nav class="navbar navbar-dark bg-dark navbar-expand">
    <div class="container-fluid">
      <RouterLink class="navbar-brand" to="/">
        Encyklopedia pierwiastków
      </RouterLink>

      <div class="navbar-nav">
        <RouterLink
          class="nav-link"
          :to="{ name: 'home' }"
          exact-active-class="active"
        >
          Pierwiastki
        </RouterLink>

        <RouterLink
          class="nav-link"
          :to="{ name: 'login' }"
          exact-active-class="active"
        >
          Logowanie
        </RouterLink>
      </div>
    </div>
  </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>