import { readonly, ref } from 'vue'

/**
 * Reactive view of the shared `jd-theme` contract.
 *
 * The source of truth is the inline script in index.html: it resolves the theme and paints
 * `<html>` before Vue mounts (so there is no flash of the wrong theme), owns the localStorage
 * key, follows the OS setting while no override is stored, and syncs changes across tabs.
 * This module only mirrors that state into a ref, so templates can react to it — the gallery
 * needs it to swap between the light and dark thumbnail sets.
 */

function deviceTheme() {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

const theme = ref(deviceTheme())

// subscribe() fires immediately with the resolved theme, so this also seeds the initial value.
if (typeof window !== 'undefined' && window.jdTheme) {
  window.jdTheme.subscribe((t) => {
    theme.value = t
  })
}

export function useTheme() {
  return {
    theme: readonly(theme),
    toggle: () => window.jdTheme?.toggle(),
  }
}
