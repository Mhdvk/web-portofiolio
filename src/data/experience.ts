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
      en: 'Product Owner, Mobile Dev & QA · SalesFlow',
      id: 'Product Owner, Mobile Dev & QA · SalesFlow',
    },
    organization: 'SalesFlow (B2B SaaS)',
    startDate: '2026-01',
    endDate: 'Present',
    description: {
      en: 'Defined the B2B sales workflow, built multi-role Flutter mobile dashboards, and verified ASP.NET Core + PostgreSQL API contracts on Cloud Run.',
      id: 'Merumuskan alur penjualan B2B, membangun dashboard mobile Flutter multi-peran, dan memverifikasi kontrak API ASP.NET Core + PostgreSQL di Cloud Run.',
    },
    highlights: {
      en: [
        'Product: Designed the 5-stage document workflow (Quotation → Purchase Order → Sales Order → Invoice → Payment) and role boundaries.',
        'Mobile Dev: Built Flutter modules for multi-role dashboards (Sales Rep, Manager, Finance, Admin) integrated with the backend API.',
        'QA / Testing: Executed functional, approval-flow regression, and API contract verification prior to Google Play and web releases.',
      ],
      id: [
        'Product: Merancang alur 5 dokumen (Quotation → Purchase Order → Sales Order → Invoice → Payment) dan batasan peran.',
        'Mobile Dev: Membangun modul Flutter untuk dashboard multi-peran (Sales Rep, Manager, Finance, Admin) yang terintegrasi dengan API backend.',
        'QA / Testing: Menjalankan pengujian fungsional, regresi alur persetujuan, dan verifikasi kontrak API sebelum rilis Google Play dan web.',
      ],
    },
    tags: ['Product Ownership', 'Mobile Dev', 'Software Testing', 'Flutter', 'ASP.NET Core'],
    projectSlug: 'salesflow',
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
