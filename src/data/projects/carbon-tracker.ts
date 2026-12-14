import type { ProjectItem } from './types';

export const carbonTracker: ProjectItem = {
  id: 'carbon',
  slug: 'carbon-tracker',
  categories: ['web'],
  year: '2026',
  title: 'Carbon Tracker App',
  summary: {
    en: 'Interactive deforestation monitoring web app for Indonesia with Leaflet maps and Recharts.',
    id: 'Aplikasi web pemantauan deforestasi Indonesia dengan peta interaktif Leaflet dan grafik Recharts.',
  },
  description: {
    en: 'A web application to monitor deforestation across Indonesia using interactive regional maps, forest-cover change charts, PostgreSQL storage, and Metabase analytics.',
    id: 'Aplikasi web untuk memantau deforestasi Indonesia: peta interaktif dan visualisasi data perubahan tutupan hutan yang bisa dijelajahi per wilayah.',
  },
  problem: {
    en: 'Regional forest-cover datasets are hard to compare and explore without interactive geographic and time-series visualization.',
    id: 'Data perubahan tutupan hutan antar wilayah sulit dibandingkan tanpa visualisasi geografis dan grafik interaktif.',
  },
  solution: {
    en: 'Built a Next.js + TypeScript web interface combining Leaflet maps and Recharts visualizations backed by PostgreSQL and Metabase dashboards.',
    id: 'Membangun antarmuka Next.js + TypeScript dengan peta Leaflet dan grafik Recharts yang terhubung ke PostgreSQL dan analitik Metabase.',
  },
  role: {
    en: 'Full Stack Developer: built both the Next.js web interface and the PostgreSQL data layer.',
    id: 'Full Stack Developer: membangun antarmuka web sekaligus sisi data aplikasinya.',
  },
  outcome: {
    en: 'Delivered an interactive regional exploration dashboard with reproducible PostgreSQL + Metabase analytics.',
    id: 'Menghasilkan dashboard eksplorasi wilayah interaktif dengan analitik PostgreSQL + Metabase.',
  },
  features: {
    en: [
      'Interactive forest-cover change map powered by Leaflet',
      'Regional comparison charts with Recharts',
      'Structured PostgreSQL storage and Metabase analytics dashboard',
    ],
    id: [
      'Peta interaktif perubahan tutupan hutan (Leaflet)',
      'Visualisasi data yang bisa dijelajahi per wilayah (Recharts)',
      'Data tersimpan di PostgreSQL dengan dashboard analitik Metabase',
    ],
  },
  techStack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Leaflet', 'Recharts', 'Metabase'],
  images: [],
  repoUrl: 'https://github.com/Mhdvk/carbon-tracker-app',
  featured: false,
};
