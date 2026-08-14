<script setup>
import { onMounted } from 'vue'
import { useTheme } from '@/composables/useTheme'

// Each page is one AI-generated take on the same CV. Version labels (V1…V8)
// signal they are variations, not different documents.
const pages = [
  { v: 'V1', label: 'Overview', file: 'profile', tagline: 'A clean executive summary.' },
  { v: 'V2', label: 'Blueprint', file: 'blueprint', tagline: 'The same career, drawn as a system diagram.' },
  { v: 'V3', label: 'Field Survey', file: 'field-survey', tagline: 'A data-led read of the work.' },
  { v: 'V4', label: 'Engineering Atlas', file: 'engineering-atlas', tagline: 'Mapped out by technical territory.' },
  { v: 'V5', label: 'Agency', file: 'agency', tagline: 'Framed around client impact.' },
  { v: 'V6', label: 'Creative II', file: 'creative-v2', tagline: 'Minimal, typographic, quiet.' },
  { v: 'V7', label: 'Creative III', file: 'creative-v3', tagline: 'Dark, glowing, portfolio-style.' },
  { v: 'V8', label: 'Creative RPG', file: 'creative-rpg', tagline: 'A character sheet, played straight.' },
]

// Every page is shot in both themes, so a preview always matches the theme the résumé
// itself will open in. Regenerate with `npm run thumbs`.
const { theme } = useTheme()
const thumb = (file, mode) => `/resume/thumbs/${file}-${mode}.webp`

// Warm the other theme's set once the page is idle, so toggling doesn't flash empty frames.
onMounted(() => {
  const warm = () => {
    const other = theme.value === 'dark' ? 'light' : 'dark'
    for (const page of pages) new Image().src = thumb(page.file, other)
  }
  if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 3000 })
  else setTimeout(warm, 1500)
})
</script>

<template>
  <section id="resumes" class="w-full max-w-5xl scroll-mt-10 px-6 my-20 text-center">
    <h2 class="text-3xl text-orange-600 dark:text-orange-500 sm:text-4xl">
      AI-generated résumé &amp; profile experiments
    </h2>
    <p class="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
      Eight AI-generated takes on the same career - each a different visual style of one CV,
      built with the help of various large language models
      (<span class="text-orange-600 dark:text-orange-500">Claude</span>,
      <span class="text-orange-600 dark:text-orange-500">Gemini</span>,
      <span class="text-orange-600 dark:text-orange-500">GPT</span> and others).
      Tap any preview to open the full page in a new tab.
    </p>

    <div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <a
        v-for="page in pages"
        :key="page.file"
        :href="`/resume/${page.file}.html`"
        target="_blank"
        rel="noopener noreferrer"
        title="[new tab]"
        class="group block text-left">
        <div
          class="overflow-hidden rounded-xl border border-gray-300 bg-white shadow-sm transition-colors group-hover:border-orange-500 dark:border-gray-700 dark:bg-gray-800 dark:shadow-none">
          <img
            :src="thumb(page.file, theme)"
            :alt="`${page.v}: ${page.label} - AI-generated résumé preview`"
            loading="lazy"
            width="900"
            height="562"
            class="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]" />
        </div>
        <p class="mt-3 text-gray-700 transition-colors group-hover:text-orange-600 dark:text-gray-300 dark:group-hover:text-orange-400">
          <span class="text-gray-400 dark:text-gray-600">{{ page.v }} :</span> {{ page.label }}
        </p>
        <p class="mt-1 text-gray-500 dark:text-gray-400">{{ page.tagline }}</p>
      </a>
    </div>

    <p class="mt-10 text-gray-500 dark:text-gray-400">
      AI-generated · content reviewed by me · client and project names intentionally anonymised.
    </p>
  </section>
</template>
