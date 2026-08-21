<script setup>
import LiquidGlass from './LiquidGlass.vue'
import { RIM_IOR } from '@/composables/liquidGlass'

/**
 * The article's switch: a solid coloured track with a glass lens riding on it.
 *
 * The glass is the *knob*, not the track — that is the whole effect. Its lip bezel spans the
 * full radius, so there is no flat middle: the rim bends the backdrop inward while the concave
 * centre pushes it outward, which magnifies whatever sits behind. Parked at either end of the
 * track, the lens sits over that end's curved rim, so what it magnifies is the track's own
 * edge — the switch demonstrates the effect on itself and does not need anything interesting
 * behind it to do so.
 *
 * A real checkbox does the work — visually hidden, but still what the label points at, what
 * the keyboard drives, and what a screen reader announces (`role="switch"`, so it reads as
 * on/off rather than checked/unchecked). The glass is decoration layered over it.
 */
defineProps({
  modelValue: { type: Boolean, required: true },
  label: { type: String, required: true },
  hint: { type: String, default: '' },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <!-- gap-3, wider than the list's gap-2.5: the lens overhangs the track by 3px and slides
       17px right when on, so the usable clearance to the label is gap minus the overhang. -->
  <label
    class="flex cursor-pointer items-center gap-3 rounded-lg p-1.5 transition-colors
           hover:bg-gray-500/10">
    <input
      type="checkbox"
      role="switch"
      class="peer sr-only"
      :checked="modelValue"
      @change="$emit('update:modelValue', $event.target.checked)" />

    <!-- The track is a plain fill: solid enough to give the lens a strong edge to bend. -->
    <span
      class="switch-track relative block h-4 w-11 shrink-0 rounded-full transition-colors
             duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-orange-500/70
             peer-focus-visible:ring-offset-1 peer-focus-visible:ring-offset-transparent"
      :class="modelValue
        ? 'bg-orange-500/90'
        : 'bg-gray-300/80 dark:bg-gray-600/70'">
      <!--
        Proportions come straight off the reference switch, which is a wide pill carrying a
        wide capsule — not a circle. Measured there: track 160x60 (2.67:1), lens 123x83
        (1.48:1), lens 77% of the track's width and 138% of its height. This is that shape at
        a size that suits a dropdown row: 44x16 track (2.75:1) with a 33x22 lens (1.50:1), at
        75% and 138%. A circular knob was the thing that kept this looking like an ordinary
        switch however hard the refraction was pushed.

        Geometry: 44x16 track, 33x22 lens overhanging 3px on every side, so it travels
        44 - 33 + 6 = 17px. Change one and the others must follow.

        How far it overhangs is the whole ballgame, not a detail. A lens sitting wholly inside
        the track has nothing but one flat colour behind it, and magnifying a uniform field
        shows you precisely nothing — that version rendered pixel-identical with the filter
        switched off. What you actually see is the track's top and bottom edges passing under
        the glass and bowing, so the lens has to hang past them to take them in.

        radius 11 = half the lens's short axis, and bezel 11 matches it, so across the short
        axis the lip runs edge to centre with no flat zone — the concave middle is what does
        the magnifying, and the track's edges sit 3px in, right in the convex rim that bends
        them hardest.

        thickness 7 keeps the bend proportional to the smaller lens: displacement works out at
        8.3px, or 0.75 of the half-height, which is what the larger version had.
      -->
      <LiquidGlass
        :radius="11"
        :bezel="11"
        :thickness="7"
        :refractive-index="RIM_IOR"
        :blur="0.2"
        :saturate="1.05"
        bezel-profile="lip"
        :page-backdrop="false"
        class="switch-knob absolute -left-[3px] -top-[3px] h-[22px] w-[33px] rounded-full
               transition-transform duration-300 ease-out"
        :class="modelValue ? 'translate-x-[17px]' : 'translate-x-0'" />
    </span>

    <span class="min-w-0">
      <span class="block text-xs font-medium text-gray-700 dark:text-gray-300">{{ label }}</span>
      <!-- A step darker than the picker's list hints: these sit on a deliberately translucent
           strip with the page pattern showing through, and gray-500 dipped under 4.5:1 there. -->
      <span v-if="hint" class="block truncate text-[10px] text-gray-600 dark:text-gray-300">
        {{ hint }}
      </span>
    </span>
  </label>
</template>

<style scoped>
/* A groove: darker at the top edge, so the track reads as recessed under the lens. */
.switch-track {
  box-shadow:
    inset 0 1px 1.5px rgba(17, 24, 39, 0.25),
    inset 0 -1px 0.5px rgba(255, 255, 255, 0.25);
}

/**
 * The lens itself. Almost no fill — what you see inside it is the track behind, magnified —
 * plus the two things that make a lens read as solid glass: a lit top rim and a drop shadow
 * that separates it from the track it floats on.
 */
.switch-knob {
  background-color: rgba(255, 255, 255, 0.1);
  box-shadow:
    0 1px 3px rgba(17, 24, 39, 0.4),
    0 0 0 0.5px rgba(17, 24, 39, 0.25),
    inset 0 1px 0.5px rgba(255, 255, 255, 0.9),
    inset 0 -1px 1px rgba(255, 255, 255, 0.4);
}

:global(.dark) .switch-knob {
  background-color: rgba(255, 255, 255, 0.07);
  box-shadow:
    0 1px 3px rgba(0, 0, 0, 0.6),
    0 0 0 0.5px rgba(0, 0, 0, 0.45),
    inset 0 1px 0.5px rgba(255, 255, 255, 0.65),
    inset 0 -1px 1px rgba(255, 255, 255, 0.25);
}

/**
 * No SVG filter (anything but Chromium): without the refraction the lens is just a translucent
 * disc with the track's end sitting flat inside it, which reads as a broken knob rather than a
 * glass one. Fall back to a conventional opaque knob instead.
 *
 * Keyed off the class LiquidGlass sets, not off `@supports`: every engine claims to support
 * `backdrop-filter: url()`, so an `@supports not (...)` block here would never once match on
 * the browsers that actually need it.
 */
.switch-knob.no-liquid-glass {
  background-color: #fff;
}

:global(.dark) .switch-knob.no-liquid-glass {
  background-color: #f3f4f6;
}
</style>
