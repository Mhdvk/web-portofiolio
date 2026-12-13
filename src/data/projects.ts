import type { Lang } from '../i18n/ui';
import salesFlowBanner from '../assets/projects/salesflow/SalesFlow Banner.png';
import salesFlowWelcome from '../assets/projects/salesflow/Welcome Screen (First App Install).png';
import salesFlowHome from '../assets/projects/salesflow/Home Page.png';
import salesFlowHomeRep from '../assets/projects/salesflow/Home Page Sales Rep.png';
import salesFlowHomeManager from '../assets/projects/salesflow/Home Page Sales Manager - Revenues.png';
import salesFlowHomeFinance from '../assets/projects/salesflow/Home Page FInance.png';
import salesFlowHomeAdmin from '../assets/projects/salesflow/Home Page Admin.png';
import salesFlowAddPo from '../assets/projects/salesflow/Add PO.png';
import salesFlowCreateSo from '../assets/projects/salesflow/Create SO.png';
import salesFlowCreateInvoice from '../assets/projects/salesflow/Create Invoice.png';

export type ProjectCategory = 'ui-ux' | 'web' | 'mobile' | 'backend';

export interface ProjectItem {
  id: string;
  slug: string;
  categories: ProjectCategory[];
  year: string;
  title: string;
  summary: Record<Lang, string>;
  description: Record<Lang, string>;
  problem: Record<Lang, string>;
  solution: Record<Lang, string>;
  role: Record<Lang, string>;
  outcome: Record<Lang, string>;
  features: Record<Lang, string[]>;
  techStack: string[];
  preview?: string;
  images: { src: string; alt: Record<Lang, string> }[];
  demoUrl?: string;
  repoUrl?: string;
  extraLinks?: { label: Record<Lang, string>; href: string }[];
  featured: boolean;
}

export const salesFlowStages: { title: string; desc: Record<Lang, string> }[] = [
  {
    title: 'Quotation',
    desc: {
      en: 'Initial stage: a price quote is created for the customer with items, quantities, discounts, and taxes. No purchase commitment yet.',
      id: 'Tahap awal: penawaran harga dibuat untuk pelanggan, berisi item, jumlah, diskon, dan pajak. Belum ada komitmen pembelian di tahap ini.',
    },
  },
  {
    title: 'Purchase Order',
    desc: {
      en: 'The customer approves the quote and issues a purchase order as a formal commitment to buy.',
      id: 'Pelanggan menyetujui penawaran dan menerbitkan purchase order sebagai komitmen resmi untuk membeli.',
    },
  },
  {
    title: 'Sales Order',
    desc: {
      en: 'The order is confirmed on the seller side based on the PO; stock allocation and delivery are prepared from this document.',
      id: 'Pesanan dikonfirmasi di sisi penjual berdasarkan purchase order; dari dokumen inilah stok dan pengiriman disiapkan.',
    },
  },
  {
    title: 'Invoice',
    desc: {
      en: 'An invoice is issued from the confirmed sales order, complete with taxes and the total amount due.',
      id: 'Tagihan diterbitkan dari sales order yang sudah terkonfirmasi, lengkap dengan pajak dan total yang harus dibayar pelanggan.',
    },
  },
  {
    title: 'Payment',
    desc: {
      en: 'Customer payments are recorded and tracked until settled, updating document statuses automatically.',
      id: 'Pembayaran pelanggan dicatat dan dilacak sampai lunas, dan status dokumen terupdate mengikuti pembayaran yang masuk.',
    },
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'salesflow',
    slug: 'salesflow',
    categories: ['mobile', 'web', 'backend'],
    year: '2026',
    title: 'SalesFlow',
    summary: {
      en: 'Live B2B sales workflow platform (Quotation to Payment) on Cloud Run and Google Play.',
      id: 'Produk B2B alur penjualan end-to-end (Quotation hingga Payment) yang live di Cloud Run dan Google Play.',
    },
    description: {
      en: 'An end-to-end B2B sales product running ASP.NET Core + PostgreSQL on Google Cloud Run with a Flutter mobile app published on Google Play and a companion web app.',
      id: 'Produk B2B untuk alur penjualan end-to-end yang sudah live. Backend ASP.NET Core + PostgreSQL berjalan di Cloud Run dan aplikasi Flutter-nya terbit di Google Play.',
    },
    problem: {
      en: 'B2B sales teams often track quotes, purchase orders, invoices, and partial payments across disconnected spreadsheets, causing status mismatches.',
      id: 'Tim penjualan B2B sering melacak penawaran, PO, faktur, dan pembayaran di spreadsheet terpisah sehingga status dokumen tidak sinkron.',
    },
    solution: {
      en: 'Designed a unified 5-stage document pipeline (Quotation -> Purchase Order -> Sales Order -> Invoice -> Payment) backed by a strongly typed ASP.NET Core API and PostgreSQL.',
      id: 'Merancang alur 5 dokumen terpadu (Quotation -> Purchase Order -> Sales Order -> Invoice -> Payment) dengan API ASP.NET Core dan PostgreSQL.',
    },
    role: {
      en: 'Product Owner: defined the B2B sales workflow and aligned backend API contracts with mobile and web releases.',
      id: 'Product Owner: merumuskan alur penjualan B2B dan menyelaraskan kontrak API dengan rilis mobile dan web.',
    },
    outcome: {
      en: 'Production deployment live on Cloud Run, web app at app.salesflow.web.id, and Android app published on Google Play.',
      id: 'Berjalan live di Cloud Run, web app di app.salesflow.web.id, dan aplikasi Android terbit di Google Play.',
    },
    features: {
      en: [
        'Full document flow: Quotation -> Purchase Order -> Sales Order -> Invoice -> Payment',
        'Customer management, product catalog, and stock tracking',
        'Per-document tax and discount calculations',
        'Payment tracking with status badges, search, filter, and sorting',
        'JWT authentication + server sessions and Cloudinary file uploads',
      ],
      id: [
        'Alur dokumen lengkap: quotation -> purchase order -> sales order -> invoice -> payment',
        'Manajemen pelanggan serta katalog produk & stok',
        'Penanganan pajak dan diskon di setiap dokumen',
        'Pelacakan pembayaran dan badge status di setiap dokumen',
        'Pencarian, filter, dan pengurutan data',
        'Autentikasi JWT + sesi server; unggahan berkas lewat Cloudinary',
      ],
    },
    techStack: ['Flutter', 'Melos', 'ASP.NET Core', 'PostgreSQL', 'Cloud Run', 'JWT', 'Cloudinary'],
    preview: salesFlowBanner.src,
    images: [
      {
        src: salesFlowWelcome.src,
        alt: { en: 'SalesFlow Welcome Screen', id: 'Layar Selamat Datang SalesFlow' },
      },
      {
        src: salesFlowHome.src,
        alt: { en: 'SalesFlow Home Page', id: 'Halaman Utama SalesFlow' },
      },
      {
        src: salesFlowHomeRep.src,
        alt: { en: 'SalesFlow Home — Sales Rep', id: 'Beranda SalesFlow — Sales Rep' },
      },
      {
        src: salesFlowHomeManager.src,
        alt: { en: 'SalesFlow Home — Sales Manager Revenues', id: 'Beranda SalesFlow — Sales Manager' },
      },
      {
        src: salesFlowHomeFinance.src,
        alt: { en: 'SalesFlow Home — Finance', id: 'Beranda SalesFlow — Finance' },
      },
      {
        src: salesFlowHomeAdmin.src,
        alt: { en: 'SalesFlow Home — Admin', id: 'Beranda SalesFlow — Admin' },
      },
      {
        src: salesFlowAddPo.src,
        alt: { en: 'SalesFlow — Add Purchase Order', id: 'SalesFlow — Tambah Purchase Order' },
      },
      {
        src: salesFlowCreateSo.src,
        alt: { en: 'SalesFlow — Create Sales Order', id: 'SalesFlow — Buat Sales Order' },
      },
      {
        src: salesFlowCreateInvoice.src,
        alt: { en: 'SalesFlow — Create Invoice', id: 'SalesFlow — Buat Invoice' },
      },
    ],
    demoUrl: 'https://app.salesflow.web.id',
    extraLinks: [
      { label: { en: 'Landing page', id: 'Landing page' }, href: 'https://salesflow.web.id' },
      { label: { en: 'Google Play', id: 'Google Play' }, href: 'https://play.google.com/store/apps/details?id=com.b1.salesflow' },
    ],
    featured: true,
  },
  {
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
  },
  {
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
    featured: true,
  },
  {
    id: 'room',
    slug: 'room-borrowing',
    categories: ['web', 'backend'],
    year: '2026',
    title: 'Room Borrowing Management System',
    summary: {
      en: 'Campus room booking system with React TypeScript frontend and ASP.NET Core Web API.',
      id: 'Sistem peminjaman ruangan kampus dengan frontend React TypeScript dan backend ASP.NET Core Web API.',
    },
    description: {
      en: 'A campus room borrowing system featuring room listings, booking requests, searchable/filterable history, and an admin approval workflow.',
      id: 'Sistem peminjaman ruangan kampus dengan frontend React TypeScript dan backend ASP.NET Core Web API.',
    },
    problem: {
      en: 'Manual room booking requests make schedule conflicts and approval tracking slow for campus admins and students.',
      id: 'Pengajuan peminjaman ruangan secara manual menyulitkan pelacakan jadwal dan status persetujuan.',
    },
    solution: {
      en: 'Built a full-stack CRUD system with React TypeScript and ASP.NET Core + EF Core (SQLite) supporting Pending -> Approved / Rejected transitions.',
      id: 'Membangun sistem full-stack React TypeScript dan ASP.NET Core + EF Core (SQLite) dengan alur persetujuan Pending -> Approved / Rejected.',
    },
    role: {
      en: 'Full-Stack Developer: implemented both the React frontend and ASP.NET Core Web API.',
      id: 'Full-Stack Developer: mengerjakan frontend dan API backend-nya.',
    },
    outcome: {
      en: 'Clean separation of frontend and backend repositories with searchable booking history and status transitions.',
      id: 'Pemisahan repository frontend dan backend yang rapi dengan riwayat peminjaman terfilter dan alur status.',
    },
    features: {
      en: [
        'Room directory and booking request form',
        'Booking history with search, filter, and sorting',
        'Detail & edit pages with Pending -> Approved / Rejected workflow',
      ],
      id: [
        'Daftar ruangan dan formulir peminjaman',
        'Riwayat peminjaman dengan pencarian, filter, dan pengurutan',
        'Halaman detail & edit peminjaman dengan alur Pending -> Approved / Rejected',
      ],
    },
    techStack: ['React', 'TypeScript', 'ASP.NET Core', 'EF Core', 'SQLite'],
    images: [],
    repoUrl: 'https://github.com/Mhdvk/2026-manajemenruangan-backend',
    extraLinks: [
      { label: { en: 'Frontend repo', id: 'Repo Frontend' }, href: 'https://github.com/Mhdvk/2026-manajemenruangan-frontend' },
    ],
    featured: false,
  },
  {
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
  },
];
