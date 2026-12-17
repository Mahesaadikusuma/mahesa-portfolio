<script setup lang="ts">
const toaster = { position: "top-right" as const };
</script>

<template>
  <NuxtLoadingIndicator />
  <UApp :toaster="toaster">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--ui-bg-inverted)] focus:text-[var(--ui-bg)] focus:text-sm focus:font-medium"
    >
      Lewati ke konten utama
    </a>
    <OrganismsNavigation />
    <NuxtPage />
  </UApp>
</template>
