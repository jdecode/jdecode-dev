<script setup>
  import { onMounted } from 'vue'
  import { useTheme } from '@/composables/useTheme'

  // Each page is one AI-generated take on the same CV. Version labels (V1…V8)
  // signal they are variations, not different documents.
  const pages = [
    { v: 'V1', label: 'Overview',          file: 'profile' },
    { v: 'V2', label: 'Blueprint',         file: 'blueprint' },
    { v: 'V3', label: 'Field Survey',      file: 'field-survey' },
    { v: 'V4', label: 'Engineering Atlas', file: 'engineering-atlas' },
    { v: 'V5', label: 'Agency',            file: 'agency' },
    { v: 'V6', label: 'Creative II',       file: 'creative-v2' },
    { v: 'V7', label: 'Creative III',      file: 'creative-v3' },
    { v: 'V8', label: 'Creative RPG',      file: 'creative-rpg' },
  ];

  // Every page is shot in both themes, so a preview always matches the theme the résumé
  // itself will open in. Regenerate with `npm run thumbs`.
  const { theme } = useTheme()
  const thumb = (file, mode) => `/resume/thumbs/${file}-${mode}.webp`

  // Warm the other theme's set once the page is idle, so toggling doesn't flash empty frames.
  onMounted(() => {
    const warm = () => {
      const other = theme.value === 'dark' ? 'light' : 'dark'
      for (const page of pages) new Image().src = thumb(page.file, other)
    }
    if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 3000 })
    else setTimeout(warm, 1500)
  })
</script>

<template>
  <section class="mt-24 mb-6 w-full max-w-5xl px-6 text-center">
    <h2 class="text-2xl text-orange-600 dark:text-orange-500">
      AI-generated résumé &amp; profile experiments
    </h2>
    <p class="mx-auto mt-4 max-w-2xl text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
      Eight AI-generated takes on the same career — each a different visual style of one CV,
      built with the help of various large language models
      (<span class="text-orange-600 dark:text-orange-500">Claude</span>,
      <span class="text-orange-600 dark:text-orange-500">Gemini</span>,
      <span class="text-orange-600 dark:text-orange-500">GPT</span> and others).
      Tap any preview to open the full page in a new tab.
    </p>

    <div class="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6">
      <a
        v-for="page in pages"
        :key="page.file"
        :href="`/resume/${page.file}.html`"
        target="_blank"
        rel="noopener noreferrer"
        title="[new tab]"
        class="group block">
        <div
          class="overflow-hidden rounded-md border bg-white shadow-sm transition-colors
                 border-gray-300 group-hover:border-orange-500
                 dark:border-gray-700 dark:bg-gray-800 dark:shadow-none">
          <img
            :src="thumb(page.file, theme)"
            :alt="`${page.v}: ${page.label} — AI-generated résumé preview`"
            loading="lazy"
            width="900"
            height="562"
            class="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]" />
        </div>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-500 transition-colors group-hover:text-orange-600 dark:group-hover:text-orange-400">
          <span class="text-gray-400 dark:text-gray-600">{{ page.v }} :</span> {{ page.label }}
        </p>
      </a>
    </div>

    <p class="mt-8 text-xs italic text-gray-600 dark:text-gray-500">
      AI-generated · content reviewed by me · client and project names intentionally
      anonymised.
    </p>
  </section>
</template>
