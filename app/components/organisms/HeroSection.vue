<script setup lang="ts">
const activeSection = ref("about");

const navLinks = [
  { id: "about", index: "01", label: "Tentang", to: "/#about" },
  { id: "experience", index: "02", label: "Pengalaman", to: "/#experience" },
  { id: "projects", index: "03", label: "Proyek", to: "/#projects" },
  { id: "certificate", index: "04", label: "Sertifikat", to: "/#certificate" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Mahesaadikusuma",
    icon: "i-simple-icons-github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/mahesa-adi-kusuma",
    icon: "i-simple-icons-linkedin",
  },
  {
    label: "Email",
    href: "mailto:mahesaadikusuma@gmail.com",
    icon: "i-heroicons-envelope",
  },
];

let observer: IntersectionObserver | null = null;

onMounted(() => {
  const sectionIds = navLinks.map((item) => item.id);
  const targets = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  if (targets.length === 0) return;

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visible[0]?.target?.id) {
        activeSection.value = visible[0].target.id;
      }
    },
    {
      rootMargin: "-20% 0px -55% 0px",
      threshold: 0,
    }
  );

  for (const target of targets) {
    observer.observe(target);
  }
});

onUnmounted(() => {
  observer?.disconnect();
  observer = null;
});
</script>

<template>
  <aside class="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[42%] lg:flex-col lg:justify-between pt-10 pb-8 lg:py-20">
    <div>
      <!-- Top Identity Block -->
      <div class="inline-flex items-center gap-2 font-mono text-xs text-[var(--ui-text-muted)]">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
        <span>Tersedia · Bekasi, ID</span>
      </div>

      <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ui-text)] mt-4">
        Mahesa Adi Kusuma
      </h1>

      <p class="text-base font-medium text-sky-600 dark:text-sky-400 mt-1.5">
        Full-Stack Web Developer
      </p>

      <p class="text-sm leading-relaxed text-[var(--ui-text-muted)] mt-4 max-w-sm">
        Membangun aplikasi web terstruktur dengan Laravel, Vue, dan Nuxt — dari sistem pemerintahan berskala nasional hingga aplikasi transaksi.
      </p>

      <!-- Compact CTA Buttons -->
      <div class="mt-6 flex flex-wrap items-center gap-2.5">
        <a
          href="mailto:mahesaadikusuma@gmail.com"
          class="bg-[var(--ui-bg-inverted)] text-[var(--ui-bg)] hover:opacity-90 px-4 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-opacity"
        >
          <span>Hubungi via Email</span>
          <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5" />
        </a>

        <NuxtLink
          to="/#projects"
          class="border border-[var(--ui-border)] hover:border-[var(--ui-text-muted)] px-4 py-2 rounded-lg text-xs font-medium text-[var(--ui-text)] inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Lihat Proyek</span>
          <UIcon name="i-heroicons-arrow-down-right" class="w-3.5 h-3.5" />
        </NuxtLink>
      </div>

      <!-- Desktop Scroll-Spy Navigation -->
      <nav aria-label="Navigasi bagian" class="hidden lg:block mt-12">
        <ul class="space-y-1">
          <li v-for="item in navLinks" :key="item.id">
            <NuxtLink
              :to="item.to"
              class="group flex items-center gap-3 py-2 text-xs font-mono uppercase tracking-[0.14em] transition-colors"
              :class="
                activeSection === item.id
                  ? 'text-[var(--ui-text)] font-medium'
                  : 'text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]'
              "
              @click="activeSection = item.id"
            >
              <span
                class="h-px transition-all duration-200"
                :class="
                  activeSection === item.id
                    ? 'w-12 bg-sky-600 dark:bg-sky-400'
                    : 'w-6 bg-[var(--ui-border)] group-hover:w-10 group-hover:bg-[var(--ui-text-muted)]'
                "
                aria-hidden="true"
              />
              <span>{{ item.index }}</span>
              <span>{{ item.label }}</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <!-- Bottom Utility Row -->
    <div class="pt-6 mt-8 lg:mt-0 border-t border-[var(--ui-border)] flex items-center justify-between gap-4">
      <div class="flex flex-wrap items-center gap-4">
        <a
          v-for="social in socialLinks"
          :key="social.label"
          :href="social.href"
          :target="social.href.startsWith('mailto:') ? undefined : '_blank'"
          :rel="social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
          :aria-label="social.label"
          class="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors"
        >
          <UIcon :name="social.icon" class="w-4 h-4" />
          <span>{{ social.label }}</span>
        </a>
      </div>

      <div class="hidden lg:block shrink-0">
        <UColorModeButton aria-label="Ubah tema warna" />
      </div>
    </div>
  </aside>
</template>
