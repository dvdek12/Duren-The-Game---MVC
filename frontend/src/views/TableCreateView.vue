<script setup lang="ts">
import TableCreateAside from '@/components/table/TableCreateAside.vue'
import TableCreateSetupPanel from '@/components/table/TableCreateSetupPanel.vue'
</script>

<template>
  <div class="auth">
    <TableCreateAside />
    <main class="auth_main auth_main-top">
      <TableCreateSetupPanel />
    </main>
  </div>
</template>