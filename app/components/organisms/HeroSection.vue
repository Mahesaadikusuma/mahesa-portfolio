<template>
  <section class="w-full">
    <div class="max-w-6xl mx-auto px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
      <!-- Top Metadata Row -->
      <div class="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--ui-border)] font-mono text-xs uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
        <span>00 / PORTOFOLIO — BEKASI, INDONESIA</span>
        <span class="inline-flex items-center gap-2 text-[var(--ui-text)]">
          <span class="w-1.5 h-1.5 rounded-full bg-teal-700 dark:bg-teal-400" aria-hidden="true" />
          Tersedia untuk peluang kerja
        </span>
      </div>

      <!-- Main Asymmetric Hero Block -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 lg:pt-16 items-end">
        <div class="lg:col-span-8">
          <h1 class="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--ui-text)]">
            Mahesa Adi Kusuma.
            <br />
            <span class="font-serif italic font-normal text-teal-800 dark:text-teal-400">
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
              <UIcon name="i-heroicons-arrow-down-right" class="w-4 h-4" />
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
          <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
            FOKUS UTAMA
          </p>
          <p class="text-sm font-medium text-[var(--ui-text)] mt-2">
            Laravel, Livewire, Vue &amp; Nuxt
          </p>
        </div>

        <div>
          <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
            PENGALAMAN TERAKHIR
          </p>
          <p class="text-sm font-medium text-[var(--ui-text)] mt-2">
            Web Developer Intern, Kemnaker RI
          </p>
        </div>

        <div>
          <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
            PENDIDIKAN
          </p>
          <p class="text-sm font-medium text-[var(--ui-text)] mt-2">
            S1 Teknik Informatika · IPK 3.75
          </p>
        </div>

        <div>
          <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
            TAUTAN
          </p>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm font-medium">
            <a
              href="https://github.com/Mahesaadikusuma"
              target="_blank"
              rel="noopener noreferrer"
              class="text-[var(--ui-text)] hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/mahesa-adi-kusuma"
              target="_blank"
              rel="noopener noreferrer"
              class="text-[var(--ui-text)] hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href="mailto:mahesaadikusuma@gmail.com"
              class="text-[var(--ui-text)] hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
            >
              Email ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
