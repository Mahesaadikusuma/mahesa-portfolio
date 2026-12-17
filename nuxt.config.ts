import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: { lang: "id" },
    },
    layoutTransition: { name: "layout", mode: "out-in" },
  },
  css: ["~/assets/css/main.css"],
  modules: [
    "@nuxt/image",
    "@nuxt/ui",
    "@nuxt/scripts",
    "@nuxt/fonts",
  ],
  fonts: {
    families: [
      {
        name: "Plus Jakarta Sans",
        provider: "google",
        weights: [400, 500, 600, 700],
      },
      {
        name: "Instrument Serif",
        provider: "google",
        weights: [400],
        styles: ["normal", "italic"],
      },
      {
        name: "JetBrains Mono",
        provider: "google",
        weights: [400, 500],
      },
    ],
  },
  image: {
    inject: true,
  },

  nitro: {
    externals: {
      // Hindari hang @vercel/nft saat build lokal di Windows; tetap aktif di Linux CI / serverless deploy
      trace:
        (globalThis as { process?: { platform?: string } }).process
          ?.platform !== "win32",
    },
  },

  vite: { plugins: [tailwindcss()] },
});