<script setup lang="ts">
import cardAce from '@/assets/img/card-mayhem-a.svg'
import cardKing from '@/assets/img/card-standard-k.svg'
import cardQueen from '@/assets/img/card-western-q.svg'
</script>

<template>
  <div class="aside__cards" aria-hidden="true">
    <img class="aside__card aside__card--ace" :src="cardAce" alt="" width="150" height="210" />
    <img class="aside__card aside__card--king" :src="cardKing" alt="" width="150" height="210" />
    <img class="aside__card aside__card--queen" :src="cardQueen" alt="" width="150" height="210" />
  </div>
</template>