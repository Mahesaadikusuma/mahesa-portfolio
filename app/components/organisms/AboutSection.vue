<script setup lang="ts">
const skillGroups = [
  {
    title: "Back-End & Data",
    items: ["PHP", "Laravel", "Livewire", "REST API", "MySQL", "Repository Pattern"],
  },
  {
    title: "Front-End",
    items: ["HTML & CSS", "JavaScript", "TypeScript", "Vue.js", "Nuxt", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Alat & Integrasi",
    items: ["Git & GitHub", "Midtrans API", "Laravel Modules", "Spatie Permission", "Figma"],
  },
];

const experiences = [
  {
    title: "MagangHub — Kemnaker RI",
    type: "Web Developer Intern · Pusrenaker",
    period: "Nov 2025 — Mei 2026",
    description:
      "Bertanggung jawab sebagai pengembang Full-Stack/Back-End pada platform SIRENATA di Badan Perencanaan dan Pengembangan Ketenagakerjaan. Membangun sistem verifikasi berjenjang pusat-provinsi-kabupaten/kota, pelacakan progres pembelajaran ASN, serta dokumentasi dan layanan REST API terstruktur.",
  },
  {
    title: "Brainmatics — IlmuKomputer.com",
    type: "Full-Stack Web Developer Intern",
    period: "Agu 2024 — Des 2024",
    description:
      "Terlibat dalam pengembangan dan pemeliharaan perangkat lunak untuk klien sektor pemerintahan secara end-to-end, mencakup implementasi fitur baru, perbaikan sistem legacy, serta perapihan antarmuka pengguna.",
  },
  {
    title: "SIB Dicoding Cycle 6",
    type: "Peserta Studi Independen · Front-End & Back-End",
    period: "Feb 2024 — Jun 2024",
    description:
      "Menyelesaikan program Studi Independen Bersertifikat Kampus Merdeka pada jalur pengembangan web Front-End dan Back-End, ditutup dengan kolaborasi tim membangun Capstone Project Nusantara Trip.",
  },
  {
    title: "Universitas Esa Unggul",
    type: "S1 Teknik Informatika · IPK 3.75 / 4.00",
    period: "Jan 2021 — Agu 2025",
    description:
      "Menyelesaikan studi sarjana dengan fokus rekayasa perangkat lunak, perancangan sistem informasi, dan pengembangan aplikasi web Full-Stack termasuk proyek skripsi PiutangKu.",
  },
];
</script>

<template>
  <div>
    <!-- Band 1: About & Skills -->
    <section id="about" class="py-20 lg:py-28 border-t border-[var(--ui-border)]">
      <div class="max-w-6xl mx-auto px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <!-- Left Column -->
          <div class="lg:col-span-4 space-y-8">
            <div>
              <span class="font-mono text-xs uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">
                02 / Tentang
              </span>
              <h2 class="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ui-text)] mt-2">
                Profil &amp; Keahlian
              </h2>
            </div>

            <dl class="border-t border-[var(--ui-border)] divide-y divide-[var(--ui-border)] text-sm">
              <div class="py-3 flex justify-between gap-4">
                <dt class="font-mono text-xs uppercase tracking-[0.08em] text-[var(--ui-text-muted)]">Lokasi</dt>
                <dd class="font-medium text-[var(--ui-text)] text-right">Kab. Bekasi, Jawa Barat</dd>
              </div>
              <div class="py-3 flex justify-between gap-4">
                <dt class="font-mono text-xs uppercase tracking-[0.08em] text-[var(--ui-text-muted)]">Pendidikan</dt>
                <dd class="font-medium text-[var(--ui-text)] text-right">S1 Teknik Informatika</dd>
              </div>
              <div class="py-3 flex justify-between gap-4">
                <dt class="font-mono text-xs uppercase tracking-[0.08em] text-[var(--ui-text-muted)]">IPK Akhir</dt>
                <dd class="font-mono font-medium text-[var(--ui-text)] text-right">3.75 / 4.00</dd>
              </div>
            </dl>
          </div>

          <!-- Right Column -->
          <div class="lg:col-span-8 space-y-12">
            <div class="space-y-4 max-w-2xl">
              <p class="text-base leading-relaxed text-[var(--ui-text)]">
                Saya <span class="font-semibold">Mahesa Adi Kusuma</span>, lulusan Teknik Informatika dari
                Universitas Esa Unggul yang berfokus pada pengembangan aplikasi web sebagai Front-End, Back-End,
                maupun Full-Stack Developer.
              </p>
              <p class="text-base leading-relaxed text-[var(--ui-text-muted)]">
                Terbiasa membangun sistem menggunakan ekosistem PHP/Laravel dan JavaScript/Vue/Nuxt dengan perhatian
                pada struktur kode yang bersih, alur otorisasi yang rapi, serta antarmuka yang nyaman dipakai di
                berbagai ukuran layar.
              </p>
            </div>

            <!-- Kemampuan Teknis -->
            <div>
              <h3 class="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ui-text-muted)] mb-6">
                Kemampuan Teknis
              </h3>

              <div class="grid grid-cols-1 sm:grid-cols-3 border border-[var(--ui-border)] rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[var(--ui-border)] bg-[var(--ui-bg-elevated)]">
                <div
                  v-for="group in skillGroups"
                  :key="group.title"
                  class="p-6"
                >
                  <h4 class="font-mono text-xs uppercase tracking-[0.12em] text-teal-700 dark:text-teal-400 mb-4">
                    {{ group.title }}
                  </h4>
                  <ul class="space-y-2 text-sm text-[var(--ui-text)]">
                    <li v-for="item in group.items" :key="item">
                      {{ item }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Band 2: Work Experience & Education -->
    <section id="experience" class="py-20 lg:py-28 border-t border-[var(--ui-border)]">
      <div class="max-w-6xl mx-auto px-6 lg:px-8">
        <div class="mb-12">
          <span class="font-mono text-xs uppercase tracking-[0.14em] text-teal-700 dark:text-teal-400">
            03 / Pengalaman &amp; Pendidikan
          </span>
          <h2 class="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ui-text)] mt-2">
            Riwayat Karier
          </h2>
        </div>

        <div class="border-y border-[var(--ui-border)] divide-y divide-[var(--ui-border)]">
          <article
            v-for="exp in experiences"
            :key="exp.title"
            class="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 py-8"
          >
            <div class="lg:col-span-3 font-mono text-xs text-[var(--ui-text-muted)] pt-1">
              {{ exp.period }}
            </div>

            <div class="lg:col-span-4">
              <h3 class="font-semibold text-lg text-[var(--ui-text)]">
                {{ exp.title }}
              </h3>
              <p class="text-sm text-teal-700 dark:text-teal-400 mt-1">
                {{ exp.type }}
              </p>
            </div>

            <p class="lg:col-span-5 text-sm leading-relaxed text-[var(--ui-text-muted)]">
              {{ exp.description }}
            </p>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
