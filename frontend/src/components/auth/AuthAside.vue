<script setup lang="ts">
import AuthHeroCards from '@/components/auth/AuthHeroCards.vue'
</script>

<template>
  <section class="aside" aria-label="Dureń">
    <RouterLink to="/" class="aside_back">Menu Główne</RouterLink>

    <span class="aside_brand">Dureń</span>

    <div class="aside_visual">
      <AuthHeroCards />
    </div>

    <div class="aside_hero">
      <h2 class="aside_title">Dureń to nie tylko gra <br> To styl bycia</h2>
      <p class="aside_lead">
        Klasyczny dureń, ognisty Mayhem i szybki pojedynek Bullet. Tylko ty stoisz na straży swojego intelektu.
      </p>
    </div>
  </section>
</template>