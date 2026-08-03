<script setup>
import { ref, computed } from 'vue'

const activeQuadrant = ref('all')
const activeRing = ref('all')
const searchQuery = ref('')
const hoveredSkill = ref(null)
const selectedSkillModal = ref(null)

const rings = [
  { id: 'adopt', name: 'ADOPT', label: 'Core Mastery (20+ yrs / Daily)', color: 'bg-emerald-500 text-emerald-600 dark:text-emerald-400 border-emerald-500/40', badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' },
  { id: 'trial', name: 'TRIAL', label: 'Production Power User', color: 'bg-blue-500 text-blue-600 dark:text-blue-400 border-blue-500/40', badge: 'bg-blue-500/10 text-blue-700 dark:text-blue-300' },
  { id: 'assess', name: 'ASSESS', label: 'Emerging & Day-1 Adopter', color: 'bg-purple-500 text-purple-600 dark:text-purple-400 border-purple-500/40', badge: 'bg-purple-500/10 text-purple-700 dark:text-purple-300' },
  { id: 'legacy', name: 'FOUNDATION', label: 'Historical Stack', color: 'bg-amber-500 text-amber-600 dark:text-amber-400 border-amber-500/40', badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-300' }
]

const quadrants = [
  { id: 'backend', name: 'Backend & Architecture', icon: '🐘' },
  { id: 'ai', name: 'AI & Enterprise APIs', icon: '🤖' },
  { id: 'cloud', name: 'Cloud, DevOps & Security', icon: '☁️' },
  { id: 'frontend', name: 'Modern Frontend', icon: '🎨' }
]

const skillNodes = [
  // Quadrant 1: Backend & Architecture (Top-Left)
  { num: 1, id: 'php', name: 'PHP 8.x & Core', quad: 'backend', ring: 'adopt', level: '20+ Yrs', x: -55, y: -65, commits: 3800, desc: 'Core PHP developer since 2006. Custom extensions, package architecture, OPcache tuning.', highlights: ['Kayako Fusion core dev (30k+ licenses)', 'Yii & CakePHP legacy modernization'] },
  { num: 2, id: 'laravel', name: 'Laravel 12 Engine', quad: 'backend', ring: 'adopt', level: '8+ Yrs', x: -110, y: -45, commits: 4500, desc: 'Primary web framework since 2018. Service providers, custom Artisan commands, package ecosystem.', highlights: ['Sole architect of 4 microservices on GCP', 'Livewire 3 & Flux UI Pro adopter'] },
  { num: 3, id: 'ddd', name: 'Domain-Driven Design', quad: 'backend', ring: 'adopt', level: 'Expert', x: -50, y: -115, commits: 323, desc: 'Clean domain boundaries (`app/Domain`), DTOs, Aggregate roots, Service Layer pattern.', highlights: ['Eiger v2 & MPI v2 domain architecture', 'Decoupled domain models from HTTP controllers'] },
  { num: 4, id: 'db', name: 'MySQL & Postgres Tuning', quad: 'backend', ring: 'adopt', level: 'Advanced', x: -120, y: -110, commits: 850, desc: 'Schema design, complex index tuning, multi-database writeback, query execution plans.', highlights: ['Multi-database writeback into shared DB', 'SQL query performance optimization'] },
  { num: 5, id: 'horizon', name: 'Horizon & Redis Queues', quad: 'backend', ring: 'trial', level: 'Advanced', x: -175, y: -80, commits: 1513, desc: 'Dedicated queue architecture, Redis Horizon monitoring, memory tuning (8G-30G), timeout hardening.', highlights: ['Batched parallel queue ingestion', 'No-overlap & retry pipeline hardening'] },

  // Quadrant 2: AI & Enterprise APIs (Top-Right)
  { num: 6, id: 'salesforce', name: 'Salesforce Connect API', quad: 'ai', ring: 'trial', level: 'Architect / R&D', x: 135, y: -95, commits: 387, desc: 'Salesforce Connect API ingestion engine, OAuth 2.0, rate-limit sleep guard (61s), dynamic schema introspection.', highlights: ['Automated 61s rate-limit sleep guard', 'Dynamic schema comparison in salesforce_schemas', 'Opportunity stage ingestion & KPI alerts'] },
  { num: 7, id: 'spapi', name: 'Amazon SP-API Client', quad: 'ai', ring: 'trial', level: 'Hand-Rolled OAuth', x: 75, y: -155, commits: 150, desc: 'Hand-rolled Amazon Selling Partner API client with LWA OAuth across 9 EU credential regions.', highlights: ['9 EU credential regions LWA OAuth', 'Catalog & Order ingestion pipelines'] },
  { num: 8, id: 'prism', name: 'Prism LLM Abstraction', quad: 'ai', ring: 'trial', level: 'Power User', x: 145, y: -45, commits: 250, desc: 'Unified LLM integration interface across multiple provider models in Laravel.', highlights: ['Prism abstraction layer setup', 'Structured-output AI validation'] },
  { num: 9, id: 'gemini', name: 'Google Vertex AI (Gemini)', quad: 'ai', ring: 'trial', level: 'Advanced', x: 130, y: -140, commits: 320, desc: 'Batched AI enrichment pipelines across Gemini 2.5 Pro/Flash & Gemini 3 Pro.', highlights: ['Taxonomy categorisation on Vertex AI', 'Parallel Redis queue AI validation'] },
  { num: 10, id: 'claudecode', name: 'Claude Code & Team AI', quad: 'ai', ring: 'trial', level: 'Team Lead', x: 45, y: -115, commits: 180, desc: 'Spearheaded team move to Claude Code & Copilot; custom MCP servers, agent workflows & skills.', highlights: ['Team transition to Claude Code', 'Custom MCP tool definitions'] },

  // Quadrant 3: Cloud, DevOps & Security (Bottom-Left)
  { num: 11, id: 'docker', name: 'Docker & Compose', quad: 'cloud', ring: 'adopt', level: 'Advanced', x: -55, y: 70, commits: 600, desc: 'Standardised multi-container local & CI dev environments (App, DB, Redis, Mailpit).', highlights: ['Rapid prototyping compose setup', 'Isolated testing environments'] },
  { num: 12, id: 'gcp', name: 'GCP (Cloud Run / Build)', quad: 'cloud', ring: 'trial', level: 'Advanced', x: -140, y: 105, commits: 1483, desc: 'Cloud Run, Cloud Build, Compute Engine, Secret Manager, Pub/Sub, GCS, Cloud Logging.', highlights: ['Azure -> GCP zero-downtime migration', 'Containerised Cloud Run microservices'] },
  { num: 13, id: 'owasp', name: 'OWASP / NULL InfoSec', quad: 'cloud', ring: 'adopt', level: 'Chapter Lead', x: -110, y: 50, commits: 200, desc: 'Organiser of OWASP/NULL Chandigarh; InfoSec speaker & secure coding instructor.', highlights: ['8-week secure dev program for CTA', 'Security-by-design advocate'] },
  { num: 14, id: 'laracloud', name: 'Laravel Cloud', quad: 'cloud', ring: 'assess', level: 'Day-1 Adopter', x: -175, y: 165, commits: 120, desc: 'Day-1 adopter of serverless & containerised Laravel Cloud infrastructure.', highlights: ['Stood up internal projects on day 1', 'Automated cloud deployments'] },

  // Quadrant 4: Modern Frontend (Bottom-Right)
  { num: 15, id: 'tailwind', name: 'Tailwind CSS', quad: 'frontend', ring: 'adopt', level: 'Early Adopter', x: 65, y: 55, commits: 980, desc: 'Utility-first CSS styling, custom design tokens, dark mode schemes, glassmorphism.', highlights: ['Early adopter since v1', 'Custom responsive design systems'] },
  { num: 16, id: 'livewire', name: 'Livewire 3 + Flux UI', quad: 'frontend', ring: 'trial', level: 'Early Adopter', x: 145, y: 65, commits: 450, desc: 'Full-stack reactive PHP components using Flux UI Pro.', highlights: ['Single shared backend for 9+ products', 'Reactive dashboard components'] },
  { num: 17, id: 'vue', name: 'Vue 3 & Composition API', quad: 'frontend', ring: 'adopt', level: 'Advanced', x: 105, y: 125, commits: 350, desc: 'Reactive Single Page Applications using Vue 3 Composition API and Vite.', highlights: ['Portfolio SPA build', 'Custom composable hooks'] },
  { num: 18, id: 'inertia', name: 'React + Inertia.js', quad: 'frontend', ring: 'assess', level: 'Intermediate', x: 175, y: 130, commits: 150, desc: 'Server-driven SPA architecture combining Inertia.js with React & shadcn/ui.', highlights: ['Custom Inertia + React + Tailwind starter kit', 'Seamless client-server routing'] }
]

const filteredNodes = computed(() => {
  return skillNodes.filter(node => {
    const matchQuad = activeQuadrant.value === 'all' || node.quad === activeQuadrant.value
    const matchRing = activeRing.value === 'all' || node.ring === activeRing.value
    const matchSearch = searchQuery.value === '' || 
      node.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      node.desc.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchQuad && matchRing && matchSearch
  })
})

function getRingColor(ringId) {
  if (ringId === 'adopt') return 'bg-emerald-500 text-white border-emerald-400 shadow-emerald-500/30'
  if (ringId === 'trial') return 'bg-blue-500 text-white border-blue-400 shadow-blue-500/30'
  if (ringId === 'assess') return 'bg-purple-500 text-white border-purple-400 shadow-purple-500/30'
  return 'bg-amber-500 text-white border-amber-400 shadow-amber-500/30'
}
</script>

<template>
  <section id="skills" class="w-full max-w-6xl px-4 sm:px-6 my-16 scroll-mt-10">
    <div class="glass-panel p-6 sm:p-8 rounded-2xl border shadow-lg space-y-8">
      
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-gray-700/80">
        <div>
          <div class="inline-flex items-center gap-2 text-xs font-mono text-orange-600 dark:text-orange-400 font-semibold uppercase tracking-wider mb-1">
            <span>🎯 Concentric Radar &amp; Tech Stack</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Orbital Tech Radar
          </h2>
        </div>

        <!-- Search Input -->
        <div class="relative w-full sm:w-64">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Filter technology..."
            class="w-full px-3.5 py-1.5 rounded-lg text-xs font-mono bg-white/90 dark:bg-gray-800/90 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-700 focus:outline-hidden focus:border-orange-500 shadow-xs" />
          <span v-if="searchQuery" @click="searchQuery = ''" class="absolute right-2.5 top-1.5 text-xs text-gray-400 cursor-pointer">✕</span>
        </div>
      </div>

      <!-- Controls & Filter Bar -->
      <div class="flex flex-wrap items-center justify-between gap-4">
        <!-- Quadrant Tabs -->
        <div class="flex flex-wrap gap-1.5">
          <button 
            @click="activeQuadrant = 'all'"
            :class="activeQuadrant === 'all' ? 'bg-orange-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'"
            class="px-3 py-1 rounded-md text-xs font-mono transition-colors">
            All Quadrants
          </button>
          <button 
            v-for="q in quadrants" 
            :key="q.id"
            @click="activeQuadrant = q.id"
            :class="activeQuadrant === q.id ? 'bg-orange-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'"
            class="px-3 py-1 rounded-md text-xs font-mono transition-colors flex items-center gap-1">
            <span>{{ q.icon }}</span>
            <span>{{ q.name }}</span>
          </button>
        </div>

        <!-- Ring Legend Pills -->
        <div class="flex flex-wrap gap-2">
          <button 
            v-for="r in rings" 
            :key="r.id"
            @click="activeRing = activeRing === r.id ? 'all' : r.id"
            :class="[r.badge, activeRing === r.id ? 'ring-2 ring-orange-500 font-bold' : '']"
            class="px-2.5 py-0.5 rounded-md text-[11px] font-mono border border-gray-200 dark:border-gray-700 transition-all flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full" :class="r.color.split(' ')[0]"></span>
            <span>{{ r.name }}</span>
          </button>
        </div>
      </div>

      <!-- Main Radar Canvas View -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        
        <!-- Left: Clean Concentric Radar Canvas with Numbered Blips -->
        <div class="lg:col-span-6 flex justify-center relative">
          <div class="w-full max-w-[440px] aspect-square relative flex items-center justify-center rounded-full bg-stone-100/80 dark:bg-gray-950/80 border border-gray-300 dark:border-gray-800 p-4 shadow-inner overflow-hidden">
            
            <!-- SVG Radar Rings & Sweep -->
            <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="-240 -240 480 480">
              <!-- Concentric Rings -->
              <circle cx="0" cy="0" r="70" fill="none" stroke="rgba(16, 185, 129, 0.3)" stroke-width="1.5" stroke-dasharray="4 4" />
              <circle cx="0" cy="0" r="130" fill="none" stroke="rgba(59, 130, 246, 0.3)" stroke-width="1.5" stroke-dasharray="4 4" />
              <circle cx="0" cy="0" r="190" fill="none" stroke="rgba(168, 85, 247, 0.3)" stroke-width="1.5" stroke-dasharray="4 4" />
              <circle cx="0" cy="0" r="230" fill="none" stroke="rgba(245, 158, 11, 0.3)" stroke-width="1.5" stroke-dasharray="4 4" />

              <!-- Crosshairs -->
              <line x1="-235" y1="0" x2="235" y2="0" stroke="rgba(156, 163, 175, 0.25)" stroke-width="1" />
              <line x1="0" y1="-235" x2="0" y2="235" stroke="rgba(156, 163, 175, 0.25)" stroke-width="1" />

              <!-- Quadrant Watermarks -->
              <text x="-225" y="-220" fill="rgba(234, 88, 12, 0.6)" font-size="11" font-family="monospace" font-weight="bold">Backend &amp; Arch</text>
              <text x="90" y="-220" fill="rgba(234, 88, 12, 0.6)" font-size="11" font-family="monospace" font-weight="bold">AI &amp; Integrations</text>
              <text x="-225" y="230" fill="rgba(234, 88, 12, 0.6)" font-size="11" font-family="monospace" font-weight="bold">Cloud &amp; Security</text>
              <text x="130" y="230" fill="rgba(234, 88, 12, 0.6)" font-size="11" font-family="monospace" font-weight="bold">Frontend</text>

              <!-- Radar Sweep Line Animation -->
              <g class="animate-[spin_12s_linear_infinite]" style="transform-origin: 0px 0px;">
                <polygon points="0,0 240,-60 240,0" fill="url(#radar-sweep)" opacity="0.35" />
              </g>

              <defs>
                <linearGradient id="radar-sweep" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#ea580c" stop-opacity="0.8" />
                  <stop offset="100%" stop-color="#ea580c" stop-opacity="0" />
                </linearGradient>
              </defs>
            </svg>

            <!-- HTML Interactive Numbered Blips -->
            <div class="relative w-full h-full">
              <div 
                v-for="node in filteredNodes" 
                :key="node.id"
                @mouseenter="hoveredSkill = node"
                @mouseleave="hoveredSkill = null"
                @click="selectedSkillModal = node"
                :style="{
                  left: `calc(50% + ${(node.x / 240) * 46}%)`,
                  top: `calc(50% + ${(node.y / 240) * 46}%)`
                }"
                class="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 transition-transform duration-300 hover:scale-125">
                
                <!-- Clean Numbered Blip Badge -->
                <div 
                  class="w-6 h-6 rounded-full border flex items-center justify-center font-mono font-bold text-[10px] shadow-md transition-all"
                  :class="[
                    getRingColor(node.ring),
                    (hoveredSkill?.id === node.id || selectedSkillModal?.id === node.id) ? 'ring-4 ring-orange-500 scale-110 z-30' : ''
                  ]">
                  {{ node.num }}
                </div>

                <!-- Hover Tooltip Floating Banner -->
                <div 
                  v-if="hoveredSkill?.id === node.id" 
                  class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold whitespace-nowrap bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-xl z-40 pointer-events-none">
                  {{ node.name }}
                </div>
              </div>
            </div>

          </div>
        </div>

        <!-- Right: Categorized Quadrant List -->
        <div class="lg:col-span-6 space-y-4">
          <div class="flex items-center justify-between text-xs font-mono font-bold text-gray-500 dark:text-gray-400 pb-2 border-b border-gray-200 dark:border-gray-700">
            <span>INDEXED TECHNOLOGIES (1 - 18)</span>
            <span>Hover number or click for details</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
            <div 
              v-for="node in filteredNodes" 
              :key="node.id"
              @mouseenter="hoveredSkill = node"
              @mouseleave="hoveredSkill = null"
              @click="selectedSkillModal = node"
              :class="[
                (hoveredSkill?.id === node.id || selectedSkillModal?.id === node.id)
                  ? 'border-orange-500/80 bg-orange-500/10 shadow-md ring-1 ring-orange-500/40' 
                  : 'bg-white/80 dark:bg-gray-800/60 border-gray-200 dark:border-gray-700/60 hover:border-orange-500/40'
              ]"
              class="p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-2">
              
              <div class="flex items-center gap-2.5">
                <span class="w-5 h-5 rounded-full flex items-center justify-center font-mono font-bold text-[10px] text-white shrink-0" :class="getRingColor(node.ring).split(' ')[0]">
                  {{ node.num }}
                </span>
                <div>
                  <h4 class="font-bold text-gray-900 dark:text-white text-xs leading-tight">
                    {{ node.name }}
                  </h4>
                  <div class="text-[10px] font-mono text-gray-500 dark:text-gray-400">
                    {{ node.level }}
                  </div>
                </div>
              </div>

              <span class="text-xs text-orange-600 dark:text-orange-400 font-mono">→</span>
            </div>
          </div>
        </div>

      </div>

    </div>

    <!-- Modal Drawer Popup for Selected Skill Details -->
    <div v-if="selectedSkillModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" @click.self="selectedSkillModal = null">
      <div class="glass-panel p-6 rounded-2xl max-w-lg w-full border border-orange-500/40 shadow-2xl space-y-4 relative animate-in fade-in zoom-in-95 duration-200">
        
        <button @click="selectedSkillModal = null" class="absolute right-4 top-4 text-gray-400 hover:text-gray-600 dark:hover:text-white font-mono text-base">✕</button>

        <div class="flex items-center gap-3">
          <span class="w-7 h-7 rounded-full flex items-center justify-center font-mono font-bold text-xs text-white" :class="getRingColor(selectedSkillModal.ring).split(' ')[0]">
            {{ selectedSkillModal.num }}
          </span>
          <div>
            <h3 class="text-xl font-extrabold text-gray-900 dark:text-white">
              {{ selectedSkillModal.name }}
            </h3>
            <div class="text-xs font-mono text-orange-600 dark:text-orange-400">
              Level: {{ selectedSkillModal.level }} · Commits: {{ selectedSkillModal.commits }}
            </div>
          </div>
        </div>

        <p class="text-xs text-gray-700 dark:text-gray-300 leading-relaxed bg-stone-50 dark:bg-gray-900/80 p-3 rounded-xl border border-gray-200 dark:border-gray-800">
          {{ selectedSkillModal.desc }}
        </p>

        <div class="space-y-2">
          <h4 class="text-xs font-mono font-bold uppercase text-gray-600 dark:text-gray-400">Key Ships &amp; Highlights:</h4>
          <ul class="space-y-1.5 text-xs text-gray-700 dark:text-gray-300">
            <li v-for="h in selectedSkillModal.highlights" :key="h" class="flex items-start gap-2">
              <span class="text-orange-500">▸</span>
              <span>{{ h }}</span>
            </li>
          </ul>
        </div>

        <div class="pt-2 text-right">
          <button @click="selectedSkillModal = null" class="px-4 py-1.5 rounded-lg bg-orange-600 text-white font-mono text-xs font-bold">
            Close Specs
          </button>
        </div>
      </div>
    </div>

  </section>
</template>
