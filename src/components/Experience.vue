<script setup>
// One line per role. Anything deeper than that belongs in the résumés below,
// not on the front page.
const roles = [
  {
    role: 'Solution Architect & Lead Engineer',
    company: 'The Lightning Group',
    period: '2018 - present',
    current: true,
    lines: [
      'Sole architect of the product-data platform behind a UK multi-brand e-commerce marketplace - four Laravel services on Google Cloud, from first commit to production.',
      'Built the Salesforce and Amazon integrations, and the AI enrichment pipeline sitting behind them.',
      'Led the team through the move to Google Cloud and to AI-assisted development.',
    ],
  },
  {
    role: 'Freelance technical consultant',
    company: 'Independent clients',
    period: '2017 - 2018',
    lines: ['Backend builds, framework upgrades and API integration work for startup clients.'],
  },
  {
    role: 'Team Lead',
    company: 'Trantor',
    period: '2015 - 2017',
    lines: [
      'Modernised a decade-old US code-enforcement CRM, leading a cross-functional team of twelve.',
    ],
  },
  {
    role: 'Team Lead',
    company: 'Sympon',
    period: '2013 - 2015',
    lines: ['Ran delivery across the main client accounts and built the internal office portal.'],
  },
  {
    role: 'Tech Lead',
    company: 'NetSolutions',
    period: '2011 - 2013',
    lines: ['Architecture and client-facing technical lead on CMMi Level 3 deliveries.'],
  },
  {
    role: 'Team Lead & PHP Developer',
    company: 'JST Technologies & Kayako',
    period: '2008 - 2011',
    lines: [
      'Core developer on the Kayako Fusion helpdesk product, and lead of a small in-house team.',
    ],
  },
]
</script>

<template>
  <section id="experience" class="w-full max-w-5xl scroll-mt-10 px-6 my-20">
    <div class="text-center">
      <h2 class="text-3xl text-orange-600 dark:text-orange-500 sm:text-4xl">Experience</h2>
      <p class="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
        Building for the web since 2002, leading teams since 2008.
      </p>
    </div>

    <ol class="mt-12 space-y-10 border-l border-gray-300 pl-6 dark:border-gray-700 sm:pl-10">
      <li v-for="item in roles" :key="item.company + item.period" class="relative">
        <span
          class="absolute -left-[1.9rem] top-2 h-3 w-3 rounded-full sm:-left-[2.9rem]"
          :class="item.current ? 'bg-orange-600' : 'bg-gray-400 dark:bg-gray-600'"></span>

        <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 class="text-xl text-gray-900 dark:text-white">{{ item.role }}</h3>
          <span class="text-orange-600 dark:text-orange-500">{{ item.company }}</span>
          <span class="text-gray-500 dark:text-gray-400">· {{ item.period }}</span>
        </div>

        <ul class="mt-3 space-y-2 text-gray-600 dark:text-gray-400">
          <li v-for="line in item.lines" :key="line" class="leading-relaxed">
            {{ line }}
          </li>
        </ul>
      </li>
    </ol>
  </section>
</template>
