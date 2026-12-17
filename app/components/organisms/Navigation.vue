<script setup lang="ts">
const route = useRoute();
const isHome = computed(() => route.path === "/");
const mobileOpen = ref(false);

const openMobile = () => {
  mobileOpen.value = true;
};

const closeMobile = () => {
  mobileOpen.value = false;
};

const navItems = [
  { label: "Tentang", to: "/#about" },
  { label: "Pengalaman", to: "/#experience" },
  { label: "Proyek", to: "/#projects" },
  { label: "Sertifikat", to: "/#certificate" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Mahesaadikusuma" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mahesa-adi-kusuma" },
  { label: "Email", href: "mailto:mahesaadikusuma@gmail.com" },
];
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-40 h-14 border-b border-[var(--ui-border)] bg-[var(--ui-bg)]/90 backdrop-blur-md',
      isHome ? 'lg:hidden' : '',
    ]"
  >
    <div class="max-w-6xl mx-auto px-6 lg:px-10 h-full flex items-center justify-between gap-6">
      <NuxtLink
        to="/"
        class="font-sans text-base font-semibold tracking-tight text-[var(--ui-text)] hover:text-sky-600 dark:hover:text-sky-400 transition-colors shrink-0"
      >
        Mahesa<span class="text-sky-600 dark:text-sky-400">.</span>
      </NuxtLink>

      <nav aria-label="Navigasi utama" class="hidden lg:flex items-center gap-8">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="text-sm text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2 shrink-0">
        <UColorModeButton aria-label="Ubah tema warna" />

        <UButton
          class="lg:hidden"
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
              v-for="(item, index) in navItems"
              :key="item.to"
              :to="item.to"
              class="py-4 flex items-center justify-between text-base font-medium text-[var(--ui-text)] hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              @click="closeMobile"
            >
              <span>{{ item.label }}</span>
              <span class="font-mono text-xs text-[var(--ui-text-muted)]">
                {{ String(index + 1).padStart(2, "0") }}
              </span>
            </NuxtLink>
          </nav>

          <div class="pt-8 space-y-3">
            <p class="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
              Tautan
            </p>
            <div class="flex flex-wrap gap-4">
              <a
                v-for="link in socialLinks"
                :key="link.label"
                :href="link.href"
                :target="link.href.startsWith('mailto:') ? undefined : '_blank'"
                :rel="link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
                class="text-sm font-medium text-[var(--ui-text)] hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                @click="closeMobile"
              >
                {{ link.label }} ↗
              </a>
            </div>
          </div>
        </div>
      </template>
    </USlideover>
  </header>
</template>
