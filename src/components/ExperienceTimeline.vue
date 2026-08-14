<script setup>
import { ref } from 'vue'

const expandedIndex = ref(0) // Default expand the first item

const experiences = [
  {
    role: 'Solution Architect & Lead Engineer',
    company: 'The Lightning Group / Founder and Lightning',
    period: '2018 – Present',
    location: 'Remote / Onsite',
    badge: 'Current Role',
    highlights: [
      'Backend Architecture & Ownership: Sole architect of a product-data and enrichment platform within a UK multi-brand e-commerce marketplace build — 4 Laravel microservices shipped to GCP production from first commit.',
      'Salesforce API & CRM Integration R&D: Architected and developed Salesforce Connect API ingestion services (OAuth 2.0 auth flow, 61-second rate-limit sleep guard throttling, dynamic schema comparison, opportunity pipelines, and automated KPI alert generation).',
      'AI / LLM Enrichment Pipeline: Built a batched, structured-output AI enrichment pipeline using the Prism abstraction with Gemini (Vertex AI) on Redis/Horizon queues.',
      'Production APIs & Retailer Integrations: Hand-rolled an Amazon SP-API client (LWA OAuth, EU catalog across 9 regions) and integrated 10+ marketplaces/retailers (Mirakl, Shopify, TikTok, Tesco, CDiscount) with webhook retry & rate-limit hardening.',
      'Azure → GCP Cloud Migration: Owned containerisation and cloud infrastructure on GCP (Cloud Run, Cloud Build, Compute Engine, Secret Manager, Pub/Sub).',
      'Team AI-Assisted Workflows: Led the engineering team move to AI-assisted development (GitHub Copilot -> Claude Code, custom MCP server & skills setup).',
      'Platform Engineering: Built one-click boilerplates (Livewire admin + Next.js frontend) powering 9+ live products over 3+ years; automated Postman-CLI API testing in CI.',
      'Recognition: Voted "Most Courageous Person" (Q1 2026) for steadying and motivating the engineering team during a critical platform overhaul.'
    ],
    tech: ['Laravel 12', 'PHP 8.x', 'Salesforce API', 'Prism LLM', 'Gemini (Vertex AI)', 'GCP Cloud Run', 'Amazon SP-API', 'Redis Horizon', 'Pest', 'Tailwind', 'Docker']
  },
  {
    role: 'Freelance / Technical Consultant',
    company: 'Independent Clients & Ucreate',
    period: 'Jun 2017 – 2018',
    location: 'Remote',
    badge: 'Consulting',
    highlights: [
      'Independent web-development and technical consulting engagements for startup backends, framework upgrades, API integrations, and Salesforce Connect API research.'
    ],
    tech: ['PHP', 'Laravel', 'Vue', 'REST APIs', 'Salesforce API', 'MySQL']
  },
  {
    role: 'Team Lead',
    company: 'Trantor Inc.',
    period: 'Aug 2015 – May 2017',
    location: 'IT Park, Chandigarh',
    badge: 'Enterprise CRM',
    highlights: [
      'Led the full architectural modernization of a decade-old US code-enforcement CRM codebase to Yii framework, improving performance and developer velocity.',
      'Managed a cross-functional team of 12 (web developers, mobile engineers, QA, business analysts) using Agile methodologies.'
    ],
    tech: ['Yii Framework', 'PHP', 'MySQL', 'Agile / Scrum', 'JIRA']
  },
  {
    role: 'Team Lead',
    company: 'Sympon',
    period: 'Jul 2013 – Jun 2015',
    location: 'Mohali, Punjab',
    badge: 'Team Lead',
    highlights: [
      'Managed development team and project delivery across primary client accounts.',
      'Designed and built an internal office-management portal with attendance tracking and task scheduler.',
      'Standardised team development environments and established Git / SVN workflows.'
    ],
    tech: ['PHP', 'MySQL', 'jQuery', 'Git / SVN']
  },
  {
    role: 'Tech Lead',
    company: 'NetSolutions',
    period: 'Aug 2011 – Jan 2013',
    location: 'IT Park, Chandigarh',
    badge: 'CMMi Level 3',
    highlights: [
      'Ran full project management and architecture to CMMi Level 3 standards across complex client deliverables.',
      'Client-facing lead for technical demonstrations, status updates, and sign-offs.'
    ],
    tech: ['PHP', 'MySQL', 'CakePHP', 'Architecture Documentation']
  },
  {
    role: 'Team Lead & PHP Developer',
    company: 'JST Technologies & Kayako Infotech',
    period: 'Apr 2008 – Jun 2011',
    location: 'Mohali & Jalandhar',
    badge: 'Core Product Dev',
    highlights: [
      'Kayako Infotech: Core PHP developer on the "Fusion" helpdesk product (30,000+ commercial licenses worldwide).',
      'JST Technologies: Led team of 5–7 developers building custom web applications for international clients.'
    ],
    tech: ['Core PHP', 'Kayako Fusion', 'MySQL', 'Custom Frameworks']
  }
]

function toggle(index) {
  expandedIndex.value = expandedIndex.value === index ? -1 : index
}
</script>

<template>
  <section id="experience" class="w-full max-w-6xl px-4 sm:px-6 my-16 scroll-mt-10">
    <div class="glass-panel p-6 sm:p-8 rounded-2xl border shadow-lg space-y-8">
      
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-gray-700/80">
        <div>
          <div class="inline-flex items-center gap-2 text-xs font-mono text-orange-600 dark:text-orange-400 font-semibold uppercase tracking-wider mb-1">
            <span>💼 Career Journey &amp; Leadership</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Professional Experience (2008 – 2026)
          </h2>
        </div>
        <div class="text-xs font-mono text-gray-500 dark:text-gray-400">
          Click any role to toggle details
        </div>
      </div>

      <!-- Experience Accordion Timeline -->
      <div class="space-y-4">
        <div 
          v-for="(item, idx) in experiences" 
          :key="item.company + item.period"
          class="rounded-xl border transition-all duration-300"
          :class="expandedIndex === idx 
            ? 'glass-panel-accent border-orange-500/50 shadow-md' 
            : 'bg-gray-50/70 dark:bg-gray-800/40 border-gray-200 dark:border-gray-700/60 hover:border-orange-500/30'">
          
          <!-- Accordion Header Button -->
          <button 
            @click="toggle(idx)"
            type="button"
            class="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-hidden">
            
            <div class="flex flex-wrap items-center gap-3">
              <span class="w-2.5 h-2.5 rounded-full" :class="expandedIndex === idx ? 'bg-orange-500 animate-pulse' : 'bg-gray-400'"></span>
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="text-lg font-bold text-gray-900 dark:text-white">
                    {{ item.role }}
                  </h3>
                  <span class="text-sm font-semibold text-orange-600 dark:text-orange-400 font-mono">
                    @ {{ item.company }}
                  </span>
                </div>
                <div class="text-xs text-gray-500 dark:text-gray-400 font-mono mt-0.5">
                  {{ item.location }}
                </div>
              </div>
            </div>

            <div class="flex items-center gap-3 shrink-0">
              <span class="px-2.5 py-1 rounded text-xs font-mono font-medium bg-white/90 dark:bg-gray-800/90 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                {{ item.period }}
              </span>
              <span class="text-gray-400 text-lg transition-transform duration-300" :class="expandedIndex === idx ? 'rotate-180 text-orange-600' : ''">
                ▼
              </span>
            </div>
          </button>

          <!-- Accordion Content Body -->
          <div v-if="expandedIndex === idx" class="px-4 sm:px-5 pb-5 pt-1 border-t border-gray-200/60 dark:border-gray-700/60 space-y-4">
            <ul class="space-y-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
              <li v-for="bullet in item.highlights" :key="bullet" class="flex items-start gap-2">
                <span class="text-orange-500 shrink-0 mt-0.5">▸</span>
                <span class="leading-relaxed">{{ bullet }}</span>
              </li>
            </ul>

            <!-- Tech Badges -->
            <div class="pt-3 border-t border-gray-200/40 dark:border-gray-700/40 flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] font-mono uppercase font-bold text-gray-500 dark:text-gray-400 mr-1">Stack:</span>
              <span 
                v-for="t in item.tech" 
                :key="t"
                class="px-2 py-0.5 rounded text-[11px] font-mono bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700">
                {{ t }}
              </span>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>
