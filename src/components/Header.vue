<script setup>
import LiquidGlass from './LiquidGlass.vue'

const taglines = [
  { before: 'PHP programmer since ', accent: '2006' },
  { before: 'Creating websites in ', accent: 'Javascript since 2002' },
]

const links = [
  {
    label: 'jdecode',
    href: 'https://github.com/jdecode',
    icon: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/jdecode',
    icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z',
  },
]
</script>

<template>
  <!--
    pt-16 clears the fixed picker and theme toggle, which end at y=54 and sit in the corners.
    The tighter pt-12 only comes back at xl: below ~1136px the bar spans the full width and
    reaches those corners, and at pt-12 its top edge lands at y=48 — under both of them.
  -->
  <header id="intro" class="w-full max-w-5xl px-6 pb-8 pt-16 xl:pt-12">
    <!-- Top Bar: Status + Quick Links -->
    <LiquidGlass
      :radius="24"
      :bezel="24"
      :thickness="18"
      class="liquid-glass relative flex flex-col items-center justify-between gap-4 sm:flex-row bg-white/15 dark:bg-gray-900/20 backdrop-blur-md p-4 rounded-3xl border border-gray-200/70 dark:border-gray-700/60">
      <!-- Status Pill -->
      <div class="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs text-orange-700 dark:text-orange-400">
        <span class="relative flex h-2 w-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
          <span class="relative inline-flex h-2 w-2 rounded-full bg-orange-500"></span>
        </span>
        <span>Open for Full-Remote Solution Architect &amp; Senior Roles</span>
      </div>

      <!-- Links & Contact -->
      <div class="flex flex-wrap items-center justify-center gap-2.5">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          title="[new tab]"
          class="flex items-center gap-2 rounded-lg border border-gray-300 bg-white/70 px-3 py-1.5 text-xs text-gray-700 backdrop-blur transition-all hover:border-orange-500 hover:text-orange-600 dark:border-gray-700 dark:bg-gray-800/70 dark:text-gray-300 dark:hover:text-orange-400">
          <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path :d="link.icon" />
          </svg>
          {{ link.label }}
        </a>
        <a
          href="mailto:jdecode@gmail.com"
          class="rounded-lg bg-orange-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-orange-500">
          Contact
        </a>
      </div>
    </LiquidGlass>

    <!-- Hero Identity Treatment -->
    <LiquidGlass
      :radius="48"
      :bezel="56"
      :thickness="40"
      class="liquid-glass relative mt-12 text-center bg-white/15 dark:bg-gray-900/20 backdrop-blur-md p-8 rounded-[3rem] border border-gray-200/70 dark:border-gray-700/60 shadow-xl">
      <!-- Big Plain Initials & Name -->
      <div class="flex justify-center text-4xl sm:text-5xl font-light tracking-wide">
        <div>
          <span class="text-orange-600 font-bold text-6xl sm:text-7xl">J</span>
          <span>A</span>
          <span>G</span>
        </div>
        <div>
          <span class="text-orange-600 font-bold text-6xl sm:text-7xl">D</span>
          <span>E</span>
          <span>E</span>
          <span>P</span>
        </div>
      </div>
      <div class="mt-4 flex justify-center text-5xl sm:text-7xl font-bold tracking-tight">
        <span class="text-orange-600">SINGH</span>
      </div>

      <h1 class="mt-6 text-2xl font-semibold tracking-tight text-gray-800 dark:text-gray-200 sm:text-3xl">
        Solution Architect &amp; Senior Laravel / PHP Engineer
      </h1>

      <p class="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400">
        I design and own production backends end-to-end — the distributed services,
        the queued pipelines, third-party APIs, and the multi-cloud infrastructure they run on.
      </p>

      <!-- Long-standing taglines -->
      <div class="mt-10 flex flex-col items-center gap-2.5 text-center text-lg sm:text-xl font-light">
        <p v-for="line in taglines" :key="line.accent" class="text-gray-700 dark:text-gray-300">
          {{ line.before }}<span class="font-medium text-orange-600 dark:text-orange-500">{{ line.accent }}</span>
        </p>
        <p title="July 2023 : Changing my view on me being a 'full-stack'" class="text-gray-700 dark:text-gray-300">
          <span class="text-orange-600 line-through dark:text-orange-500 font-medium">NOT</span>
          <span class="italic text-orange-600 dark:text-orange-500 font-medium"> May be</span>
          a full-stack developer
        </p>
      </div>
    </LiquidGlass>

    <!-- Jump links (Visible on mobile/tablet; left rail handles desktop) -->
    <div class="mt-10 flex flex-wrap justify-center gap-2.5 lg:hidden">
      <a
        href="#architecture"
        class="rounded-lg border border-gray-300 bg-white/60 px-3.5 py-2 text-xs font-medium text-gray-700 transition-colors hover:border-orange-500 hover:text-orange-600 dark:border-gray-700 dark:bg-gray-800/60 dark:text-gray-300 dark:hover:text-orange-400">
        Architecture
      </a>
      <a
        href="#stack"
        class="rounded-lg border border-gray-300 bg-white/60 px-3.5 py-2 text-xs font-medium text-gray-700 transition-colors hover:border-orange-500 hover:text-orange-600 dark:border-gray-700 dark:bg-gray-800/60 dark:text-gray-300 dark:hover:text-orange-400">
        Tech Stack
      </a>
      <a
        href="#experience"
        class="rounded-lg border border-gray-300 bg-white/60 px-3.5 py-2 text-xs font-medium text-gray-700 transition-colors hover:border-orange-500 hover:text-orange-600 dark:border-gray-700 dark:bg-gray-800/60 dark:text-gray-300 dark:hover:text-orange-400">
        Experience
      </a>
      <a
        href="#work"
        class="rounded-lg border border-gray-300 bg-white/60 px-3.5 py-2 text-xs font-medium text-gray-700 transition-colors hover:border-orange-500 hover:text-orange-600 dark:border-gray-700 dark:bg-gray-800/60 dark:text-gray-300 dark:hover:text-orange-400">
        Selected Work
      </a>
      <a
        href="#resumes"
        class="rounded-lg border border-orange-500/40 bg-orange-500/10 px-3.5 py-2 text-xs font-medium text-orange-700 transition-colors hover:bg-orange-500/20 dark:text-orange-400">
        Résumé Takes (8)
      </a>
    </div>
  </header>
</template>
