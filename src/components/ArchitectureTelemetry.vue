<script setup>
import LiquidGlass from './LiquidGlass.vue'
import { RIM_IOR } from '@/composables/liquidGlass'

import { ref } from 'vue'

const headlineStats = [
  { value: '7,326', label: 'Merged Commits', detail: '6,491 API-tracked + 835 Boulevard' },
  { value: '74', label: 'Repositories', detail: 'Across 4 verified client & org scopes' },
  { value: '20+', label: 'Years in Web', detail: 'PHP since 2006 · Laravel since 2018' },
  { value: '4', label: 'Core Services', detail: 'Shipped first-commit to production' },
  { value: '107', label: 'PRs Merged', detail: 'Across microservices & platforms' },
  { value: '108', label: 'Arch Signals', detail: 'Greenfield, CI/CD, migrations & epics' },
]

const disciplines = [
  { name: 'Reliability & Testing', count: 1513, pct: '20.7%', color: 'bg-emerald-500', barColor: 'bg-emerald-500/80', desc: 'TDD, Pest, PHPUnit, Cypress E2E in CI, flaky test elimination, error budgeting.' },
  { name: 'DevOps & Cloud Delivery', count: 1483, pct: '20.2%', color: 'bg-sky-500', barColor: 'bg-sky-500/80', desc: 'GCP Cloud Run, Cloud Build, Docker Compose, GitHub Actions, CircleCI, Secret Manager.' },
  { name: 'Backend Architecture & APIs', count: 1319, pct: '18.0%', color: 'bg-orange-500', barColor: 'bg-orange-500/80', desc: 'Domain-Driven Design (app/Domain), REST APIs, OAuth 2.0, Redis/Horizon queue pipelines.' },
  { name: 'Frontend & Reactive UI', count: 1071, pct: '14.6%', color: 'bg-indigo-500', barColor: 'bg-indigo-500/80', desc: 'Livewire 3 + Flux UI, Alpine.js, Tailwind CSS, Vue 3, React + Inertia.js.' },
  { name: 'System Architecture & Refactors', count: 323, pct: '4.4%', color: 'bg-amber-500', barColor: 'bg-amber-500/80', desc: 'Sole architect engagements, microservice extractions, Azure→GCP migrations, DDD.' },
  { name: 'Platform Engineering & Chores', count: 1617, pct: '22.1%', color: 'bg-gray-400', barColor: 'bg-gray-400/80', desc: 'Org boilerplates (9+ live products), standards rollout, code review tooling, dependency upgrades.' },
]

const boulevardServices = [
  {
    repo: 'mpi-v2',
    name: 'AI Product Enrichment Platform',
    role: 'Sole Architect · First Commit → Production',
    commits: '381 commits · 25 PRs',
    highlight: 'Prism LLM abstraction with Gemini on Vertex AI · Batched parallel Horizon/Redis queues.',
    badges: ['Sole Architect', 'Gemini AI', 'Prism', 'Horizon', 'GCP'],
    color: 'border-orange-500/40 bg-orange-500/5',
  },
  {
    repo: 'eiger-v2',
    name: 'Core Multi-Brand Marketplace',
    role: 'Integration Lead & Release Owner',
    commits: '391 commits · 61 PRs',
    highlight: 'Amazon SP-API client (EU catalog), Mirakl, Shopify, TikTok & payment integrations.',
    badges: ['Lead Engineer', 'Amazon SP-API', 'OAuth 2.0', '9k+ Repo', 'Multi-Store'],
    color: 'border-sky-500/40 bg-sky-500/5',
  },
  {
    repo: 'ims-v2',
    name: 'Inventory Management Service',
    role: 'Service Extraction & Cloud Migration',
    commits: '61 commits · 21 PRs',
    highlight: 'Extracted & deployed on GCP Cloud Run with Secret Manager & zero-downtime rollouts.',
    badges: ['Microservices', 'Cloud Run', 'Secret Manager', 'Inventory Sync'],
    color: 'border-indigo-500/40 bg-indigo-500/5',
  },
  {
    repo: 'api-v2',
    name: 'Cloud Gateway & Event Routing',
    role: 'Deploy Pipeline & Secret Manager Integration',
    commits: 'GCP CI/CD Pipeline',
    highlight: 'GCP Cloud Run & Cloud Build pipeline ownership, Pub/Sub event router & Secret Manager.',
    badges: ['GCP Cloud Build', 'Pub/Sub', 'API Gateway', 'Zero-Downtime'],
    color: 'border-emerald-500/40 bg-emerald-500/5',
  },
]

const activeDiscipline = ref(null)
</script>

<template>
  <section id="architecture" class="w-full max-w-5xl scroll-mt-10 px-6 my-20">
    <LiquidGlass
      :radius="24"
      :bezel="28"
      :thickness="20"
      :refractive-index="RIM_IOR"
      class="liquid-glass relative text-center bg-white/15 dark:bg-gray-900/20 backdrop-blur-md p-6 rounded-3xl border border-gray-200/70 dark:border-gray-700/60">
      <div class="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-mono text-xs font-medium text-orange-700 dark:text-orange-400">
        <span>Verified Engineering Evidence (2002 – 2026)</span>
      </div>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        System Architecture &amp; Telemetry
      </h2>
      <p class="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
        Quantified records from 7,326 commits across 74 repositories and 4 production scopes,
        anchored in real distributed systems, domain-driven architectures, and AI pipelines.
      </p>
    </LiquidGlass>

    <!-- 1. Headline Metrics Grid -->
    <div class="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      <!-- `glass-panel` is gone on purpose: its flat rgba() background is declared after
           @tailwind utilities, so it would win over the bg-white/* class below and the tiles
           would never pick up their own weight. These carry more of it than the big panels —
           they are small and dense with text, so legibility beats transparency here.
           /80 rather than /85: Tailwind 3.1 only emits slash-opacities from its own scale
           (…70, 75, 80, 90, 95…), so /85 compiles to nothing at all. -->
      <LiquidGlass
        v-for="stat in headlineStats"
        :key="stat.label"
        :radius="16"
        :bezel="16"
        :thickness="14"
        :refractive-index="RIM_IOR"
        :blur="2.4"
        class="liquid-glass relative flex flex-col justify-between p-4 text-center border bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-gray-200/90 dark:border-gray-800/90 rounded-2xl hover:border-orange-500/50 hover:shadow-[0_0_15px_rgba(249,115,22,0.15)] transition-all">
        <div class="font-mono text-2xl font-extrabold text-orange-600 dark:text-orange-500 sm:text-3xl">
          {{ stat.value }}
        </div>
        <div class="mt-1 text-xs font-semibold uppercase tracking-wider text-gray-800 dark:text-gray-200">
          {{ stat.label }}
        </div>
        <div class="mt-1.5 text-[11px] text-gray-500 dark:text-gray-400 leading-tight">
          {{ stat.detail }}
        </div>
      </LiquidGlass>
    </div>

    <!-- 2. Interactive Discipline Mix -->
    <LiquidGlass
      :radius="16"
      :bezel="24"
      :thickness="18"
      :refractive-index="RIM_IOR"
      class="liquid-glass relative mt-8 rounded-2xl p-6 sm:p-8 border border-gray-200/70 dark:border-gray-700/60 bg-white/15 dark:bg-gray-900/20 backdrop-blur-md shadow-lg">
      <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white">
            Engineering Discipline Distribution
          </h3>
          <p class="text-xs text-gray-500 dark:text-gray-400">
            Categorized over 7,326 commits from verified GitHub history &amp; client records.
          </p>
        </div>
        <span class="font-mono text-xs text-orange-600 dark:text-orange-400">
          75.1% Heuristically Classified · 100% Traceable
        </span>
      </div>

      <!-- Segmented Meter Bar -->
      <div class="mt-6 flex h-4 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
        <div
          v-for="item in disciplines"
          :key="item.name"
          :class="[item.barColor, 'transition-all duration-300 hover:brightness-110 cursor-pointer']"
          :style="{ width: item.pct }"
          :title="`${item.name}: ${item.count} commits (${item.pct})`"
          @mouseenter="activeDiscipline = item"
          @mouseleave="activeDiscipline = null" />
      </div>

      <!-- Discipline Legend & Details -->
      <div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="item in disciplines"
          :key="item.name"
          class="rounded-xl border p-3.5 transition-all"
          :class="activeDiscipline?.name === item.name
            ? 'border-orange-500 bg-orange-500/10 shadow-sm dark:border-orange-400'
            : 'border-gray-200/70 bg-white/50 dark:border-gray-800/70 dark:bg-gray-800/40'"
          @mouseenter="activeDiscipline = item"
          @mouseleave="activeDiscipline = null">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span :class="['h-2.5 w-2.5 rounded-full', item.color]"></span>
              <h4 class="text-xs font-semibold text-gray-900 dark:text-gray-100">
                {{ item.name }}
              </h4>
            </div>
            <span class="font-mono text-xs font-bold text-gray-700 dark:text-gray-300">
              {{ item.pct }}
            </span>
          </div>
          <p class="mt-2 text-[11px] leading-relaxed text-gray-600 dark:text-gray-400">
            {{ item.desc }}
          </p>
          <div class="mt-2 text-[10px] font-mono text-gray-400 dark:text-gray-500">
            {{ item.count.toLocaleString() }} commits
          </div>
        </div>
      </div>
    </LiquidGlass>

    <!-- 3. Boulevard / DAPV Architecture Matrix -->
    <LiquidGlass
      :radius="24"
      :bezel="30"
      :thickness="22"
      :refractive-index="RIM_IOR"
      class="liquid-glass relative mt-8 bg-white/15 dark:bg-gray-900/20 backdrop-blur-md p-6 rounded-3xl border border-gray-200/70 dark:border-gray-700/60">
      <div class="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
        <div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white">
            Flagship Architecture: UK Multi-Brand Marketplace
          </h3>
          <div class="mt-0.5 text-sm font-normal text-gray-400 dark:text-gray-500">
            4 Services
          </div>
        </div>
        <span class="text-xs text-gray-500 dark:text-gray-400">
          Sole Architect · Google Cloud Run · Pub/Sub · Prism AI · Amazon SP-API
        </span>
      </div>

      <div class="mt-4 grid gap-4 sm:grid-cols-2">
        <div
          v-for="svc in boulevardServices"
          :key="svc.repo"
          :class="`glass-panel rounded-2xl p-5 border ${svc.color} transition-all bg-white/80 dark:bg-gray-800/80 hover:border-orange-500/50 hover:shadow-[0_0_15px_rgba(249,115,22,0.15)]`">
          <div class="flex items-start justify-between">
            <div>
              <div class="flex items-center gap-2">
                <span class="font-mono text-sm font-bold text-orange-600 dark:text-orange-400">
                  {{ svc.repo }}
                </span>
                <span class="text-xs text-gray-400 dark:text-gray-500">·</span>
                <span class="text-xs font-semibold text-gray-900 dark:text-white">
                  {{ svc.name }}
                </span>
              </div>
              <p class="mt-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                {{ svc.role }}
              </p>
            </div>
            <span class="rounded bg-gray-100 px-2 py-0.5 font-mono text-[10px] text-gray-600 dark:bg-gray-700 dark:text-gray-300">
              {{ svc.commits }}
            </span>
          </div>

          <p class="mt-3 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            {{ svc.highlight }}
          </p>

          <div class="mt-4 flex flex-wrap gap-1.5">
            <span
              v-for="badge in svc.badges"
              :key="badge"
              class="rounded-md border border-gray-200 bg-white/90 px-2 py-0.5 text-[10px] font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-800/90 dark:text-gray-300">
              {{ badge }}
            </span>
          </div>
        </div>
      </div>
    </LiquidGlass>
  </section>
</template>
