<script setup>
import { useTheme } from '@/composables/useTheme'

const { theme, toggle } = useTheme()
</script>

<template>
  <!-- Labelled by destination, not current state: it says what clicking will give you. -->
  <button
    type="button"
    data-theme-toggle
    :aria-pressed="theme === 'dark' ? 'true' : 'false'"
    :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
    aria-label="Switch between light and dark theme"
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
