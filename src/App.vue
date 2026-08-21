<script setup>
import ThemeToggle from './components/ThemeToggle.vue'
import SideNav from './components/SideNav.vue'
import BackToTop from './components/BackToTop.vue'
import Header from './components/Header.vue'
import ArchitectureTelemetry from './components/ArchitectureTelemetry.vue'
import TechStack from './components/TechStack.vue'
import Experience from './components/Experience.vue'
import Work from './components/Work.vue'
import Resumes from './components/Resumes.vue'
import Footer from './components/Footer.vue'
import PatternBackground from './components/PatternBackground.vue'
import PatternPicker from './components/PatternPicker.vue'
import ImmersiveBackground from './components/three/ImmersiveBackground.vue'
import { usePattern } from './composables/usePattern'
import { useBackdrop } from './composables/useBackdrop'
import { useSmoothAnchors } from './composables/useSmoothAnchors'

const { pattern } = usePattern()
const { floatingField } = useBackdrop()

useSmoothAnchors()
</script>

<template>
  <div
    class="flex min-h-screen w-full flex-col items-center text-gray-800 transition-colors duration-300 selection:bg-orange-500 selection:text-white dark:text-gray-100 bg-transparent">
    
    <PatternBackground :pattern="pattern" />
    <ImmersiveBackground v-if="floatingField" />

    <!-- Main Content Wrapper: Ensure interactions work above the 3D layer -->
    <div class="relative z-10 w-full flex flex-col items-center pointer-events-auto">
      <PatternPicker />
      <ThemeToggle />
      <SideNav />
      <BackToTop />

      <main class="flex w-full flex-col items-center">
        <Header />
        <ArchitectureTelemetry />
        <TechStack />
        <Experience />
        <Work />
        <Resumes />
      </main>

      <Footer />
    </div>
  </div>
</template>
