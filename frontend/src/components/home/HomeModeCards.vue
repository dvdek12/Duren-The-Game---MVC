<script setup lang="ts">
import cardMayhem from '@/assets/img/card-mayhem-a.svg'
import cardStandard from '@/assets/img/card-standard-k.svg'
import cardWestern from '@/assets/img/card-western-q.svg'
</script>

<template>
  <div class="home__modes" role="list" aria-label="Tryby gry">
    <button type="button" class="mode-card mode-card--mayhem" role="listitem">
      <img class="mode-card__art" :src="cardMayhem" alt="" width="150" height="210" />
      <span class="mode-card__title mode-card__title--mayhem">Mayhem</span>
    </button>

    <button type="button" class="mode-card mode-card--standard" role="listitem">
      <img class="mode-card__art" :src="cardStandard" alt="" width="150" height="210" />
      <span class="mode-card__title">Standard</span>
    </button>

    <button type="button" class="mode-card mode-card--bullet" role="listitem">
      <img class="mode-card__art" :src="cardWestern" alt="" width="150" height="210" />
      <span class="mode-card__title mode-card__title--bullet">Bullet</span>
    </button>
  </div>
</template>