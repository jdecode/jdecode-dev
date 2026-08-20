import { ref, watch } from 'vue'
import { FLOATING_FIELD_BY_DEFAULT, ROTATE_BY_DEFAULT } from '@/backdrop.config'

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

export function useBackdrop() {
  return { rotate, floatingField }
}
