<script setup lang="ts">
import { ref } from 'vue'
import AuthAside from '@/components/auth/AuthAside.vue'
import LoginForm from '@/components/auth/LoginForm.vue'
import RegisterForm from '@/components/auth/RegisterForm.vue'
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm.vue'
import ChangePasswordForm from '@/components/auth/ChangePasswordForm.vue'

type AuthMode = 'login' | 'register' | 'forgot-password' | 'change-password'

const mode = ref<AuthMode>('login')
</script>

<template>
  <div class="auth">
    <AuthAside />
    <main class="auth__main">
      <LoginForm
        v-if="mode === 'login'"
        @go-register="mode = 'register'"
        @go-forgot-password="mode = 'forgot-password'"
      />
      <RegisterForm v-else-if="mode === 'register'" @go-login="mode = 'login'" />
      <ForgotPasswordForm
        v-else-if="mode === 'forgot-password'"
        @go-login="mode = 'login'"
        @go-change-password="mode = 'change-password'"
      />
      <ChangePasswordForm v-else @go-login="mode = 'login'" />
    </main>
  </div>
</template>