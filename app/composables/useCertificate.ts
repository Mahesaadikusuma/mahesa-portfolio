export interface Certificate {
    id: number;
    title: string;
    type: 'Intership' | 'Course' | 'SIB';
    position?: string;   // untuk Intership & SIB
    provider?: string;   // untuk Course (misal: "Dicoding", "Udemy"
    description?: string;
    image: string;
}

type RawCertificate = Omit<Certificate, 'id'>

const rawCertificates: RawCertificate[] = [
    {
        title: 'Badan Perencanaan dan Pengembangan Ketenagakerjaan',
        type: 'Intership',
        position: 'Web Developer',
        description: 'Program magang melalui Maganghub Kementerian Ketenagakerjaan (Kemnaker) RI.',
        image: '/images/Certificates/Intership/Maganghub/image.png',
    },
    {
        title: 'Brainmatics - IlmuKomputer.com',
        type: 'Intership',
        position: 'Systems Analysis and Design',
        description: 'Program magang mandiri yang dilaksanakan sebagai bagian dari pemenuhan mata kuliah Magang.',
        image: '/images/Certificates/Intership/Brainmatics/image.png',
    },
    {
        title: 'SIB Dicoding Cycle 6',
        type: 'SIB',
        position: 'Front-End Web Dan Back-End',
        description: 'Program Studi Independen Bersertifikat Dicoding X Kampus Merdeka.',
        image: '/images/Certificates/SIB/image.png',
    },

]

export const useCertificate = () => {
    const certificates: Certificate[] = rawCertificates.map((certificate, index) => {
        return {
            id: index + 1,
            ...certificate,
        };
    });
    return {certificates}
}