import { computed, ref, watch } from 'vue'
import { FLOATING_FIELD_BY_DEFAULT, ROTATE_BY_DEFAULT } from '@/backdrop.config'
import { usePattern } from './usePattern'

/**
 * The two backdrop switches a visitor can flip, from the checkboxes under the pattern picker.
 *
 * Module-level refs, like the pattern itself: the picker writes them, PatternBackground and
 * App read them, and nothing has to thread props through the tree. Both remember their state
 * the same way the pattern choice does.
 */
const KEYS = {
  rotate: 'jd-backdrop-rotate',
  floatingField: 'jd-backdrop-field',
}

/** An absent key means "never chosen" and falls back to the config default, not to false. */
function stored(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v === null ? fallback : v === '1'
  } catch (e) {
    return fallback
  }
}

const rotate = ref(stored(KEYS.rotate, ROTATE_BY_DEFAULT))
const floatingField = ref(stored(KEYS.floatingField, FLOATING_FIELD_BY_DEFAULT))

function persist(key) {
  return (v) => {
    try {
      localStorage.setItem(key, v ? '1' : '0')
    } catch (e) {
      /* private mode — the choice just won't outlive the session */
    }
  }
}

watch(rotate, persist(KEYS.rotate))
watch(floatingField, persist(KEYS.floatingField))

const { pattern } = usePattern()

/**
 * True when there is nothing behind the glass panels but one flat colour — no pattern, no
 * particle field. Refracting a flat colour cannot produce anything, so the panels can drop
 * their `backdrop-filter` entirely in this state, and that is worth real money: a
 * `backdrop-filter` has to re-sample everything painted behind it, and while the page scrolls
 * that changes every frame and nothing can be cached. Measured on a steady scroll, the fifteen
 * panels take the page from a 16.7ms frame to a 48.8ms one, dropping 42 of 45 frames.
 *
 * Turning them off here is free visually: on a flat backdrop, filtered and unfiltered renders
 * differ by at most one channel unit out of 255, in both themes.
 */
const backdropIsPlain = computed(() => pattern.value === 'none' && !floatingField.value)

export function useBackdrop() {
  return { rotate, floatingField, backdropIsPlain }
}
