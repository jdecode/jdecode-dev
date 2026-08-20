/**
 * Displacement-map generator for the liquid-glass effect.
 *
 * Method follows kube.io/blog/liquid-glass-css-svg: model the panel as a slab of glass
 * whose edge (the "bezel") is a convex squircle, refract a vertical view ray through that
 * surface with Snell's law, and record how far sideways it lands on the background plane.
 * Those offsets are baked into an RGBA image — R = x offset, G = y offset, 128 = no shift —
 * which <feDisplacementMap> then uses to bend the backdrop.
 *
 * Pure DOM/maths, no Vue: LiquidGlass.vue drives it, and it can be exercised from node.
 */

/** Sample count along the bezel radius; 128 entries = the reference's 127 steps + endpoint. */
const SAMPLES = 128

/** Apple's profile: y = ⁴√(1 - (1-x)⁴). Softer normals than a circle, so the rim reads smooth. */
export function convexSquircle(x) {
  const c = 1 - x
  return Math.pow(1 - c * c * c * c, 0.25)
}

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)

/**
 * Signed lateral offsets across the bezel, normalised to [-1, 1] and measured along the
 * *outward* normal — the axis the map encodes.
 *
 * x runs 0 (outer border, glass thickness ~0) → 1 (inner edge of the bezel, full thickness).
 * A convex bezel bends the ray inward, so these come out negative: the rim samples the
 * backdrop from further inside and magnifies it toward the edge, the way a cabochon does.
 */
export function refractionProfile({ bezel, thickness, refractiveIndex }) {
  const offsets = new Float64Array(SAMPLES)
  const eta = 1 / refractiveIndex
  const delta = 0.001

  for (let i = 0; i < SAMPLES; i++) {
    const x = i / (SAMPLES - 1)
    const height = thickness * convexSquircle(x)

    // Surface normal from the profile's derivative. The surface climbs going inward, so
    // the normal (-dy/dx, 1) tilts outward — this is what steers the refracted ray.
    const y1 = convexSquircle(clamp01(x - delta))
    const y2 = convexSquircle(clamp01(x + delta))
    const slope = ((y2 - y1) / (2 * delta)) * (thickness / bezel)
    const len = Math.hypot(-slope, 1)
    const nx = -slope / len
    const ny = 1 / len

    // Refract the vertical view ray I = (0, -1) about that normal (cos θ₁ = N.y here).
    const cos1 = ny
    const k = 1 - eta * eta * (1 - cos1 * cos1)
    if (k < 0) continue // no total internal reflection when entering a denser medium
    const f = eta * cos1 - Math.sqrt(k)
    const tx = f * nx
    const ty = -eta + f * ny

    // Trace from the entry point down to the background plane and record the sideways drift,
    // negated so the value reads along the outward normal that the map encodes.
    offsets[i] = ty < 0 ? -(tx / -ty) * height : 0
  }

  let maxDisplacement = 0
  for (const v of offsets) maxDisplacement = Math.max(maxDisplacement, Math.abs(v))
  if (maxDisplacement > 0) for (let i = 0; i < SAMPLES; i++) offsets[i] /= maxDisplacement

  return { profile: offsets, maxDisplacement }
}

/**
 * Paint the displacement map for a rounded rectangle of `width` × `height`.
 *
 * Direction comes from the gradient of the rounded-rect signed distance field (the outward
 * normal at each pixel); magnitude comes from the refraction profile, indexed by how deep
 * inside the border the pixel sits. Returns a data URI plus the <feDisplacementMap> scale.
 */
export function buildDisplacementMap({
  width,
  height,
  radius,
  bezel,
  thickness,
  refractiveIndex = 1.5,
  pixelRatio = 1,
}) {
  const { profile, maxDisplacement } = refractionProfile({ bezel, thickness, refractiveIndex })

  const w = Math.max(1, Math.round(width * pixelRatio))
  const h = Math.max(1, Math.round(height * pixelRatio))
  const r = Math.min(radius, width / 2, height / 2) * pixelRatio
  const band = bezel * pixelRatio

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(w, h)
  const data = image.data

  const halfW = w / 2
  const halfH = h / 2
  const innerX = halfW - r
  const innerY = halfH - r

  for (let py = 0; py < h; py++) {
    const y = py + 0.5 - halfH
    const signY = y < 0 ? -1 : 1
    const qy = Math.abs(y) - innerY

    for (let px = 0; px < w; px++) {
      const x = px + 0.5 - halfW
      const signX = x < 0 ? -1 : 1
      const qx = Math.abs(x) - innerX

      // Rounded-rect SDF (negative inside) and its gradient — the outward unit normal.
      let sd
      let gx
      let gy
      if (qx > 0 && qy > 0) {
        const l = Math.hypot(qx, qy)
        sd = l - r
        gx = (qx / l) * signX
        gy = (qy / l) * signY
      } else if (qx > qy) {
        sd = qx - r
        gx = signX
        gy = 0
      } else {
        sd = qy - r
        gx = 0
        gy = signY
      }

      const depth = -sd
      let magnitude = 0
      if (depth > 0 && depth < band) {
        magnitude = profile[Math.min(SAMPLES - 1, ((depth / band) * (SAMPLES - 1)) | 0)]
      }

      const o = (py * w + px) * 4
      data[o] = 128 + gx * magnitude * 127
      data[o + 1] = 128 + gy * magnitude * 127
      data[o + 2] = 128
      data[o + 3] = 255
    }
  }

  ctx.putImageData(image, 0, 0)

  // feDisplacementMap maps channel 0→-scale, 128→0, 255→+scale over a [0,1] channel value,
  // so a ±127/255 encoding needs twice the peak offset to travel the full distance.
  return { href: canvas.toDataURL(), scale: 2 * maxDisplacement }
}
