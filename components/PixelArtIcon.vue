<!-- components/PixelArtIcon.vue -->
<template>
  <div class="pixel-art-icon" :style="{ fontSize: size }">
    <slot />
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  size: {
    type: String,
    default: '4rem'
  }
})
</script>

<style scoped>
.pixel-art-icon {
  display: inline-block;
  animation: bounce 1s infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}
</style>
