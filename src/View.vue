<template>
  <component :is="element" :aria-label="ariaLabel" :disabled="isDisabled">
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
defineProps<{
  element: string;
  ariaLabel?: string;
  isDisabled?: boolean;
  // id?: string;
}>();
</script>

<style scoped></style>
