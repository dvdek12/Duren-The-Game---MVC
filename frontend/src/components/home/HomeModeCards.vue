<script setup lang="ts">
import cardMayhem from '@/assets/img/card-mayhem-a.svg'
import cardStandard from '@/assets/img/card-standard-k.svg'
import cardWestern from '@/assets/img/card-western-q.svg'
</script>

<template>
  <div class="home_modes" role="list" aria-label="Tryby gry">
    <button type="button" class="mode-card mode-card-mayhem" role="listitem">
      <img class="mode-card_art" :src="cardMayhem" alt="" width="150" height="210" />
      <span class="mode-card_title mode-card_title-mayhem">Mayhem</span>
    </button>

    <button type="button" class="mode-card mode-card-standard" role="listitem">
      <img class="mode-card_art" :src="cardStandard" alt="" width="150" height="210" />
      <span class="mode-card_title">Standard</span>
    </button>

    <button type="button" class="mode-card mode-card-bullet" role="listitem">
      <img class="mode-card_art" :src="cardWestern" alt="" width="150" height="210" />
      <span class="mode-card_title mode-card_title-bullet">Bullet</span>
    </button>
  </div>
</template>