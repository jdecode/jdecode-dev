<script setup>
import ThemeToggle from './components/ThemeToggle.vue'
import Header from './components/Header.vue'
import MetricsOverview from './components/MetricsOverview.vue'
import Resumes from './components/Resumes.vue'
import ExperienceTimeline from './components/ExperienceTimeline.vue'
import SkillsRadar from './components/SkillsRadar.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="min-h-screen bg-stone-50 text-gray-800 dark:bg-gray-900 dark:text-gray-100 flex flex-col items-center selection:bg-orange-500 selection:text-white transition-colors duration-300">
    <ThemeToggle />
    
    <main class="w-full flex flex-col items-center">
      <Header />
      <MetricsOverview />
      <Resumes />
      <ExperienceTimeline />
      <SkillsRadar />
      <ProjectsSection />
    </main>

    <Footer />
  </div>
</template>
