<script setup>
/**
 * Page-wide backdrop pattern. Sits behind everything; the Three.js field paints over it and
 * the Intro panel refracts it, so the pattern wants fine, evenly spread detail — that is what
 * the liquid-glass rim has to bend.
 *
 * Light mode runs at 20% and dark at 10%: orange on near-white needs the extra weight to read,
 * while the same lines carry much further against gray-900.
 */
defineProps({
  pattern: {
    type: String,
    default: 'waves',
    validator: (v) =>
      ['waves', 'mesh', 'isometric', 'dots', 'blueprint', 'circuit', 'grid'].includes(v),
  },
})
</script>

<template>
  <div
    class="pattern-backdrop fixed inset-0 z-0 pointer-events-none"
    :class="`pattern-${pattern}`"
    aria-hidden="true"></div>
</template>

<style scoped>
.pattern-backdrop {
  --line: #f97316; /* orange-500 */
  opacity: 0.2;
}

.dark .pattern-backdrop {
  opacity: 0.1;
}

/* Long curved sweeps, both axes. Every line arrives at the Intro panel already bending, so
   the rim's refraction shows as a visible kink instead of something you have to infer from a
   straight edge. Sparse on purpose: one crossing per 120px, so each bend reads on its own.
   Built from quadratic humps that start and end level, so the tile repeats without a seam. */
.pattern-waves {
  background-image: url("data:image/svg+xml,<svg%20xmlns='http://www.w3.org/2000/svg'%20width='240'%20height='240'%20fill='none'%20stroke='%23f97316'%20stroke-width='1.4'><path%20d='M0%2060Q60%2024%20120%2060T240%2060'/><path%20d='M0%20180Q60%20216%20120%20180T240%20180'/><path%20d='M60%200Q24%2060%2060%20120T60%20240'/><path%20d='M180%200Q216%2060%20180%20120T180%20240'/></svg>");
  background-size: 240px 240px;
}

/* The same curves woven tight — busier, more texture than line. */
.pattern-mesh {
  background-image: url("data:image/svg+xml,<svg%20xmlns='http://www.w3.org/2000/svg'%20width='160'%20height='160'%20fill='none'%20stroke='%23f97316'%20stroke-width='1.2'><path%20d='M0%2020Q40%204%2080%2020T160%2020'/><path%20d='M0%2060Q40%2076%2080%2060T160%2060'/><path%20d='M0%20100Q40%2084%2080%20100T160%20100'/><path%20d='M0%20140Q40%20156%2080%20140T160%20140'/><path%20d='M20%200Q4%2040%2020%2080T20%20160'/><path%20d='M60%200Q76%2040%2060%2080T60%20160'/><path%20d='M100%200Q84%2040%20100%2080T100%20160'/><path%20d='M140%200Q156%2040%20140%2080T140%20160'/></svg>");
  background-size: 160px 160px;
}

/* Drafting lattice: three line families 60° apart, so the field reads as isometric paper. */
.pattern-isometric {
  background-image:
    repeating-linear-gradient(30deg, var(--line) 0 1px, transparent 1px 54px),
    repeating-linear-gradient(-30deg, var(--line) 0 1px, transparent 1px 54px),
    repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px 54px);
}

/* Node matrix: a quiet field of points with a heavier node every fourth step. */
.pattern-dots {
  background-image:
    radial-gradient(var(--line) 2px, transparent 2.2px),
    radial-gradient(var(--line) 1px, transparent 1.2px);
  background-size: 104px 104px, 26px 26px;
  background-position: 13px 13px, 0 0;
}

/* Graph paper: fine ruling with a major line every fifth, the way a plan is gridded. */
.pattern-blueprint {
  background-image:
    linear-gradient(to right, var(--line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--line) 1px, transparent 1px),
    linear-gradient(to right, var(--line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--line) 1px, transparent 1px);
  background-size: 100px 100px, 100px 100px, 20px 20px, 20px 20px;
  background-position: center center;
}

/* Board traces: 45° bends and via pads, a nod to the systems the rest of the page is about. */
.pattern-circuit {
  background-image: url("data:image/svg+xml,<svg%20xmlns='http://www.w3.org/2000/svg'%20width='140'%20height='140'%20fill='none'%20stroke='%23f97316'%20stroke-width='1.2'><path%20d='M0%2028H30L46%2044H140'/><path%20d='M0%2096H62L78%2080H140'/><path%20d='M24%200V16L40%2032V140'/><path%20d='M104%200V52L88%2068V140'/><path%20d='M140%20118H112L100%20106'/><circle%20cx='46'%20cy='44'%20r='3.2'%20fill='%23f97316'%20stroke='none'/><circle%20cx='78'%20cy='80'%20r='3.2'%20fill='%23f97316'%20stroke='none'/><circle%20cx='24'%20cy='16'%20r='2.6'%20fill='%23f97316'%20stroke='none'/><circle%20cx='104'%20cy='52'%20r='2.6'%20fill='%23f97316'%20stroke='none'/><circle%20cx='100'%20cy='106'%20r='2.6'%20fill='%23f97316'%20stroke='none'/></svg>");
  background-size: 140px 140px;
}

/* The original square grid, kept as a fallback option. */
.pattern-grid {
  background-image:
    linear-gradient(to right, var(--line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--line) 1px, transparent 1px);
  background-size: 48px 48px;
  background-position: center center;
}
</style>
