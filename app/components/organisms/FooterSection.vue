<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="pt-10 border-t border-[var(--ui-border)] space-y-3 text-xs text-[var(--ui-text-muted)]">
    <p class="leading-relaxed">
      Terbuka untuk peluang kerja Full-Stack / Front-End Web Developer maupun kolaborasi proyek. Hubungi melalui
      <a
        href="mailto:mahesaadikusuma@gmail.com"
        class="text-[var(--ui-text)] hover:text-sky-600 dark:hover:text-sky-400 underline underline-offset-4 decoration-[var(--ui-border)] transition-colors"
      >
        mahesaadikusuma@gmail.com
      </a>.
    </p>

    <p class="font-mono">
      &copy; {{ currentYear }} Mahesa Adi Kusuma · Dibangun dengan Nuxt 4 &amp; Tailwind CSS
    </p>
  </footer>
</template>
