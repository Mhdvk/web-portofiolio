import type { Lang } from '../../i18n/ui';
import type { ProjectItem } from './types';
import salesFlowBanner from '../../assets/projects/salesflow/SalesFlow Banner.png';
import salesFlowWelcome from '../../assets/projects/salesflow/Welcome Screen (First App Install).png';
import salesFlowHome from '../../assets/projects/salesflow/Home Page.png';
import salesFlowHomeRep from '../../assets/projects/salesflow/Home Page Sales Rep.png';
import salesFlowHomeManager from '../../assets/projects/salesflow/Home Page Sales Manager - Revenues.png';
import salesFlowHomeFinance from '../../assets/projects/salesflow/Home Page FInance.png';
import salesFlowHomeAdmin from '../../assets/projects/salesflow/Home Page Admin.png';
import salesFlowAddPo from '../../assets/projects/salesflow/Add PO.png';
import salesFlowCreateSo from '../../assets/projects/salesflow/Create SO.png';
import salesFlowCreateInvoice from '../../assets/projects/salesflow/Create Invoice.png';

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

export const salesflow: ProjectItem = {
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
    en: 'Designed a unified 5-stage document pipeline (Quotation → Purchase Order → Sales Order → Invoice → Payment) backed by a strongly typed ASP.NET Core API and PostgreSQL.',
    id: 'Merancang alur 5 dokumen terpadu (Quotation → Purchase Order → Sales Order → Invoice → Payment) dengan API ASP.NET Core dan PostgreSQL.',
  },
  role: {
    en: 'Product Owner, Mobile Dev & QA:\nProduct: Designed the 5-stage document workflow (Quotation → Purchase Order → Sales Order → Invoice → Payment) and role boundaries.\nMobile Dev: Built Flutter modules for multi-role dashboards (Sales Rep, Manager, Finance, Admin) integrated with the backend API.\nQA / Testing: Executed functional, approval-flow regression, and API contract verification prior to Google Play and web releases.',
    id: 'Product Owner, Mobile Dev & QA:\nProduct: Merancang alur 5 dokumen (Quotation → Purchase Order → Sales Order → Invoice → Payment) dan batasan peran.\nMobile Dev: Membangun modul Flutter untuk dashboard multi-peran (Sales Rep, Manager, Finance, Admin) yang terintegrasi dengan API backend.\nQA / Testing: Menjalankan pengujian fungsional, regresi alur persetujuan, dan verifikasi kontrak API sebelum rilis Google Play dan web.',
  },
  outcome: {
    en: 'Production deployment live on Cloud Run, web app at app.salesflow.web.id, and Android app published on Google Play.',
    id: 'Berjalan live di Cloud Run, web app di app.salesflow.web.id, dan aplikasi Android terbit di Google Play.',
  },
  features: {
    en: [
      'Full document flow: Quotation → Purchase Order → Sales Order → Invoice → Payment',
      'Customer management, product catalog, and stock tracking',
      'Per-document tax and discount calculations',
      'Payment tracking and status badges across documents',
      'Search, filter, and sorting',
      'JWT authentication + server sessions and Cloudinary file uploads',
    ],
    id: [
      'Alur dokumen lengkap: quotation → purchase order → sales order → invoice → payment',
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
};
