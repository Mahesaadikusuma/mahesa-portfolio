<script setup lang="ts">
const route = useRoute();
const slug = computed(() => route.params.slug as string);
const { cards } = useCards();

const currentIndex = computed(() =>
  cards.findIndex((item) => item.slug === slug.value)
);

const card = computed<CardItem | undefined>(() =>
  currentIndex.value >= 0 ? cards[currentIndex.value] : undefined
);

const nextCard = computed<CardItem | undefined>(() => {
  if (currentIndex.value < 0 || cards.length <= 1) return undefined;
  return cards[(currentIndex.value + 1) % cards.length];
});

useHead(() => ({
  title: card.value
    ? `${card.value.title} — Mahesa Adi Kusuma`
    : `Proyek Tidak Ditemukan — Mahesa Adi Kusuma`,
}));

const mainImage = ref("");

watch(
  card,
  (newCard) => {
    mainImage.value = newCard?.images ?? "";
  },
  { immediate: true }
);

const changeMainImage = (src: string) => {
  mainImage.value = src;
};

const parseTech = (title: string) => {
  const separatorIndex = title.indexOf(":");
  if (separatorIndex === -1) {
    return { name: "", description: title };
  }
  return {
    name: title.slice(0, separatorIndex).trim(),
    description: title.slice(separatorIndex + 1).trim(),
  };
};
</script>

<template>
  <main class="min-h-screen w-full">
    <div v-if="card" class="max-w-5xl mx-auto px-6 lg:px-8 py-12 lg:py-20">
      <!-- Top Bar -->
      <div class="pb-8 border-b border-[var(--ui-border)]">
        <NuxtLink
          to="/#projects"
          class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors"
        >
          <UIcon name="i-heroicons-arrow-left" class="w-4 h-4" />
          <span>Kembali ke Proyek</span>
        </NuxtLink>
      </div>

      <!-- Editorial Header -->
      <header class="pt-10 pb-10">
        <p class="font-mono text-xs uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">
          {{ card.category }} · {{ card.year }}
        </p>

        <h1 class="text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--ui-text)] mt-3">
          {{ card.title }}
        </h1>

        <p v-if="card.subTitle" class="text-base sm:text-lg text-[var(--ui-text-muted)] mt-3">
          {{ card.subTitle }}
        </p>

        <!-- 4-Column Hairline Metadata Strip -->
        <dl class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[var(--ui-border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--ui-border)]">
          <div class="py-4 sm:pr-6">
            <dt class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
              Peran
            </dt>
            <dd class="text-sm font-medium text-[var(--ui-text)] mt-1.5">
              {{ card.role }}
            </dd>
          </div>

          <div class="py-4 sm:px-6">
            <dt class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
              Tahun
            </dt>
            <dd class="font-mono text-sm font-medium text-[var(--ui-text)] mt-1.5">
              {{ card.year }}
            </dd>
          </div>

          <div class="py-4 sm:px-6">
            <dt class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
              Teknologi
            </dt>
            <dd class="text-sm font-medium text-[var(--ui-text)] mt-1.5">
              {{ card.icons.map((ic) => ic.title).join(", ") }}
            </dd>
          </div>

          <div class="py-4 sm:pl-6">
            <dt class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
              Tautan
            </dt>
            <dd class="flex flex-wrap items-center gap-4 mt-1.5 text-sm font-medium">
              <a
                v-if="card.githubLink"
                :href="card.githubLink"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[var(--ui-text)] hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                Kode Sumber ↗
              </a>
              <a
                v-if="card.demo"
                :href="card.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[var(--ui-text)] hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                Demo Langsung ↗
              </a>
              <span
                v-if="!card.githubLink && !card.demo"
                class="text-[var(--ui-text-muted)] font-normal"
              >
                Internal / Privat
              </span>
            </dd>
          </div>
        </dl>
      </header>

      <!-- Visual Frame & Interactive Thumbnail Gallery -->
      <section aria-label="Galeri proyek" class="space-y-4">
        <div class="overflow-hidden rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg-muted)]">
          <NuxtImg
            v-if="mainImage"
            format="webp"
            loading="lazy"
            :src="mainImage"
            :alt="card.title"
            class="w-full max-h-[600px] object-cover"
          />
        </div>

        <div v-if="card.galleries && card.galleries.length > 1" class="pt-2">
          <UCarousel
            v-slot="{ item }"
            :items="card.galleries"
            :ui="{ item: 'basis-1/3 md:basis-1/4 lg:basis-1/5' }"
            arrows
          >
            <div class="p-1">
              <button
                type="button"
                class="w-full relative rounded-lg overflow-hidden border transition-all duration-200 cursor-pointer focus:outline-none"
                :class="
                  mainImage === item.src
                    ? 'border-teal-700 dark:border-teal-400 ring-1 ring-teal-700 dark:ring-teal-400'
                    : 'border-[var(--ui-border)] opacity-65 hover:opacity-100'
                "
                @click="changeMainImage(item.src)"
              >
                <img
                  :src="item.src"
                  :alt="item.title || card.title"
                  class="w-full h-24 object-cover"
                />
              </button>
            </div>
          </UCarousel>
        </div>
      </section>

      <!-- Content Bands -->
      <div class="mt-16 divide-y divide-[var(--ui-border)] border-t border-[var(--ui-border)]">
        <!-- 01 / Ringkasan Proyek -->
        <section class="py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          <div class="lg:col-span-4">
            <span class="font-mono text-xs uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">
              01 / Ringkasan Proyek
            </span>
          </div>
          <div class="lg:col-span-8">
            <p class="max-w-3xl text-base leading-8 text-[var(--ui-text-muted)]">
              {{ card.description }}
            </p>
          </div>
        </section>

        <!-- 02 / Fitur Utama -->
        <section
          v-if="card.features && card.features.length > 0"
          class="py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
        >
          <div class="lg:col-span-4">
            <span class="font-mono text-xs uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">
              02 / Fitur Utama
            </span>
          </div>
          <div class="lg:col-span-8">
            <ol class="divide-y divide-[var(--ui-border)] border-y border-[var(--ui-border)]">
              <li
                v-for="(feature, index) in card.features"
                :key="feature.id"
                class="py-4 flex items-baseline gap-5"
              >
                <span class="font-mono text-xs text-[var(--ui-text-muted)] shrink-0">
                  {{ String(index + 1).padStart(2, "0") }}
                </span>
                <span class="text-sm sm:text-base leading-relaxed text-[var(--ui-text)]">
                  {{ feature.title }}
                </span>
              </li>
            </ol>
          </div>
        </section>

        <!-- 03 / Teknologi & Arsitektur -->
        <section
          v-if="card.techs && card.techs.length > 0"
          class="py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
        >
          <div class="lg:col-span-4">
            <span class="font-mono text-xs uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">
              03 / Teknologi &amp; Arsitektur
            </span>
          </div>
          <div class="lg:col-span-8">
            <dl class="divide-y divide-[var(--ui-border)] border-y border-[var(--ui-border)]">
              <div
                v-for="tech in card.techs"
                :key="tech.id"
                class="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <dt
                  v-if="parseTech(tech.title).name"
                  class="sm:col-span-4 font-mono text-xs font-medium text-[var(--ui-text)]"
                >
                  {{ parseTech(tech.title).name }}
                </dt>
                <dd
                  :class="parseTech(tech.title).name ? 'sm:col-span-8' : 'sm:col-span-12'"
                  class="text-sm leading-relaxed text-[var(--ui-text-muted)]"
                >
                  {{ parseTech(tech.title).description }}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </div>

      <!-- Next Project Navigation -->
      <div
        v-if="nextCard"
        class="mt-8 pt-10 border-t border-[var(--ui-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <span class="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
          Proyek Berikutnya
        </span>

        <NuxtLink
          :to="nextCard.to"
          class="group inline-flex items-center gap-3 text-xl sm:text-2xl font-semibold text-[var(--ui-text)] hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
        >
          <span>{{ nextCard.title }}</span>
          <UIcon
            name="i-heroicons-arrow-right"
            class="w-5 h-5 transition-transform group-hover:translate-x-1"
          />
        </NuxtLink>
      </div>
    </div>

    <!-- Not Found Fallback -->
    <div v-else class="max-w-3xl mx-auto px-6 lg:px-8 py-28">
      <span class="font-mono text-xs uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">
        404 / Proyek Tidak Ditemukan
      </span>
      <h1 class="text-3xl font-semibold text-[var(--ui-text)] mt-3">
        Studi kasus yang kamu cari tidak tersedia.
      </h1>
      <p class="text-sm text-[var(--ui-text-muted)] mt-3">
        Silakan kembali ke daftar proyek untuk melihat studi kasus lainnya.
      </p>
      <div class="mt-6">
        <NuxtLink
          to="/#projects"
          class="bg-[var(--ui-bg-inverted)] text-[var(--ui-bg)] hover:opacity-90 px-5 py-2.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-opacity"
        >
          <UIcon name="i-heroicons-arrow-left" class="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </NuxtLink>
      </div>
    </div>
  </main>
</template>
