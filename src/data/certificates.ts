import type { Lang } from '../i18n/ui';

export type CertificateCategory = 'competition' | 'course' | 'language' | 'webinar' | 'committee';

export interface CertificateItem {
  id: string;
  category: CertificateCategory;
  title: Record<Lang, string>;
  issuer: string;
  date: string;
  image?: string;
  alt?: Record<Lang, string>;
  credentialUrl?: string;
  credentialId?: string;
  result?: Record<Lang, string>;
}

export const certificates: CertificateItem[] = [
  {
    id: 'sic-batch8-stage2',
    category: 'course',
    title: {
      en: 'Stage 2 · Samsung Innovation Campus (Batch 8)',
      id: 'Stage 2 · Samsung Innovation Campus (Batch 8)',
    },
    issuer: 'Samsung Innovation Campus',
    date: '2026',
    result: {
      en: 'Advanced to Stage 2',
      id: 'Lolos ke Stage 2',
    },
  },
  {
    id: 'pmw-2025',
    category: 'competition',
    title: {
      en: 'Awardee · Student Entrepreneurship Program (PMW)',
      id: 'Awardee · Program Mahasiswa Wirausaha (PMW)',
    },
    issuer: 'PENS',
    date: '2025',
    result: {
      en: 'Funded Awardee',
      id: 'Penerima Pendanaan',
    },
  },
  {
    id: 'compfest-17',
    category: 'competition',
    title: {
      en: 'COMPFEST 17 · Cyber Security',
      id: 'COMPFEST 17 · Cyber Security',
    },
    issuer: 'Universitas Indonesia',
    date: '2025',
    result: {
      en: 'Participant',
      id: 'Peserta',
    },
  },
  {
    id: 'toeic-875',
    category: 'language',
    title: {
      en: 'English Proficiency · TOEIC',
      id: 'Bahasa Inggris · TOEIC',
    },
    issuer: 'ETS / PT International Test Center',
    date: '2026',
    credentialUrl: '/certificates/toeic-875.pdf',
    result: {
      en: 'Score: 875 / 990',
      id: 'Skor: 875 / 990',
    },
  },
  {
    id: 'ukbi-688',
    category: 'language',
    title: {
      en: 'Indonesian Proficiency · UKBI',
      id: 'Bahasa Indonesia · UKBI',
    },
    issuer: 'Badan Bahasa',
    date: '2025',
    credentialUrl: '/certificates/ukbi-688.pdf',
    result: {
      en: 'Score: 688 / 800',
      id: 'Skor: 688 / 800',
    },
  },
  {
    id: 'sic-batch6-stage1',
    category: 'course',
    title: {
      en: 'Stage 1 · Samsung Innovation Campus (Batch 6)',
      id: 'Stage 1 · Samsung Innovation Campus (Batch 6)',
    },
    issuer: 'Samsung Innovation Campus',
    date: '2024',
    result: {
      en: 'Completed Stage 1',
      id: 'Menyelesaikan Stage 1',
    },
  },
  {
    id: 'its-saintek-2024',
    category: 'competition',
    title: {
      en: 'Ini Lho ITS Saintek Try Out',
      id: 'Ini Lho ITS Saintek Try Out',
    },
    issuer: 'Institut Teknologi Sepuluh Nopember (ITS)',
    date: '2024',
    credentialUrl: '/certificates/ini-lho-its-2024.pdf',
    result: {
      en: '1st Winner',
      id: 'Juara 1',
    },
  },
];
