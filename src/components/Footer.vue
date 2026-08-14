<script setup>
import { ref } from 'vue'

const activeCommand = ref('cat about.txt')
const outputText = ref(`Jagdeep Singh Kalsi — Solution Architect & Senior Laravel Engineer
Location: Mohali, Punjab, India | Full-Remote
Experience: 20+ years web & PHP (PHP 2006, JS 2002, Laravel 2018)
Core Stack: PHP 8.x, Laravel 12, Salesforce Connect API, GCP Cloud Run, Prism AI, Vertex (Gemini), Pest, Tailwind CSS`)

function runCmd(cmd) {
  activeCommand.value = cmd
  if (cmd === 'cat about.txt') {
    outputText.value = `Jagdeep Singh Kalsi — Solution Architect & Senior Laravel Engineer
Location: Mohali, Punjab, India | Full-Remote
Experience: 20+ years web & PHP (PHP 2006, JS 2002, Laravel 2018)
Core Stack: PHP 8.x, Laravel 12, Salesforce Connect API, GCP Cloud Run, Prism AI, Vertex (Gemini), Pest, Tailwind CSS`
  } else if (cmd === 'git log --oneline -n 5') {
    outputText.value = `7c9b98f feat(ai): Prism Gemini-3-Flash enrichment queue pipeline on Vertex AI
366014f feat(gcp): Containerise microservice for GCP Cloud Run deploy
9f5662e refactor(domain): Extract app/Domain product catalog DTO abstractions
7ceb175 feat(sp-api): Hand-roll LWA OAuth client for Amazon EU 9 credential regions
28240cb feat(salesforce): Rate-limit sleep guard for Salesforce Connect API integration`
  } else if (cmd === 'curl -I https://jdecode.dev') {
    outputText.value = `HTTP/2 200 OK
content-type: text/html; charset=utf-8
x-architect: Jagdeep Singh Kalsi
x-powered-by: Vue 3 + Vite + Tailwind CSS
x-theme-contract: window.jdTheme v1
cache-control: public, max-age=3600`
  }
}
</script>

<template>
  <footer class="w-full max-w-6xl px-4 sm:px-6 mt-16 mb-12">
    <!-- Terminal Box Widget -->
    <div class="glass-panel rounded-2xl p-5 border shadow-lg space-y-4 mb-10 font-mono">
      <div class="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-gray-700/80">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
          <span class="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
          <span class="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
          <span class="text-xs text-gray-500 dark:text-gray-400 font-bold ml-2">jdecode@dev:~ (bash)</span>
        </div>

        <div class="flex items-center gap-2 text-xs">
          <button 
            @click="runCmd('cat about.txt')"
            :class="activeCommand === 'cat about.txt' ? 'text-orange-600 dark:text-orange-400 font-bold underline' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'">
            about.txt
          </button>
          <span class="text-gray-400">|</span>
          <button 
            @click="runCmd('git log --oneline -n 5')"
            :class="activeCommand === 'git log --oneline -n 5' ? 'text-orange-600 dark:text-orange-400 font-bold underline' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'">
            git log
          </button>
          <span class="text-gray-400">|</span>
          <button 
            @click="runCmd('curl -I https://jdecode.dev')"
            :class="activeCommand === 'curl -I https://jdecode.dev' ? 'text-orange-600 dark:text-orange-400 font-bold underline' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'">
            curl headers
          </button>
        </div>
      </div>

      <div class="text-xs space-y-2">
        <div class="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-semibold">
          <span>jdecode@dev:~$</span>
          <span>{{ activeCommand }}</span>
        </div>
        <pre class="whitespace-pre-wrap text-gray-700 dark:text-gray-300 text-[11px] leading-relaxed bg-gray-50 dark:bg-gray-900/80 p-3 rounded-lg border border-gray-200 dark:border-gray-800">{{ outputText }}</pre>
      </div>
    </div>

    <!-- Bottom Links Bar -->
    <div class="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-gray-200/80 dark:border-gray-800/80 text-xs text-gray-600 dark:text-gray-400">
      
      <div class="flex flex-wrap items-center gap-4">
        <a href="https://github.com/jdecode" target="_blank" rel="noopener noreferrer" class="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
          github.com/jdecode
        </a>
        <span>·</span>
        <a href="https://linkedin.com/in/jdecode" target="_blank" rel="noopener noreferrer" class="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
          linkedin.com/in/jdecode
        </a>
        <span>·</span>
        <a href="https://twitter.com/jdecode" target="_blank" rel="noopener noreferrer" class="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
          twitter.com/jdecode
        </a>
        <span>·</span>
        <a href="https://blog.jdecode.dev" target="_blank" rel="noopener noreferrer" class="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
          blog.jdecode.dev
        </a>
      </div>

      <div class="font-mono text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-2">
        <span>📍 Mohali, Punjab, India</span>
        <span>·</span>
        <span>© {{ new Date().getFullYear() }} Jagdeep Singh Kalsi</span>
      </div>

    </div>
  </footer>
</template>
