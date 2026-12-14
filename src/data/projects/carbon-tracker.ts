import type { ProjectItem } from './types';

export const carbonTracker: ProjectItem = {
  id: 'carbon',
  slug: 'carbon-tracker',
  categories: ['web', 'backend'],
  year: '2025',
  title: 'Carbon Tracker App',
  summary: {
    en: 'Indonesia deforestation and carbon emission dashboard built on Global Forest Watch data (2001–2024) via a CSV → PostgreSQL → Metabase geospatial pipeline.',
    id: 'Dashboard visualisasi deforestasi dan estimasi emisi karbon Indonesia berbasis data Global Forest Watch (2001–2024) melalui pipeline CSV → PostgreSQL → Metabase.',
  },
  description: {
    en: 'Geospatial deforestation and carbon emission dashboard built on Global Forest Watch Indonesia datasets (2001–2024), combining normalized PostgreSQL tables, Metabase GeoJSON choropleths, and a Next.js web interface.',
    id: 'Dashboard geospasial deforestasi dan estimasi emisi karbon Indonesia berbasis dataset Global Forest Watch (2001–2024), memadukan tabel PostgreSQL ternormalisasi, peta GeoJSON di Metabase, dan antarmuka web Next.js.',
  },
  problem: {
    en: 'Raw national forestry datasets are hard to compare across provinces and multi-year intervals without structured relational querying and geospatial mapping.',
    id: 'Dataset kehutanan nasional mentah sulit dibandingkan antarprovinsi dan rentang waktu multi-tahun tanpa kueri relasional yang terstruktur serta pemetaan geospasial.',
  },
  solution: {
    en: 'Ingested Global Forest Watch Indonesia tree-cover loss and gross emission CSV datasets (2001–2024) into normalized PostgreSQL tables, mapped provincial metrics onto Indonesia province GeoJSON boundaries inside Metabase, and surfaced interactive choropleth maps (5-year intervals: 2004, 2009, 2014, 2019, 2024) alongside top-10 province comparisons in a Next.js web interface.',
    id: 'Mengimpor dataset CSV kehilangan tutupan pohon dan emisi bruto Global Forest Watch Indonesia (2001–2024) ke tabel PostgreSQL ternormalisasi, memetakan metrik provinsi ke batas GeoJSON Indonesia di Metabase, serta menyajikan peta choropleth interaktif (interval 5 tahun: 2004, 2009, 2014, 2019, 2024) dan perbandingan 10 provinsi teratas di antarmuka Next.js.',
  },
  role: {
    en: 'Web & Data Pipeline Developer: Built the .csv → PostgreSQL → Metabase ingestion and visualization workflow, configured provincial GeoJSON choropleths, and co-authored the accompanying technical report/book chapter.',
    id: 'Web & Data Pipeline Developer: Membangun alur ingesti dan visualisasi .csv → PostgreSQL → Metabase, mengonfigurasi peta choropleth GeoJSON provinsi, serta ikut menyusun laporan teknis/bab buku pendamping.',
  },
  outcome: {
    en: 'Surfaced concrete national patterns: Sumatra and Kalimantan provinces (Riau, Central Kalimantan, West Kalimantan, South Sumatra) account for the largest emission share, with national averages peaking in 2011–2015 (~1.32B MgCO₂e/yr) before declining in 2021–2024 (~649M MgCO₂e/yr), driven primarily by permanent agriculture (~73.6%).',
    id: 'Menunjukkan pola nasional yang jelas: provinsi di Sumatra dan Kalimantan (Riau, Kalimantan Tengah, Kalimantan Barat, Sumatra Selatan) menyumbang porsi emisi terbesar, dengan rata-rata nasional memuncak pada 2011–2015 (~1,32 miliar MgCO₂e/tahun) lalu menurun pada 2021–2024 (~649 juta MgCO₂e/tahun), terutama dipicu oleh pertanian permanen (~73,6%).',
  },
  features: {
    en: [
      'Global Forest Watch (2001–2024) CSV → PostgreSQL ingestion pipeline',
      'Provincial GeoJSON choropleth maps across 5-year intervals (2004–2024) in Metabase',
      'Top-10 emitting province comparisons and emission-driver breakdown',
    ],
    id: [
      'Pipeline ingesti CSV Global Forest Watch (2001–2024) → PostgreSQL',
      'Peta choropleth GeoJSON provinsi per interval 5 tahun (2004–2024) di Metabase',
      'Perbandingan 10 provinsi penyumbang emisi terbesar dan rincian pemicu emisi',
    ],
  },
  techStack: ['PostgreSQL', 'Metabase', 'GeoJSON', 'Next.js', 'Tailwind CSS'],
  images: [],
  repoUrl: 'https://github.com/Mhdvk/carbon-tracker-app',
  featured: false,
};
