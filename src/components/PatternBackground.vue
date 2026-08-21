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
import { PATTERN_MOTION, PATTERN_PIVOT } from '@/backdrop.config'
import { useBackdrop } from '@/composables/useBackdrop'

const props = defineProps({
  pattern: {
    type: String,
    default: 'none',
    validator: (v) => PATTERNS.some((p) => p.id === v),
  },
  /** Thumbnail mode: fills its container rather than the viewport, and ignores the preset weight. */
  preview: { type: Boolean, default: false },
})

const { theme } = useTheme()

const opacity = computed(() =>
  props.preview ? 1 : presetFor(props.pattern).opacity[theme.value === 'dark' ? 'dark' : 'light']
)

const { rotate } = useBackdrop()

/** The real viewport, remeasured on resize. Everything else about the layer derives from it. */
const windowSize = ref({ w: 1440, h: 900 })

/**
 * Thumbnails never move, whatever the switch says — a swatch that drifts under the cursor is
 * a worse swatch. Neither does `none`: there is nothing drawn to move, and animating it would
 * still cost a compositor pass every frame, plus a re-render of every glass panel sampling it.
 */
const animated = computed(() => rotate.value && !props.preview && props.pattern !== 'none')

/**
 * How far the layer is pushed out past each edge, so the sway never drags a bare edge in.
 *
 * Derived rather than fixed, because the swing scales with the screen: the pivot sits near one
 * corner, so the far corner travels `reach × sin(angle)` — 79px at 1440 wide, 221px at 3840.
 * A constant that covered a 4K screen would waste that much bleed on a phone.
 */
const bleed = computed(() => {
  if (!animated.value) return 0
  const { w, h } = windowSize.value
  const { x, y } = PATTERN_PIVOT
  const reach = Math.max(
    Math.hypot(x, y),
    Math.hypot(w - x, y),
    Math.hypot(x, h - y),
    Math.hypot(w - x, h - y)
  )
  const swing = reach * Math.sin((PATTERN_MOTION.angle * Math.PI) / 180)
  // +24 of slack: the swing and the drift can peak together, and this is all that stands
  // between the far corner and a bare edge once sub-pixel rounding is in play.
  return Math.ceil(swing + Math.max(PATTERN_MOTION.driftX, PATTERN_MOTION.driftY) + 24)
})

/**
 * The pivot is quoted from the *page's* top-left corner, but the layer starts one bleed
 * further out in both axes, so the origin has to be shifted by that much to land on it.
 */
const origin = computed(
  () => `${PATTERN_PIVOT.x + bleed.value}px ${PATTERN_PIVOT.y + bleed.value}px`
)

/** Amplitudes and periods reach the keyframes as custom properties — see the <style> block. */
const motionVars = computed(() => ({
  '--pattern-angle': `${PATTERN_MOTION.angle}deg`,
  '--pattern-drift-x': `${PATTERN_MOTION.driftX}px`,
  '--pattern-drift-y': `${PATTERN_MOTION.driftY}px`,
  animationDuration: `${PATTERN_MOTION.turnPeriod}s, ${PATTERN_MOTION.driftPeriod}s`,
}))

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

/** What the SVG patterns lay themselves out against: the padded box, generated at 1:1. */
const viewport = computed(() =>
  props.preview
    ? PREVIEW_BOX
    : { w: windowSize.value.w + 2 * bleed.value, h: windowSize.value.h + 2 * bleed.value }
)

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

/**
 * `orbit` is the vortex's flatter cousin: concentric elliptical shells around a focus parked
 * off the page, so only the outward arcs of each shell ever cross the viewport and the whole
 * field reads as one sweep rather than a bullseye. Radii grow geometrically, so the bands
 * widen as they travel — the same self-similarity that keeps the vortex's blades even — and
 * the opacity cycles through five steps, giving a repeating light-to-dark beat across the stack.
 */
const ORBIT = {
  focus: { x: -0.34, y: 1.28 }, // fractions of the viewport: down and to the left, well outside it
  squash: 0.52, // ry / rx — flat enough that the arcs read as ellipses, not circles
  tilt: -16, // degrees, so the sweep rises across the page instead of sitting level
  growth: 1.13, // radius ratio between neighbouring shells — tight enough that a full
  // five-step opacity cycle lands inside the viewport rather than running off the edge
  duty: 0.6, // fraction of the shell-to-shell step each band fills; the rest is gap
  inner: 0.26, // first shell radius, as a fraction of the viewport diagonal
  opacities: [0.1, 0.3, 0.5, 0.7, 0.9], // one cycle, repeated outwards
}

const orbit = computed(() => {
  const { w, h } = viewport.value
  const fx = w * ORBIT.focus.x
  const fy = h * ORBIT.focus.y

  const rad = (ORBIT.tilt * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)

  // How far the shells have to run: the most distant corner, measured in the ellipse's own
  // frame — un-tilt it, then un-squash it, and the distance left over is that corner's rx.
  const reach = Math.max(
    ...[[0, 0], [w, 0], [0, h], [w, h]].map(([x, y]) => {
      const dx = x - fx
      const dy = y - fy
      return Math.hypot(dx * cos + dy * sin, (-dx * sin + dy * cos) / ORBIT.squash)
    })
  )

  const bands = []
  const first = ORBIT.inner * Math.hypot(w, h)
  for (let r = first, i = 0; r < reach; r *= ORBIT.growth, i++) {
    bands.push({
      r: round(r),
      ry: round(r * ORBIT.squash),
      // Stroke, not fill: a band centred on the shell radius, thickening in step with it.
      width: round(r * (ORBIT.growth - 1) * ORBIT.duty),
      opacity: ORBIT.opacities[i % ORBIT.opacities.length],
    })
  }

  return { fx: round(fx), fy: round(fy), bands }
})

/**
 * `solar-system` is the vortex's cousin: the same trick of one focus and squashed ellipses,
 * except the ellipses are the eight planetary orbits seen from a shallow angle, each carrying
 * its planet, and the planets carrying their moons on orbits of their own.
 *
 * Two things are compressed, because drawn true to scale the picture is unusable:
 *
 *  - Orbit radii are logarithmic. Mercury really sits at 1.3% of Neptune's distance, which on
 *    a 1440px screen is four pixels from the Sun with the inner four planets stacked on top of
 *    each other. A log scale spreads them to 13% while keeping the order and the shape of the
 *    gaps — the wide Mars-to-Jupiter jump the asteroid belt lives in still reads as the widest.
 *  - Planet radii are square-rooted. Jupiter is 11.2 Earths, so at true scale it is a 27px
 *    blob next to a sub-pixel Mercury; the root pulls that to 8px against 1.5px.
 *
 * Moons are drawn to a legible floor rather than to scale at all — Phobos is 0.3% of Mars and
 * would never survive rounding. Mercury and Venus correctly have none.
 */
const SUN = { x: 0.5, y: 0.52 } // as a fraction of the viewport
const SYSTEM_SQUASH = 0.42 // vertical scale: the plane seen at a shallow angle
const INNER_ORBIT = 0.13 // Mercury's orbit, as a fraction of Neptune's
const PLANET_UNIT = 3 // px per √(Earth radius)
/**
 * One Earth year, in seconds. Every other planet is scaled off it by its real period, so the
 * ratios stay true even though the clock does not: Mercury laps in 3.6 minutes, Jupiter takes
 * three hours, and Neptune's 41-hour circuit is effectively a still frame — which is honest,
 * since that is exactly how it looks from here.
 */
const EARTH_PERIOD = 900

const ORBIT_ALPHA = 0.55
/* Moons and their orbits sit at half the fade of the planet orbits — they are a pixel or two
   across, and at the orbits' own weight they would simply disappear. */
const MOON_ALPHA = Math.min(1, ORBIT_ALPHA * 1.5)

/** au = orbital radius, size = equatorial radius in Earths, angle = where it sits today (rad).
    Moons: d = orbit radius in planet-radii, s = radius as a fraction of the planet. */
const PLANETS = [
  { name: 'Mercury', au: 0.39, size: 0.383, year: 0.2408, angle: 0.62, moons: [] },
  { name: 'Venus', au: 0.72, size: 0.949, year: 0.6152, angle: 2.44, moons: [] },
  { name: 'Earth', au: 1.0, size: 1.0, year: 1, angle: 4.12, moons: [{ d: 2.7, s: 0.27, a: 0.9 }] },
  {
    name: 'Mars',
    au: 1.52,
    size: 0.532,
    year: 1.8808,
    angle: 5.58,
    moons: [
      { d: 2.5, s: 0.2, a: 2.1 },
      { d: 3.6, s: 0.16, a: 4.7 },
    ],
  },
  {
    name: 'Jupiter',
    au: 5.2,
    size: 11.21,
    year: 11.862,
    angle: 1.15,
    moons: [
      { d: 1.55, s: 0.11, a: 0.4 },
      { d: 1.95, s: 0.1, a: 2.6 },
      { d: 2.45, s: 0.15, a: 3.9 },
      { d: 3.0, s: 0.14, a: 5.5 },
    ],
  },
  {
    name: 'Saturn',
    au: 9.58,
    size: 9.45,
    year: 29.457,
    angle: 3.32,
    moons: [
      { d: 1.75, s: 0.14, a: 1.4 },
      { d: 2.5, s: 0.09, a: 4.3 },
    ],
  },
  {
    name: 'Uranus',
    au: 19.2,
    size: 4.01,
    year: 84.02,
    angle: 5.02,
    moons: [
      { d: 2.0, s: 0.12, a: 0.2 },
      { d: 2.9, s: 0.1, a: 3.4 },
    ],
  },
  { name: 'Neptune', au: 30.1, size: 3.88, year: 164.79, angle: 0.22, moons: [{ d: 2.4, s: 0.17, a: 2.2 }] },
]

/**
 * Geometry is built as *circles*, and the whole plane is squashed once by the group transform
 * in the template. That is what makes the motion possible: a planet on an elliptical path
 * cannot be moved by a rotation, but a planet on a circular path can — and the squash then
 * turns that rotation into travel along the ellipse for free. The bodies themselves get the
 * squash undone locally, so planets and moons stay round on a flattened plane.
 */
const solarSystem = computed(() => {
  const { w, h } = viewport.value
  const cx = w * SUN.x
  const cy = h * SUN.y

  // Neptune's orbit, sized to the tighter of the two axes so the system always fits.
  const outer = Math.min(0.46 * w, (0.46 * h) / SYSTEM_SQUASH)

  const lo = Math.log(PLANETS[0].au)
  const span = Math.log(PLANETS[PLANETS.length - 1].au) - lo

  const planets = PLANETS.map((p) => {
    const t = (Math.log(p.au) - lo) / span
    const orbit = outer * (INNER_ORBIT + t * (1 - INNER_ORBIT))
    const pr = PLANET_UNIT * Math.sqrt(p.size)
    const period = EARTH_PERIOD * p.year

    const moons = p.moons.map((m) => {
      // Clear of the planet's own disc, and never smaller than the eye can resolve.
      const ring = Math.max(pr + 2.5, pr * m.d)
      return {
        ring: round(ring),
        cx: round(ring * Math.cos(m.a)),
        cy: round(ring * Math.sin(m.a)),
        r: round(Math.min(2.2, Math.max(0.9, pr * m.s))),
      }
    })

    return {
      name: p.name,
      orbit: round(orbit),
      r: round(pr),
      moons,
      period: round(period),
      // A negative delay starts the animation part-way through, which is how each planet keeps
      // the position it used to be drawn at instead of every one of them starting due east.
      delay: round(-(p.angle / (Math.PI * 2)) * period),
      // The same starting angle in degrees, for the still version when motion is turned off.
      tilt: round((p.angle * 180) / Math.PI),
    }
  })

  return { cx: round(cx), cy: round(cy), sun: round(PLANET_UNIT * 2.6), planets }
})

/** Honour the OS setting: with reduced motion asked for, the system is drawn but does not run. */
const reducedMotion = ref(false)
let motionQuery = null
function onMotionPreference(event) {
  reducedMotion.value = event.matches
}

const orbiting = computed(() => !props.preview && !reducedMotion.value)

let resizeTimer = 0
function measure() {
  windowSize.value = { w: window.innerWidth, h: window.innerHeight }
}
function onResize() {
  clearTimeout(resizeTimer)
  resizeTimer = setTimeout(measure, 150)
}

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotion.value = motionQuery.matches
    motionQuery.addEventListener('change', onMotionPreference)
  }
  if (props.preview) return // fixed nominal box; nothing to track
  measure()
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  clearTimeout(resizeTimer)
  window.removeEventListener('resize', onResize)
  motionQuery?.removeEventListener('change', onMotionPreference)
})
</script>

<template>
  <div
    class="pattern-backdrop pointer-events-none"
    :class="[
      `pattern-${pattern}`,
      preview ? 'preview absolute inset-0' : 'fixed z-0',
      animated ? 'animated' : 'inset-0',
    ]"
    :style="animated
      ? { opacity, inset: `-${bleed}px`, transformOrigin: origin, ...motionVars }
      : { opacity }"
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
      v-else-if="pattern === 'orbit'"
      class="h-full w-full"
      :viewBox="`0 0 ${viewport.w} ${viewport.h}`"
      preserveAspectRatio="none">
      <!-- Tilted about the focus, so the whole family leans together. -->
      <g :transform="`rotate(${ORBIT.tilt} ${orbit.fx} ${orbit.fy})`">
        <ellipse
          v-for="(band, i) in orbit.bands"
          :key="i"
          :cx="orbit.fx"
          :cy="orbit.fy"
          :rx="band.r"
          :ry="band.ry"
          fill="none"
          stroke="currentColor"
          :stroke-opacity="band.opacity"
          :stroke-width="band.width" />
      </g>
    </svg>
    <svg
      v-else-if="pattern === 'solar-system'"
      class="h-full w-full"
      :viewBox="`0 0 ${viewport.w} ${viewport.h}`"
      preserveAspectRatio="none">
      <!--
        One transform tilts the whole plane. Everything inside is drawn as circles, so a plain
        rotation moves a planet along its orbit; the squash turns that circle into the ellipse
        you see. Bodies undo the squash locally to stay round.
      -->
      <g :transform="`translate(${solarSystem.cx} ${solarSystem.cy}) scale(1 ${SYSTEM_SQUASH})`">
        <circle
          v-for="p in solarSystem.planets"
          :key="`orbit-${p.name}`"
          :r="p.orbit"
          fill="none"
          stroke="currentColor"
          :stroke-opacity="ORBIT_ALPHA"
          stroke-width="1"
          vector-effect="non-scaling-stroke" />

        <g v-for="p in solarSystem.planets" :key="p.name">
          <!--
            SMIL rather than a CSS animation: `type="rotate"` with a bare angle turns about
            this group's own origin, which the parent transform has already put on the Sun. A
            CSS `transform-origin` here resolves against the viewBox, not the local origin, and
            would swing every planet around the page's top-left corner instead.
          -->
          <animateTransform
            v-if="orbiting"
            attributeName="transform"
            type="rotate"
            from="0"
            to="360"
            :dur="`${p.period}s`"
            :begin="`${p.delay}s`"
            repeatCount="indefinite" />
          <g :transform="orbiting ? `translate(${p.orbit} 0)` : `rotate(${p.tilt}) translate(${p.orbit} 0)`">
            <!--
              And an equal, opposite rotation, because the orbit turns the whole local frame
              with it. The bodies undo the plane's squash with a `scale(1 1/S)`, and that only
              yields a circle in an unrotated frame — left to tumble, a planet at a quarter of
              the way round comes out a 5.7:1 smear rather than a disc. Undoing the rotation
              first also keeps each moon ring lying flat in the plane, the way it should.
            -->
            <g :transform="orbiting ? undefined : `rotate(${-p.tilt})`">
              <animateTransform
                v-if="orbiting"
                attributeName="transform"
                type="rotate"
                from="0"
                to="-360"
                :dur="`${p.period}s`"
                :begin="`${p.delay}s`"
                repeatCount="indefinite" />
              <circle
                v-for="(m, j) in p.moons"
                :key="`ring-${p.name}-${j}`"
                :r="m.ring"
                fill="none"
                stroke="currentColor"
                :stroke-opacity="MOON_ALPHA"
                stroke-width="0.75"
                vector-effect="non-scaling-stroke" />
              <g :transform="`scale(1 ${1 / SYSTEM_SQUASH})`">
                <circle :r="p.r" fill="currentColor" />
              </g>
              <g
                v-for="(m, j) in p.moons"
                :key="`moon-${p.name}-${j}`"
                :transform="`translate(${m.cx} ${m.cy}) scale(1 ${1 / SYSTEM_SQUASH})`">
                <circle :r="m.r" fill="currentColor" :fill-opacity="MOON_ALPHA" />
              </g>
            </g>
          </g>
        </g>
      </g>

      <circle
        :cx="solarSystem.cx"
        :cy="solarSystem.cy"
        :r="solarSystem.sun"
        fill="currentColor" />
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

/**
 * Turn and drift, on separate clocks.
 *
 * `rotate` and `translate` are animated as individual transform properties rather than as one
 * `transform`, which is the whole point: two `transform` animations on one element would fight
 * over the same property and the last declared would simply win. Kept apart, they run at
 * different periods and never settle into a visible loop.
 */
@keyframes pattern-turn {
  0%,
  100% {
    rotate: calc(-1 * var(--pattern-angle));
  }

  50% {
    rotate: var(--pattern-angle);
  }
}

@keyframes pattern-drift {
  0%,
  100% {
    translate: calc(-1 * var(--pattern-drift-x)) calc(-1 * var(--pattern-drift-y));
  }

  50% {
    translate: var(--pattern-drift-x) var(--pattern-drift-y);
  }
}

/* Amplitudes and durations come from the element's inline custom properties, so the whole
   motion is tuned from backdrop.config.js and nothing has to be edited in two places. */
.pattern-backdrop.animated {
  animation:
    pattern-turn ease-in-out infinite,
    pattern-drift ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .pattern-backdrop.animated {
    animation: none;
  }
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

/* Elliptical shells from an off-page focus, cycling through five weights. */
.pattern-orbit svg {
  color: var(--line);
}

/* Eight orbits round one focus, with planets and their moons. No tile, no repeat. */
.pattern-solar-system svg {
  color: var(--line);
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
