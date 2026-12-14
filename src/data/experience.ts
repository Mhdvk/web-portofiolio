import type { Lang } from '../i18n/ui';

export type ExperienceCategory = 'work' | 'freelance' | 'organization' | 'certification';

export interface ExperienceItem {
  id: string;
  category: ExperienceCategory;
  title: Record<Lang, string>;
  organization: string;
  startDate: string;
  endDate: string;
  description: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  tags: string[];
  projectSlug?: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: 'salesflow-po',
    category: 'work',
    title: {
      en: 'Product Owner, Mobile Developer & Software Tester · SalesFlow',
      id: 'Product Owner, Mobile Developer & Software Tester · SalesFlow',
    },
    organization: 'SalesFlow (B2B SaaS)',
    startDate: '2026-01',
    endDate: 'Present',
    description: {
      en: 'Defining the end-to-end B2B sales workflow and aligning ASP.NET Core + PostgreSQL API contracts on Cloud Run with Flutter mobile releases on Google Play.',
      id: 'Merumuskan alur penjualan B2B end-to-end dan menyelaraskan kontrak API ASP.NET Core + PostgreSQL di Cloud Run dengan rilis aplikasi Flutter di Google Play.',
    },
    highlights: {
      en: [
        'Aligned 5-stage document flow: Quotation, Purchase Order, Sales Order, Invoice, and Payment.',
        'Built Flutter mobile screens and ran functional, regression, and API contract testing before Google Play and web releases.',
      ],
      id: [
        'Menyelaraskan alur 5 dokumen: Quotation, Purchase Order, Sales Order, Invoice, dan Payment.',
        'Membangun layar mobile Flutter serta menjalankan pengujian fungsional, regresi, dan kontrak API sebelum rilis Google Play dan web.',
      ],
    },
    tags: ['Product Ownership', 'Mobile Dev', 'Software Testing', 'Flutter', 'ASP.NET Core'],
    projectSlug: 'salesflow',
  },
  {
    id: 'sic-stage-2',
    category: 'certification',
    title: {
      en: 'Stage 2 Participant · Samsung Innovation Campus Batch 8',
      id: 'Peserta Stage 2 · Samsung Innovation Campus Batch 8',
    },
    organization: 'Samsung Innovation Campus',
    startDate: '2026-01',
    endDate: '2026',
    description: {
      en: 'Advanced to the second stage of Samsung Innovation Campus Batch 8.',
      id: 'Lolos ke tahap kedua program Samsung Innovation Campus Batch 8.',
    },
    highlights: {
      en: ['Selected for Stage 2 technical & project development track.'],
      id: ['Terpilih masuk jalur pengembangan teknis & proyek Stage 2.'],
    },
    tags: ['IoT', 'AI', 'Software Engineering'],
  },
  {
    id: 'himit-pens',
    category: 'organization',
    title: {
      en: 'Executive Board',
      id: 'Badan Eksekutif',
    },
    organization: 'HIMIT PENS',
    startDate: '2025-01',
    endDate: 'Present',
    description: {
      en: 'Executive board member of the Informatics Engineering Student Association at PENS.',
      id: 'Pengurus badan eksekutif Himpunan Mahasiswa Teknik Informatika PENS.',
    },
    highlights: {
      en: ['Organized student department initiatives and technical community programs.'],
      id: ['Mengelola program kerja mahasiswa jurusan Teknik Informatika PENS.'],
    },
    tags: ['Leadership', 'Student Organization'],
  },
  {
    id: 'futsal-treasurer',
    category: 'organization',
    title: {
      en: 'Treasurer',
      id: 'Bendahara',
    },
    organization: 'Futsal Student Activity Unit (UKM Futsal PENS)',
    startDate: '2025-01',
    endDate: 'Present',
    description: {
      en: 'Managing cash flow, operational budgets, and tournament funding for the campus futsal unit.',
      id: 'Mengelola kas, anggaran operasional, dan pendanaan kegiatan UKM futsal.',
    },
    highlights: {
      en: ['Maintained transparent budget tracking and activity financial reports.'],
      id: ['Menyusun pencatatan anggaran dan laporan keuangan kegiatan secara transparan.'],
    },
    tags: ['Finance', 'Budgeting'],
  },
  {
    id: 'eltrodissa-pens',
    category: 'organization',
    title: {
      en: 'Head of Program Curriculum',
      id: 'Head of Program Curriculum',
    },
    organization: 'Eltrodissa PENS',
    startDate: '2024-09',
    endDate: 'Present',
    description: {
      en: 'Designing learning curricula and tutoring computer skills for students with special needs.',
      id: 'Menyusun kurikulum program dan menjadi tutor komputer untuk siswa berkebutuhan khusus.',
    },
    highlights: {
      en: [
        'Built accessible computer literacy modules.',
        'Mentored students hands-on in weekly sessions.',
      ],
      id: [
        'Menyusun modul literasi komputer yang mudah diakses.',
        'Mendampingi siswa secara langsung pada sesi mingguan.',
      ],
    },
    tags: ['Curriculum Design', 'Teaching', 'Accessibility'],
  },
  {
    id: 'gdgoc-its',
    category: 'organization',
    title: {
      en: 'Member',
      id: 'Anggota',
    },
    organization: 'GDGoC ITS',
    startDate: '2024-09',
    endDate: '2025-08',
    description: {
      en: 'Active member of Google Developer Groups on Campus at ITS.',
      id: 'Anggota aktif Google Developer Groups on Campus, ITS.',
    },
    highlights: {
      en: ['Participated in developer workshops and peer learning sessions.'],
      id: ['Mengikuti workshop pengembang dan sesi belajar bersama komunitas.'],
    },
    tags: ['Community', 'Google Technologies'],
  },
];
