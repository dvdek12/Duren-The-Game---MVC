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
  <form class="form form-register" aria-labelledby="reg-h" @submit="onSubmit">
    <header class="form_header">
      <h1 id="reg-h">Załóż konto</h1>
    </header>

    <label class="form_field">
      <span>Nick</span>
      <input
        class="field-input"
        type="text"
        maxlength="16"
      />
    </label>

    <label class="form_field">
      <span>E-mail</span>
      <input class="field-input" type="email" />
    </label>

    <div class="form_field">
      <label for="pw1">Hasło</label>
      <div class="form_pw-wrap">
        <input
          id="pw1"
          class="field-input field-input-pw-toggle"
          :type="showPassword ? 'text' : 'password'"
        />
        <PasswordVisibilityButton :visible="showPassword" @toggle="showPassword = !showPassword" />
      </div>
      <span class="form_hint">Min. 8 znaków</span>
    </div>

    <label class="form_field">
      <span>Powtórz hasło</span>
      <input
        class="field-input"
        :type="showPassword ? 'text' : 'password'"
      />
    </label>

    <button type="submit" class="btn-primary" disabled>Załóż konto i graj</button>

    <p class="form_switch">
      Masz już konto?
      <button type="button" class="form_link form_link-btn" @click="emit('go-login')">
        Zaloguj się
      </button>
    </p>
  </form>
</template>