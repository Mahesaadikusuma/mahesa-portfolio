<script setup lang="ts">
const currentYear = new Date().getFullYear();

const navLinks = [
  { label: "Proyek", to: "/#projects" },
  { label: "Tentang", to: "/#about" },
  { label: "Pengalaman", to: "/#experience" },
  { label: "Sertifikat", to: "/#certificate" },
];
</script>

<template>
  <footer class="w-full border-t border-[var(--ui-border)]">
    <div class="max-w-6xl mx-auto px-6 lg:px-8">
      <!-- Top Closing CTA Block -->
      <div class="py-16 lg:py-20">
        <h2 class="text-xl sm:text-2xl font-medium text-[var(--ui-text)] max-w-xl leading-snug">
          Tertarik berkolaborasi atau berdiskusi tentang peluang kerja?
        </h2>

        <div class="mt-6">
          <a
            href="mailto:mahesaadikusuma@gmail.com"
            class="inline-flex items-center gap-2 py-1.5 text-2xl sm:text-4xl font-serif italic text-[var(--ui-text)] hover:text-[var(--ui-accent)] underline underline-offset-8 decoration-[var(--ui-border)] hover:decoration-[var(--ui-accent)] transition-colors break-all sm:break-normal"
          >
            <span>mahesaadikusuma@gmail.com</span>
          </a>
        </div>
      </div>

      <!-- Bottom Utility Bar -->
      <div class="py-8 border-t border-[var(--ui-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--ui-text-muted)]">
        <p>&copy; {{ currentYear }} Mahesa Adi Kusuma.</p>

        <nav aria-label="Navigasi footer" class="flex flex-wrap items-center gap-5">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="py-1.5 inline-flex items-center hover:text-[var(--ui-text)] transition-colors"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <div class="flex flex-wrap items-center gap-4">
          <a
            href="https://github.com/Mahesaadikusuma"
            target="_blank"
            rel="noopener noreferrer"
            class="py-1.5 inline-flex items-center gap-1 hover:text-[var(--ui-text)] transition-colors"
          >
            <span>GitHub</span>
            <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/mahesa-adi-kusuma"
            target="_blank"
            rel="noopener noreferrer"
            class="py-1.5 inline-flex items-center gap-1 hover:text-[var(--ui-text)] transition-colors"
          >
            <span>LinkedIn</span>
            <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <span>Nuxt &amp; Tailwind CSS</span>
        </div>
      </div>
    </div>
  </footer>
</template>
