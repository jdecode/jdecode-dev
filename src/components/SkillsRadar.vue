<script setup>
import { ref } from 'vue'

const activeCategory = ref('backend')

const skillCategories = [
  {
    id: 'backend',
    label: 'Backend & APIs',
    icon: '🐘',
    skills: [
      { name: 'PHP 8.x & Laravel (9/11/12)', level: 'Expert (20+ yrs)', desc: 'Core PHP since 2006, Laravel since 2018. Custom extensions, package development, service providers.' },
      { name: 'Salesforce Connect API & OAuth Integration', level: 'Architect / R&D', desc: 'R&D, OAuth auth flows, rate-limit throttling (60s sleep guard), dynamic schema introspection & automated KPI alerts.' },
      { name: 'Production REST API Design', level: 'Expert', desc: 'Versioning, rate limits, OAuth, webhooks, retries, multi-source fallback & postman-CLI automated CI tests.' },
      { name: 'MySQL & PostgreSQL Optimization', level: 'Advanced', desc: 'Schema design, complex index tuning, multi-database writeback, query execution plan analysis.' },
      { name: 'Laravel Horizon & Redis', level: 'Advanced', desc: 'High-volume queueing pipelines, dedicated queues, memory tuning (8G-30G), timeout & retry hardening.' },
      { name: 'Third-Party E-Commerce Clients', level: 'Advanced', desc: 'Hand-rolled Amazon SP-API (9 EU regions), Mirakl, Shopify, TikTok, Tesco, CDiscount integrations.' }
    ]
  },
  {
    id: 'architecture',
    label: 'Architecture & DDD',
    icon: '🏛️',
    skills: [
      { name: 'Domain-Driven Design (`app/Domain`)', level: 'Expert', desc: 'Clean domain boundaries, rich domain models, value objects, domain events & aggregate roots.' },
      { name: 'SOLID & Clean Architecture', level: 'Expert', desc: 'Service-layer separation, dependency injection, DTOs, repository patterns, strict contract interfaces.' },
      { name: 'Event-Driven & Pub/Sub', level: 'Advanced', desc: 'Asynchronous event streaming, Redis Pub/Sub, queue workers, resilient event replay.' },
      { name: 'Monolith → Microservice Extraction', level: 'Advanced', desc: 'Extracting standalone services (e.g. inventory service IMS v2) from monolithic Laravel apps.' }
    ]
  },
  {
    id: 'ai',
    label: 'AI & LLM Workflows',
    icon: '🤖',
    skills: [
      { name: 'Prism LLM Abstraction', level: 'Expert', desc: 'Unified LLM integration interface across multiple provider models in Laravel applications.' },
      { name: 'Google Vertex AI (Gemini)', level: 'Advanced', desc: 'Structured-output AI enrichment pipelines across Gemini 2.5 Pro/Flash & Gemini 3 Pro.' },
      { name: 'Team AI-Assisted Engineering', level: 'Lead', desc: 'Spearheaded team move to Claude Code & Copilot; custom MCP servers, agent workflows & skills.' },
      { name: 'Taxonomy Categorisation & Validation', level: 'Advanced', desc: 'Batched parallel Redis queue jobs enforcing strict schema validation on AI model outputs.' }
    ]
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    icon: '☁️',
    skills: [
      { name: 'GCP (Google Cloud Platform)', level: 'Advanced', desc: 'Cloud Run, Cloud Build, Compute Engine, Secret Manager, Pub/Sub, GCS, Cloud Logging.' },
      { name: 'Laravel Cloud & AWS', level: 'Day-1 Adopter', desc: 'Deploying serverless & containerised Laravel workloads; AWS S3, SQS, DynamoDB.' },
      { name: 'Docker & Compose Environments', level: 'Advanced', desc: 'Standardised multi-container local & CI dev environments (App, DB, Redis, Mailpit).' },
      { name: 'CI/CD Automation', level: 'Advanced', desc: 'CircleCI, GitHub Actions, automated Cypress E2E, Postman-CLI API assertions, Pint formatting.' }
    ]
  },
  {
    id: 'frontend',
    label: 'Modern Frontend',
    icon: '🎨',
    skills: [
      { name: 'Livewire 3 + Flux UI', level: 'Early Adopter', desc: 'Building reactive full-stack PHP components with Flux UI Pro.' },
      { name: 'Tailwind CSS', level: 'Early Adopter', desc: 'Utility-first CSS styling, custom design tokens, dark mode schemes, glassmorphism.' },
      { name: 'Vue 3 & React + Inertia', level: 'Intermediate / Advanced', desc: 'Single-page & server-driven SPAs using Vue 3 Composition API and Inertia.js.' },
      { name: 'Alpine.js & Blade', level: 'Advanced', desc: 'Lightweight client-side interactivity, custom Alpine directives, componentized Blade views.' }
    ]
  },
  {
    id: 'security',
    label: 'Security & Quality',
    icon: '🛡️',
    skills: [
      { name: 'OWASP / NULL Chapter Organiser', level: 'Chapter Lead', desc: 'Organiser of OWASP/NULL Chandigarh; InfoSec speaker & secure coding instructor.' },
      { name: 'TDD (Pest & PHPUnit)', level: 'Advanced', desc: 'Test-driven development, unit, integration & feature test suites; migrated legacy suite PHPUnit → Pest.' },
      { name: 'Security Training & Top 10', level: 'Instructor', desc: 'Delivered 8-week secure software development programme (OWASP Top 10) for Central Tibet Administration.' }
    ]
  }
]
</script>

<template>
  <section id="skills" class="w-full max-w-6xl px-4 sm:px-6 my-16 scroll-mt-10">
    <div class="glass-panel p-6 sm:p-8 rounded-2xl border shadow-lg space-y-8">
      
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-gray-700/80">
        <div>
          <div class="inline-flex items-center gap-2 text-xs font-mono text-orange-600 dark:text-orange-400 font-semibold uppercase tracking-wider mb-1">
            <span>🎯 Core Competencies &amp; Tech Radar</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Skills Matrix &amp; Platform Stack
          </h2>
        </div>
      </div>

      <!-- Tab Buttons -->
      <div class="flex flex-wrap gap-2">
        <button 
          v-for="cat in skillCategories" 
          :key="cat.id"
          @click="activeCategory = cat.id"
          :class="activeCategory === cat.id 
            ? 'bg-orange-600 text-white border-orange-600 shadow-md' 
            : 'bg-gray-100/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-orange-500'"
          class="px-4 py-2 rounded-xl text-xs font-mono font-medium border transition-all flex items-center gap-2">
          <span>{{ cat.icon }}</span>
          <span>{{ cat.label }}</span>
        </button>
      </div>

      <!-- Skill Cards Content Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div 
          v-for="skill in skillCategories.find(c => c.id === activeCategory).skills" 
          :key="skill.name"
          class="p-4 rounded-xl glass-panel-accent space-y-2 relative group hover:border-orange-500/60 transition-colors">
          
          <div class="flex items-start justify-between gap-2">
            <h3 class="font-bold text-gray-900 dark:text-white text-base leading-snug">
              {{ skill.name }}
            </h3>
            <span class="shrink-0 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-orange-500/10 text-orange-700 dark:text-orange-400 border border-orange-500/30">
              {{ skill.level }}
            </span>
          </div>

          <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
            {{ skill.desc }}
          </p>
        </div>
      </div>

    </div>
  </section>
</template>
