<script setup lang="ts">
const { certificates } = useCertificate();

const typesWithPosition: Certificate["type"][] = ["Internship", "SIB"];

const hasPosition = (card: Certificate) =>
  typesWithPosition.includes(card.type) && !!card.position;

const hasProvider = (card: Certificate) =>
  card.type === "Course" && !!card.provider;

const modal = reactive({
  isOpen: false,
  imageLoading: true,
  title: "",
  type: "" as Certificate["type"],
  subtitle: "",
  image: "",
});

const buildSubtitle = (card: Certificate) => {
  if (hasPosition(card)) return `${card.type} · ${card.position}`;
  if (hasProvider(card)) return `${card.type} · ${card.provider}`;
  return card.type;
};

const openModal = (card: Certificate) => {
  if (!card.image) return;

  modal.imageLoading = true;
  modal.title = card.title;
  modal.type = card.type;
  modal.subtitle = buildSubtitle(card);
  modal.image = card.image;
  modal.isOpen = true;
};

const onImageLoad = () => {
  modal.imageLoading = false;
};

const closeModal = () => {
  modal.isOpen = false;
};
</script>

<template>
  <section id="certificate" class="py-20 lg:py-28 border-t border-[var(--ui-border)] scroll-mt-16">
    <div class="max-w-6xl mx-auto px-6 lg:px-8">
      <!-- Left-Aligned Editorial Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
        <h2 class="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ui-text)]">
          Sertifikat &amp; Program
        </h2>

        <p class="text-sm text-[var(--ui-text-muted)] max-w-sm leading-relaxed">
          Bukti penyelesaian program magang industri dan studi independen bersertifikat.
        </p>
      </div>

      <!-- 3-Column Editorial Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <article
          v-for="card in certificates"
          :key="card.id"
          class="group flex flex-col"
        >
          <button
            type="button"
            class="w-full text-left cursor-pointer focus:outline-none rounded-lg"
            :aria-label="`Lihat sertifikat ${card.title}`"
            @click="openModal(card)"
          >
            <div class="w-full aspect-[4/3] overflow-hidden rounded-lg border border-[var(--ui-border)] bg-[var(--ui-bg-muted)]">
              <NuxtImg
                v-if="card.image"
                format="webp"
                loading="lazy"
                :src="card.image"
                :alt="card.title"
                class="w-full h-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
              />
              <div
                v-else
                class="w-full h-full flex items-center justify-center text-[var(--ui-text-muted)]"
              >
                <UIcon name="i-heroicons-photo" class="w-10 h-10 opacity-40" />
              </div>
            </div>
          </button>

          <div class="mt-4 flex-1 flex flex-col">
            <span class="text-xs font-medium text-[var(--ui-text-muted)]">
              {{ card.type }}
            </span>

            <h3 class="font-semibold text-base text-[var(--ui-text)] mt-1.5 leading-snug">
              {{ card.title }}
            </h3>

            <p v-if="hasPosition(card)" class="text-sm text-[var(--ui-accent)] mt-0.5">
              {{ card.position }}
            </p>
            <p v-else-if="hasProvider(card)" class="text-sm text-[var(--ui-accent)] mt-0.5">
              {{ card.provider }}
            </p>

            <p v-if="card.description" class="text-sm text-[var(--ui-text-muted)] mt-2 leading-relaxed flex-1">
              {{ card.description }}
            </p>

            <button
              type="button"
              class="mt-3 inline-flex items-center gap-1 py-2 text-xs font-medium text-[var(--ui-text)] hover:text-[var(--ui-accent)] transition-colors cursor-pointer w-fit"
              @click="openModal(card)"
            >
              <span>Lihat Sertifikat</span>
              <UIcon name="i-heroicons-arrow-up-right" class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>

    <!-- Modal Preview -->
    <UModal scrollable v-model:open="modal.isOpen" :ui="{ content: 'sm:max-w-3xl bg-[var(--ui-bg-elevated)]' }">
      <template #header>
        <div class="min-w-0">
          <span class="text-xs font-medium text-[var(--ui-accent)]">
            {{ modal.subtitle }}
          </span>
          <h3 class="text-base sm:text-lg font-semibold text-[var(--ui-text)] truncate mt-1">
            {{ modal.title }}
          </h3>
        </div>
      </template>

      <template #body>
        <div class="relative bg-[var(--ui-bg-muted)] border border-[var(--ui-border)] h-[60vh] sm:h-[65vh] flex items-center justify-center overflow-hidden rounded-lg">
          <div v-if="modal.imageLoading" class="absolute inset-0 flex items-center justify-center">
            <UIcon name="i-heroicons-arrow-path" class="w-7 h-7 animate-spin text-[var(--ui-text-muted)]" />
          </div>

          <NuxtImg
            v-if="modal.image"
            :src="modal.image"
            :alt="modal.title"
            class="max-w-full max-h-full w-auto h-auto object-contain transition-opacity duration-300"
            :class="modal.imageLoading ? 'opacity-0' : 'opacity-100'"
            @load="onImageLoad"
          />
        </div>
      </template>

      <template #footer>
        <div class="flex items-center justify-end gap-2 w-full">
          <UButton
            icon="i-heroicons-arrow-top-right-on-square"
            color="neutral"
            variant="outline"
            size="sm"
            :to="modal.image"
            target="_blank"
          >
            Buka Gambar Asli
          </UButton>
          <UButton
            color="neutral"
            variant="solid"
            size="sm"
            @click="closeModal"
          >
            Tutup
          </UButton>
        </div>
      </template>
    </UModal>
  </section>
</template>
