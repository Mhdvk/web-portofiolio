import type { ProjectItem } from './types';

export const kasirTbMakmur: ProjectItem = {
  id: 'postoko',
  slug: 'kasir-tb-makmur',
  categories: ['mobile'],
  year: '2026',
  title: 'Kasir TB Makmur (POS Toko)',
  summary: {
    en: 'Offline-first Flutter POS app for a building materials store with thermal ESC/POS printing.',
    id: 'Aplikasi kasir offline-first berbasis Flutter untuk toko bangunan dengan cetak struk thermal ESC/POS.',
  },
  description: {
    en: 'An offline-first Point of Sale Flutter application for TB Makmur hardware store, handling checkout, decimal stock quantities, tiered wholesale pricing, delivery fees, and thermal/PDF receipts.',
    id: 'Aplikasi Point of Sale offline-first berbasis Flutter untuk operasional toko bangunan TB Makmur. Menangani transaksi kasir, stok desimal, harga grosir otomatis, ongkir bertingkat, serta cetak struk thermal dan PDF.',
  },
  problem: {
    en: 'Hardware stores sell items in decimal quantities (e.g., meters/kg), need automatic wholesale pricing, and cannot rely on stable internet at the counter.',
    id: 'Toko bangunan menjual barang dalam satuan desimal, butuh harga grosir otomatis, dan operasional kasir tidak boleh bergantung pada koneksi internet.',
  },
  solution: {
    en: 'Built a local-first SQLite (Drift) schema with Riverpod state management, tiered per-km delivery calculation, and direct Bluetooth ESC/POS thermal + PDF receipt export.',
    id: 'Membangun skema lokal SQLite (Drift) dengan Riverpod, kalkulasi ongkir bertingkat per kilometer, dan cetak struk Bluetooth ESC/POS serta ekspor PDF.',
  },
  role: {
    en: 'Flutter Developer: designed the Drift SQLite schema, Riverpod state management, POS checkout flow, and ESC/POS thermal printer integration.',
    id: 'Flutter Developer: merancang skema SQLite (Drift), state management Riverpod, alur kasir, dan integrasi printer thermal ESC/POS.',
  },
  outcome: {
    en: 'Fully functional offline POS capable of real-time inventory alerts, wholesale tiering, and instant receipt printing.',
    id: 'Aplikasi kasir offline siap pakai dengan peringatan stok menipis, harga grosir otomatis, dan cetak struk instan.',
  },
  features: {
    en: [
      'Offline-first SQLite (Drift) database for catalog, decimal stock, and sales history',
      'Automatic retail/wholesale pricing by minimum quantity + low-stock alerts',
      'Distance-based tiered delivery fees and free-shipping thresholds',
      'Direct Bluetooth thermal printing (ESC/POS) and PDF receipt sharing',
    ],
    id: [
      'Offline-first dengan database lokal SQLite (Drift) untuk katalog, stok fisik desimal, dan riwayat transaksi',
      'Harga eceran dan grosir otomatis berdasarkan minimal kuantitas, ditambah batas peringatan stok menipis',
      'Pengaturan ongkir pengiriman bertingkat per kilometer dan syarat bebas ongkir',
      'Cetak struk langsung ke printer thermal Bluetooth (ESC/POS) serta ekspor dan bagikan struk PDF',
    ],
  },
  techStack: ['Flutter', 'Dart', 'Riverpod', 'Drift (SQLite)', 'ESC/POS Thermal', 'PDF'],
  images: [],
  repoUrl: 'https://github.com/Mhdvk/Kasir-TB-Makmur',
  featured: true,
};
