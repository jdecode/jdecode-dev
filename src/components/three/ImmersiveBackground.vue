<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import * as THREE from 'three'
import { useTheme } from '@/composables/useTheme'

const container = ref(null)
const { theme } = useTheme()

let scene, camera, renderer, particles, linesMesh
let animationFrameId
let mouse = new THREE.Vector2(0, 0)
let scrollY = 0
let windowHalfX = window.innerWidth / 2
let windowHalfY = window.innerHeight / 2

// Configuration
const particleCount = 200
const maxDistance = 150

// Colors
const colors = {
  light: {
    background: 0xffffff, // will be transparent, let html bg handle or we clear with alpha
    particle: 0xf97316, // orange-500
    line: 0xf97316
  },
  dark: {
    background: 0x111827, // gray-900 (transparent)
    particle: 0xf97316,
    line: 0xf97316
  }
}

const getColors = () => colors[theme.value === 'dark' ? 'dark' : 'light']

onMounted(() => {
  init()
  animate()
  
  window.addEventListener('resize', onWindowResize)
  document.addEventListener('mousemove', onDocumentMouseMove)
  window.addEventListener('scroll', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onWindowResize)
  document.addEventListener('mousemove', onDocumentMouseMove)
  window.removeEventListener('scroll', onScroll)
  
  cancelAnimationFrame(animationFrameId)
  
  if (renderer) {
    renderer.dispose()
    if (container.value && renderer.domElement) {
      container.value.removeChild(renderer.domElement)
    }
  }
  if (particles) {
    particles.geometry.dispose()
    particles.material.dispose()
  }
  if (linesMesh) {
    linesMesh.geometry.dispose()
    linesMesh.material.dispose()
  }
})

watch(theme, () => {
  if (!scene) return
  const currentColors = getColors()
  
  // We keep background transparent so CSS background can show, but just in case
  // renderer.setClearColor(currentColors.background, 0)
  
  particles.material.color.setHex(currentColors.particle)
  linesMesh.material.color.setHex(currentColors.line)
})

function init() {
  scene = new THREE.Scene()
  // scene.fog = new THREE.FogExp2(0x000000, 0.001)

  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 2000)
  camera.position.z = 800

  // Particles
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array(particleCount * 3)
  const velocities = []

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 2000
    positions[i * 3 + 1] = (Math.random() - 0.5) * 2000
    positions[i * 3 + 2] = (Math.random() - 0.5) * 2000

    velocities.push({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: (Math.random() - 0.5) * 2
    })
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  // Save velocities on geometry for animation
  geometry.userData = { velocities }

  const currentColors = getColors()

  const particleMaterial = new THREE.PointsMaterial({
    color: currentColors.particle,
    size: 4,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true
  })

  particles = new THREE.Points(geometry, particleMaterial)
  scene.add(particles)

  // Lines
  const lineGeometry = new THREE.BufferGeometry()
  // Initialize with empty array, will be updated in animation loop
  lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(0), 3))
  
  const lineMaterial = new THREE.LineBasicMaterial({
    color: currentColors.line,
    transparent: true,
    opacity: 0.15
  })
  
  linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial)
  scene.add(linesMesh)

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.setSize(window.innerWidth, window.innerHeight)
  // set background transparent
  renderer.setClearColor(0x000000, 0)
  
  container.value.appendChild(renderer.domElement)
}

function onWindowResize() {
  windowHalfX = window.innerWidth / 2
  windowHalfY = window.innerHeight / 2

  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()

  renderer.setSize(window.innerWidth, window.innerHeight)
}

function onDocumentMouseMove(event) {
  mouse.x = event.clientX - windowHalfX
  mouse.y = event.clientY - windowHalfY
}

function onScroll() {
  scrollY = window.scrollY
}

function animate() {
  animationFrameId = requestAnimationFrame(animate)
  render()
}

function render() {
  // Move camera based on mouse and scroll
  const targetX = mouse.x * 0.5
  const targetY = -mouse.y * 0.5 - scrollY * 0.5
  
  camera.position.x += (targetX - camera.position.x) * 0.05
  camera.position.y += (targetY - camera.position.y) * 0.05
  camera.lookAt(scene.position)

  // Animate particles
  const positions = particles.geometry.attributes.position.array
  const velocities = particles.geometry.userData.velocities
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] += velocities[i].x
    positions[i * 3 + 1] += velocities[i].y
    positions[i * 3 + 2] += velocities[i].z
    
    // Bounce off invisible walls
    if (Math.abs(positions[i * 3]) > 1000) velocities[i].x *= -1
    if (Math.abs(positions[i * 3 + 1]) > 1000) velocities[i].y *= -1
    if (Math.abs(positions[i * 3 + 2]) > 1000) velocities[i].z *= -1
  }
  particles.geometry.attributes.position.needsUpdate = true

  // Update lines connecting nearby particles
  let linePositions = []
  
  // N^2 loop is ok for 200 particles (40,000 iterations), but optimize a bit
  for (let i = 0; i < particleCount; i++) {
    for (let j = i + 1; j < particleCount; j++) {
      const dx = positions[i * 3] - positions[j * 3]
      const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
      const dz = positions[i * 3 + 2] - positions[j * 3 + 2]
      const distSq = dx * dx + dy * dy + dz * dz
      
      if (distSq < maxDistance * maxDistance) {
        linePositions.push(
          positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
          positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
        )
      }
    }
  }
  
  linesMesh.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))

  scene.rotation.y += 0.001
  scene.rotation.x += 0.0005

  renderer.render(scene, camera)
}
</script>

<template>
  <div ref="container" class="fixed inset-0 z-0 pointer-events-none"></div>
</template>
