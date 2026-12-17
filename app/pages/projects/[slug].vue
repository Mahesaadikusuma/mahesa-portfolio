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

useSeoMeta({
  title: () =>
    card.value
      ? `${card.value.title} — Mahesa Adi Kusuma`
      : "Proyek Tidak Ditemukan — Mahesa Adi Kusuma",
  description: () => card.value?.summary || card.value?.description?.slice(0, 160) || "",
  ogTitle: () =>
    card.value ? `${card.value.title} — Studi Kasus` : "Proyek Tidak Ditemukan",
  ogDescription: () => card.value?.summary || "",
  ogImage: () => card.value?.images || "",
  ogType: "article",
  twitterCard: "summary_large_image",
});

const mainImage = ref("");
const isLightboxOpen = ref(false);

const galleries = computed(() => card.value?.galleries ?? []);
const activeGalleryIndex = computed(() =>
  galleries.value.findIndex((item) => item.src === mainImage.value)
);
const activeGalleryItem = computed(() =>
  activeGalleryIndex.value >= 0 ? galleries.value[activeGalleryIndex.value] : undefined
);

watch(
  card,
  (newCard) => {
    mainImage.value = newCard?.images ?? "";
    isLightboxOpen.value = false;
  },
  { immediate: true }
);

const changeMainImage = (src: string) => {
  mainImage.value = src;
};

const closeLightbox = () => {
  isLightboxOpen.value = false;
};

const showPrevImage = () => {
  if (galleries.value.length <= 1) return;
  const idx = activeGalleryIndex.value >= 0 ? activeGalleryIndex.value : 0;
  const prevIdx = (idx - 1 + galleries.value.length) % galleries.value.length;
  mainImage.value = galleries.value[prevIdx]!.src;
};

const showNextImage = () => {
  if (galleries.value.length <= 1) return;
  const idx = activeGalleryIndex.value >= 0 ? activeGalleryIndex.value : 0;
  const nextIdx = (idx + 1) % galleries.value.length;
  mainImage.value = galleries.value[nextIdx]!.src;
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
  <main id="main-content" class="min-h-screen w-full">
    <div v-if="card" class="max-w-5xl mx-auto px-6 lg:px-8 py-12 lg:py-20">
      <!-- Top Bar -->
      <div class="pb-8 border-b border-[var(--ui-border)]">
        <NuxtLink
          to="/#projects"
          class="inline-flex items-center gap-2 py-1.5 text-xs font-medium text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors"
        >
          <UIcon name="i-heroicons-arrow-left" class="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Kembali ke Proyek</span>
        </NuxtLink>
      </div>

      <!-- Editorial Header -->
      <header class="pt-10 pb-10">
        <p class="text-xs font-medium text-[var(--ui-accent)]">
          {{ card.category }} · <span class="font-mono">{{ card.year }}</span>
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
            <dt class="text-xs font-medium text-[var(--ui-text-muted)]">
              Peran
            </dt>
            <dd class="text-sm font-medium text-[var(--ui-text)] mt-1.5">
              {{ card.role }}
            </dd>
          </div>

          <div class="py-4 sm:px-6">
            <dt class="text-xs font-medium text-[var(--ui-text-muted)]">
              Tahun
            </dt>
            <dd class="font-mono text-sm font-medium text-[var(--ui-text)] mt-1.5">
              {{ card.year }}
            </dd>
          </div>

          <div class="py-4 sm:px-6">
            <dt class="text-xs font-medium text-[var(--ui-text-muted)]">
              Teknologi
            </dt>
            <dd class="text-sm font-medium text-[var(--ui-text)] mt-1.5">
              {{ card.icons.map((ic) => ic.title).join(", ") }}
            </dd>
          </div>

          <div class="py-4 sm:pl-6">
            <dt class="text-xs font-medium text-[var(--ui-text-muted)]">
              Tautan
            </dt>
            <dd class="flex flex-wrap items-center gap-4 mt-1 text-sm font-medium">
              <a
                v-if="card.githubLink"
                :href="card.githubLink"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 py-1.5 text-[var(--ui-text)] hover:text-[var(--ui-accent)] transition-colors"
              >
                <span>Kode Sumber</span>
                <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                v-if="card.demo"
                :href="card.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 py-1.5 text-[var(--ui-text)] hover:text-[var(--ui-accent)] transition-colors"
              >
                <span>Demo Langsung</span>
                <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <span
                v-if="!card.githubLink && !card.demo"
                class="py-1.5 text-[var(--ui-text-muted)] font-normal"
              >
                Internal / Privat
              </span>
            </dd>
          </div>
        </dl>
      </header>

      <!-- Visual Frame & Interactive Thumbnail Gallery -->
      <section aria-label="Galeri proyek" class="space-y-4">
        <button
          v-if="mainImage"
          type="button"
          aria-label="Perbesar gambar proyek"
          class="group relative block w-full overflow-hidden rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg-muted)] cursor-zoom-in focus:outline-none"
          @click="isLightboxOpen = true"
        >
          <NuxtImg
            format="webp"
            fetchpriority="high"
            :src="mainImage"
            :alt="activeGalleryItem?.title || card.title"
            class="w-full max-h-[600px] object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.01]"
          />
          <span class="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[var(--ui-border)] bg-[var(--ui-bg)]/90 backdrop-blur-sm text-xs font-medium text-[var(--ui-text)] opacity-0 group-hover:opacity-100 transition-opacity">
            <span>Perbesar</span>
            <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </span>
        </button>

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
                    ? 'border-[var(--ui-accent)] ring-1 ring-[var(--ui-accent)]'
                    : 'border-[var(--ui-border)] opacity-65 hover:opacity-100'
                "
                @click="changeMainImage(item.src)"
              >
                <img
                  :src="item.src"
                  :alt="item.title || card.title"
                  loading="lazy"
                  class="w-full h-24 object-cover"
                />
              </button>
            </div>
          </UCarousel>
        </div>
      </section>

      <!-- Content Bands -->
      <div class="mt-16 divide-y divide-[var(--ui-border)] border-t border-[var(--ui-border)]">
        <!-- Ringkasan Proyek -->
        <section class="py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          <div class="lg:col-span-4">
            <h2 class="text-sm font-semibold text-[var(--ui-text)]">
              Ringkasan Proyek
            </h2>
          </div>
          <div class="lg:col-span-8">
            <p class="max-w-3xl text-base leading-8 text-[var(--ui-text-muted)]">
              {{ card.description }}
            </p>
          </div>
        </section>

        <!-- Fitur Utama -->
        <section
          v-if="card.features && card.features.length > 0"
          class="py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
        >
          <div class="lg:col-span-4">
            <h2 class="text-sm font-semibold text-[var(--ui-text)]">
              Fitur Utama
            </h2>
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

        <!-- Teknologi & Arsitektur -->
        <section
          v-if="card.techs && card.techs.length > 0"
          class="py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
        >
          <div class="lg:col-span-4">
            <h2 class="text-sm font-semibold text-[var(--ui-text)]">
              Teknologi &amp; Arsitektur
            </h2>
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
                  class="sm:col-span-4 text-xs font-semibold text-[var(--ui-text)]"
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
        <span class="text-xs font-medium text-[var(--ui-text-muted)]">
          Proyek Berikutnya
        </span>

        <NuxtLink
          :to="nextCard.to"
          class="group inline-flex items-center gap-3 py-1.5 text-xl sm:text-2xl font-semibold text-[var(--ui-text)] hover:text-[var(--ui-accent)] transition-colors"
        >
          <span>{{ nextCard.title }}</span>
          <UIcon
            name="i-heroicons-arrow-right"
            class="w-5 h-5 shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>

      <!-- Lightbox Modal -->
      <UModal
        scrollable
        v-model:open="isLightboxOpen"
        :ui="{ content: 'sm:max-w-5xl bg-[var(--ui-bg-elevated)]' }"
      >
        <template #header>
          <div class="flex items-start justify-between gap-4 w-full min-w-0">
            <div class="min-w-0">
              <span class="text-xs font-medium text-[var(--ui-accent)]">
                {{ card.title }}
              </span>
              <h3 class="text-base sm:text-lg font-semibold text-[var(--ui-text)] truncate mt-1">
                {{ activeGalleryItem?.title || card.title }}
              </h3>
            </div>
            <span
              v-if="galleries.length > 1 && activeGalleryIndex >= 0"
              class="font-mono text-xs text-[var(--ui-text-muted)] shrink-0 pt-1"
            >
              {{ activeGalleryIndex + 1 }} / {{ galleries.length }}
            </span>
          </div>
        </template>

        <template #body>
          <div class="relative bg-[var(--ui-bg-muted)] border border-[var(--ui-border)] h-[65vh] sm:h-[72vh] flex items-center justify-center overflow-hidden rounded-lg">
            <NuxtImg
              v-if="mainImage"
              :src="mainImage"
              :alt="activeGalleryItem?.title || card.title"
              class="max-w-full max-h-full w-auto h-auto object-contain"
            />
          </div>
        </template>

        <template #footer>
          <div class="flex flex-wrap items-center justify-between gap-2 w-full">
            <div v-if="galleries.length > 1" class="flex items-center gap-2">
              <UButton
                icon="i-heroicons-arrow-left"
                color="neutral"
                variant="outline"
                size="sm"
                aria-label="Gambar sebelumnya"
                @click="showPrevImage"
              >
                Sebelumnya
              </UButton>
              <UButton
                trailing-icon="i-heroicons-arrow-right"
                color="neutral"
                variant="outline"
                size="sm"
                aria-label="Gambar berikutnya"
                @click="showNextImage"
              >
                Berikutnya
              </UButton>
            </div>
            <div v-else />

            <div class="flex items-center gap-2">
              <UButton
                icon="i-heroicons-arrow-top-right-on-square"
                color="neutral"
                variant="outline"
                size="sm"
                :to="mainImage"
                target="_blank"
              >
                Buka Gambar Asli
              </UButton>
              <UButton
                color="neutral"
                variant="solid"
                size="sm"
                @click="closeLightbox"
              >
                Tutup
              </UButton>
            </div>
          </div>
        </template>
      </UModal>
    </div>

    <!-- Not Found Fallback -->
    <div v-else class="max-w-3xl mx-auto px-6 lg:px-8 py-28">
      <p class="text-xs font-medium text-[var(--ui-accent)]">
        <span class="font-mono">404</span> · Proyek Tidak Ditemukan
      </p>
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
          <UIcon name="i-heroicons-arrow-left" class="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </NuxtLink>
      </div>
    </div>
  </main>
</template>
