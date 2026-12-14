import type { ProjectItem } from './types';

export const tbcheckAi: ProjectItem = {
  id: 'tbcheck',
  slug: 'tbcheck-ai',
  categories: ['mobile'],
  year: '2025',
  title: 'TBCheck-AI',
  summary: {
    en: 'Mobile app for early TB risk screening using structured respiratory symptom inputs, AI-assisted risk evaluation, longitudinal re-testing, and nearby clinic/hospital mapping.',
    id: 'Aplikasi mobile untuk skrining dini risiko TBC berbasis kuesioner gejala pernapasan, evaluasi risiko berbantuan AI, pemantauan tes ulang, dan pemetaan klinik/RS terdekat.',
  },
  description: {
    en: 'Mobile client for early tuberculosis risk screening: collects patient identity and BMI, walks through structured respiratory risk questions, classifies risk via an AI-assisted backend, tracks repeat tests, and maps nearby clinics and hospitals.',
    id: 'Aplikasi mobile untuk skrining dini risiko TBC: mencatat identitas dan IMT pasien, memandu kuesioner gejala pernapasan terstruktur, mengklasifikasikan risiko lewat backend AI, melacak tes ulang, dan memetakan klinik serta rumah sakit terdekat.',
  },
  problem: {
    en: 'Early tuberculosis symptoms often go unchecked until late stages because people lack a structured way to assess respiratory warning signs and locate nearby care facilities.',
    id: 'Gejala awal tuberkulosis sering terlewat hingga tahap lanjut karena belum adanya cara terstruktur untuk menilai tanda bahaya pernapasan dan menemukan fasilitas kesehatan terdekat.',
  },
  solution: {
    en: 'Built the end-to-end mobile client flow—collecting patient identity plus weight/height (BMI calculation), walking users through structured respiratory symptom and clinical risk questions (adapted from respiratory risk-factor literature), sending responses to an AI-assisted backend for TB risk classification and actionable next-step recommendations, storing repeat screening history to monitor symptom progress, and rendering a map of nearby clinics and hospitals.',
    id: 'Membangun alur aplikasi mobile end-to-end—mulai dari input identitas dan tinggi/berat badan (kalkulasi IMT), kuesioner gejala pernapasan dan faktor risiko klinis terstruktur, pengiriman data ke backend berbantuan AI untuk klasifikasi risiko TBC dan saran tindak lanjut, penyimpanan riwayat tes ulang untuk memantau perkembangan gejala, hingga peta klinik dan rumah sakit terdekat.',
  },
  role: {
    en: 'Mobile Developer: Owned the full mobile implementation—onboarding & anthropometric profile input, multi-step symptom screening flow, AI result & recommendation views, repeat-test progress tracking, and nearby healthcare facility map integration.',
    id: 'Mobile Developer: Menangani implementasi mobile secara penuh—onboarding dan input profil antropometri, alur skrining gejala bertahap, tampilan hasil & rekomendasi AI, pelacakan progres tes ulang, serta integrasi peta fasilitas kesehatan terdekat.',
  },
  outcome: {
    en: 'Shipped a working end-to-end mobile screening prototype connecting user health inputs directly to actionable care referrals.',
    id: 'Menghasilkan prototipe skrining mobile end-to-end yang menghubungkan input kesehatan pengguna langsung ke rujukan fasilitas kesehatan terdekat.',
  },
  features: {
    en: [
      'Onboarding with patient identity and weight/height BMI calculation',
      'Multi-step respiratory symptom and clinical risk questionnaire',
      'AI-assisted risk classification and actionable next-step recommendations',
      'Repeat-test history to monitor symptom progression over time',
      'Map view of nearby clinics and hospitals for care referrals',
    ],
    id: [
      'Onboarding dengan identitas pasien dan kalkulasi IMT (tinggi/berat badan)',
      'Kuesioner gejala pernapasan dan faktor risiko klinis bertahap',
      'Klasifikasi risiko berbantuan AI beserta rekomendasi tindak lanjut',
      'Riwayat tes ulang untuk memantau perkembangan gejala dari waktu ke waktu',
      'Peta lokasi klinik dan rumah sakit terdekat untuk rujukan lanjutan',
    ],
  },
  techStack: ['Flutter', 'Dart', 'REST API', 'Maps / Geolocation'],
  images: [],
  repoUrl: 'https://github.com/Mhdvk/TBCheck-AI',
  featured: false,
};
