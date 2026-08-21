<script setup>
import * as THREE from 'three'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { PLANETS, bodyScale, orbitFraction, orbitPeriod } from '@/composables/solarSystem'

/**
 * The solar system as actual geometry, rendered by three.js — the 3D counterpart to the SVG
 * pattern, drawing the same eight planets from the same shared data.
 *
 * The whole reason to do it this way: in the SVG version the tilted plane is a `scale(1 0.42)`,
 * and because that squash lives in the same frame the orbits rotate in, every body needs an
 * equal and opposite rotation to avoid smearing into an ellipse as it travels. Here the tilt
 * is the *camera*, so it applies once to the finished scene. A planet is a sphere from every
 * angle for free, and an orbit is a plain rotation about the Y axis with nothing to undo.
 */
const props = defineProps({
  /** Thumbnail mode: one frame at a small size, no animation loop. */
  preview: { type: Boolean, default: false },
})

const LAYOUT = {
  outer: 100, // Neptune's orbit, in world units — everything else is relative to this
  inner: 0.13, // Mercury's orbit, as a fraction of Neptune's
  unit: 1.6, // world units per √(Earth radius)
  tilt: 0.42, // camera elevation above the ecliptic, in radians (~24°)
  fov: 45,
  orbitAlpha: 0.5,
  moonAlpha: 0.75,
  color: 0xf97316, // orange-500, the same --line the other patterns use
}

const host = ref(null)

let renderer = null
let scene = null
let camera = null
let frameId = 0
let observer = null
let motionQuery = null
let startedAt = 0

/** Every geometry and material made here, so unmount can hand them all back. */
const owned = []
function own(resource) {
  owned.push(resource)
  return resource
}

/** Pivots to spin each frame: planets about the Sun, moons about their planet. */
const spinning = []

function ringGeometry(radius, segments = 128) {
  const points = []
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2
    points.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius))
  }
  return own(new THREE.BufferGeometry().setFromPoints(points))
}

function build() {
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(LAYOUT.fov, 1, 0.1, 4000)

  /*
   * Lit from the Sun, with `decay: 0`. Physically a point light falls off with the square of
   * the distance, which would leave Neptune unlit at 7.7x Earth's orbit — true to life and
   * useless as a picture. A constant falloff keeps every planet showing the same crescent.
   */
  const sunlight = new THREE.PointLight(0xffd9b0, 2.4, 0, 0)
  scene.add(sunlight)
  scene.add(new THREE.AmbientLight(LAYOUT.color, 0.55))

  // The Sun itself is unlit — it is the thing doing the lighting.
  const sun = new THREE.Mesh(
    own(new THREE.SphereGeometry(LAYOUT.unit * 2.6, 24, 16)),
    own(new THREE.MeshBasicMaterial({ color: LAYOUT.color }))
  )
  scene.add(sun)

  const orbitMaterial = own(
    new THREE.LineBasicMaterial({
      color: LAYOUT.color,
      transparent: true,
      opacity: LAYOUT.orbitAlpha,
    })
  )
  const moonRingMaterial = own(
    new THREE.LineBasicMaterial({
      color: LAYOUT.color,
      transparent: true,
      opacity: LAYOUT.moonAlpha,
    })
  )
  const bodyMaterial = own(new THREE.MeshLambertMaterial({ color: LAYOUT.color }))

  for (const planet of PLANETS) {
    const radius =
      LAYOUT.outer * (LAYOUT.inner + orbitFraction(planet.au) * (1 - LAYOUT.inner))
    const bodyRadius = LAYOUT.unit * bodyScale(planet.size)

    scene.add(new THREE.LineLoop(ringGeometry(radius), orbitMaterial))

    // Pivot at the Sun; the planet hangs off it at its orbital radius, so spinning the pivot
    // about Y walks the planet round the orbit.
    const pivot = new THREE.Group()
    pivot.rotation.y = planet.angle
    scene.add(pivot)

    const holder = new THREE.Group()
    holder.position.x = radius
    pivot.add(holder)
    holder.add(
      new THREE.Mesh(own(new THREE.SphereGeometry(bodyRadius, 20, 14)), bodyMaterial)
    )

    spinning.push({ pivot, period: orbitPeriod(planet.year), start: planet.angle })

    for (const moon of planet.moons) {
      // Clear of the planet's own surface, whatever the ratio asks for.
      const ring = Math.max(bodyRadius + LAYOUT.unit * 0.9, bodyRadius * moon.d)
      holder.add(new THREE.LineLoop(ringGeometry(ring, 64), moonRingMaterial))

      const moonPivot = new THREE.Group()
      moonPivot.rotation.y = moon.a
      holder.add(moonPivot)

      const moonBody = new THREE.Mesh(
        own(new THREE.SphereGeometry(Math.max(bodyRadius * moon.s, LAYOUT.unit * 0.22), 12, 8)),
        bodyMaterial
      )
      moonBody.position.x = ring
      moonPivot.add(moonBody)

      // A moon frozen on a ring that is plainly a ring reads as broken, so they run too — on
      // the same clock, at roughly the period the ring's size implies.
      spinning.push({ pivot: moonPivot, period: orbitPeriod(0.05 * moon.d), start: moon.a })
    }
  }

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !props.preview })
  renderer.setPixelRatio(props.preview ? 1 : Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)
  host.value.appendChild(renderer.domElement)
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
}

/**
 * Pull the camera back far enough that the whole of Neptune's orbit fits.
 *
 * Worth doing properly rather than by the flat-projection estimate — that treats the tilted
 * disc as an ellipse `outer` wide by `outer × sin(tilt)` tall, which is what it would be
 * under an orthographic camera. Under perspective the near edge of the disc is closer to the
 * lens than the far edge and projects much larger, so that estimate leaves the nearest orbit
 * hanging off the bottom of the screen.
 *
 * For a point at angle θ on the outer ring, in camera space:
 *   depth = d − R·cos(tilt)·sin θ,  x = R·cos θ,  y = −R·sin(tilt)·sin θ
 * and it is on screen while |x| ≤ depth·tan(halfH) and |y| ≤ depth·tan(halfV). Solving each
 * for d and taking the worst θ gives the distance that fits every point exactly.
 */
function frameCamera(width, height) {
  const aspect = width / Math.max(1, height)
  const halfV = THREE.MathUtils.degToRad(LAYOUT.fov / 2)
  const halfH = Math.atan(Math.tan(halfV) * aspect)
  const tanH = Math.tan(halfH)
  const tanV = Math.tan(halfV)

  const R = LAYOUT.outer
  const cosT = Math.cos(LAYOUT.tilt)
  const sinT = Math.sin(LAYOUT.tilt)

  let distance = 0
  for (let i = 0; i < 180; i++) {
    const theta = (i / 180) * Math.PI * 2
    const behind = R * cosT * Math.sin(theta)
    distance = Math.max(
      distance,
      behind + (R * Math.abs(Math.cos(theta))) / tanH,
      behind + (R * sinT * Math.abs(Math.sin(theta))) / tanV
    )
  }
  distance *= 1.06 // a little air, so the outermost orbit is not flush with the edge

  camera.aspect = aspect
  camera.position.set(0, distance * sinT, distance * cosT)
  camera.lookAt(0, 0, 0)
  camera.updateProjectionMatrix()
}

function resize() {
  if (!renderer || !host.value) return
  const { clientWidth: w, clientHeight: h } = host.value
  if (w < 2 || h < 2) return
  renderer.setSize(w, h, false)
  frameCamera(w, h)
  if (!frameId) renderer.render(scene, camera) // keep a still frame current
}

function tick() {
  frameId = requestAnimationFrame(tick)
  const elapsed = (performance.now() - startedAt) / 1000
  for (const s of spinning) s.pivot.rotation.y = s.start - (elapsed / s.period) * Math.PI * 2
  renderer.render(scene, camera)
}

function start() {
  if (frameId) return
  startedAt = performance.now()
  frameId = requestAnimationFrame(tick)
}

function stop() {
  cancelAnimationFrame(frameId)
  frameId = 0
}

function applyMotionPreference() {
  if (props.preview || motionQuery?.matches) {
    stop()
    renderer?.render(scene, camera)
  } else {
    start()
  }
}

onMounted(() => {
  build()
  resize()

  observer = new ResizeObserver(resize)
  observer.observe(host.value)

  if (window.matchMedia) {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    motionQuery.addEventListener('change', applyMotionPreference)
  }
  applyMotionPreference()
})

onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  motionQuery?.removeEventListener('change', applyMotionPreference)

  // A WebGL context is not garbage: released explicitly, or it sits there until the browser
  // evicts the oldest one — and the picker builds a second context every time it opens.
  for (const resource of owned) resource.dispose()
  owned.length = 0
  spinning.length = 0
  renderer?.domElement.remove()
  renderer?.dispose()
  renderer?.forceContextLoss()
  renderer = null
  scene = null
  camera = null
})
</script>

<template>
  <div ref="host" class="h-full w-full" aria-hidden="true" />
</template>
