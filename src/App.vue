<script setup>
import Footer from './components/Footer.vue'
import Header from './components/Header.vue'
import Resumes from './components/Resumes.vue'
import ThemeToggle from './components/ThemeToggle.vue'
</script>

<template>
  <main class="mx-auto flex flex-col justify-start items-center w-full">
    <ThemeToggle></ThemeToggle>
    <Header></Header>
    <Resumes></Resumes>
    <Footer></Footer>
  </main>
</template>
