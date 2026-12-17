<script setup lang="ts">
const specs = [
  { label: "Pendidikan", value: "S1 Teknik Informatika · Universitas Esa Unggul (IPK 3.75 / 4.00)" },
  { label: "Back-End", value: "PHP, Laravel, Livewire, REST API, MySQL, Repository Pattern" },
  { label: "Front-End", value: "TypeScript, JavaScript, Vue.js, Nuxt, Tailwind CSS, Bootstrap" },
  { label: "Arsitektur & Alat", value: "Laravel Modules, Spatie Permission, Midtrans API, Git, Figma" },
];

const experiences = [
  {
    title: "MagangHub — Kemnaker RI",
    type: "Web Developer Intern · Pusrenaker",
    period: "Nov 2025 — Mei 2026",
    description:
      "Mengembangkan platform SIRENATA pada Badan Perencanaan dan Pengembangan Ketenagakerjaan: alur verifikasi berjenjang pusat-provinsi-kabupaten/kota, pelacakan progres pembelajaran ASN, serta dokumentasi dan layanan REST API terstruktur.",
    tags: ["Laravel", "Livewire", "Laravel Modules", "REST API"],
  },
  {
    title: "Brainmatics — IlmuKomputer.com",
    type: "Full-Stack Web Developer Intern",
    period: "Agu 2024 — Des 2024",
    description:
      "Terlibat dalam pengembangan dan pemeliharaan perangkat lunak untuk klien sektor pemerintahan secara end-to-end, mencakup implementasi fitur baru, perbaikan bug sistem legacy, dan perapihan antarmuka.",
    tags: ["PHP", "Laravel", "JavaScript", "UI/UX"],
  },
  {
    title: "SIB Dicoding Cycle 6",
    type: "Peserta Studi Independen · Front-End & Back-End",
    period: "Feb 2024 — Jun 2024",
    description:
      "Menyelesaikan jalur pengembangan web Front-End dan Back-End Kampus Merdeka serta membangun Capstone Project Nusantara Trip secara kolaboratif.",
    tags: ["JavaScript", "Webpack", "PWA", "Laravel"],
  },
  {
    title: "Universitas Esa Unggul",
    type: "S1 Teknik Informatika · IPK 3.75 / 4.00",
    period: "Jan 2021 — Agu 2025",
    description:
      "Fokus pada rekayasa perangkat lunak, perancangan sistem informasi, dan pengembangan aplikasi web Full-Stack termasuk tugas akhir aplikasi akuntansi PiutangKu.",
    tags: ["Software Engineering", "MySQL", "Repository Pattern"],
  },
];
</script>

<template>
  <div class="space-y-24">
    <!-- 01 / Tentang -->
    <section id="about" class="scroll-mt-20">
      <div class="flex items-center gap-3 mb-8">
        <span class="font-mono text-xs uppercase tracking-[0.14em] text-sky-600 dark:text-sky-400 shrink-0">
          01 / Tentang
        </span>
        <div class="h-px flex-1 bg-[var(--ui-border)]" aria-hidden="true" />
      </div>

      <div class="space-y-4">
        <p class="text-sm sm:text-[15px] leading-7 text-[var(--ui-text-muted)]">
          Saya <span class="font-medium text-[var(--ui-text)]">Mahesa Adi Kusuma</span>, lulusan S1 Teknik Informatika
          yang berfokus pada pengembangan aplikasi web sebagai Front-End, Back-End, maupun Full-Stack Developer.
        </p>
        <p class="text-sm sm:text-[15px] leading-7 text-[var(--ui-text-muted)]">
          Terbiasa merancang arsitektur kode yang terstruktur, pemisahan hak akses bertingkat, serta antarmuka yang
          responsif dan mudah dipindai menggunakan ekosistem Laravel, Vue, dan Nuxt.
        </p>
      </div>

      <!-- Compact Technical Specification Table -->
      <dl class="mt-8 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg-elevated)] divide-y divide-[var(--ui-border)]">
        <div
          v-for="spec in specs"
          :key="spec.label"
          class="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
        >
          <dt class="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ui-text-muted)]">
            {{ spec.label }}
          </dt>
          <dd class="sm:col-span-8 text-xs sm:text-sm text-[var(--ui-text)] leading-relaxed">
            {{ spec.value }}
          </dd>
        </div>
      </dl>
    </section>

    <!-- 02 / Pengalaman -->
    <section id="experience" class="scroll-mt-20">
      <div class="flex items-center gap-3 mb-8">
        <span class="font-mono text-xs uppercase tracking-[0.14em] text-sky-600 dark:text-sky-400 shrink-0">
          02 / Pengalaman
        </span>
        <div class="h-px flex-1 bg-[var(--ui-border)]" aria-hidden="true" />
      </div>

      <div class="space-y-2">
        <article
          v-for="exp in experiences"
          :key="exp.title"
          class="p-4 -mx-4 rounded-xl border border-transparent hover:border-[var(--ui-border)] hover:bg-[var(--ui-bg-elevated)] transition-colors grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5"
        >
          <div class="sm:col-span-3 font-mono text-xs text-[var(--ui-text-muted)] pt-0.5">
            {{ exp.period }}
          </div>

          <div class="sm:col-span-9 space-y-2">
            <div>
              <h2 class="text-sm sm:text-base font-semibold text-[var(--ui-text)]">
                {{ exp.title }}
              </h2>
              <p class="text-xs sm:text-sm text-sky-600 dark:text-sky-400 mt-0.5">
                {{ exp.type }}
              </p>
            </div>

            <p class="text-sm leading-relaxed text-[var(--ui-text-muted)]">
              {{ exp.description }}
            </p>

            <div class="flex flex-wrap gap-1.5 pt-1">
              <span
                v-for="tag in exp.tags"
                :key="tag"
                class="px-2 py-0.5 text-[11px] font-mono rounded bg-[var(--ui-bg-muted)] border border-[var(--ui-border)] text-[var(--ui-text-muted)]"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
