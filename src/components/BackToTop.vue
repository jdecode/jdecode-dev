<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const visible = ref(false)
let queued = false

function onScroll() {
  if (queued) return
  queued = true
  requestAnimationFrame(() => {
    visible.value = window.scrollY > window.innerHeight * 0.75
    queued = false
  })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

// html { scroll-behavior: smooth } covers anchor jumps; this needs asking for it directly.
function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-200"
    leave-active-class="transition-opacity duration-200"
    enter-from-class="opacity-0"
    leave-to-class="opacity-0">
    <button
      v-show="visible"
      type="button"
      aria-label="Go to top"
      title="Go to top"
      class="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-gray-300 bg-white/80 px-4 py-3 text-gray-600 shadow-lg backdrop-blur transition-colors hover:border-orange-500 hover:text-orange-600 dark:border-gray-700 dark:bg-gray-800/80 dark:text-gray-400 dark:hover:border-orange-500 dark:hover:text-orange-400"
      @click="toTop">
      <span aria-hidden="true">↑</span>
      <span class="hidden sm:inline">Go to top</span>
    </button>
  </Transition>
</template>
