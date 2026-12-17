<script setup lang="ts">
const { cards } = useCards();

type FilterType = "all" | "featured" | "archive";
const activeFilter = ref<FilterType>("all");

const featuredCount = computed(() => cards.filter((c) => c.featured).length);
const archiveCount = computed(() => cards.filter((c) => !c.featured).length);

const filters = computed(() => [
  { id: "all" as const, label: "Semua", count: cards.length },
  { id: "featured" as const, label: "Unggulan", count: featuredCount.value },
  { id: "archive" as const, label: "Arsip", count: archiveCount.value },
]);

const filteredCards = computed(() => {
  if (activeFilter.value === "featured") {
    return cards.filter((c) => c.featured);
  }
  if (activeFilter.value === "archive") {
    return cards.filter((c) => !c.featured);
  }
  return cards;
});

const setFilter = (id: FilterType) => {
  activeFilter.value = id;
};
</script>

<template>
  <section id="projects" class="scroll-mt-20">
    <!-- Blueprint Section Header -->
    <div class="flex items-center gap-3 mb-6">
      <span class="font-mono text-xs uppercase tracking-[0.14em] text-sky-600 dark:text-sky-400 shrink-0">
        03 / Proyek
      </span>
      <div class="h-px flex-1 bg-[var(--ui-border)]" aria-hidden="true" />
    </div>

    <!-- Inline Filter Tabs -->
    <div class="flex flex-wrap items-center gap-2 mb-6" role="tablist" aria-label="Filter proyek">
      <button
        v-for="tab in filters"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="activeFilter === tab.id"
        class="px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer inline-flex items-center gap-1.5 border"
        :class="
          activeFilter === tab.id
            ? 'bg-[var(--ui-bg-inverted)] text-[var(--ui-bg)] border-transparent'
            : 'bg-transparent text-[var(--ui-text-muted)] border-[var(--ui-border)] hover:text-[var(--ui-text)]'
        "
        @click="setFilter(tab.id)"
      >
        <span>{{ tab.label }}</span>
        <span class="opacity-70">{{ tab.count }}</span>
      </button>
    </div>

    <!-- Compact Vertical Stack of Clickable Rows -->
    <div class="space-y-3">
      <NuxtLink
        v-for="card in filteredCards"
        :key="card.id"
        :to="card.to"
        class="group grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 p-4 -mx-4 rounded-xl border border-transparent hover:border-[var(--ui-border)] hover:bg-[var(--ui-bg-elevated)] transition-colors"
      >
        <div class="sm:col-span-4">
          <div class="aspect-[16/10] overflow-hidden rounded-lg border border-[var(--ui-border)] bg-[var(--ui-bg-muted)]">
            <NuxtImg
              format="webp"
              loading="lazy"
              :src="card.images"
              :alt="card.title"
              class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <div class="sm:col-span-8 flex flex-col justify-between">
          <div>
            <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--ui-text-muted)]">
              <span>{{ card.category }} · {{ card.year }}</span>
              <span
                v-if="card.featured"
                class="px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20"
              >
                Unggulan
              </span>
            </div>

            <h2 class="text-base font-semibold text-[var(--ui-text)] group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors mt-1.5 inline-flex items-center gap-1.5">
              <span>{{ card.title }}</span>
              <UIcon
                name="i-heroicons-arrow-up-right"
                class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </h2>

            <p class="text-sm leading-relaxed text-[var(--ui-text-muted)] mt-1.5">
              {{ card.summary }}
            </p>
          </div>

          <div class="flex flex-wrap gap-1.5 mt-3">
            <span
              v-for="ic in card.icons"
              :key="ic.id"
              class="px-2 py-0.5 text-[11px] font-mono rounded bg-[var(--ui-bg-muted)] border border-[var(--ui-border)] text-[var(--ui-text-muted)]"
            >
              {{ ic.title }}
            </span>
          </div>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>
