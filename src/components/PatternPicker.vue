<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import PatternBackground from './PatternBackground.vue'
import { usePattern } from '@/composables/usePattern'

/**
 * Backdrop picker. Collapsed it is just a thumbnail of what the page is currently wearing;
 * open it lists every pattern as the same thumbnail. Each swatch is a real PatternBackground
 * in preview mode, so a thumbnail can never drift out of sync with what it selects.
 */
const { pattern, patterns, presetFor } = usePattern()

const open = ref(false)
const root = ref(null)

const current = computed(() => presetFor(pattern.value))

function choose(id) {
  // The preset rides along: opacity (and anything else added to it) changes with the pattern.
  pattern.value = id
  open.value = false
}

function onPointerDown(event) {
  if (open.value && root.value && !root.value.contains(event.target)) open.value = false
}

function onKeydown(event) {
  if (event.key === 'Escape' && open.value) {
    open.value = false
    root.value?.querySelector('[data-pattern-toggle]')?.focus()
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div ref="root" class="fixed left-4 top-4 z-50">
    <button
      type="button"
      data-pattern-toggle
      :aria-expanded="open ? 'true' : 'false'"
      aria-haspopup="listbox"
      :aria-label="`Backdrop pattern: ${current.label}. Choose another`"
      :title="`Backdrop: ${current.label}`"
      class="flex items-center gap-1.5 rounded-md border border-gray-300 bg-white/80 p-1.5 backdrop-blur
             transition-colors hover:border-orange-500 dark:border-gray-700 dark:bg-gray-800/80
             dark:hover:border-orange-500"
      @click="open = !open">
      <span
        class="relative block h-6 w-8 overflow-hidden rounded-[3px] border border-gray-200 bg-white
               dark:border-gray-700 dark:bg-gray-900">
        <PatternBackground :pattern="pattern" preview />
      </span>
      <svg
        class="h-3 w-3 shrink-0 text-gray-500 transition-transform dark:text-gray-400"
        :class="open && 'rotate-180'"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        aria-hidden="true">
        <path d="M3 4.5 6 7.5 9 4.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <div
      v-if="open"
      role="listbox"
      aria-label="Backdrop pattern"
      class="absolute left-0 top-full mt-2 w-64 rounded-xl border border-gray-200 bg-white/90 p-1.5
             shadow-xl backdrop-blur-md dark:border-gray-700 dark:bg-gray-900/90">
      <button
        v-for="option in patterns"
        :key="option.id"
        type="button"
        role="option"
        :aria-selected="option.id === pattern ? 'true' : 'false'"
        class="flex w-full items-center gap-2.5 rounded-lg p-1.5 text-left transition-colors"
        :class="option.id === pattern
          ? 'bg-orange-500/10 text-orange-700 dark:text-orange-400'
          : 'text-gray-700 hover:bg-gray-500/10 dark:text-gray-300'"
        @click="choose(option.id)">
        <span
          class="relative block h-8 w-11 shrink-0 overflow-hidden rounded-[4px] border bg-white
                 dark:bg-gray-900"
          :class="option.id === pattern
            ? 'border-orange-500'
            : 'border-gray-200 dark:border-gray-700'">
          <PatternBackground :pattern="option.id" preview />
        </span>
        <span class="min-w-0">
          <span class="block text-xs font-medium">{{ option.label }}</span>
          <span class="block truncate text-[10px] text-gray-500 dark:text-gray-400">
            {{ option.hint }}
          </span>
        </span>
      </button>
    </div>
  </div>
</template>
