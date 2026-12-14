import type { Lang } from '../i18n/ui';

export const profile = {
  name: 'Muhammad Mahdavikia Abdillah',
  shortName: 'mahdavikia',
  handle: 'abd@pens',
  email: 'm.mahdavikia06@gmail.com',
  location: 'Surabaya, Indonesia',
  cvPath: '/cv/Muhammad-Mahdavikia-Abdillah-CV.pdf',
  socials: {
    github: 'https://github.com/Mhdvk',
    linkedin: 'https://www.linkedin.com/in/muhammad-mahdavikia-abdillah-2bb922331',
  },
  stats: [
    { value: '2+', key: 'home.stats.years' as const },
    { value: '5', key: 'home.stats.projects' as const },
    { value: '7+', key: 'home.stats.certs' as const },
  ],
  coreStack: [
    'ASP.NET Core',
    'Next.js',
    'Flutter',
    'TypeScript',
    'PostgreSQL',
    'SQLite / Drift',
    'Cloud Run',
    'React',
  ],
  bio: {
    en: [
      'I am an Informatics Engineering undergraduate (Diploma IV) at Politeknik Elektronika Negeri Surabaya (PENS), focusing on backend APIs, full-stack web apps, mobile development (Flutter/Android), and software testing / QA.',
      'I design clean database schemas, verify API contracts, and run functional, regression, and offline-sync edge-case testing with structured test cases — from B2B sales pipelines on Cloud Run to offline-first POS apps with thermal printer integration.',
    ],
    id: [
      'Saya mahasiswa D4 Teknik Informatika di Politeknik Elektronika Negeri Surabaya (PENS) dengan fokus pada backend API, aplikasi web full-stack, pengembangan mobile (Flutter/Android), serta software testing / QA.',
      'Saya terbiasa merancang skema database yang rapi, memverifikasi kontrak API, serta menjalankan pengujian fungsional, regresi, dan skenario edge-case sinkronisasi offline dengan test case terstruktur — mulai dari sistem penjualan B2B di Cloud Run hingga aplikasi kasir offline dengan integrasi printer thermal.',
    ],
  },
  education: [
    {
      period: { en: '2024 – Present', id: '2024 – Sekarang' },
      institution: 'Politeknik Elektronika Negeri Surabaya (PENS)',
      degree: {
        en: 'Diploma IV · Informatics Engineering · Surabaya',
        id: 'Diploma IV · Teknik Informatika · Surabaya',
      },
    },
    {
      period: { en: '2021 – 2024', id: '2021 – 2024' },
      institution: 'SMAN 16 Surabaya',
      degree: {
        en: 'Science Track (MIPA) · Surabaya',
        id: 'Jurusan MIPA · Surabaya',
      },
    },
  ],
  skills: [
    {
      area: { en: 'Frontend', id: 'Frontend' },
      items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Astro', 'Recharts', 'Leaflet'],
    },
    {
      area: { en: 'Mobile', id: 'Mobile' },
      items: ['Flutter', 'Dart', 'Riverpod', 'Drift (SQLite)', 'ESC/POS Thermal', 'Melos'],
    },
    {
      area: { en: 'Backend', id: 'Backend' },
      items: ['ASP.NET Core', 'C#', 'Entity Framework Core', 'PostgreSQL', 'SQLite', 'MySQL', 'JWT & Sessions'],
    },
    {
      area: { en: 'Testing & QA', id: 'Testing & QA' },
      items: ['Functional & Regression Testing', 'API & Endpoint Testing', 'Test Cases & Bug Triage', 'Offline & Edge-Case QA', 'OpenAPI / Swagger'],
    },
    {
      area: { en: 'UI/UX & Process', id: 'UI/UX & Proses' },
      items: ['Figma', 'API Contracts', 'OpenAPI / Swagger', 'Agile / Product Ownership'],
    },
    {
      area: { en: 'Tools & Cloud', id: 'Tools & Cloud' },
      items: ['Google Cloud Run', 'Cloudinary', 'Metabase', 'Git & GitHub', 'Vercel'],
    },
  ],
} satisfies {
  name: string;
  shortName: string;
  handle: string;
  email: string;
  location: string;
  cvPath: string;
  socials: { github: string; linkedin: string };
  stats: { value: string; key: 'home.stats.years' | 'home.stats.projects' | 'home.stats.certs' }[];
  coreStack: string[];
  bio: Record<Lang, string[]>;
  education: { period: Record<Lang, string>; institution: string; degree: Record<Lang, string> }[];
  skills: { area: Record<Lang, string>; items: string[] }[];
};
