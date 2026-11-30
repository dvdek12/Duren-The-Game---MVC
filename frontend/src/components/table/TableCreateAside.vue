<script setup lang="ts">
import cardStandard from '@/assets/img/card-standard-k.svg'
</script>

<template>
  <section class="aside" aria-labelledby="mode-h">
    <RouterLink to="/" class="aside_back">
      Menu Główne
    </RouterLink>

    <div class="aside_visual aside-visual-solo">
      <img
        class="aside-card-solo"
        :src="cardStandard"
        width="150"
        height="207"
        alt=""
        aria-hidden="true"
      />
    </div>

    <div class="aside_hero">
      <span class="aside-badge">Klasyk</span>
      <h1 id="mode-h" class="aside_title">Standard</h1>
      <p class="aside_lead">
        Dureń w czystej postaci. Jedna bądź 2 talie, do 7 graczy i jedna zasada: <br> 
        Nie zostań ostatni z kartami w ręku.
      </p>
      <div class="aside-chips">
        <span class="aside-chip"><strong>1 - 2</strong> talie</span>
        <span class="aside-chip"><strong>6</strong> kart na ręce</span>
        <span class="aside-chip">do <strong>7</strong> graczy</span>
      </div>
    </div>
  </section>
</template>