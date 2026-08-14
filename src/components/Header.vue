<script setup>
import { ref } from 'vue'

const heroMetrics = [
  { label: 'Years in Web & PHP', value: '20+', sub: 'PHP since 2006, JS 2002', icon: '⚡' },
  { label: 'Merged Commits', value: '7,700+', sub: 'Across 75 Repositories', icon: '📦' },
  { label: 'Microservices Shipped', value: '4 Laravel Services', sub: 'Sole Architect on GCP Prod', icon: '🚀' },
  { label: 'Enterprise Integrations', value: 'Salesforce & Amazon', sub: 'Rate-limited OAuth & Sync', icon: '🔄' }
]

const techCategories = [
  { category: 'Backend & APIs', items: ['PHP 8.x', 'Laravel 12', 'Salesforce Connect API', 'Amazon SP-API', 'REST APIs', 'Redis & Horizon'] },
  { category: 'AI & Cloud', items: ['Prism LLM Abstraction', 'Google Vertex AI (Gemini)', 'GCP Cloud Run & Pub/Sub', 'Laravel Cloud', 'Docker', 'CircleCI / GitHub Actions'] },
  { category: 'Frontend & Security', items: ['Livewire 3 + Flux UI', 'Alpine.js', 'Tailwind CSS', 'Vue 3', 'React + Inertia', 'OWASP / NULL Security Lead'] }
]
</script>

<template>
  <header class="w-full max-w-6xl px-4 sm:px-6 pt-12 pb-8">
    <!-- Top Status Bar & Quick Actions -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 backdrop-blur-sm">
        <span class="w-2 h-2 rounded-full bg-emerald-500 animate-status-pulse"></span>
        <span class="font-medium">Available for Full-Remote Architecture &amp; Senior Backend Roles</span>
      </div>

      <div class="flex items-center gap-3 text-sm">
        <a 
          href="https://github.com/jdecode" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:border-orange-500 hover:text-orange-600 transition-colors shadow-xs">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
          <span class="font-mono text-xs">jdecode</span>
        </a>
        <a 
          href="https://linkedin.com/in/jdecode" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:border-orange-500 hover:text-orange-600 transition-colors shadow-xs">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
          <span class="font-mono text-xs">LinkedIn</span>
        </a>
        <a 
          href="mailto:jdecode@gmail.com" 
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-medium shadow-xs transition-colors text-xs font-mono">
          <span>✉ Contact</span>
        </a>
      </div>
    </div>

    <!-- Main Branding & Name Title -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-span-8 space-y-6">
        <div class="space-y-2">
          <p class="text-xs font-mono uppercase tracking-widest text-orange-600 dark:text-orange-500 font-semibold">
            Architecting Scalable Backends, APIs &amp; AI Infrastructure
          </p>
          <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-none">
            Jagdeep Singh <span class="shimmer-text">Kalsi</span>
          </h1>
          <p class="text-xl sm:text-2xl font-medium text-gray-700 dark:text-gray-300">
            Solution Architect &amp; Senior Laravel / PHP Engineer
          </p>
        </div>

        <p class="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
          Designing &amp; owning resilient, high-volume production backends end-to-end. Sole architect of a UK marketplace product-data platform on GCP and deep hands-on R&amp;D architect for enterprise Salesforce Connect API &amp; Amazon SP-API integrations. Security-by-design advocate (OWASP/NULL chapter lead) and technical lead.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-wrap gap-4 pt-2">
          <a href="#resumes" class="px-5 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-medium shadow-md hover:shadow-orange-500/25 transition-all text-sm flex items-center gap-2">
            <span>Explore 8 AI Résumé Variations</span>
            <span>↓</span>
          </a>
          <a href="#experience" class="px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-medium transition-all text-sm flex items-center gap-2">
            <span>Career &amp; GCP Architecture</span>
            <span>→</span>
          </a>
          <a href="#skills" class="px-5 py-2.5 rounded-lg border border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20 text-orange-700 dark:text-orange-400 font-medium transition-all text-sm">
            <span>Tech Radar</span>
          </a>
        </div>
      </div>

      <!-- Right Visual Widget: Live Stats Card -->
      <div class="lg:col-span-4">
        <div class="glass-panel p-6 rounded-2xl shadow-xl relative overflow-hidden group">
          <div class="absolute -right-12 -top-12 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-all duration-500"></div>
          
          <div class="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700/80 mb-4">
            <span class="font-mono text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Engineering Snapshot</span>
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div v-for="metric in heroMetrics" :key="metric.label" class="p-3 rounded-xl bg-gray-50/80 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50">
              <div class="text-lg mb-1">{{ metric.icon }}</div>
              <div class="text-xl font-bold text-gray-900 dark:text-white font-mono leading-none mb-1">
                {{ metric.value }}
              </div>
              <div class="text-xs font-semibold text-orange-600 dark:text-orange-400 leading-tight">
                {{ metric.label }}
              </div>
              <div class="text-[10px] text-gray-500 dark:text-gray-400 leading-tight mt-0.5">
                {{ metric.sub }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tech Stack Cloud Pill Badges -->
    <div class="mt-10 pt-6 border-t border-gray-200/80 dark:border-gray-800/80">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-xs font-mono uppercase tracking-widest text-gray-500 dark:text-gray-400 font-semibold">
          Core Technologies &amp; Enterprise Platforms
        </h3>
        <span class="text-xs text-orange-600 dark:text-orange-400 font-mono">2006 → 2026</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div v-for="cat in techCategories" :key="cat.category" class="p-3.5 rounded-xl glass-panel text-left space-y-2">
          <div class="text-xs font-semibold font-mono text-orange-600 dark:text-orange-400">
            // {{ cat.category }}
          </div>
          <div class="flex flex-wrap gap-1.5">
            <span 
              v-for="item in cat.items" 
              :key="item"
              class="px-2.5 py-1 rounded-md text-xs font-mono bg-white/90 dark:bg-gray-800/90 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 shadow-xs hover:border-orange-500 transition-colors">
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
