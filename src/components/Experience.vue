<script setup>
import LiquidGlass from './LiquidGlass.vue'
import { RIM_IOR } from '@/composables/liquidGlass'

import { ref } from 'vue'

const experiences = [
  {
    role: 'Solution Architect & Lead Engineer',
    company: 'The Lightning Group',
    period: '2018 – Present',
    location: 'Remote / Onsite',
    current: true,
    badge: 'Sole Architect & Platform Lead',
    summary: 'Sole architect of a UK multi-brand e-commerce product platform (4 Laravel services shipped to GCP production), plus 8 years of platform engineering leadership.',
    highlights: [
      'Backend Architecture: Sole architect of 4 production Laravel services across an 18-month engagement on domain-driven design (app/Domain).',
      'Production APIs: Hand-rolled Amazon SP-API client (LWA OAuth 2.0, 9 EU regions) and integrated 10+ marketplaces (Mirakl, Shopify, TikTok) with webhook retry/rate-limit resilience.',
      'AI / LLM Enrichment: Structured-output enrichment pipeline on Prism abstraction with Gemini (Google Vertex AI) across batched parallel Horizon queues.',
      'Cloud Migration & Queues: Owned Azure→GCP containerised migration (Cloud Run, Cloud Build, Pub/Sub, Secret Manager); migrated test suite to Pest & introduced Cypress in CI.',
      'Platform Standards: Built fl-flashboard (2,486 commits, 80% share over 4.5 yrs) and org boilerplates powering 9+ live products for 3+ years.',
      'Recognition: Voted "Most Courageous Person" (Q1 2026) for steadying and motivating the engineering team through critical delivery milestones.',
    ],
    tech: ['Laravel 12', 'Google Cloud Run', 'Prism AI', 'Gemini', 'Amazon SP-API', 'Horizon', 'Pest', 'Redis', 'Docker'],
  },
  {
    role: 'Freelance Technical Consultant',
    company: 'Independent Clients',
    period: '2017 – 2018',
    location: 'Remote',
    current: false,
    badge: 'Consultant',
    summary: 'Independent backend engineering, framework upgrades, and API integration engagements for high-growth startup clients.',
    highlights: [
      'Delivered backend architectures and REST APIs for early-stage web platforms.',
      'Performed legacy framework modernisations and database schema optimisations.',
    ],
    tech: ['PHP 7', 'Laravel', 'REST APIs', 'MySQL', 'Vue.js'],
  },
  {
    role: 'Team Lead',
    company: 'Trantor Inc.',
    period: '2015 – 2017',
    location: 'IT Park, Chandigarh',
    current: false,
    badge: 'Team Lead (12 Engineers)',
    summary: 'Led the comprehensive modernisation of a decade-old US municipal code-enforcement CRM system.',
    highlights: [
      'Re-architected legacy codebase to a modern framework (Yii), significantly boosting query performance and maintainability.',
      'Managed cross-functional team of 12 (web, mobile, QA, BA) using Agile sprints to accelerate client delivery.',
      'Authored technical specification artifacts and streamlined client release cycles.',
    ],
    tech: ['PHP', 'Yii Framework', 'MySQL', 'Agile/Scrum', 'Architecture Modernisation'],
  },
  {
    role: 'Team Lead',
    company: 'Sympon',
    period: '2013 – 2015',
    location: 'Mohali, India',
    current: false,
    badge: 'Team Lead',
    summary: 'Owned delivery across core client accounts and engineered internal operational tools.',
    highlights: [
      'Designed and built an internal office-management and attendance portal with custom task scheduler.',
      'Standardised developer environments on SVN and Git version control, improving deployment consistency.',
      'Conducted developer training programmes to level up junior engineering staff.',
    ],
    tech: ['PHP', 'MySQL', 'Git/SVN', 'JavaScript', 'Developer Mentorship'],
  },
  {
    role: 'Tech Lead',
    company: 'NetSolutions',
    period: '2011 – 2013',
    location: 'IT Park, Chandigarh',
    current: false,
    badge: 'CMMi Level 3 Lead',
    summary: 'Technical direction and architecture for cross-functional client deliveries to CMMi Level 3 standards.',
    highlights: [
      'Led technical architecture and code review for high-volume enterprise web applications.',
      'Served as client-facing technical lead running live demonstrations and requirements sign-offs.',
      'Collaborated closely with QA automation teams to guarantee zero-defect releases.',
    ],
    tech: ['PHP', 'CakePHP', 'MySQL', 'CMMi Level 3', 'Client Architecture'],
  },
  {
    role: 'Team Lead & PHP Developer',
    company: 'JST Technologies & Kayako',
    period: '2008 – 2011',
    location: 'Jalandhar & Mohali',
    current: false,
    badge: 'Product Core Developer',
    summary: 'Core engineer on the flagship Kayako Fusion helpdesk software and team lead for international client projects.',
    highlights: [
      'Core developer on Kayako Fusion (helpdesk software serving 30,000+ active enterprise licenses).',
      'Led team of 5–7 developers delivering custom PHP/MySQL web applications for global clients on oDesk/Upwork.',
    ],
    tech: ['PHP 5', 'MySQL', 'Kayako Fusion', 'JavaScript/AJAX', 'Subversion'],
  },
]

const expanded = ref({ 'The Lightning Group': true })

function toggleExpand(company) {
  expanded.value[company] = !expanded.value[company]
}
</script>

<template>
  <section id="experience" class="w-full max-w-5xl scroll-mt-10 px-6 my-20">
    <LiquidGlass
      :radius="24"
      :bezel="28"
      :thickness="20"
      :refractive-index="RIM_IOR"
      class="liquid-glass relative text-center bg-white/15 dark:bg-gray-900/20 backdrop-blur-md p-6 rounded-3xl border border-gray-200/70 dark:border-gray-700/60">
      <div class="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-mono text-xs font-medium text-orange-700 dark:text-orange-400">
        <span>Leadership &amp; Delivery Track Record</span>
      </div>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        Professional Experience
      </h2>
      <p class="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
        Building for the web since 2002, leading engineering teams and owning production backend architecture since 2008.
      </p>
    </LiquidGlass>

    <!-- Timeline Container -->
    <div class="mt-12 space-y-6">
      <div
        v-for="item in experiences"
        :key="item.company"
        :class="`glass-panel rounded-2xl p-6 border transition-all bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm ${
          item.current
            ? 'border-orange-500/60 shadow-[0_0_15px_rgba(249,115,22,0.15)] ring-1 ring-orange-500/20'
            : 'border-gray-200/90 dark:border-gray-800/90 hover:border-orange-500/50'
        }`">
        <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span
                class="h-3 w-3 rounded-full"
                :class="item.current ? 'bg-orange-600 dark:bg-orange-500 animate-pulse' : 'bg-gray-400 dark:bg-gray-600'" />
              <h3 class="text-xl font-bold text-gray-900 dark:text-white">
                {{ item.role }}
              </h3>
              <span class="text-base font-semibold text-orange-600 dark:text-orange-400">
                · {{ item.company }}
              </span>
            </div>
            <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {{ item.location }}
            </p>
          </div>

          <div class="flex items-center gap-2">
            <span class="rounded-full bg-gray-100 px-3 py-1 font-mono text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              {{ item.period }}
            </span>
            <span
              v-if="item.badge"
              class="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-semibold text-orange-800 dark:bg-orange-500/20 dark:text-orange-300">
              {{ item.badge }}
            </span>
          </div>
        </div>

        <p class="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          {{ item.summary }}
        </p>

        <!-- Bullet Highlights -->
        <ul class="mt-4 space-y-2 border-t border-gray-100 pt-3 dark:border-gray-800/80">
          <li
            v-for="bullet in item.highlights"
            :key="bullet"
            class="flex items-start gap-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
            <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-600 dark:bg-orange-500"></span>
            <span>{{ bullet }}</span>
          </li>
        </ul>

        <!-- Tech Tags -->
        <div class="mt-5 flex flex-wrap gap-1.5 border-t border-gray-100 pt-3 dark:border-gray-800/80">
          <span
            v-for="t in item.tech"
            :key="t"
            class="rounded-md border border-gray-200 bg-white/80 px-2 py-0.5 text-[11px] font-mono text-gray-700 dark:border-gray-700/80 dark:bg-gray-800/80 dark:text-gray-300">
            {{ t }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
