<template>
  <section class="w-full">
    <div class="max-w-6xl mx-auto px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
      <!-- Top Metadata Row -->
      <div class="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--ui-border)] text-xs text-[var(--ui-text-muted)]">
        <span>Bekasi, Indonesia</span>
        <span class="inline-flex items-center gap-2 text-[var(--ui-text)]">
          <span class="w-1.5 h-1.5 rounded-full bg-[var(--ui-accent)]" aria-hidden="true" />
          Tersedia untuk peluang kerja
        </span>
      </div>

      <!-- Main Asymmetric Hero Block -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 lg:pt-16 items-end">
        <div class="lg:col-span-8">
          <h1 class="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--ui-text)]">
            Mahesa Adi Kusuma.
            <br />
            <span class="font-serif italic font-normal text-[var(--ui-accent-emphasis)]">
              Membangun aplikasi web yang rapi dan terukur.
            </span>
          </h1>
        </div>

        <div class="lg:col-span-4 space-y-6">
          <p class="text-sm sm:text-base leading-relaxed text-[var(--ui-text-muted)]">
            Full-Stack Web Developer dengan fokus pada ekosistem Laravel, Vue, dan Nuxt.
            Berpengalaman mengembangkan sistem informasi pemerintahan skala nasional
            hingga aplikasi transaksi berbasis arsitektur bersih.
          </p>

          <div class="flex flex-wrap items-center gap-3">
            <NuxtLink
              to="/#projects"
              class="bg-[var(--ui-bg-inverted)] text-[var(--ui-bg)] hover:opacity-90 px-5 py-2.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-opacity"
            >
              <span>Lihat Proyek Pilihan</span>
              <UIcon name="i-heroicons-arrow-down-right" class="w-4 h-4 shrink-0" aria-hidden="true" />
            </NuxtLink>

            <a
              href="mailto:mahesaadikusuma@gmail.com"
              class="border border-[var(--ui-border)] hover:border-[var(--ui-text)] px-5 py-2.5 rounded-lg text-sm font-medium text-[var(--ui-text)] transition-colors"
            >
              Hubungi via Email
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom 4-Column Swiss Facts Bar -->
      <div class="mt-16 lg:mt-20 pt-8 border-t border-[var(--ui-border)] grid grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <p class="text-xs font-medium text-[var(--ui-text-muted)]">
            Fokus Utama
          </p>
          <p class="text-sm font-medium text-[var(--ui-text)] mt-2">
            Laravel, Livewire, Vue &amp; Nuxt
          </p>
        </div>

        <div>
          <p class="text-xs font-medium text-[var(--ui-text-muted)]">
            Pengalaman Terakhir
          </p>
          <p class="text-sm font-medium text-[var(--ui-text)] mt-2">
            Web Developer Intern, Kemnaker RI
          </p>
        </div>

        <div>
          <p class="text-xs font-medium text-[var(--ui-text-muted)]">
            Pendidikan
          </p>
          <p class="text-sm font-medium text-[var(--ui-text)] mt-2">
            S1 Teknik Informatika · IPK <span class="font-mono">3.75</span>
          </p>
        </div>

        <div>
          <p class="text-xs font-medium text-[var(--ui-text-muted)]">
            Tautan
          </p>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm font-medium">
            <a
              href="https://github.com/Mahesaadikusuma"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 py-1.5 text-[var(--ui-text)] hover:text-[var(--ui-accent)] transition-colors"
            >
              <span>GitHub</span>
              <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/in/mahesa-adi-kusuma"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 py-1.5 text-[var(--ui-text)] hover:text-[var(--ui-accent)] transition-colors"
            >
              <span>LinkedIn</span>
              <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="mailto:mahesaadikusuma@gmail.com"
              class="inline-flex items-center gap-1 py-1.5 text-[var(--ui-text)] hover:text-[var(--ui-accent)] transition-colors"
            >
              <span>Email</span>
              <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
