<script setup>
const projects = [
  {
    title: 'Sales Analytics & Salesforce Engine',
    subtitle: 'Salesforce Connect API & Rate-Limit Sync',
    status: 'Production Architecture',
    statusClass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    desc: 'Backend sales analytics platform featuring automated Salesforce Connect API sync, OAuth token management, 60s rate-limit sleep throttling, dynamic schema comparison, and live KPI alerts.',
    tags: ['PHP', 'Laravel', 'Salesforce API', 'OAuth 2.0', 'Sanctum', 'REST']
  },
  {
    title: 'Altron',
    subtitle: 'Central SaaS & Cloud AI Dashboard',
    status: 'In Progress',
    statusClass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    desc: 'Central dashboard ecosystem to monitor and manage multiple SaaS applications, cloud deployments, and automated AI agents from a single pane.',
    tags: ['Laravel', 'Vue 3', 'GCP', 'Prism AI', 'Webhooks']
  },
  {
    title: 'Watcher',
    subtitle: 'High-Availability URL Uptime Engine',
    status: 'Production',
    statusClass: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30',
    desc: 'Automated URL monitoring engine with API support, fine-grained check intervals, and multi-channel customizable alerting (Slack, Webhooks, SMS).',
    tags: ['PHP', 'Laravel', 'Redis', 'Webhooks', 'REST API']
  },
  {
    title: 'Amazon SP-API Client',
    subtitle: 'LWA OAuth & EU Catalog Integration',
    status: 'Production Engine',
    statusClass: 'bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/30',
    desc: 'Hand-rolled Amazon Selling Partner API client supporting Login with Amazon (LWA OAuth), multi-region catalog queries across 9 EU credentials.',
    tags: ['PHP 8.x', 'OAuth 2.0', 'Amazon SP-API', 'Guzzle', 'Pest']
  },
  {
    title: 'TALL & Inertia Starter Kits',
    subtitle: 'Rapid Prototyping Boilerplates',
    status: 'Open Source',
    statusClass: 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/30',
    desc: 'Built custom React + Inertia + Laravel + Tailwind + shadcn boilerplate and Docker/compose setups prior to official first-party releases.',
    tags: ['React', 'Inertia.js', 'Tailwind CSS', 'Docker', 'Laravel']
  },
  {
    title: 'OWASP / NULL InfoSec Training',
    subtitle: 'Security Community & Education',
    status: 'Chapter Organiser',
    statusClass: 'bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30',
    desc: 'Organiser of OWASP/NULL Chandigarh; delivered an 8-week secure software development training program (OWASP Top 10) for the CTA.',
    tags: ['OWASP', 'InfoSec', 'Secure Dev', 'Security Audits']
  }
]
</script>

<template>
  <section id="projects" class="w-full max-w-6xl px-4 sm:px-6 my-16 scroll-mt-10">
    <div class="glass-panel p-6 sm:p-8 rounded-2xl border shadow-lg space-y-8">
      
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-gray-700/80">
        <div>
          <div class="inline-flex items-center gap-2 text-xs font-mono text-orange-600 dark:text-orange-400 font-semibold uppercase tracking-wider mb-1">
            <span>🚀 Ecosystem &amp; Products</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Selected Projects &amp; System Architecture
          </h2>
        </div>
      </div>

      <!-- Project Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="p in projects" 
          :key="p.title"
          class="p-5 rounded-xl glass-panel-accent border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between space-y-4">
          
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h3 class="font-bold text-gray-900 dark:text-white text-lg leading-tight">
                  {{ p.title }}
                </h3>
                <div class="text-xs text-orange-600 dark:text-orange-400 font-mono font-medium">
                  {{ p.subtitle }}
                </div>
              </div>

              <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold border shrink-0" :class="p.statusClass">
                {{ p.status }}
              </span>
            </div>

            <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed pt-1">
              {{ p.desc }}
            </p>
          </div>

          <!-- Tags -->
          <div class="pt-3 border-t border-gray-200/50 dark:border-gray-700/50 flex flex-wrap gap-1.5">
            <span 
              v-for="tag in p.tags" 
              :key="tag"
              class="px-2 py-0.5 rounded text-[10px] font-mono bg-white/90 dark:bg-gray-800/90 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
              {{ tag }}
            </span>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>
