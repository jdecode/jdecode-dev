/**
 * Backdrop defaults and motion tuning.
 *
 * The two booleans are only the *starting* state — the picker in the top-left corner lets a
 * visitor flip either one, and that choice is remembered. Everything below them is tuning that
 * stays in the code: taste decisions, not visitor settings.
 */

/**
 * Whether the pattern sways to begin with.
 *
 * Off by default, so a first-time visitor gets a still page and the checkbox under the pattern
 * picker turns it on. It costs a compositor pass per frame, and the glass panels sample the
 * backdrop through `backdrop-filter`, so each of those re-renders along with it.
 */
export const ROTATE_BY_DEFAULT = false

/**
 * Whether the Three.js particle field — the drifting spots and the lines joining them — is
 * mounted to begin with. Off by default: a first-time visitor gets the quiet page, and the
 * checkbox under the pattern picker brings the field back.
 *
 * While it is off, the mount and the render loop are skipped entirely; `three` is bundled
 * either way, so this quietens the page rather than slimming the build.
 */
export const FLOATING_FIELD_BY_DEFAULT = false

/** Pivot for both motions, in px from the page's top-left corner. */
export const PATTERN_PIVOT = { x: 100, y: 200 }

/**
 * How the backdrop moves while the rotate switch is on.
 *
 * The turn is a sway, not a spin: out to `angle` either side of centre and back, which averages
 * a little under 2° every ten seconds and peaks around 2.6°. Enough to read as movement if you
 * watch it, not enough to pull the eye off the text. A true revolution would need the layer
 * sized to the whole circle it sweeps — several times the viewport — and every pattern would
 * then be composed for that square rather than for the page you actually see.
 *
 * The drift is left where it was, ultra slow and on its own clock, so the pair only returns to
 * the same pose every half hour or so and the motion never reads as a short loop.
 */
export const PATTERN_MOTION = {
  angle: 3, // degrees either side of centre
  turnPeriod: 72, // seconds for one there-and-back
  driftX: 16, // px either side of centre
  driftY: 10,
  driftPeriod: 540, // seconds
}
