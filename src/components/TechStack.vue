<script setup>
import LiquidGlass from './LiquidGlass.vue'
import { RIM_IOR } from '@/composables/liquidGlass'

const groups = [
  {
    title: 'Backend & APIs',
    badge: 'Core Specialty',
    note: 'The backbone: domain-driven services, high-throughput APIs, queued data pipelines and clean architecture.',
    items: [
      'PHP 8.x (8.4)',
      'Laravel (9/11/12)',
      'REST API Design',
      'Horizon + Redis',
      'MySQL & PostgreSQL',
      'Domain-Driven Design (app/Domain)',
      'SOLID & Clean Arch',
      'DTOs & Services',
      'Pest & PHPUnit (TDD)',
    ],
  },
  {
    title: 'Cloud & DevOps',
    badge: 'Multi-Cloud',
    note: 'Containerised deployment, automated CI/CD pipelines, managed cloud runtimes and infrastructure.',
    items: [
      'Google Cloud (Cloud Run)',
      'GCP Cloud Build & Pub/Sub',
      'Laravel Cloud (Day-1)',
      'AWS (S3, SQS, DynamoDB)',
      'Azure → GCP Migrations',
      'Docker & Compose',
      'GitHub Actions',
      'CircleCI',
    ],
  },
  {
    title: 'Integrations & AI',
    badge: 'Enterprise Pipelines',
    note: 'Connecting external ecosystems, enterprise OAuth, and structured LLM pipelines.',
    items: [
      'Amazon SP-API (OAuth EU)',
      'Salesforce API Sync',
      'Prism LLM Abstraction',
      'Gemini (Vertex AI)',
      'Mirakl & Retailer APIs',
      'Webhooks & Retries',
      'Rate-Limit Hardening',
    ],
  },
  {
    title: 'Frontend & Architecture',
    badge: 'Server-Driven & SPA',
    note: 'Modern component-driven frontends, reactive interaction layers, and design systems.',
    items: [
      'Livewire 3 + Flux UI',
      'Alpine.js',
      'Tailwind CSS',
      'Vue 3',
      'React + Inertia.js',
      'Vite & SSR',
    ],
  },
]

const tools = [
  { name: 'PhpStorm', role: 'Daily IDE' },
  { name: 'Claude Code', role: 'Agentic Dev' },
  { name: 'Antigravity', role: 'Pairing' },
  { name: 'GitHub Copilot', role: 'AI Assist' },
  { name: 'Docker Compose', role: 'Environments' },
  { name: 'Postman CLI', role: 'API CI Tests' },
  { name: 'Ubuntu / Zsh', role: 'OS Since 2008' },
]
</script>

<template>
  <section id="stack" class="w-full max-w-5xl scroll-mt-10 px-6 my-20">
    <LiquidGlass
      :radius="24"
      :bezel="28"
      :thickness="20"
      :refractive-index="RIM_IOR"
      class="liquid-glass relative text-center bg-white/15 dark:bg-gray-900/20 backdrop-blur-md p-6 rounded-3xl border border-gray-200/70 dark:border-gray-700/60">
      <div class="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-mono text-xs font-medium text-orange-700 dark:text-orange-400">
        <span>Architectural Depth &amp; Tooling</span>
      </div>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        Core Competencies &amp; Technologies
      </h2>
      <p class="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
        Twenty years of web engineering, grouped by architectural layer and production responsibility.
      </p>
    </LiquidGlass>

    <!-- Interactive Tech Stack Cards Grid -->
    <div class="mt-12 grid gap-6 md:grid-cols-2">
      <div
        v-for="group in groups"
        :key="group.title"
        class="glass-panel flex flex-col justify-between rounded-2xl p-6 border transition-all bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm border-gray-200/90 dark:border-gray-800/90 hover:border-orange-500/50 hover:shadow-[0_0_15px_rgba(249,115,22,0.15)]">
        <div>
          <div class="flex items-center justify-between">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white">
              {{ group.title }}
            </h3>
            <span class="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-semibold text-orange-800 dark:bg-orange-500/20 dark:text-orange-300">
              {{ group.badge }}
            </span>
          </div>
          <p class="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            {{ group.note }}
          </p>
        </div>

        <ul class="mt-6 flex flex-wrap gap-2">
          <li
            v-for="item in group.items"
            :key="item"
            class="rounded-lg border border-gray-200/80 bg-white/90 px-3 py-1.5 text-xs font-medium text-gray-800 shadow-sm transition-all hover:border-orange-500 hover:text-orange-600 dark:border-gray-700/80 dark:bg-gray-800/90 dark:text-gray-200 dark:hover:border-orange-500 dark:hover:text-orange-400">
            {{ item }}
          </li>
        </ul>
      </div>
    </div>

    <!-- Day-to-Day Tooling Strip -->
    <div class="mt-10 rounded-2xl border border-gray-200/80 bg-white/60 p-5 backdrop-blur dark:border-gray-800/80 dark:bg-gray-900/60">
      <div class="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
          <span class="h-2 w-2 rounded-full bg-orange-600 dark:bg-orange-500"></span>
          <span>Day-to-day workflow:</span>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <div
            v-for="tool in tools"
            :key="tool.name"
            class="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-xs text-gray-800 dark:border-gray-700 dark:bg-gray-800/80 dark:text-gray-200">
            <span class="font-semibold">{{ tool.name }}</span>
            <span class="text-[10px] text-gray-400 dark:text-gray-500">({{ tool.role }})</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
