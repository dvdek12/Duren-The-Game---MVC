<script setup lang="ts">
import { computed, reactive } from 'vue'

const CLOTH_COL = [
  ['Green', '#17392f'],
  ['Navy', '#1d2e4a'],
  ['Crimson', '#4a1f24'],
  ['Graphite', '#2b2b2b'],
] as const

const state = reactive({
  deck: 1 as 1 | 2,
  players: 4,
  time: 45 as  30 | 45 | 60,
  cloth_col: 0,
  priv: false,
  bots: true,
})

const summary = computed(() => {
  const deckLabel = state.deck === 1 ? '1 talia' : '2 talie'
  return `Standard · ${deckLabel} · ${state.players} graczy · ${state.time} s na ruch`
})

function onSubmit(event: Event) {
  event.preventDefault()
}
</script>

<template>
  <form class="form form-table-create" aria-labelledby="cfg-h" @submit="onSubmit">
    <header class="form_header">
      <h1 id="cfg-h">Ustaw swój stół</h1>
      <p>Wybierz zasady stołu przed rozgrywką.</p>
    </header>

    <div class="form_field" role="group" aria-label="Talia">
      <span>Ilość talii</span>
      <div class="field-segment">
        <button
          type="button"
          class="field-segment-btn"
          :class="{ 'field-segment-btn-on': state.deck === 1 }"
          @click="state.deck = 1"
        >
          1
        </button>
        <button
          type="button"
          class="field-segment-btn"
          :class="{ 'field-segment-btn-on': state.deck === 2 }"
          @click="state.deck = 2"
        >
          2
        </button>
      </div>
    </div>

    <div class="form_field" role="group" aria-label="Ilość graczy">
      <span>Ilość graczy</span>
      <div class="field-segment">
        <button
          v-for="n in 6"
          :key="n"
          type="button"
          class="field-segment-btn"
          :class="{ 'field-segment-btn-on': state.players === n + 1 }"
          @click="state.players = n + 1"
        >
          {{ n + 1 }}
        </button>
      </div>
    </div>

    <div class="form_field" role="group" aria-label="Czas na ruch">
      <span>Czas na ruch</span>
      <div class="field-segment">
        <button
          v-for="t in [30, 45, 60] as const"
          :key="t"
          type="button"
          class="field-segment-btn"
          :class="{ 'field-segment-btn-on': state.time === t }"
          @click="state.time = t"
        >
          {{ t }} s
        </button>
      </div>
    </div>

    <div class="form_field" role="group" aria-label="Sukno">
      <span>Sukno</span>
      <span class="form_hint">Kolor stołu</span>
      <div class="cloth-col">
        <button
          v-for="([label, hex], index) in CLOTH_COL"
          :key="label"
          type="button"
          class="cloth-col-swatch"
          :class="{ 'cloth-col-swatch-on': state.cloth_col === index }"
          :style="{ backgroundColor: hex }"
          :title="label"
          :aria-label="label"
          :aria-pressed="state.cloth_col === index"
          @click="state.cloth_col = index"
        />
      </div>
    </div>

    <div class="setup-toggles">
      <button
        type="button"
        class="setup-toggle"
        :aria-pressed="state.priv"
        @click="state.priv = !state.priv"
      >
        <span class="setup-switch-track" :class="{ 'setup-switch-track-on': state.priv }">
          <span class="setup-switch-knob" />
        </span>
        Stół prywatny (na kod)
      </button>
      <button
        type="button"
        class="setup-toggle"
        :aria-pressed="state.bots"
        @click="state.bots = !state.bots"
      >
        <span class="setup-switch-track" :class="{ 'setup-switch-track-on': state.bots }">
          <span class="setup-switch-knob" />
        </span>
        Wolne miejsca uzupełnij botami
      </button>
    </div>

    <p class="setup-summary">{{ summary }}</p>

    <button type="submit" class="btn-start-game">
      Rozpocznij grę
    </button>
  </form>
</template>