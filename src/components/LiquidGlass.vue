<script setup>
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import {
  BEZEL_PROFILES,
  buildDisplacementMap,
  supportsBackdropSvgFilter,
} from '@/composables/liquidGlass'
import { useBackdrop } from '@/composables/useBackdrop'

/**
 * A panel that refracts whatever is behind it.
 *
 * Technique from kube.io/blog/liquid-glass-css-svg: a generated displacement map drives an
 * SVG <feDisplacementMap>, applied through `backdrop-filter: url(#…)` so the *backdrop* —
 * the grid and the Three.js field — is what bends. Because backdrop-filter re-samples every
 * frame, scrolling the panel over that background animates the distortion for free.
 *
 * Chrome is currently the only engine that honours an SVG filter in backdrop-filter. Elsewhere
 * the chain still delivers its blur/saturate part, and the element's own Tailwind
 * `backdrop-blur-*` class remains as the final fallback, so the panel degrades to frosted glass.
 */
const props = defineProps({
  /** Corner radius in px — must match the element's own rounding or the rim will drift off it. */
  radius: { type: Number, default: 24 },
  /** Width of the curved glass edge in px. Wider = a broader, gentler band of refraction. */
  bezel: { type: Number, default: 28 },
  /** Glass depth in px. Deeper = the ray travels further sideways, so a stronger bend. */
  thickness: { type: Number, default: 22 },
  refractiveIndex: { type: Number, default: 1.5 },
  /**
   * Shape of the glass edge. `convex` is a cabochon — it bends the backdrop inward the whole
   * way across, which suits a panel. `lip` is the article's switch profile: convex outside,
   * concave through the middle, so the bend reverses partway and a small control reads as a
   * groove rather than a tinted pill.
   */
  bezelProfile: {
    type: String,
    default: 'convex',
    validator: (v) => v in BEZEL_PROFILES,
  },
  /**
   * Whether the thing this panel refracts is the *page* backdrop.
   *
   * True for every panel sitting in the page flow, and it lets them switch the filter off
   * entirely when that backdrop is a flat colour — where refraction can produce nothing but
   * still costs a re-sample of everything behind, every frame the page scrolls.
   *
   * The switch lens sets this false: what it bends is its own coloured track, which is there
   * whatever the page is wearing.
   */
  pageBackdrop: { type: Boolean, default: true },
  /* Just enough frost to soften the backdrop. Kept low on purpose: much past this and the
     1px grid smears into flat wash, leaving the refraction no detail to bend. */
  blur: { type: Number, default: 1.2 },
  saturate: { type: Number, default: 1.2 },
})

/** Every instance needs its own filter: the map is sized to that one panel. */
const filterId = `liquid-glass-${Math.random().toString(36).slice(2, 10)}`

const host = ref(null)
const size = ref({ w: 0, h: 0 })
const map = shallowRef(null)

/** Chromium-only today; everywhere else this stays false and the CSS fallback takes over. */
const supported = supportsBackdropSvgFilter()

const { backdropIsPlain } = useBackdrop()

/** Nothing behind worth bending, so the panel does no filtering at all. */
const idle = computed(() => props.pageBackdrop && backdropIsPlain.value)

/** Padding around the filter region so the rim can sample backdrop from outside the panel. */
const margin = ref(0)

// Repainting the map is ~30ms for a panel this size, so a drag-resize gets a trailing
// debounce rather than a rebuild per frame.
let timer = 0
function rebuild() {
  clearTimeout(timer)
  timer = setTimeout(() => {
    const { w, h } = size.value
    if (idle.value || !supported || w < 2 * props.radius || h < 2 * props.radius) return

    map.value = buildDisplacementMap({
      width: w,
      height: h,
      radius: props.radius,
      bezel: props.bezel,
      thickness: props.thickness,
      refractiveIndex: props.refractiveIndex,
      pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      surface: BEZEL_PROFILES[props.bezelProfile],
    })
    margin.value = Math.ceil(map.value.scale) + 2
  }, map.value ? 120 : 0)
}

let observer = null
onMounted(() => {
  if (!supported || !host.value) return
  observer = new ResizeObserver(([entry]) => {
    // Border box, not content box: the map has to cover the padded panel, corners included.
    const { width, height } = entry.target.getBoundingClientRect()
    size.value = { w: Math.round(width), h: Math.round(height) }
  })
  observer.observe(host.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  clearTimeout(timer)
})

watch(
  [
    size,
    () => props.radius,
    () => props.bezel,
    () => props.thickness,
    () => props.refractiveIndex,
    () => props.bezelProfile,
    idle,
  ],
  rebuild
)
</script>

<template>
  <div
    ref="host"
    :class="{ 'no-liquid-glass': !supported }"
    :style="idle
      ? { backdropFilter: 'none', WebkitBackdropFilter: 'none' }
      : map
        ? { backdropFilter: `blur(${blur}px) saturate(${saturate}) url(#${filterId})`, WebkitBackdropFilter: `blur(${blur}px) saturate(${saturate})` }
        : null">
    <svg v-if="map && !idle" class="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true" focusable="false">
      <filter
        :id="filterId"
        color-interpolation-filters="sRGB"
        filterUnits="userSpaceOnUse"
        primitiveUnits="userSpaceOnUse"
        :x="-margin"
        :y="-margin"
        :width="size.w + 2 * margin"
        :height="size.h + 2 * margin">
        <!-- Placed at the panel's own origin: the map covers the element, the region is wider. -->
        <feImage
          :href="map.href"
          x="0"
          y="0"
          :width="size.w"
          :height="size.h"
          result="displacement_map" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="displacement_map"
          :scale="map.scale"
          xChannelSelector="R"
          yChannelSelector="G" />
      </filter>
    </svg>
    <slot />
  </div>
</template>
