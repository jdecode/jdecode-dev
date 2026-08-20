<script setup>
import LiquidGlass from './LiquidGlass.vue'
import { RIM_IOR } from '@/composables/liquidGlass'

const projects = [
  {
    title: 'Marketplace Product Platform',
    category: 'Distributed Systems',
    status: 'In Production',
    desc: 'Four Laravel services on Google Cloud that ingest, enrich and publish product catalog data for a major UK multi-brand e-commerce marketplace.',
    metrics: '4 Laravel Services · Google Cloud Run · Cloud Build · Pub/Sub',
    tags: ['Laravel 12', 'GCP Cloud Run', 'Pub/Sub', 'Redis', 'Domain-Driven Design'],
  },
  {
    title: 'AI Enrichment Pipeline',
    category: 'AI / LLM Engineering',
    status: 'In Production',
    desc: 'Queued, structured-output LLM enrichment layer built on the Prism abstraction with Gemini on Vertex AI, categorising large product catalogues via batch queue jobs.',
    metrics: 'Gemini (Vertex AI) · Prism · Parallel Horizon Jobs · Structured Output',
    tags: ['Prism', 'Gemini Vertex AI', 'Horizon Queues', 'Prompt Engineering'],
  },
  {
    title: 'Amazon SP-API Client',
    category: 'API Engineering',
    status: 'Shipped',
    desc: 'A hand-rolled Selling Partner API integration client covering catalog, inventory, and order pipelines across European marketplaces with LWA OAuth 2.0.',
    metrics: 'LWA OAuth 2.0 · 9 EU Catalog Regions · Rate-Limit & Backoff Resilience',
    tags: ['PHP 8.x', 'Amazon SP-API', 'OAuth 2.0', 'EU Catalog', 'Webhooks'],
  },
  {
    title: 'Salesforce Sync Engine',
    category: 'Integrations & Data',
    status: 'Shipped',
    desc: 'Keeps a sales-analytics platform in synchronisation with Salesforce, managing OAuth handshakes, strict rate limits, schema drift, and multi-source data fallbacks.',
    metrics: 'OAuth 2.0 · Batch Delta Sync · Rate-Limit Buffer Tier',
    tags: ['Salesforce REST API', 'OAuth 2.0', 'Laravel', 'Data Consistency'],
  },
  {
    title: 'Watcher / fl-watcher',
    category: 'Product & SaaS',
    status: 'Adopted Org-Wide',
    desc: 'An uptime monitoring SaaS with customizable webhook alerting and API validation. Built solo as a side project, then adopted company-wide by his employer.',
    metrics: 'Top Contributor (55%) · Multi-Region Checks · Webhook Alerts',
    tags: ['Laravel', 'Redis', 'Livewire', 'Webhooks', 'SaaS Architecture'],
  },
  {
    title: 'OWASP / NULL Chandigarh',
    category: 'InfoSec & Community',
    status: 'Chapter Organiser',
    desc: 'Organiser of the NULL / OWASP Chandigarh chapters and active InfoSec speaker; authored and delivered an 8-week secure development programme (OWASP Top 10) for the Central Tibet Administration (CTA).',
    metrics: '8-Week CTA Programme · Chapter Meetups · InfoSec Advocacy',
    tags: ['OWASP Top 10', 'AppSec', 'Security Training', 'Community Leadership'],
  },
]
</script>

<template>
  <section id="work" class="w-full max-w-5xl scroll-mt-10 px-6 my-20">
    <LiquidGlass
      :radius="24"
      :bezel="28"
      :thickness="20"
      :refractive-index="RIM_IOR"
      class="liquid-glass relative text-center bg-white/15 dark:bg-gray-900/20 backdrop-blur-md p-6 rounded-3xl border border-gray-200/70 dark:border-gray-700/60">
      <div class="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-mono text-xs font-medium text-orange-700 dark:text-orange-400">
        <span>Selected Architecture &amp; Products</span>
      </div>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        Selected Engineering Work
      </h2>
      <p class="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
        Key distributed systems, integration engines, AI pipelines, and community projects (client codenames anonymised).
      </p>
    </LiquidGlass>

    <!-- Project Cards -->
    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="project in projects"
        :key="project.title"
        class="glass-panel flex flex-col justify-between rounded-2xl p-6 border transition-all bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm border-gray-200/90 dark:border-gray-800/90 hover:border-orange-500/50 hover:shadow-[0_0_15px_rgba(249,115,22,0.15)]">
        <div>
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-mono font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              {{ project.category }}
            </span>
            <span class="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
              {{ project.status }}
            </span>
          </div>

          <h3 class="mt-2 text-xl font-bold text-gray-900 dark:text-white">
            {{ project.title }}
          </h3>

          <p class="mt-2.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            {{ project.desc }}
          </p>
        </div>

        <div class="mt-6 border-t border-gray-100 pt-3 dark:border-gray-800/80">
          <div class="mb-3 font-mono text-[11px] text-gray-500 dark:text-gray-400">
            {{ project.metrics }}
          </div>

          <ul class="flex flex-wrap gap-1.5">
            <li
              v-for="tag in project.tags"
              :key="tag"
              class="rounded-md border border-gray-200 bg-white/80 px-2 py-0.5 text-[10px] font-medium text-gray-700 dark:border-gray-700/80 dark:bg-gray-800/80 dark:text-gray-300">
              {{ tag }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
