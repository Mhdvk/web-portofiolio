import type { ProjectItem } from './types';

export const roomBorrowing: ProjectItem = {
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
};
