import type { ProjectItem } from './types';

export const tbcheckAi: ProjectItem = {
  id: 'tbcheck',
  slug: 'tbcheck-ai',
  categories: ['mobile', 'backend'],
  year: '2026',
  title: 'TBCheck-AI',
  summary: {
    en: 'Tuberculosis screening final project connecting mobile screening, backend risk evaluation, and AI advice.',
    id: 'Proyek akhir skrining tuberkulosis yang menghubungkan aplikasi mobile, evaluasi risiko backend, dan saran AI.',
  },
  description: {
    en: 'A final project for tuberculosis screening combining a mobile symptom-screening flow, backend risk evaluation logic, AI-assisted follow-up advice, and clinic referral.',
    id: 'Proyek akhir skrining tuberkulosis: alur skrining di aplikasi mobile, logika evaluasi risiko di backend, saran berbasis AI, dan rujukan ke klinik.',
  },
  problem: {
    en: 'Early TB symptom screening needs structured risk triage and clear next-step clinic referrals.',
    id: 'Skrining awal gejala TB membutuhkan evaluasi risiko yang terstruktur serta rujukan klinik yang jelas.',
  },
  solution: {
    en: 'Connected a guided mobile screening flow to a backend risk-evaluation service that generates AI-assisted guidance and clinic referral steps.',
    id: 'Menghubungkan alur skrining gejala di aplikasi mobile ke layanan evaluasi risiko backend dengan saran AI dan rujukan klinik.',
  },
  role: {
    en: 'Product Owner: defined product scope across the mobile app and backend risk-evaluation service.',
    id: 'Product Owner: mengarahkan cakupan produk mobile + backend proyek akhir ini.',
  },
  outcome: {
    en: 'End-to-end screening prototype integrating mobile intake, backend scoring, AI advice, and clinic referral.',
    id: 'Prototipe skrining end-to-end yang mengintegrasikan input mobile, evaluasi risiko backend, saran AI, dan rujukan klinik.',
  },
  features: {
    en: [
      'Mobile tuberculosis symptom screening flow',
      'Backend risk-evaluation logic',
      'AI-generated post-screening advice and clinic referral',
    ],
    id: [
      'Alur skrining tuberkulosis di aplikasi mobile',
      'Evaluasi risiko berjalan di backend',
      'Saran berbasis AI dan rujukan ke klinik untuk tindak lanjut',
    ],
  },
  techStack: ['Mobile', 'Backend API', 'AI Advice', 'Risk Evaluation'],
  images: [],
  repoUrl: 'https://github.com/Mhdvk/TBCheck-AI',
  featured: false,
};
