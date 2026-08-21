import { ref, watch } from 'vue'

/**
 * The backdrop pattern the page is wearing, and the settings that travel with it.
 *
 * Each pattern needs a different weight to sit right: the vortex is solid shapes and shouts at
 * the opacity a hairline grid needs, dots are single pixels and disappear at it. So opacity is
 * part of the preset rather than one global value — picking a pattern applies its whole
 * setting bundle, not just the shape.
 */
export const PATTERNS = [
  {
    id: 'vortex',
    label: 'Vortex',
    hint: 'Spiral blades pinching to a focus',
    opacity: { light: 0.13, dark: 0.1 },
  },
  {
    id: 'orbit',
    label: 'Orbit',
    hint: 'Elliptical shells from an off-page focus',
    opacity: { light: 0.15, dark: 0.11 },
  },
  {
    id: 'solar-system',
    label: 'Solar System',
    hint: 'Eight orbits, planets and their moons',
    opacity: { light: 0.3, dark: 0.2 },
  },
  {
    id: '3d-solar-system',
    label: '3D Solar System',
    hint: 'The same system, as real geometry',
    opacity: { light: 0.32, dark: 0.24 },
  },
  {
    id: 'flow',
    label: 'Flow',
    hint: 'Strata sweeping across, never crossing',
    opacity: { light: 0.26, dark: 0.15 },
  },
  {
    id: 'waves',
    label: 'Waves',
    hint: 'Long curved sweeps, both axes',
    opacity: { light: 0.22, dark: 0.12 },
  },
  {
    id: 'mesh',
    label: 'Mesh',
    hint: 'The same curves woven tight',
    opacity: { light: 0.16, dark: 0.09 },
  },
  {
    id: 'isometric',
    label: 'Isometric',
    hint: 'Drafting lattice, three families at 60°',
    opacity: { light: 0.17, dark: 0.1 },
  },
  {
    id: 'circuit',
    label: 'Circuit',
    hint: 'Board traces with via pads',
    opacity: { light: 0.18, dark: 0.12 },
  },
  {
    id: 'dots',
    label: 'Dots',
    hint: 'Node matrix with heavier nodes',
    opacity: { light: 0.3, dark: 0.18 },
  },
  {
    id: 'blueprint',
    label: 'Blueprint',
    hint: 'Fine ruling with major lines',
    opacity: { light: 0.14, dark: 0.08 },
  },
  {
    id: 'grid',
    label: 'Grid',
    hint: 'Plain 48px squares',
    opacity: { light: 0.2, dark: 0.1 },
  },
  {
    id: 'none',
    label: 'None',
    hint: 'Plain background, no pattern',
    // Nothing is drawn for this one, so the weight is moot — it is here only so every
    // preset has the same shape and presetFor() never hands back an entry without it.
    opacity: { light: 0, dark: 0 },
  },
]

const KEY = 'jd-pattern'
const DEFAULT = 'none'

function stored() {
  try {
    const v = localStorage.getItem(KEY)
    return PATTERNS.some((p) => p.id === v) ? v : null
  } catch (e) {
    return null
  }
}

const pattern = ref(stored() ?? DEFAULT)

watch(pattern, (v) => {
  try {
    localStorage.setItem(KEY, v)
  } catch (e) {
    /* private mode — the choice just won't outlive the session */
  }
})

/** Falls back to the default's settings rather than throwing on an unknown id. */
export function presetFor(id) {
  return PATTERNS.find((p) => p.id === id) ?? PATTERNS.find((p) => p.id === DEFAULT)
}

export function usePattern() {
  return { pattern, patterns: PATTERNS, presetFor }
}
