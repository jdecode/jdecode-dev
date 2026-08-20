<script setup>
/**
 * Page-wide blueprint grid. Sits behind everything (the Three.js layer paints over it).
 * Light mode runs it at 20%: orange on near-white needs the extra weight to read at all,
 * and the Intro panel's refraction has nothing to bend without it. Dark mode keeps 10% —
 * the same lines carry far further against gray-900.
 */
</script>

<template>
  <div class="grid-backdrop fixed inset-0 z-0 pointer-events-none" aria-hidden="true"></div>
</template>

<style scoped>
.grid-backdrop {
  --grid-line: #f97316; /* orange-500 */
  --grid-size: 48px;

  opacity: 0.2;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: var(--grid-size) var(--grid-size);
  background-position: center center;
}

.dark .grid-backdrop {
  opacity: 0.1;
}
</style>
