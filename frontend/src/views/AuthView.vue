<script setup lang="ts">
import { ref } from 'vue'
import AuthAside from '@/components/auth/AuthAside.vue'
import LoginForm from '@/components/auth/LoginForm.vue'
import RegisterForm from '@/components/auth/RegisterForm.vue'

type AuthMode = 'login' | 'register'

const mode = ref<AuthMode>('login')
</script>

<template>
  <div class="auth">
    <AuthAside />
    <main class="auth__main">
      <LoginForm v-if="mode === 'login'" @go-register="mode = 'register'" />
      <RegisterForm v-else @go-login="mode = 'login'" />
    </main>
  </div>
</template>