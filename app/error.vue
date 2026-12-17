<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{
  error: NuxtError;
}>();

const isNotFound = computed(() => props.error?.statusCode === 404);

const handleBackHome = () => clearError({ redirect: "/" });
</script>

<template>
  <UApp>
    <main id="main-content" class="min-h-screen flex items-center bg-[var(--ui-bg)] text-[var(--ui-text)]">
      <div class="max-w-3xl mx-auto px-6 lg:px-8 py-20 w-full">
        <span class="text-xs font-medium text-[var(--ui-accent)]">
          <span class="font-mono">{{ props.error?.statusCode || 500 }}</span> ·
          {{ isNotFound ? "Halaman Tidak Ditemukan" : "Terjadi Kesalahan" }}
        </span>

        <h1 class="text-3xl sm:text-5xl font-semibold tracking-tight mt-4">
          {{ isNotFound ? "Halaman yang kamu cari tidak tersedia." : "Maaf, sistem mengalami kendala." }}
        </h1>

        <p class="text-base text-[var(--ui-text-muted)] mt-4 leading-relaxed max-w-xl">
          {{
            isNotFound
              ? "Tautan mungkin sudah dipindahkan atau alamat URL yang dimasukkan kurang tepat."
              : props.error?.statusMessage || "Silakan kembali ke beranda dan coba lagi."
          }}
        </p>

        <div class="mt-8">
          <button
            type="button"
            class="bg-[var(--ui-bg-inverted)] text-[var(--ui-bg)] hover:opacity-90 px-5 py-2.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-opacity cursor-pointer"
            @click="handleBackHome"
          >
            <UIcon name="i-heroicons-arrow-left" class="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>
    </main>
  </UApp>
</template>
