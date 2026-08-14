<script setup>
import ThemeToggle from './components/ThemeToggle.vue'
import SideNav from './components/SideNav.vue'
import BackToTop from './components/BackToTop.vue'
import Header from './components/Header.vue'
import TechStack from './components/TechStack.vue'
import Experience from './components/Experience.vue'
import Work from './components/Work.vue'
import Resumes from './components/Resumes.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div
    class="flex min-h-screen w-full flex-col items-center bg-stone-50 text-gray-800 transition-colors duration-300 selection:bg-orange-500 selection:text-white dark:bg-gray-900 dark:text-gray-100">
    <ThemeToggle />
    <SideNav />
    <BackToTop />

    <main class="flex w-full flex-col items-center">
      <Header />
      <TechStack />
      <Experience />
      <Work />
      <Resumes />
    </main>

    <Footer />
  </div>
</template>
