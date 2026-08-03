<script setup>
import { ref } from 'vue'

const selectedBranch = ref('all')
const selectedSkillNode = ref(null)

const branches = [
  { id: 'backend', name: 'Backend & Domain Architecture', icon: '⚡', color: 'border-amber-500 text-amber-600 dark:text-amber-400 bg-amber-500/10' },
  { id: 'ai', name: 'AI & Enterprise Integrations', icon: '🧠', color: 'border-orange-500 text-orange-600 dark:text-orange-400 bg-orange-500/10' },
  { id: 'cloud', name: 'Cloud DevOps & InfoSec Shield', icon: '🛡️', color: 'border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-500/10' },
  { id: 'frontend', name: 'Reactive UI & Frontend', icon: '🎨', color: 'border-purple-500 text-purple-600 dark:text-purple-400 bg-purple-500/10' }
]

const skillTrees = [
  {
    branchId: 'backend',
    branchTitle: 'Branch I: Core Backend & Domain Architecture',
    nodes: [
      { id: 'php', name: 'PHP 8.x Core', level: 'LVL 99 Mastery', xp: 3800, prereq: 'Root Skill (2006)', desc: '20+ years building PHP applications. Custom extensions, package architecture, OPcache tuning.', highlights: ['Core PHP developer on Kayako Fusion (30k+ licenses)', 'Yii & CakePHP legacy modernization'] },
      { id: 'laravel', name: 'Laravel 12 Engine', level: 'LVL 95 Master', xp: 4500, prereq: 'PHP 8.x Core', desc: 'Primary web framework since 2018. Service providers, custom Artisan commands, package ecosystem.', highlights: ['Sole architect of 4 GCP microservices', 'Livewire 3 & Flux UI Pro adopter'] },
      { id: 'ddd', name: 'Domain-Driven (`app/Domain`)', level: 'LVL 90 Architect', xp: 323, prereq: 'Laravel 12 Engine', desc: 'Clean domain boundaries (`app/Domain`), DTOs, Aggregate roots, Service Layer pattern.', highlights: ['Eiger v2 & MPI v2 domain architecture', 'Decoupled domain models from HTTP controllers'] },
      { id: 'horizon', name: 'Redis & Horizon Queues', level: 'LVL 88 Specialist', xp: 1513, prereq: 'Domain-Driven', desc: 'High-volume queueing, Redis Horizon monitoring, memory tuning (8G-30G), timeout & retry hardening.', highlights: ['Batched parallel queue ingestion', 'Retry & no-overlap pipeline hardening'] }
    ]
  },
  {
    branchId: 'ai',
    branchTitle: 'Branch II: AI & Enterprise API Integrations',
    nodes: [
      { id: 'salesforce', name: 'Salesforce Connect API', level: 'LVL 92 R&D Lead', xp: 387, prereq: 'REST API Engine', desc: 'Salesforce Connect API ingestion engine, OAuth 2.0, rate-limit sleep guard (61s), dynamic schema introspection.', highlights: ['Automated 61s rate-limit sleep guard', 'Dynamic schema comparison in salesforce_schemas', 'Opportunity stage ingestion & KPI alerts'] },
      { id: 'spapi', name: 'Amazon SP-API Client', level: 'LVL 88 Architect', xp: 150, prereq: 'REST API Engine', desc: 'Hand-rolled Amazon Selling Partner API client with LWA OAuth across 9 EU credential regions.', highlights: ['9 EU credential regions LWA OAuth', 'Catalog & Order ingestion pipelines'] },
      { id: 'prism', name: 'Prism LLM Abstraction', level: 'LVL 90 Power User', xp: 250, prereq: 'Laravel 12 Engine', desc: 'Unified LLM integration interface across multiple provider models in Laravel.', highlights: ['Prism abstraction layer setup', 'Structured-output AI validation'] },
      { id: 'gemini', name: 'Vertex AI (Gemini)', level: 'LVL 89 Specialist', xp: 320, prereq: 'Prism LLM Abstraction', desc: 'Batched AI enrichment pipelines across Gemini 2.5 Pro/Flash & Gemini 3 Pro.', highlights: ['Taxonomy categorisation on Vertex AI', 'Parallel Redis queue AI validation'] }
    ]
  },
  {
    branchId: 'cloud',
    branchTitle: 'Branch III: Cloud DevOps & Security Shield',
    nodes: [
      { id: 'docker', name: 'Docker & Compose', level: 'LVL 90 Master', xp: 600, prereq: 'Ubuntu Zsh System', desc: 'Standardised multi-container local & CI dev environments (App, DB, Redis, Mailpit).', highlights: ['Rapid prototyping compose setup', 'Isolated testing environments'] },
      { id: 'gcp', name: 'GCP (Cloud Run / Build)', level: 'LVL 88 Architect', xp: 1483, prereq: 'Docker & Compose', desc: 'Cloud Run, Cloud Build, Compute Engine, Secret Manager, Pub/Sub, GCS, Cloud Logging.', highlights: ['Azure -> GCP zero-downtime migration', 'Containerised Cloud Run microservices'] },
      { id: 'owasp', name: 'OWASP / NULL Security', level: 'LVL 95 Chapter Lead', xp: 200, prereq: 'TDD & Code Audits', desc: 'Organiser of OWASP/NULL Chandigarh; InfoSec speaker & secure coding instructor.', highlights: ['8-week secure dev program for CTA', 'Security-by-design advocate'] }
    ]
  },
  {
    branchId: 'frontend',
    branchTitle: 'Branch IV: Reactive UI & Frontend Specialist',
    nodes: [
      { id: 'tailwind', name: 'Tailwind CSS', level: 'LVL 95 Early Adopter', xp: 980, prereq: 'CSS & Design Tokens', desc: 'Utility-first CSS styling, custom design tokens, dark mode schemes, glassmorphism.', highlights: ['Early adopter since v1', 'Custom responsive design systems'] },
      { id: 'livewire', name: 'Livewire 3 + Flux UI', level: 'LVL 90 Power User', xp: 450, prereq: 'Tailwind CSS', desc: 'Full-stack reactive PHP components using Flux UI Pro.', highlights: ['Single shared backend for 9+ products', 'Reactive dashboard components'] },
      { id: 'vue', name: 'Vue 3 Composition API', level: 'LVL 85 Specialist', xp: 350, prereq: 'Tailwind CSS', desc: 'Reactive Single Page Applications using Vue 3 Composition API and Vite.', highlights: ['Portfolio SPA build', 'Custom composable hooks'] }
    ]
  }
]

// Set default selected node
selectedSkillNode.value = skillTrees[1].nodes[0]
</script>

<template>
  <section id="skills" class="w-full max-w-6xl px-4 sm:px-6 my-16 scroll-mt-10">
    <div class="glass-panel p-6 sm:p-8 rounded-2xl border shadow-lg space-y-8">
      
      <!-- Character Stats HUD Header -->
      <div class="p-5 rounded-2xl glass-panel-accent border border-orange-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-orange-600 text-white flex items-center justify-center font-mono font-bold text-xl shadow-lg ring-4 ring-orange-500/30">
            99
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-extrabold text-gray-900 dark:text-white">
                Jagdeep Singh Kalsi
              </h2>
              <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                CLASS: SOLUTION ARCHITECT
              </span>
            </div>
            <p class="text-xs text-gray-600 dark:text-gray-400 font-mono mt-0.5">
              XP Total: <strong class="text-orange-600 dark:text-orange-400">7,700+ Merged Commits</strong> · 20+ Years Web Dev
            </p>
          </div>
        </div>

        <!-- Level XP Bar -->
        <div class="w-full md:w-64 space-y-1.5 font-mono text-xs">
          <div class="flex justify-between text-gray-600 dark:text-gray-400 font-bold text-[11px]">
            <span>SKILL TREE MASTERY</span>
            <span class="text-orange-600 dark:text-orange-400">100% UNLOCKED</span>
          </div>
          <div class="h-3 w-full rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden shadow-inner flex">
            <div class="h-full bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 w-full animate-pulse"></div>
          </div>
        </div>
      </div>

      <!-- Branch Selection Filter -->
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-700/80 pb-4">
        <div class="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          SELECT SKILL BRANCH:
        </div>

        <div class="flex flex-wrap gap-2">
          <button 
            @click="selectedBranch = 'all'"
            :class="selectedBranch === 'all' ? 'bg-orange-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'"
            class="px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors">
            All Branches (4)
          </button>
          <button 
            v-for="b in branches" 
            :key="b.id"
            @click="selectedBranch = b.id"
            :class="[selectedBranch === b.id ? 'bg-orange-600 text-white ring-2 ring-orange-500/50' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300']"
            class="px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors flex items-center gap-1.5">
            <span>{{ b.icon }}</span>
            <span>{{ b.name }}</span>
          </button>
        </div>
      </div>

      <!-- Skill Tree Grid & Detail Inspector -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Left: Skill Tree Graph -->
        <div class="lg:col-span-7 space-y-8">
          <div 
            v-for="tree in skillTrees.filter(t => selectedBranch === 'all' || t.branchId === selectedBranch)" 
            :key="tree.branchTitle"
            class="space-y-4">
            
            <h3 class="text-xs font-mono font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-2">
              <span>⚡</span>
              <span>{{ tree.branchTitle }}</span>
            </h3>

            <!-- Node Flow Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
              <div 
                v-for="node in tree.nodes" 
                :key="node.id"
                @click="selectedSkillNode = node"
                :class="selectedSkillNode?.id === node.id 
                  ? 'glass-panel-accent border-orange-500/80 shadow-lg ring-2 ring-orange-500/40' 
                  : 'glass-panel border-gray-200 dark:border-gray-700/70 hover:border-orange-500/40'"
                class="p-4 rounded-xl cursor-pointer transition-all duration-300 relative group flex items-start justify-between gap-2">
                
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full" :class="selectedSkillNode?.id === node.id ? 'bg-orange-500 animate-pulse' : 'bg-emerald-500'"></span>
                    <h4 class="font-bold text-gray-900 dark:text-white text-sm">
                      {{ node.name }}
                    </h4>
                  </div>
                  <div class="text-[10px] font-mono text-gray-500 dark:text-gray-400">
                    Prereq: {{ node.prereq }}
                  </div>
                </div>

                <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-orange-500/10 text-orange-700 dark:text-orange-400 border border-orange-500/30 shrink-0">
                  {{ node.level }}
                </span>
              </div>
            </div>

          </div>
        </div>

        <!-- Right: RPG Skill Inspector Drawer -->
        <div class="lg:col-span-5 sticky top-6">
          <div v-if="selectedSkillNode" class="glass-panel p-6 rounded-2xl border border-orange-500/30 shadow-xl space-y-4 relative overflow-hidden">
            <div class="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-gray-700/80">
              <span class="text-xs font-mono font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                🛡️ Skill Node Inspector
              </span>
              <span class="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 uppercase">
                UNLOCKED
              </span>
            </div>

            <div>
              <h3 class="text-2xl font-extrabold text-gray-900 dark:text-white">
                {{ selectedSkillNode.name }}
              </h3>
              <div class="flex items-center gap-3 text-xs font-mono text-gray-500 dark:text-gray-400 mt-1">
                <span>Rank: <strong class="text-orange-600 dark:text-orange-400">{{ selectedSkillNode.level }}</strong></span>
                <span>·</span>
                <span>XP: <strong class="text-gray-900 dark:text-white">{{ selectedSkillNode.xp }} Commits</strong></span>
              </div>
            </div>

            <p class="text-xs text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50 dark:bg-gray-900/60 p-3 rounded-xl border border-gray-200 dark:border-gray-800">
              {{ selectedSkillNode.desc }}
            </p>

            <div class="space-y-2">
              <h4 class="text-xs font-mono font-bold uppercase text-gray-600 dark:text-gray-400">Unlocked Abilities &amp; Achievements:</h4>
              <ul class="space-y-1.5 text-xs text-gray-700 dark:text-gray-300">
                <li v-for="h in selectedSkillNode.highlights" :key="h" class="flex items-start gap-2">
                  <span class="text-orange-500">★</span>
                  <span>{{ h }}</span>
                </li>
              </ul>
            </div>

            <div class="pt-2 text-[10px] font-mono text-gray-400 italic">
              Click any skill node on the tree to inspect rank details.
            </div>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>
