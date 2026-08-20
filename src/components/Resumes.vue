<script setup>
import LiquidGlass from './LiquidGlass.vue'
import { RIM_IOR } from '@/composables/liquidGlass'

import { onMounted } from 'vue'
import { useTheme } from '@/composables/useTheme'

const pages = [
  { v: 'V1', label: 'Overview', file: 'profile', tagline: 'A clean executive summary with full career timeline.', ai: 'Claude 3.5' },
  { v: 'V2', label: 'Blueprint', file: 'blueprint', tagline: 'The same career, rendered as an architectural system diagram.', ai: 'Gemini Pro' },
  { v: 'V3', label: 'Field Survey', file: 'field-survey', tagline: 'A data-led quantitative telemetry read of the engineering record.', ai: 'Claude Opus' },
  { v: 'V4', label: 'Engineering Atlas', file: 'engineering-atlas', tagline: 'Mapped out across technical territories and multi-cloud domains.', ai: 'GPT-4o' },
  { v: 'V5', label: 'Agency', file: 'agency', tagline: 'Framed around client delivery, ROI, and organizational impact.', ai: 'Claude Sonnet' },
  { v: 'V6', label: 'Creative II', file: 'creative-v2', tagline: 'Minimal, typographic, quiet and focused on craftsmanship.', ai: 'Gemini Flash' },
  { v: 'V7', label: 'Creative III', file: 'creative-v3', tagline: 'Dark, glowing, spatial portfolio-style aesthetic.', ai: 'Claude 3.7' },
  { v: 'V8', label: 'Creative RPG', file: 'creative-rpg', tagline: 'A full RPG character sheet with quantified stats, played straight.', ai: 'Claude 3.5' },
]

const { theme } = useTheme()
const thumb = (file, mode) => `/resume/thumbs/${file}-${mode}.webp`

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
  <section id="resumes" class="w-full max-w-5xl scroll-mt-10 px-6 my-20">
    <LiquidGlass
      :radius="24"
      :bezel="28"
      :thickness="20"
      :refractive-index="RIM_IOR"
      class="liquid-glass relative text-center bg-white/15 dark:bg-gray-900/20 backdrop-blur-md p-6 rounded-3xl border border-gray-200/70 dark:border-gray-700/60">
      <div class="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-mono text-xs font-medium text-orange-700 dark:text-orange-400">
        <span>8 Visual AI Takes · One Source of Truth</span>
      </div>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        AI-Generated Résumé &amp; Profile Experiments
      </h2>
      <p class="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
        Eight unique visual styles of the same 20-year CV, built with the help of leading AI models
        (<span class="text-orange-600 dark:text-orange-400 font-semibold">Claude</span>,
        <span class="text-orange-600 dark:text-orange-400 font-semibold">Gemini</span>,
        <span class="text-orange-600 dark:text-orange-400 font-semibold">GPT-4</span>).
        Click any preview card to explore the full interactive page.
      </p>
    </LiquidGlass>

    <!-- Gallery Grid -->
    <div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <a
        v-for="page in pages"
        :key="page.file"
        :href="`/resume/${page.file}.html`"
        target="_blank"
        rel="noopener noreferrer"
        title="Open full page in new tab"
        class="group block">
        <div
          class="glass-panel h-full rounded-2xl p-3 border border-gray-200/90 dark:border-gray-800/90 transition-all bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm group-hover:border-orange-500 hover:shadow-[0_0_15px_rgba(249,115,22,0.2)]">
          <div class="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-inner dark:border-gray-700/80 dark:bg-gray-900">
            <img
              :src="thumb(page.file, theme)"
              :alt="`${page.v}: ${page.label} - AI-generated résumé preview`"
              width="900"
              height="562"
              class="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
            <div class="absolute right-2 top-2 rounded-md bg-black/70 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur">
              {{ page.v }}
            </div>
          </div>

          <div class="mt-3.5 px-1">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-gray-900 transition-colors group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                {{ page.label }}
              </h3>
              <span class="rounded bg-orange-100 px-1.5 py-0.2 text-[10px] font-mono text-orange-800 dark:bg-orange-500/20 dark:text-orange-300">
                {{ page.ai }}
              </span>
            </div>
            <p class="mt-1.5 text-xs text-gray-500 leading-snug dark:text-gray-400">
              {{ page.tagline }}
            </p>
          </div>
        </div>
      </a>
    </div>

    <!-- Footnote on anonymisation -->
    <div class="mt-10 flex flex-col items-center justify-center gap-2 text-center text-xs text-gray-500 dark:text-gray-400 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl">
      <p>
        AI-generated &amp; authored from verified commit history · Content reviewed by Jagdeep Singh Kalsi.
      </p>
      <p class="font-mono text-[11px] text-gray-400 dark:text-gray-500">
        Source data grounded in 7,326 GitHub commits, GraphQL analysis, and production service artifacts.
      </p>
    </div>
  </section>
</template>
