<script setup lang="ts">
import HomeModeCards from '@/components/home/HomeModeCards.vue'
</script>

<template>
  <div class="home">
    <header class="home_top">
      <RouterLink to="/login" class="btn-primary home_login">Zaloguj</RouterLink>
    </header>

    <main class="home_main">
      <HomeModeCards />
    </main>

    <footer class="home_bottom">
      <RouterLink to="/table-create" class="btn-primary home_create">Stwórz stół</RouterLink>
    </footer>
  </div>
</template>