<script setup lang="ts">

import {onMounted, ref} from 'vue'
import { getHealth, type HealthResponse } from '@/api/health';

const health = ref<HealthResponse | null>(null)
const error = ref<string | null>(null)

onMounted(async () => {
    try {
    health.value = await getHealth()
  } catch (e) {
    error.value = (e as Error).message
  }
})

</script>

<template>
  <main>
    <h1>Dureń</h1>
    <p v-if="error">Backend nie odpowiada: {{ error }}</p>
    <p v-else-if="!health">Sprawdzam połączenie…</p>
    <ul v-else>
      <li>API: {{ health.status }}</li>
      <li>Baza danych: {{ health.database ? 'połączona' : 'brak połączenia' }}</li>
    </ul>
  </main>
</template>