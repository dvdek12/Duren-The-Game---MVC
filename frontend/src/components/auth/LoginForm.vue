<script setup lang="ts">
import { ref } from 'vue'
import PasswordVisibilityButton from '@/components/auth/PasswordVisibilityButton.vue'

const emit = defineEmits<{
  'go-register': []
  'go-forgot-password': []
}>()

const showPassword = ref(false)

function onSubmit(event: Event) {
  event.preventDefault()
}
</script>

<template>
  <form class="form" aria-labelledby="login-h" @submit="onSubmit">
    <header class="form__header">
      <h1 id="login-h">Witaj ponownie</h1>
      <p>Zaloguj się, żeby wrócić do gry.</p>
    </header>

    <label class="form__field">
      <span>E-mail lub nick</span>
      <input class="field-input" name="login" />
    </label>

    <div class="form__field">
      <div class="form__label-row">
        <label for="pass">Hasło</label>
        <button type="button" class="form__link form__link--btn" @click="emit('go-forgot-password')">
          Nie pamiętasz hasła?
        </button>
      </div>
      <div class="form__pw-wrap">
        <input
          id="pass"
          class="field-input field-input--pw-toggle"
          name="password"
          :type="showPassword ? 'text' : 'password'"
        />
        <PasswordVisibilityButton :visible="showPassword" @toggle="showPassword = !showPassword" />
      </div>
    </div>

    <button type="submit" class="btn-primary">Zaloguj się</button>

    <button type="button" class="form__outline">Graj jako gość</button>

    <p class="form__switch">
      Nie masz konta?
      <button type="button" class="form__link form__link--btn" @click="emit('go-register')">
        Zarejestruj się
      </button>
    </p>
  </form>
</template>