<script setup lang="ts">
const emit = defineEmits<{
  'go-login': []
  'go-change-password': []
}>()

function onSubmit(event: Event) {
  event.preventDefault()
}
</script>

<template>
  <form class="form" aria-labelledby="forgot-h" @submit="onSubmit">
    <header class="form_header">
      <h1 id="forgot-h">Reset hasła</h1>
      <p>Podaj e-mail powiązany z kontem. Wyślemy link do ustawienia nowego hasła.</p>
    </header>

    <label class="form_field">
      <span>E-mail</span>
      <input class="field-input" type="email" name="email" />
    </label>

    <button type="submit" class="btn-primary">Wyślij e-mail</button>

    <p class="form_switch">
      <button type="button" class="form_link form_link-btn" @click="emit('go-change-password')">
        test resetu
      </button>
    </p>

    <p class="form_switch">
      <button type="button" class="form_link form_link-btn" @click="emit('go-login')">
        Powrót
      </button>
    </p>
  </form>
</template>