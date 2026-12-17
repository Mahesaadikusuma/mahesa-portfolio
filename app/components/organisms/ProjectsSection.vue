<script setup lang="ts">
const { cards } = useCards();

const featuredCards = computed(() => cards.filter((c) => c.featured));
const archiveCards = computed(() => cards.filter((c) => !c.featured));
</script>

<template>
  <section id="projects" class="py-20 lg:py-28 border-t border-[var(--ui-border)]">
    <div class="max-w-6xl mx-auto px-6 lg:px-8">
      <!-- Left-Aligned Editorial Section Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
        <div>
          <span class="font-mono text-xs uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">
            01 / Proyek Pilihan
          </span>
          <h2 class="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ui-text)] mt-2">
            Karya &amp; Studi Kasus
          </h2>
        </div>

        <p class="text-sm text-[var(--ui-text-muted)] max-w-sm leading-relaxed">
          Dua proyek utama berskala produksi dan empat proyek eksplorasi arsitektur web.
        </p>
      </div>

      <!-- Featured Case Studies -->
      <div class="divide-y divide-[var(--ui-border)] border-t border-[var(--ui-border)]">
        <article
          v-for="(card, index) in featuredCards"
          :key="card.id"
          class="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center group"
        >
          <!-- Visual Frame -->
          <div :class="['lg:col-span-7', index % 2 === 1 ? 'lg:order-2' : '']">
            <NuxtLink
              :to="card.to"
              class="block overflow-hidden rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg-muted)] aspect-[16/10]"
            >
              <NuxtImg
                format="webp"
                loading="lazy"
                :src="card.images"
                :alt="card.title"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </NuxtLink>
          </div>

          <!-- Editorial Copy -->
          <div :class="['lg:col-span-5', index % 2 === 1 ? 'lg:order-1' : '']">
            <p class="font-mono text-xs text-[var(--ui-text-muted)]">
              {{ String(index + 1).padStart(2, "0") }} · {{ card.category }} · {{ card.year }}
            </p>

            <h3 class="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ui-text)] mt-3">
              <NuxtLink
                :to="card.to"
                class="hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                {{ card.title }}
              </NuxtLink>
            </h3>

            <p class="text-sm sm:text-base leading-relaxed text-[var(--ui-text-muted)] mt-4">
              {{ card.summary }}
            </p>

            <div class="flex flex-wrap gap-2 mt-6">
              <span
                v-for="ic in card.icons"
                :key="ic.id"
                class="px-2.5 py-1 text-xs font-mono border border-[var(--ui-border)] rounded-md bg-[var(--ui-bg-elevated)] text-[var(--ui-text)]"
              >
                {{ ic.title }}
              </span>
            </div>

            <div class="mt-7">
              <NuxtLink
                :to="card.to"
                class="inline-flex items-center gap-2 text-sm font-medium text-[var(--ui-text)] hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                <span>Baca Studi Kasus</span>
                <UIcon
                  name="i-heroicons-arrow-right"
                  class="w-4 h-4 transition-transform group-hover:translate-x-1"
                />
              </NuxtLink>
            </div>
          </div>
        </article>
      </div>

      <!-- Archive Index List -->
      <div v-if="archiveCards.length > 0" class="mt-16">
        <div class="mb-6 flex items-baseline justify-between gap-4">
          <h3 class="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ui-text-muted)]">
            Arsip Proyek Lainnya
          </h3>
          <span class="font-mono text-xs text-[var(--ui-text-muted)]">
            {{ String(archiveCards.length).padStart(2, "0") }} Proyek
          </span>
        </div>

        <div class="border-y border-[var(--ui-border)] divide-y divide-[var(--ui-border)]">
          <NuxtLink
            v-for="(card, index) in archiveCards"
            :key="card.id"
            :to="card.to"
            class="group py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[var(--ui-bg-muted)]/60 transition-colors -mx-3 px-3 rounded-lg"
          >
            <span class="md:col-span-1 font-mono text-xs text-[var(--ui-text-muted)]">
              {{ String(index + featuredCards.length + 1).padStart(2, "0") }}
            </span>

            <span class="md:col-span-3 font-semibold text-base text-[var(--ui-text)] group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
              {{ card.title }}
            </span>

            <span class="md:col-span-5 text-sm text-[var(--ui-text-muted)] leading-relaxed">
              {{ card.summary }}
            </span>

            <span class="md:col-span-2 font-mono text-xs text-[var(--ui-text-muted)] md:text-right">
              {{ card.year }}
            </span>

            <span class="md:col-span-1 hidden md:flex justify-end">
              <UIcon
                name="i-heroicons-arrow-up-right"
                class="w-4 h-4 text-[var(--ui-text-muted)] group-hover:text-[var(--ui-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
