<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { theme, toggle } = useTheme()

/**
 * `D` (either case) toggles the theme. Bare key only: modifier combos stay with the browser
 * (Ctrl/Cmd+D is bookmark), and typing into a field or a contenteditable is never a shortcut.
 */
function onKeydown(event) {
  if (event.key.toLowerCase() !== 'd') return
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return

  const el = event.target
  if (el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return

  event.preventDefault()
  toggle()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <!-- Labelled by destination, not current state: it says what clicking will give you. -->
  <button
    type="button"
    data-theme-toggle
    :aria-pressed="theme === 'dark' ? 'true' : 'false'"
    :title="theme === 'dark' ? 'Switch to light mode (D)' : 'Switch to dark mode (D)'"
    aria-label="Switch between light and dark theme (keyboard shortcut: D)"
    aria-keyshortcuts="d"
    class="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-md border px-3 py-2
           font-mono text-xs tracking-wide transition-colors
           border-gray-300 bg-white/80 text-gray-600 backdrop-blur
           hover:border-orange-500 hover:text-orange-600
           dark:border-gray-700 dark:bg-gray-800/80 dark:text-gray-400
           dark:hover:border-orange-500 dark:hover:text-orange-400"
    @click="toggle()">
    <span aria-hidden="true">{{ theme === 'dark' ? '☀' : '◐' }}</span>
    <span class="hidden sm:inline">{{ theme === 'dark' ? 'light' : 'dark' }}</span>
  </button>
</template>
