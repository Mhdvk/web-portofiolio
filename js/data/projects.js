export const PROJECTS = {
  salesflow: {
    meta: 'MOBILE · B2B · 2026 · LIVE DI CLOUD RUN',
    title: 'SalesFlow',
    desc: 'Produk B2B untuk alur penjualan end-to-end yang sudah live. Backend ASP.NET Core + PostgreSQL berjalan di Cloud Run dan aplikasi Flutter-nya terbit di Google Play.',
    role: 'Product Owner: merumuskan alur penjualan B2B dan menyelaraskan kontrak API dengan rilis mobile.',
    features: [
      'Alur dokumen lengkap: quotation -> purchase order -> sales order -> invoice -> payment',
      'Manajemen pelanggan serta katalog produk & stok',
      'Penanganan pajak dan diskon di setiap dokumen',
      'Pelacakan pembayaran dan badge status di setiap dokumen',
      'Pencarian, filter, dan pengurutan data',
      'Autentikasi JWT + sesi server; unggahan berkas lewat Cloudinary'
    ],
    stack: ['Flutter', 'Melos monorepo', 'ASP.NET Core', 'PostgreSQL', 'Cloud Run', 'JWT + server session', 'Cloudinary'],
    links: [
      { label: 'Landing page', href: 'https://salesflow.web.id' },
      { label: 'Web app', href: 'https://app.salesflow.web.id' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.b1.salesflow' }
    ]
  },
  postoko: {
    meta: 'MOBILE · OFFLINE-FIRST POS · 2026',
    title: 'Kasir TB Makmur (POS Toko)',
    desc: 'Aplikasi Point of Sale offline-first berbasis Flutter untuk operasional toko bangunan TB Makmur. Menangani transaksi kasir, stok desimal, harga grosir otomatis, ongkir bertingkat, serta cetak struk thermal dan PDF.',
    role: 'Flutter Developer: merancang skema SQLite (Drift), state management Riverpod, alur kasir, dan integrasi printer thermal ESC/POS.',
    features: [
      'Offline-first dengan database lokal SQLite (Drift) untuk katalog, stok fisik desimal, dan riwayat transaksi',
      'Harga eceran dan grosir otomatis berdasarkan minimal kuantitas, ditambah batas peringatan stok menipis',
      'Pengaturan ongkir pengiriman bertingkat per kilometer (pickup / delivery) dan syarat bebas ongkir',
      'Cetak struk langsung ke printer thermal Bluetooth (ESC/POS) serta ekspor dan bagikan struk PDF',
      'Riwayat penjualan dengan snapshot item transaksi dan manajemen inventaris bahan bangunan'
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'Drift (SQLite)', 'ESC/POS Thermal', 'PDF & Share'],
    links: [
      { label: 'Lihat repository', href: 'https://github.com/Mhdvk/Kasir-TB-Makmur' }
    ]
  },
  carbon: {
    meta: 'WEB · DATA · 2026',
    title: 'Carbon Tracker App',
    desc: 'Aplikasi web untuk memantau deforestasi Indonesia: peta interaktif dan visualisasi data perubahan tutupan hutan yang bisa dijelajahi per wilayah.',
    role: 'Full Stack Developer: membangun antarmuka web sekaligus sisi data aplikasinya.',
    features: [
      'Peta interaktif perubahan tutupan hutan (Leaflet)',
      'Visualisasi data yang bisa dijelajahi per wilayah (Recharts)',
      'Data tersimpan dan dikelola di PostgreSQL',
      'Dashboard analitik dengan Metabase'
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Leaflet', 'Recharts', 'Metabase'],
    links: [
      { label: 'Lihat repository', href: 'https://github.com/Mhdvk/carbon-tracker-app' }
    ]
  },
  room: {
    meta: 'WEB · CRUD · 2026',
    title: 'Room Borrowing Management System',
    desc: 'Sistem peminjaman ruangan kampus dengan frontend React TypeScript dan backend ASP.NET Core Web API.',
    role: 'Full-Stack Developer: mengerjakan frontend dan API backend-nya.',
    features: [
      'Daftar ruangan dan formulir peminjaman',
      'Riwayat peminjaman dengan pencarian, filter, dan pengurutan',
      'Halaman detail & edit peminjaman',
      'Alur persetujuan Pending -> Approved / Rejected'
    ],
    stack: ['React', 'TypeScript', 'ASP.NET Core Web API', 'EF Core', 'SQLite'],
    links: [
      { label: 'Backend', href: 'https://github.com/Mhdvk/2026-manajemenruangan-backend' },
      { label: 'Frontend', href: 'https://github.com/Mhdvk/2026-manajemenruangan-frontend' }
    ]
  },
  tbcheck: {
    meta: 'MOBILE + BACKEND · FINAL PROJECT · 2026',
    title: 'TBCheck-AI',
    desc: 'Proyek akhir (final project) skrining tuberkulosis: alur skrining di aplikasi mobile, logika evaluasi risiko di backend, saran berbasis AI, dan rujukan ke klinik.',
    role: 'Product Owner: mengarahkan cakupan produk mobile + backend proyek akhir ini.',
    features: [
      'Alur skrining tuberkulosis di aplikasi mobile',
      'Evaluasi risiko berjalan di backend',
      'Saran berbasis AI setelah hasil skrining',
      'Rujukan ke klinik untuk tindak lanjut'
    ],
    stack: ['Mobile screening', 'Backend risk evaluation', 'AI advice', 'Clinic referral'],
    links: [
      { label: 'Lihat repository', href: 'https://github.com/Mhdvk/TBCheck-AI' }
    ]
  }
};
