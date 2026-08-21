/**
 * The eight planets, shared by both solar-system patterns so the astronomy lives in one place.
 *
 * Two compressions are baked into the helpers below, because drawn true to scale the picture
 * is unusable either in 2D or in 3D:
 *
 *  - Orbit radii are logarithmic. Mercury really sits at 1.3% of Neptune's distance, which on
 *    a 1440px screen is four pixels from the Sun with the inner four planets stacked on top of
 *    each other. A log scale spreads it to 13% while keeping the order and the shape of the
 *    gaps — the wide Mars-to-Jupiter jump the asteroid belt lives in still reads as the widest.
 *  - Body radii are square-rooted. Jupiter is 11.2 Earths, so at true scale it dwarfs a
 *    sub-pixel Mercury; the root pulls that to a ratio the eye can take in at a glance.
 *
 * Moons are not to scale at all — Phobos is 0.3% of Mars and would never survive rounding.
 * They are placed and sized for legibility. Mercury and Venus correctly have none.
 */

/**
 * One Earth year, in seconds. Every other planet is scaled off it by its real period, so the
 * ratios stay true even though the clock does not: Mercury laps in 3.6 minutes, Jupiter takes
 * three hours, and Neptune's 41-hour circuit is effectively a still frame — which is honest,
 * since that is exactly how it looks from here.
 */
export const EARTH_PERIOD = 900

/** au = orbital radius, size = equatorial radius in Earths, angle = where it sits today (rad).
    Moons: d = orbit radius in planet-radii, s = radius as a fraction of the planet. */
export const PLANETS = [
  { name: 'Mercury', au: 0.39, size: 0.383, year: 0.2408, angle: 0.62, moons: [] },
  { name: 'Venus', au: 0.72, size: 0.949, year: 0.6152, angle: 2.44, moons: [] },
  { name: 'Earth', au: 1.0, size: 1.0, year: 1, angle: 4.12, moons: [{ d: 2.7, s: 0.27, a: 0.9 }] },
  {
    name: 'Mars',
    au: 1.52,
    size: 0.532,
    year: 1.8808,
    angle: 5.58,
    moons: [
      { d: 2.5, s: 0.2, a: 2.1 },
      { d: 3.6, s: 0.16, a: 4.7 },
    ],
  },
  {
    name: 'Jupiter',
    au: 5.2,
    size: 11.21,
    year: 11.862,
    angle: 1.15,
    moons: [
      { d: 1.55, s: 0.11, a: 0.4 },
      { d: 1.95, s: 0.1, a: 2.6 },
      { d: 2.45, s: 0.15, a: 3.9 },
      { d: 3.0, s: 0.14, a: 5.5 },
    ],
  },
  {
    name: 'Saturn',
    au: 9.58,
    size: 9.45,
    year: 29.457,
    angle: 3.32,
    moons: [
      { d: 1.75, s: 0.14, a: 1.4 },
      { d: 2.5, s: 0.09, a: 4.3 },
    ],
  },
  {
    name: 'Uranus',
    au: 19.2,
    size: 4.01,
    year: 84.02,
    angle: 5.02,
    moons: [
      { d: 2.0, s: 0.12, a: 0.2 },
      { d: 2.9, s: 0.1, a: 3.4 },
    ],
  },
  { name: 'Neptune', au: 30.1, size: 3.88, year: 164.79, angle: 0.22, moons: [{ d: 2.4, s: 0.17, a: 2.2 }] },
]

/** Where a planet's orbit falls between Mercury (0) and Neptune (1), log-compressed. */
const LOG_LO = Math.log(PLANETS[0].au)
const LOG_SPAN = Math.log(PLANETS[PLANETS.length - 1].au) - LOG_LO

export function orbitFraction(au) {
  return (Math.log(au) - LOG_LO) / LOG_SPAN
}

/** A body's drawn radius, in units of "one Earth", square-root compressed. */
export function bodyScale(sizeInEarths) {
  return Math.sqrt(sizeInEarths)
}

/** Seconds for one orbit, at this clock. */
export function orbitPeriod(years) {
  return EARTH_PERIOD * years
}
