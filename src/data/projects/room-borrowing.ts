import type { ProjectItem } from './types';

export const roomBorrowing: ProjectItem = {
  id: 'room',
  slug: 'room-borrowing',
  categories: ['web', 'backend'],
  year: '2026',
  title: 'Room Borrowing Management System',
  summary: {
    en: 'Full-stack web app for room booking with role-based admin approvals, backend time-overlap validation, and automatic re-approval on schedule edits.',
    id: 'Aplikasi web full-stack peminjaman ruangan dengan persetujuan berbasis peran (RBAC), validasi bentrok jadwal di backend, serta reset status otomatis saat jadwal diubah.',
  },
  description: {
    en: 'Campus room booking system built with React + TypeScript (Vite) and a layered ASP.NET Core Web API on SQLite (EF Core), enforcing server-side conflict checks and approval state transitions.',
    id: 'Sistem peminjaman ruangan kampus berbasis React + TypeScript (Vite) dan ASP.NET Core Web API berlapis di atas SQLite (EF Core), lengkap dengan validasi bentrok jadwal di server dan alur persetujuan admin.',
  },
  problem: {
    en: 'Manual room booking requests frequently cause double-booked schedules, unreviewed last-minute edits, and slow approval tracking between borrowers and admins.',
    id: 'Pengajuan peminjaman ruangan secara manual sering memicu jadwal bentrok, perubahan mendadak tanpa tinjauan ulang, dan pelacakan persetujuan yang lambat antara peminjam dan admin.',
  },
  solution: {
    en: 'Built a React + TypeScript (Vite) frontend paired with a layered ASP.NET Core Web API (Controller → DTO → Model → DbContext on SQLite via EF Core). Enforced booking integrity server-side with start < end checks, room schedule conflict/overlap validation, read-only seeded room metadata (location and capacity), and role-based workflows separating borrowers from admin approve/reject queues.',
    id: 'Membangun frontend React + TypeScript (Vite) dengan ASP.NET Core Web API berlapis (Controller → DTO → Model → DbContext di SQLite via EF Core). Integritas peminjaman dijaga di sisi server melalui validasi start < end, deteksi bentrok jadwal ruangan, data ruangan ter-seed read-only (lokasi dan kapasitas), serta alur berbasis peran antara peminjam dan antrean persetujuan admin.',
  },
  role: {
    en: 'Full-Stack Developer: Implemented full-stack CRUD booking flows, borrower/room search, date-range filtering, and multi-column sorting (start time, borrower, room, status).',
    id: 'Full-Stack Developer: Mengimplementasikan alur CRUD peminjaman full-stack, pencarian peminjam/ruangan, filter rentang tanggal, serta pengurutan multi-kolom (waktu mulai, peminjam, ruangan, status).',
  },
  outcome: {
    en: 'Prevented silent schedule tampering by enforcing a state rule: any edit to a booking’s room or time slot automatically resets its status back to Pending for fresh admin review.',
    id: 'Mencegah perubahan jadwal tanpa persetujuan ulang dengan aturan state: setiap perubahan ruangan atau slot waktu pada peminjaman otomatis mereset statusnya kembali ke Pending untuk ditinjau ulang oleh admin.',
  },
  features: {
    en: [
      'Role-based separation between borrower requests and admin approve/reject queues',
      'Server-side start < end validation and room schedule overlap detection',
      'Automatic reset to Pending when a booking’s room or time slot is edited',
      'Search, date-range filter, and multi-column sorting across booking history',
    ],
    id: [
      'Pemisahan alur berbasis peran antara pengajuan peminjam dan antrean persetujuan admin',
      'Validasi start < end dan deteksi bentrok jadwal ruangan di sisi server',
      'Reset status otomatis ke Pending saat ruangan atau waktu peminjaman diubah',
      'Pencarian, filter rentang tanggal, dan pengurutan multi-kolom pada riwayat peminjaman',
    ],
  },
  techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Axios', 'ASP.NET Core', 'EF Core', 'SQLite', 'OpenAPI / Swagger'],
  images: [],
  repoUrl: 'https://github.com/Mhdvk/2026-manajemenruangan-backend',
  extraLinks: [
    { label: { en: 'Frontend repo', id: 'Repo Frontend' }, href: 'https://github.com/Mhdvk/2026-manajemenruangan-frontend' },
  ],
  featured: false,
};
