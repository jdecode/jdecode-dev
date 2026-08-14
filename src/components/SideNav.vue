<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const sections = [
  // #intro is the <header>, which sits at the very top of the document - so this link
  // both scrolls back to the top and gives the hero something to highlight against.
  { id: 'intro', label: 'Intro' },
  { id: 'stack', label: 'Tech stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Selected work' },
  { id: 'resumes', label: 'Résumé experiments' },
]

const activeId = ref('')
let observer = null

onMounted(() => {
  // A section counts as "current" only once it reaches the middle band of the viewport,
  // so the highlight tracks what you are actually reading rather than what has just
  // scrolled into view at the very bottom.
  const visible = new Set()

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id)
        else visible.delete(entry.target.id)
      }
      // Resolve in document order, so an overlap lands on the higher section.
      activeId.value = sections.find((section) => visible.has(section.id))?.id ?? ''
    },
    { rootMargin: '-45% 0px -45% 0px' }
  )

  for (const section of sections) {
    const el = document.getElementById(section.id)
    if (el) observer.observe(el)
  }
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <!-- Hidden below lg, where there is no room beside the content; the header keeps a
       horizontal set of the same links for those widths. Labels appear from 2xl, where
       the margin is wide enough for them - narrower than that it is dots plus a hover label. -->
  <nav
    aria-label="Page sections"
    class="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block xl:left-8">
    <ul class="space-y-2 border-l border-gray-300 pl-4 dark:border-gray-700">
      <li v-for="section in sections" :key="section.id">
        <a
          :href="`#${section.id}`"
          :aria-current="activeId === section.id ? 'true' : undefined"
          class="group relative flex items-center gap-3 py-1">
          <span
            class="h-2.5 w-2.5 shrink-0 rounded-full border-2 transition-all duration-200"
            :class="activeId === section.id
              ? 'scale-125 border-orange-600 bg-orange-600 dark:border-orange-500 dark:bg-orange-500'
              : 'border-gray-400 bg-transparent group-hover:border-orange-500 dark:border-gray-600'"></span>

          <span
            class="hidden whitespace-nowrap transition-colors 2xl:inline"
            :class="activeId === section.id
              ? 'text-orange-600 dark:text-orange-500'
              : 'text-gray-500 group-hover:text-orange-600 dark:text-gray-400 dark:group-hover:text-orange-400'">
            {{ section.label }}
          </span>

          <!-- Stand-in label for the widths where the rail is dots only. -->
          <span
            class="pointer-events-none absolute left-7 whitespace-nowrap rounded-lg border border-gray-300 bg-white/90 px-3 py-1 opacity-0 shadow-sm backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 dark:border-gray-700 dark:bg-gray-800/90 2xl:hidden">
            {{ section.label }}
          </span>
        </a>
      </li>
    </ul>
  </nav>
</template>
