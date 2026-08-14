<script setup>
// A sentence per project, three tags at most. Client and project names stay anonymised.
const projects = [
  {
    title: 'Marketplace product platform',
    desc: 'Four Laravel services on Google Cloud that ingest, enrich and publish product data for a UK multi-brand marketplace.',
    tags: ['Laravel', 'Cloud Run', 'Pub/Sub'],
  },
  {
    title: 'Salesforce sync engine',
    desc: 'Keeps a sales-analytics platform in step with Salesforce, handling the auth, the rate limits and the schema drift.',
    tags: ['Salesforce API', 'OAuth 2.0', 'Laravel'],
  },
  {
    title: 'AI enrichment pipeline',
    desc: 'Queued, structured-output enrichment on Gemini, used to categorise and clean large product catalogues.',
    tags: ['Prism', 'Vertex AI', 'Redis'],
  },
  {
    title: 'Amazon SP-API client',
    desc: 'A hand-rolled Selling Partner API client covering catalogue and order data across the EU marketplaces.',
    tags: ['PHP', 'OAuth 2.0', 'Amazon SP-API'],
  },
  {
    title: 'Watcher',
    desc: 'My own uptime monitor - interval checks on the URLs I care about, with alerts where I will see them.',
    tags: ['Laravel', 'Redis', 'Webhooks'],
  },
  {
    title: 'OWASP / NULL Chandigarh',
    desc: 'Chapter organiser and speaker, including an eight-week secure development programme for a public body.',
    tags: ['OWASP', 'InfoSec', 'Teaching'],
  },
]
</script>

<template>
  <section id="work" class="w-full max-w-5xl scroll-mt-10 px-6 my-20">
    <div class="text-center">
      <h2 class="text-3xl text-orange-600 dark:text-orange-500 sm:text-4xl">Selected work</h2>
      <p class="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
        A few things I have built, client names left out on purpose.
      </p>
    </div>

    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="project in projects"
        :key="project.title"
        class="glass-panel flex flex-col rounded-2xl p-6 transition-colors hover:border-orange-500/60">
        <h3 class="text-xl text-gray-900 dark:text-white">{{ project.title }}</h3>
        <p class="mt-3 grow leading-relaxed text-gray-600 dark:text-gray-400">
          {{ project.desc }}
        </p>
        <ul class="mt-5 flex flex-wrap gap-2">
          <li
            v-for="tag in project.tags"
            :key="tag"
            class="rounded-lg border border-gray-200 bg-white/80 px-3 py-1 text-gray-700 dark:border-gray-700 dark:bg-gray-800/80 dark:text-gray-300">
            {{ tag }}
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>
