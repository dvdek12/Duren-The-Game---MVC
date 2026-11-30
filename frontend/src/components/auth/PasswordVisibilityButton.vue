<script setup lang="ts">
import { computed } from 'vue'
import visibleIcon from '@/assets/ico/visible.svg?raw'
import notVisibleIcon from '@/assets/ico/not-visible.svg?raw'

const props = defineProps<{
  visible: boolean
}>()

defineEmits<{
  toggle: []
}>()

const icon = computed(() => (props.visible ? notVisibleIcon : visibleIcon))
</script>

<template>
  <button
    type="button"
    class="form__pw-toggle"
    :aria-label="visible ? 'Ukryj hasło' : 'Pokaż hasło'"
    :aria-pressed="visible"
    @click="$emit('toggle')"
    v-html="icon"
  />
</template>