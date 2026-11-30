<script setup lang="ts">
import HomeModeCards from '@/components/home/HomeModeCards.vue'
</script>

<template>
  <div class="home">
    <header class="home__top">
      <RouterLink to="/login" class="btn-primary home__login">Zaloguj</RouterLink>
    </header>

    <main class="home__main">
      <HomeModeCards />
    </main>

    <footer class="home__bottom">
      <RouterLink to="/tableCreate" class="btn-primary home__login">Stwórz stół</RouterLink>
    </footer>
  </div>
</template>