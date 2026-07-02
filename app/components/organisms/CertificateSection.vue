<script setup lang="ts">
const { certificates } = useCertificate();

// State untuk mengatur Modal
// const isModalOpen = ref(false);
// const selectedImage = ref('');
// const selectedTitle = ref('');
// const selectedDescription = ref('');
// const selectedType = ref('');
// const imageLoading = ref(true);

// Tipe yang punya "posisi" (internship-like)
const typesWithPosition: Certificate['type'][] = ['Intership', 'SIB'];

const hasPosition = (card: Certificate) =>
    typesWithPosition.includes(card.type) && !!card.position;

const hasProvider = (card: Certificate) =>
    card.type === 'Course' && !!card.provider;

type BadgeColor = 'neutral' | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error';
const typeColorMap: Record<Certificate['type'], BadgeColor> = {
    Course: 'neutral',
    Intership: 'info',
    SIB: 'success',
};

const getTypeColor = (type: Certificate['type']) => typeColorMap[type] ?? 'neutral';

const modal = reactive({
    isOpen: false,
    imageLoading: true,
    title: "",
    type: "" as Certificate['type'],
    position: "",
    provider: "",
    description: "",
    image: "",
});

const buildDescription = (card: Certificate) => {
    if (hasPosition(card)) return `${card.type} · ${card.position}`;
    if (hasProvider(card)) return `${card.type} · ${card.provider}`;
    return card.type;
};


const openModal = (card: Certificate) => {
    if (!card.image) return;

    modal.imageLoading = true;
    modal.title = card.title;
    modal.type = card.type;
    modal.position = card.position ?? '';
    modal.provider = card.provider ?? '';
    modal.description = buildDescription(card);

    modal.image = card.image;
    modal.isOpen = true;
};

// Fungsi untuk membuka modal (terima object card utuh agar lebih mudah)
// ini pakai ref
// const openModal = (card: any) => {
//   if (card.image) {
//     imageLoading.value = true;
//     selectedImage.value = card.image;
//     selectedTitle.value = card.title;
//     selectedType.value = card.type;

//     selectedDescription.value = card.type === 'Intership' && card.position
//       ? `Internship · ${card.position}`
//       : card.type;

//     isModalOpen.value = true;
//   }
// };

const onImageLoad = () => {
    modal.imageLoading = false;
};
</script>

<template>
    <section id="certificate" class="py-20 lg:py-24 w-full">
        <UContainer class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16" v-motion-slide-visible-bottom>
                <h2 class="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
                    Certification
                </h2>
                <h3 class="font-poppins text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                    My Certificates
                </h3>
            </div>

            <UPageGrid>
                <div v-for="(card, index) in certificates" :key="card.id" v-motion-slide-visible-bottom
                    :delay="index * 100">
                    <UPageCard spotlight spotlight-color="primary" class="group h-full flex flex-col">
                        <div class="w-full relative aspect-[4/3] sm:aspect-video overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800/50 mb-4 cursor-pointer"
                            @click="openModal(card)">
                            <div class="absolute top-3 left-3 z-10">
                                <UBadge :color="getTypeColor(card.type)" variant="solid" class="shadow-sm">
                                    {{ card.type }}
                                </UBadge>
                            </div>

                            <NuxtImg v-if="card.image" format="webp" loading="lazy" :src="card.image" :alt="card.title"
                                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div v-else
                                class="w-full h-full flex items-center justify-center text-gray-400 bg-gray-200 dark:bg-gray-800">
                                <UIcon name="i-heroicons-photo" class="w-12 h-12 opacity-50" />
                            </div>

                            <div
                                class="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <UIcon name="i-heroicons-magnifying-glass-plus"
                                    class="w-10 h-10 text-white drop-shadow-md" />
                            </div>
                        </div>

                        <div class="flex-1 pb-2">
                            <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-2">
                                {{ card.title }}
                            </h4>

                            <div v-if="hasPosition(card)"
                                class="flex items-center gap-1.5 mb-3 text-primary-500 dark:text-primary-400 font-medium text-sm">
                                <UIcon name="i-heroicons-briefcase" class="w-4 h-4" />
                                <span>{{ card.position }}</span>
                            </div>
                            <div v-else-if="hasProvider(card)"
                                class="flex items-center gap-1.5 mb-3 text-primary-500 dark:text-primary-400 font-medium text-sm">
                                <UIcon name="i-heroicons-academic-cap" class="w-4 h-4" />
                                <span>{{ card.provider }}</span>
                            </div>
                            <div v-else class="mb-3"></div>

                            <p v-if="card.description" class="text-sm text-gray-500 dark:text-gray-400">
                                {{
                                    card.description.length > 100
                                        ? card.description.slice(0, 100) + "..."
                                        : card.description
                                }}
                            </p>
                        </div>
                    </UPageCard>
                </div>
            </UPageGrid>
        </UContainer>

        <!-- Modal Preview (pakai slot bawaan Nuxt UI) -->
        <UModal scrollable v-model:open="modal.isOpen" :ui="{ content: 'sm:max-w-3xl' }">
            <template #header>
                <div class="min-w-0">
                    <UBadge :color="getTypeColor(modal.type)" variant="subtle" size="sm"
                        class="mb-1.5">
                        {{ modal.type }}
                    </UBadge>
                    <h3 class="text-base sm:text-lg font-bold text-gray-900 dark:text-white truncate">
                        {{ modal.title }}
                    </h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                        {{ modal.description }}
                    </p>
                </div>
            </template>

            <template #body>
                <div
                    class="relative bg-gray-100 dark:bg-gray-900 h-[60vh] sm:h-[65vh] flex items-center justify-center overflow-hidden rounded-lg">
                    <div v-if="modal.imageLoading" class="absolute inset-0 flex items-center justify-center">
                        <UIcon name="i-heroicons-arrow-path" class="w-8 h-8 animate-spin text-gray-400" />
                    </div>

                    <NuxtImg v-if="modal.image" :src="modal.image" :alt="modal.title"
                        class="max-w-full max-h-full w-auto h-auto object-contain transition-opacity duration-300"
                        :class="modal.imageLoading ? 'opacity-0' : 'opacity-100'" @load="onImageLoad" />
                </div>
            </template>

            <template #footer>
                <div class="flex items-center justify-end gap-2 w-full">
                    <UButton icon="i-heroicons-arrow-top-right-on-square" color="neutral" variant="soft" size="sm"
                        :to="modal.image" target="_blank">
                        Buka Gambar Asli
                    </UButton>
                    <UButton color="neutral" variant="solid" size="sm" @click="modal.isOpen = false">
                        Tutup
                    </UButton>
                </div>
            </template>
        </UModal>
    </section>
</template>
