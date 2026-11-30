<script setup lang="ts">
import { ref } from 'vue'
import PasswordVisibilityButton from '@/components/auth/PasswordVisibilityButton.vue'

const emit = defineEmits<{
  'go-login': []
}>()

const showPassword = ref(false)

function onSubmit(event: Event) {
  event.preventDefault()
}
</script>

<template>
  <form class="form form--register" aria-labelledby="change-pw-h" @submit="onSubmit">
    <header class="form__header">
      <h1 id="change-pw-h">Zmiana hasła</h1>
      <p>Ustaw nowe hasło do konta.</p>
    </header>

    <div class="form__field">
      <label for="new-pw">Nowe hasło</label>
      <div class="form__pw-wrap">
        <input
          id="new-pw"
          class="field-input field-input--pw-toggle"
          name="newPassword"
          :type="showPassword ? 'text' : 'password'"
          autocomplete="new-password"
        />
      </div>
      <span class="form__hint">Min. 8 znaków</span>
    </div>

    <label class="form__field">
      <span>Powtórz nowe hasło</span>
      <input
        class="field-input"
        name="newPasswordConfirm"
        :type="showPassword ? 'text' : 'password'"
        autocomplete="new-password"
      />
    </label>

    <button type="submit" class="btn-primary" disabled>Zmień hasło</button>

    <p class="form__switch">
      <button type="button" class="form__link form__link--btn" @click="emit('go-login')">
        Wróć do logowania
      </button>
    </p>
  </form>
</template>