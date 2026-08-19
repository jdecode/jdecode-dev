<script setup>
/**
 * Page-wide blueprint grid. Sits behind everything (the Three.js layer paints over it),
 * identical in both themes: orange lines at 10% opacity.
 */
</script>

<template>
  <div class="grid-backdrop fixed inset-0 z-0 pointer-events-none" aria-hidden="true"></div>
</template>

<style scoped>
.grid-backdrop {
  --grid-line: #f97316; /* orange-500 */
  --grid-size: 48px;

  opacity: 0.1;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: var(--grid-size) var(--grid-size);
  background-position: center center;
}
</style>
