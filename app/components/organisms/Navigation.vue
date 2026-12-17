<script setup lang="ts">
const mobileOpen = ref(false);

const openMobile = () => {
  mobileOpen.value = true;
};

const closeMobile = () => {
  mobileOpen.value = false;
};

const navItems = [
  { label: "Proyek", to: "/#projects" },
  { label: "Tentang", to: "/#about" },
  { label: "Pengalaman", to: "/#experience" },
  { label: "Sertifikat", to: "/#certificate" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Mahesaadikusuma" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mahesa-adi-kusuma" },
  { label: "Email", href: "mailto:mahesaadikusuma@gmail.com" },
];
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-[var(--ui-border)] bg-[var(--ui-bg)]/90 backdrop-blur-md">
    <div class="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
      <NuxtLink
        to="/"
        class="font-sans text-base font-semibold tracking-tight text-[var(--ui-text)] hover:text-[var(--ui-accent)] transition-colors py-1.5 shrink-0"
      >
        Mahesa<span class="text-[var(--ui-accent)]">.</span>
      </NuxtLink>

      <nav aria-label="Navigasi utama" class="hidden md:flex items-center gap-8">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="py-2 text-sm text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2 shrink-0">
        <UColorModeButton aria-label="Ubah tema warna" />

        <UButton
          class="md:hidden"
          color="neutral"
          variant="ghost"
          icon="i-heroicons-bars-3"
          aria-label="Buka menu navigasi"
          @click="openMobile"
        />
      </div>
    </div>

    <USlideover v-model:open="mobileOpen" title="Navigasi" side="right">
      <template #body>
        <div class="flex flex-col justify-between h-full py-2">
          <nav
            aria-label="Navigasi seluler"
            class="flex flex-col divide-y divide-[var(--ui-border)] border-y border-[var(--ui-border)]"
          >
            <NuxtLink
              v-for="item in navItems"
              :key="item.to"
              :to="item.to"
              class="py-4 text-base font-medium text-[var(--ui-text)] hover:text-[var(--ui-accent)] transition-colors"
              @click="closeMobile"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>

          <div class="pt-8 space-y-3">
            <p class="text-xs font-medium text-[var(--ui-text-muted)]">
              Tautan
            </p>
            <div class="flex flex-wrap gap-4">
              <a
                v-for="link in socialLinks"
                :key="link.label"
                :href="link.href"
                :target="link.href.startsWith('mailto:') ? undefined : '_blank'"
                :rel="link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
                class="inline-flex items-center gap-1 py-1.5 text-sm font-medium text-[var(--ui-text)] hover:text-[var(--ui-accent)] transition-colors"
                @click="closeMobile"
              >
                <span>{{ link.label }}</span>
                <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </template>
    </USlideover>
  </header>
</template>
