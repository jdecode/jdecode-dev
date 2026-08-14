<script setup>
const links = [
  { label: 'github.com/jdecode', href: 'https://github.com/jdecode' },
  { label: 'linkedin.com/in/jdecode', href: 'https://linkedin.com/in/jdecode' },
  { label: 'twitter.com/jdecode', href: 'https://twitter.com/jdecode' },
  { label: 'blog.jdecode.dev', href: 'https://blog.jdecode.dev' },
]
</script>

<template>
  <!-- Deep bottom padding so the last line clears the floating "Go to top" button. -->
  <footer class="w-full max-w-5xl px-6 pb-24 pt-10">
    <div
      class="flex flex-col items-center justify-between gap-6 border-t border-gray-200 pt-10 dark:border-gray-800 lg:flex-row">
      <!-- Two over two once there is room for two columns of URLs; single column below that. -->
      <div class="grid grid-cols-1 justify-items-center gap-x-8 gap-y-2 sm:grid-cols-2">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          title="[new tab]"
          class="text-gray-600 transition-colors hover:text-orange-600 dark:text-gray-400 dark:hover:text-orange-400">
          {{ link.label }}
        </a>
      </div>

      <p class="text-gray-500 dark:text-gray-400">
        Mohali, India · © {{ new Date().getFullYear() }} Jagdeep Singh Kalsi
      </p>
    </div>
  </footer>
</template>
