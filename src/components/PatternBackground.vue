<script setup>
/**
 * Page-wide backdrop pattern. Sits behind everything; the Three.js field paints over it and
 * the Intro panel refracts it, so the pattern wants fine, evenly spread detail — that is what
 * the liquid-glass rim has to bend.
 *
 * Weight comes from the pattern's own preset in usePattern.js, not one global number: light
 * mode needs orange to carry on near-white, dark mode needs far less, and solid shapes need
 * less than hairlines. `preview` renders the same pattern inside a box instead of the
 * viewport, for the picker's thumbnails — opaque enough to read at thumbnail size.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { PATTERNS, presetFor } from '@/composables/usePattern'

const props = defineProps({
  pattern: {
    type: String,
    default: 'vortex',
    validator: (v) => PATTERNS.some((p) => p.id === v),
  },
  /** Thumbnail mode: fills its container rather than the viewport, and ignores the preset weight. */
  preview: { type: Boolean, default: false },
})

const { theme } = useTheme()

const opacity = computed(() =>
  props.preview ? 1 : presetFor(props.pattern).opacity[theme.value === 'dark' ? 'dark' : 'light']
)

/**
 * `flow` is the odd one out: not a tile but a single set of lines drawn once across the whole
 * viewport, so nothing repeats. Each line makes one pass edge to edge, and they never cross —
 * see the amplitude bound below — so the field reads as strata rather than a weave.
 */
const GAP = 62 // vertical spacing between lines, in CSS px
const AMPLITUDE = 88 // peak swing of the most animated line, in CSS px
const PERIOD = 900 // one full undulation per this much width, so wide screens get more waves,
// not flatter lines — the geometry is rebuilt against the real viewport rather than stretched.

// A thumbnail renders the geometry at this nominal size and lets the SVG scale it down; flow's
// non-scaling-stroke keeps its line weight through that shrink, and vortex is solid shapes.
const PREVIEW_BOX = { w: 300, h: 200 }

const viewport = ref(props.preview ? PREVIEW_BOX : { w: 1440, h: 900 })

const round = (n) => Math.round(n * 10) / 10

/** Catmull-Rom through the sampled points, as cubic beziers — smooth at any zoom. */
function smooth(points) {
  let d = `M${round(points[0][0])} ${round(points[0][1])}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] || p2
    d +=
      `C${round(p1[0] + (p2[0] - p0[0]) / 6)} ${round(p1[1] + (p2[1] - p0[1]) / 6)}` +
      ` ${round(p2[0] - (p3[0] - p1[0]) / 6)} ${round(p2[1] - (p3[1] - p1[1]) / 6)}` +
      ` ${round(p2[0])} ${round(p2[1])}`
  }
  return d
}

/** Same smoothing, run round a closed loop of points. */
function smoothClosed(points) {
  return `${smooth(points)}Z`
}

const flowPaths = computed(() => {
  const { w, h } = viewport.value
  const cycles = Math.max(1, Math.round(w / PERIOD))

  /** Shared waveform, normalised to [-1, 1]: three harmonics over the full width. */
  const waveAt = (x) => {
    const u = (x / w) * Math.PI * 2 * cycles
    return (
      (0.6 * Math.sin(u) + 0.3 * Math.sin(2 * u + 1.1) + 0.15 * Math.sin(3 * u + 2.3)) / 1.05
    )
  }

  // Lines start above and end below the viewport, because the whole field drifts by up to
  // AMPLITUDE and the top and bottom edges would otherwise go bare.
  const first = -(AMPLITUDE + GAP)
  const count = Math.ceil((h + 2 * (AMPLITUDE + GAP)) / GAP)
  const step = Math.max(40, w / 24)

  return Array.from({ length: count }, (_, i) => {
    // Amplitude ramps down the field so it opens out from calm to swinging. Only the
    // amplitude varies — every line rides the same waveform, so neighbours differ by a
    // constant plus (Aᵢ − Aᵢ₋₁)·wave, a few px against a 62px gap. They never cross.
    const amplitude = AMPLITUDE * (0.55 + 0.45 * (i / Math.max(1, count - 1)))
    const base = first + i * GAP

    const points = []
    for (let x = -step; x <= w + step; x += step) points.push([x, base + amplitude * waveAt(x)])
    return smooth(points)
  })
})

/**
 * `vortex` is the swirl: one logarithmic spiral, r = r₀·e^(bθ), drawn as a ribbon between the
 * curve and a scaled copy of itself. A log spiral is self-similar under scaling, so the ribbon
 * widens in step with the turns and never touches the turn before or after it — nested blades
 * pinching to a single focus, like sheets stacked round a vortex. One path, no repeat, no
 * overlap; the light falls across it via a gradient rather than per-blade shading.
 */
const TIGHTNESS = 0.09 // radius growth per radian — the turn-to-turn spacing
const DUTY = 0.46 // fraction of each turn the blade fills; the rest is the gap between them
const FOCUS = { x: 0.44, y: 0.1 } // as a fraction of the viewport
const SQUASH = 0.7 // vertical scale, so the stack reads as a plane seen at an angle

const vortex = computed(() => {
  const { w, h } = viewport.value
  const fx = w * FOCUS.x
  const fy = h * FOCUS.y

  // Far enough out to clear the most distant corner, whichever one that is.
  const reach =
    1.3 *
    Math.max(
      Math.hypot(fx, fy / SQUASH),
      Math.hypot(w - fx, fy / SQUASH),
      Math.hypot(fx, (h - fy) / SQUASH),
      Math.hypot(w - fx, (h - fy) / SQUASH)
    )

  const r0 = 34
  const thetaMax = Math.log(reach / r0) / TIGHTNESS
  const spread = Math.exp(TIGHTNESS * Math.PI * 2 * DUTY) // blade thickness, as a radius ratio
  const step = 0.22

  const at = (theta, scale) => {
    const r = r0 * Math.exp(TIGHTNESS * theta) * scale
    return [fx + r * Math.cos(theta), fy + r * Math.sin(theta) * SQUASH]
  }

  const ribbon = (from, to) => {
    const inner = []
    const outer = []
    for (let t = 0; t <= thetaMax; t += step) {
      inner.push(at(t, from))
      outer.push(at(t, to))
    }
    outer.reverse()
    return smoothClosed([...inner, ...outer])
  }

  return {
    // The blade face, plus a bright sliver along its outer edge — the highlight is what makes
    // a flat fill read as a curved surface catching the light.
    face: ribbon(1, spread),
    edge: ribbon(spread * 0.87, spread),
  }
})

let resizeTimer = 0
function measure() {
  viewport.value = { w: window.innerWidth, h: window.innerHeight }
}
function onResize() {
  clearTimeout(resizeTimer)
  resizeTimer = setTimeout(measure, 150)
}

onMounted(() => {
  if (props.preview) return // fixed nominal box; nothing to track
  measure()
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  clearTimeout(resizeTimer)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div
    class="pattern-backdrop pointer-events-none"
    :class="[`pattern-${pattern}`, preview ? 'preview absolute inset-0' : 'fixed inset-0 z-0']"
    :style="{ opacity }"
    aria-hidden="true">
    <!-- Stretched to the viewport rather than tiled; non-scaling-stroke keeps the line
         weight even once the aspect ratio has squashed the geometry. -->
    <svg
      v-if="pattern === 'vortex'"
      class="h-full w-full"
      :viewBox="`0 0 ${viewport.w} ${viewport.h}`"
      preserveAspectRatio="none">
      <defs>
        <!-- Stands in for the shading on a curved surface: the stack falls away from the light. -->
        <linearGradient
          id="vortex-light"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          :x2="viewport.w"
          :y2="viewport.h">
          <stop offset="0" stop-color="currentColor" stop-opacity="0.62" />
          <stop offset="0.45" stop-color="currentColor" stop-opacity="0.34" />
          <stop offset="1" stop-color="currentColor" stop-opacity="0.1" />
        </linearGradient>
        <linearGradient
          id="vortex-edge"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          :x2="viewport.w"
          :y2="viewport.h">
          <stop offset="0" stop-color="currentColor" stop-opacity="1" />
          <stop offset="0.45" stop-color="currentColor" stop-opacity="0.6" />
          <stop offset="1" stop-color="currentColor" stop-opacity="0.18" />
        </linearGradient>
      </defs>
      <path :d="vortex.face" fill="url(#vortex-light)" />
      <path :d="vortex.edge" fill="url(#vortex-edge)" />
    </svg>
    <svg
      v-else-if="pattern === 'flow'"
      class="h-full w-full"
      :viewBox="`0 0 ${viewport.w} ${viewport.h}`"
      preserveAspectRatio="none">
      <path v-for="(d, i) in flowPaths" :key="i" :d="d" vector-effect="non-scaling-stroke" />
    </svg>
  </div>
</template>

<style scoped>
.pattern-backdrop {
  --line: #f97316; /* orange-500 */
}

/* Thumbnail scale. The tiled patterns need their geometry restated rather than merely shrunk:
   background-size can retile a gradient but cannot shrink a repeating-linear-gradient's period
   or a radial-gradient's dot radius, so those two are redeclared outright. flow and vortex need
   nothing here — their SVGs already scale into the box. */
.preview.pattern-grid {
  background-size: 15px 15px;
}

.preview.pattern-blueprint {
  background-size: 30px 30px, 30px 30px, 6px 6px, 6px 6px;
}

.preview.pattern-dots {
  background-image:
    radial-gradient(var(--line) 1.3px, transparent 1.5px),
    radial-gradient(var(--line) 0.7px, transparent 0.9px);
  background-size: 32px 32px, 8px 8px;
  background-position: 4px 4px, 0 0;
}

.preview.pattern-isometric {
  background-image:
    repeating-linear-gradient(30deg, var(--line) 0 1px, transparent 1px 16px),
    repeating-linear-gradient(-30deg, var(--line) 0 1px, transparent 1px 16px),
    repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px 16px);
}

.preview.pattern-circuit {
  background-size: 46px 46px;
}

.preview.pattern-mesh {
  background-size: 40px 40px;
}

.preview.pattern-waves {
  background-size: 56px 56px;
}

/* Nested spiral blades round a single focus. No tile, no overlap. */
.pattern-vortex svg {
  color: var(--line); /* the gradient stops pick this up via currentColor */
}

/* One pass of strata across the viewport. No tile, no crossings. */
.pattern-flow path {
  fill: none;
  stroke: var(--line);
  stroke-width: 1.4;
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
