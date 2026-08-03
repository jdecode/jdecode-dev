<script setup>
import { ref } from 'vue'

const commitCategories = [
  { name: 'Reliability & Hardening', pct: 20.7, count: 1513, color: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400', desc: 'Queue timeouts, error monitoring, automated test suites' },
  { name: 'DevOps & Cloud Pipelines', pct: 20.2, count: 1483, color: 'bg-blue-500', text: 'text-blue-600 dark:text-blue-400', desc: 'GCP Cloud Run, Secret Manager, Docker, Postman CLI in CI' },
  { name: 'Backend Services & APIs', pct: 18.0, count: 1319, color: 'bg-orange-500', text: 'text-orange-600 dark:text-orange-400', desc: 'REST APIs, Salesforce Connect API, Amazon SP-API, Mirakl, Shopify, webhooks' },
  { name: 'Frontend & UI Components', pct: 14.6, count: 1071, color: 'bg-purple-500', text: 'text-purple-600 dark:text-purple-400', desc: 'Livewire 3 + Flux, Alpine.js, Tailwind CSS, Vue 3, Inertia' },
  { name: 'Architecture & DDD', pct: 4.4, count: 323, color: 'bg-indigo-500', text: 'text-indigo-600 dark:text-indigo-400', desc: 'Domain-Driven Design (`app/Domain`), DTOs, Pub-Sub' },
  { name: 'Product Infrastructure', pct: 22.1, count: 1617, color: 'bg-gray-500', text: 'text-gray-600 dark:text-gray-400', desc: 'Core platform features, integrations, toolchains' }
]

const scopes = [
  { name: 'Founder & Lightning', commits: 4574, desc: '9+ SaaS live products, shared core platform & devops' },
  { name: 'jdecode (Personal & OSS)', commits: 1565, desc: 'Altron, Watcher, Starter kits, InfoSec research' },
  { name: 'UK Marketplace (Client)', commits: 835, desc: 'UK marketplace product platform, 4 GCP microservices' },
  { name: 'Sales Analytics Platform', commits: 387, desc: 'Laravel API engine, Salesforce sync & Sanctum auth' },
  { name: 'Konnector Dev', commits: 352, desc: 'Data ingestion & webhook processing pipelines' }
]

const architecturalHighlights = [
  {
    title: 'UK Marketplace Product Platform',
    badge: 'Sole Architect',
    tag: 'GCP Cloud Run & Pub/Sub',
    desc: 'Designed & shipped 4 Laravel microservices from first commit to production on GCP across an 18-month engagement.'
  },
  {
    title: 'Salesforce API & Ingestion Engine',
    badge: 'R&D & Lead Dev',
    tag: 'Salesforce Connect API & OAuth',
    desc: 'Engineered Salesforce Connect API ingestion pipeline with rate-limit throttling (60s sleep guard), dynamic schema introspection & automated KPI alerts.'
  },
  {
    title: 'AI / LLM Enrichment Pipeline',
    badge: 'Prism + Gemini',
    tag: 'Vertex AI & Redis Queues',
    desc: 'Built batched structured-output AI enrichment on Prism abstraction across 3 Gemini generations.'
  },
  {
    title: 'Amazon SP-API & Retail Integrations',
    badge: 'Hand-Rolled OAuth',
    tag: '10+ Retailers & Webhooks',
    desc: 'Integrated Amazon SP-API across 9 EU regions plus Mirakl, Shopify, TikTok, Tesco, and CDiscount.'
  }
]
</script>

<template>
  <section class="w-full max-w-6xl px-4 sm:px-6 my-12">
    <div class="glass-panel p-6 sm:p-8 rounded-2xl border shadow-lg space-y-8">
      
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-gray-700/80">
        <div>
          <div class="inline-flex items-center gap-2 text-xs font-mono text-orange-600 dark:text-orange-400 font-semibold uppercase tracking-wider mb-1">
            <span>📊 Empirical Engineering Metrics</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Commit History &amp; Architectural Footprint
          </h2>
        </div>
        
        <div class="flex items-center gap-3">
          <div class="px-3.5 py-1.5 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-700 dark:text-orange-400 font-mono text-xs">
            <span class="font-bold text-sm">7,700+</span> Total Commits
          </div>
          <div class="px-3.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-mono text-xs">
            <span class="font-bold text-sm">75+</span> Repositories
          </div>
        </div>
      </div>

      <!-- Commit Classification Bar Chart -->
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold font-mono uppercase tracking-wider text-gray-700 dark:text-gray-300">
            Work Classification Distribution
          </h3>
          <span class="text-xs text-gray-500 dark:text-gray-400 font-mono">Categorized across commits</span>
        </div>

        <!-- Stacked Bar -->
        <div class="h-4 w-full rounded-full overflow-hidden flex bg-gray-200 dark:bg-gray-800 shadow-inner">
          <div 
            v-for="cat in commitCategories" 
            :key="cat.name"
            :style="{ width: `${cat.pct}%` }"
            :class="cat.color"
            :title="`${cat.name}: ${cat.pct}% (${cat.count} commits)`"
            class="h-full transition-all duration-500 hover:brightness-110">
          </div>
        </div>

        <!-- Category Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
          <div 
            v-for="cat in commitCategories" 
            :key="cat.name"
            class="p-3 rounded-xl bg-gray-50/70 dark:bg-gray-800/40 border border-gray-200/60 dark:border-gray-700/60 space-y-1">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full" :class="cat.color"></span>
                <span class="text-xs font-semibold text-gray-900 dark:text-gray-100 font-mono">{{ cat.name }}</span>
              </div>
              <span class="text-xs font-bold font-mono" :class="cat.text">{{ cat.pct }}%</span>
            </div>
            <p class="text-[11px] text-gray-500 dark:text-gray-400 leading-tight">
              {{ cat.desc }}
            </p>
          </div>
        </div>
      </div>

      <!-- Key Architectural Highlights Grid -->
      <div class="pt-4 border-t border-gray-200/80 dark:border-gray-700/80">
        <h3 class="text-sm font-semibold font-mono uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-4">
          Selected High-Impact Architectural Ships &amp; R&amp;D
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            v-for="item in architecturalHighlights" 
            :key="item.title"
            class="p-4 rounded-xl glass-panel-accent relative group hover:border-orange-500/60 transition-all">
            <div class="flex items-start justify-between gap-2 mb-2">
              <h4 class="font-bold text-gray-900 dark:text-white text-base leading-snug">
                {{ item.title }}
              </h4>
              <span class="shrink-0 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-orange-600 text-white shadow-xs">
                {{ item.badge }}
              </span>
            </div>
            <p class="text-xs text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">
              {{ item.desc }}
            </p>
            <div class="text-[10px] font-mono font-medium text-orange-700 dark:text-orange-400 bg-orange-500/10 px-2 py-1 rounded inline-block">
              🏷 {{ item.tag }}
            </div>
          </div>
        </div>
      </div>

      <!-- Code Scopes Breakdown -->
      <div class="pt-4 border-t border-gray-200/80 dark:border-gray-700/80">
        <h3 class="text-sm font-semibold font-mono uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-4">
          Git Repository Scopes &amp; Tracked History
        </h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div 
            v-for="scope in scopes" 
            :key="scope.name"
            class="p-3 rounded-xl bg-gray-50/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-left">
            <div class="text-xs font-mono font-semibold text-orange-600 dark:text-orange-400 truncate mb-1">
              {{ scope.name }}
            </div>
            <div class="text-lg font-bold font-mono text-gray-900 dark:text-white mb-1">
              {{ scope.commits.toLocaleString() }} <span class="text-[10px] font-normal text-gray-500">commits</span>
            </div>
            <div class="text-[10px] text-gray-500 dark:text-gray-400 leading-tight">
              {{ scope.desc }}
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
