<script setup>
// Four plain groups, one line of plain-English context each, then the names.
// No proficiency rings, no years, no counts - this is meant to be readable at a glance.
const groups = [
  {
    title: 'Backend',
    note: 'The core of what I build: services, APIs and queues that run in production.',
    items: [
      'PHP',
      'Laravel',
      'REST APIs',
      'Redis & Horizon queues',
      'MySQL & Postgres',
      'Domain-driven design',
      'Pest',
    ],
  },
  {
    title: 'Cloud & DevOps',
    note: 'Getting it shipped and keeping it up - containers, pipelines, managed cloud.',
    items: [
      'Google Cloud',
      'Cloud Run',
      'Pub/Sub',
      'Laravel Cloud',
      'Docker',
      'GitHub Actions',
      'CircleCI',
    ],
  },
  {
    title: 'Integrations & AI',
    note: 'Talking to other people’s systems, and using models where they earn their place.',
    items: [
      'Salesforce API',
      'Amazon SP-API',
      'Marketplace & retailer APIs',
      'Webhooks',
      'Gemini (Vertex AI)',
      'Prism',
    ],
  },
  {
    title: 'Frontend',
    note: 'Enough front-end to ship whole products, mostly server-driven.',
    items: [
      'Livewire & Flux UI',
      'Alpine.js',
      'Tailwind CSS',
      'Vue 3',
      'React & Inertia',
      'Vite',
    ],
  },
]

const tools = ['PhpStorm', 'Claude Code', 'Antigravity', 'Git', 'Docker Compose', 'Postman']
</script>

<template>
  <section id="stack" class="w-full max-w-5xl scroll-mt-10 px-6 my-20">
    <div class="text-center">
      <h2 class="text-3xl text-orange-600 dark:text-orange-500 sm:text-4xl">Tech stack</h2>
      <p class="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
        Twenty years of it, grouped by where it sits rather than ranked.
      </p>
    </div>

    <div class="mt-12 grid gap-6 md:grid-cols-2">
      <div
        v-for="group in groups"
        :key="group.title"
        class="glass-panel rounded-2xl p-6">
        <h3 class="text-xl text-gray-900 dark:text-white">{{ group.title }}</h3>
        <p class="mt-2 leading-relaxed text-gray-600 dark:text-gray-400">
          {{ group.note }}
        </p>
        <ul class="mt-5 flex flex-wrap gap-2">
          <li
            v-for="item in group.items"
            :key="item"
            class="rounded-lg border border-gray-200 bg-white/80 px-3 py-1.5 text-gray-800 dark:border-gray-700 dark:bg-gray-800/80 dark:text-gray-200">
            {{ item }}
          </li>
        </ul>
      </div>
    </div>

    <div class="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
      <span class="text-gray-600 dark:text-gray-400">Day to day:</span>
      <ul class="flex flex-wrap justify-center gap-x-4 gap-y-2">
        <li
          v-for="tool in tools"
          :key="tool"
          class="text-gray-800 even:text-orange-600 dark:text-gray-200 dark:even:text-orange-500">
          {{ tool }}
        </li>
      </ul>
    </div>
  </section>
</template>
