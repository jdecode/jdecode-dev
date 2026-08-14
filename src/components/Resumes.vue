<script setup>
import { ref, computed, onMounted } from 'vue'
import { useTheme } from '@/composables/useTheme'

const selectedCategory = ref('all')

const pages = [
  { 
    v: 'V1', 
    label: 'Overview', 
    file: 'profile',
    category: 'classic',
    tagline: 'Clean executive summary focused on leadership, domain skills, and career scope.',
    accent: 'border-blue-500/40 text-blue-600 dark:text-blue-400'
  },
  { 
    v: 'V2', 
    label: 'Blueprint', 
    file: 'blueprint',
    category: 'architecture',
    tagline: 'System design blueprint layout with architectural diagrams & component trees.',
    accent: 'border-cyan-500/40 text-cyan-600 dark:text-cyan-400'
  },
  { 
    v: 'V3', 
    label: 'Field Survey', 
    file: 'field-survey',
    category: 'classic',
    tagline: 'Empirical data analysis of commits, repository scopes, and metrics.',
    accent: 'border-emerald-500/40 text-emerald-600 dark:text-emerald-400'
  },
  { 
    v: 'V4', 
    label: 'Engineering Atlas', 
    file: 'engineering-atlas',
    category: 'architecture',
    tagline: 'Detailed technical atlas categorizing cloud migrations, queue systems & APIs.',
    accent: 'border-indigo-500/40 text-indigo-600 dark:text-indigo-400'
  },
  { 
    v: 'V5', 
    label: 'Agency', 
    file: 'agency',
    category: 'classic',
    tagline: 'Consulting-focused resume highlighting client impact & rapid execution.',
    accent: 'border-orange-500/40 text-orange-600 dark:text-orange-400'
  },
  { 
    v: 'V6', 
    label: 'Creative II', 
    file: 'creative-v2',
    category: 'creative',
    tagline: 'Modern minimal creative presentation with custom typography & accent lines.',
    accent: 'border-pink-500/40 text-pink-600 dark:text-pink-400'
  },
  { 
    v: 'V7', 
    label: 'Creative III', 
    file: 'creative-v3',
    category: 'creative',
    tagline: 'Visual portfolio experience with dark mode glow & dynamic section cards.',
    accent: 'border-purple-500/40 text-purple-600 dark:text-purple-400'
  },
  { 
    v: 'V8', 
    label: 'Creative RPG', 
    file: 'creative-rpg',
    category: 'creative',
    tagline: 'Interactive RPG character stats sheet mapping skills to XP, levels & items.',
    accent: 'border-amber-500/40 text-amber-600 dark:text-amber-400'
  }
]

const { theme } = useTheme()
const thumb = (file, mode) => `/resume/thumbs/${file}-${mode}.webp`

const filteredPages = computed(() => {
  if (selectedCategory.value === 'all') return pages
  return pages.filter(p => p.category === selectedCategory.value)
})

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
  <section id="resumes" class="w-full max-w-6xl px-4 sm:px-6 my-16 scroll-mt-10">
    <div class="text-center space-y-4 mb-10">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 font-semibold uppercase tracking-wider">
        <span>🤖 AI-Generated Résumé Experiments</span>
      </div>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
        8 AI-Generated Takes on One Engineering Profile
      </h2>
      <p class="mx-auto max-w-3xl text-base text-gray-600 dark:text-gray-400 leading-relaxed">
        Eight distinct visual and structural explorations of the exact same CV content, built with
        <span class="text-orange-600 dark:text-orange-400 font-semibold">Claude Code</span>,
        <span class="text-orange-600 dark:text-orange-400 font-semibold">Gemini</span>, and
        <span class="text-orange-600 dark:text-orange-400 font-semibold">GPT-4</span>.
        Select any preview to inspect the full page in a new tab.
      </p>

      <!-- Category Filter Tabs -->
      <div class="flex flex-wrap justify-center gap-2 pt-4">
        <button 
          @click="selectedCategory = 'all'"
          :class="selectedCategory === 'all' 
            ? 'bg-orange-600 text-white border-orange-600' 
            : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:border-orange-500'"
          class="px-4 py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors shadow-xs">
          All Variations (8)
        </button>
        <button 
          @click="selectedCategory = 'architecture'"
          :class="selectedCategory === 'architecture' 
            ? 'bg-orange-600 text-white border-orange-600' 
            : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:border-orange-500'"
          class="px-4 py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors shadow-xs">
          Architecture &amp; Blueprint
        </button>
        <button 
          @click="selectedCategory = 'classic'"
          :class="selectedCategory === 'classic' 
            ? 'bg-orange-600 text-white border-orange-600' 
            : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:border-orange-500'"
          class="px-4 py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors shadow-xs">
          Overview &amp; Survey
        </button>
        <button 
          @click="selectedCategory = 'creative'"
          :class="selectedCategory === 'creative' 
            ? 'bg-orange-600 text-white border-orange-600' 
            : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:border-orange-500'"
          class="px-4 py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors shadow-xs">
          Creative &amp; RPG
        </button>
      </div>
    </div>

    <!-- Resume Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <a
        v-for="page in filteredPages"
        :key="page.file"
        :href="`/resume/${page.file}.html`"
        target="_blank"
        rel="noopener noreferrer"
        title="Open CV variation in new tab"
        class="group flex flex-col justify-between rounded-2xl glass-panel p-4 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-orange-500/80">
        
        <div class="space-y-3">
          <!-- Thumbnail Container -->
          <div class="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700/80 bg-gray-100 dark:bg-gray-900 aspect-[16/10] relative">
            <img
              :src="thumb(page.file, theme)"
              :alt="`${page.v}: ${page.label} preview`"
              loading="lazy"
              width="900"
              height="562"
              class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
              <span class="text-xs font-mono text-white font-medium flex items-center gap-1">
                <span>View Full Page</span>
                <span>↗</span>
              </span>
            </div>
          </div>

          <!-- Header & Title -->
          <div>
            <div class="flex items-center justify-between mb-1">
              <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold border" :class="page.accent">
                {{ page.v }}
              </span>
              <span class="text-[10px] font-mono text-gray-500 dark:text-gray-400 capitalize">
                {{ page.category }}
              </span>
            </div>
            <h3 class="text-lg font-bold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
              {{ page.label }}
            </h3>
          </div>

          <!-- Tagline -->
          <p class="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            {{ page.tagline }}
          </p>
        </div>

        <!-- Footer Action Link -->
        <div class="pt-4 mt-3 border-t border-gray-200/80 dark:border-gray-800/80 flex items-center justify-between text-xs font-mono text-orange-600 dark:text-orange-400 font-medium">
          <span>Explore Document</span>
          <span class="group-hover:translate-x-1 transition-transform">→</span>
        </div>

      </a>
    </div>

    <!-- Disclaimer -->
    <p class="mt-8 text-center text-xs italic text-gray-500 dark:text-gray-400">
      AI-generated profiles · Content reviewed and verified by Jagdeep Singh Kalsi · Client and project codenames anonymised per NDAs.
    </p>
  </section>
</template>
