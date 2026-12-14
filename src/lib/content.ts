import certificatesData from '@/data/certificates.json';
import experiencesData from '@/data/experiences.json';
import type { Lang } from '@/i18n/ui';
import type {
  CertificateCategory,
  CertificateItem,
  ExperienceCategory,
  ExperienceItem,
} from '@/types/portfolio';

export interface LocalizedExperience {
  id: string;
  featured: boolean;
  category: ExperienceCategory;
  period: string;
  role: string;
  organization: string;
  location?: string;
  description?: string;
  highlights: string[];
  tags: string[];
  projectSlug?: string;
  photos: { src: string; caption: string }[];
  proofUrl?: string;
}

export interface LocalizedCertificate {
  id: string;
  featured: boolean;
  year: string;
  category: CertificateCategory;
  title: string;
  issuer: string;
  result?: string;
  proofFile?: string;
  verifyUrl?: string;
}

const rawExperiences = experiencesData as ExperienceItem[];
const rawCertificates = certificatesData as CertificateItem[];

function resolveExperience(item: ExperienceItem, locale: Lang): LocalizedExperience {
  return {
    id: item.id,
    featured: item.featured,
    category: item.category,
    period: item.period[locale],
    role: item.role[locale],
    organization: item.organization,
    location: item.location,
    description: item.description?.[locale],
    highlights: item.highlights[locale],
    tags: item.tags ?? [],
    projectSlug: item.projectSlug,
    photos: (item.photos ?? []).map((p) => ({ src: p.src, caption: p.caption[locale] })),
    proofUrl: item.proofUrl,
  };
}

function resolveCertificate(item: CertificateItem, locale: Lang): LocalizedCertificate {
  return {
    id: item.id,
    featured: item.featured,
    year: item.year,
    category: item.category,
    title: item.title[locale],
    issuer: item.issuer,
    result: item.result?.[locale],
    proofFile: item.proofFile,
    verifyUrl: item.verifyUrl,
  };
}

export function getAllExperiences(locale: Lang): LocalizedExperience[] {
  return rawExperiences.map((item) => resolveExperience(item, locale));
}

export function getFeaturedExperiences(locale: Lang): LocalizedExperience[] {
  return rawExperiences
    .filter((item) => item.featured)
    .map((item) => resolveExperience(item, locale));
}

export function getAllCertificates(locale: Lang): LocalizedCertificate[] {
  return [...rawCertificates]
    .sort((a, b) => Number(b.year) - Number(a.year))
    .map((item) => resolveCertificate(item, locale));
}

export function getFeaturedCertificates(locale: Lang): LocalizedCertificate[] {
  return [...rawCertificates]
    .filter((item) => item.featured)
    .sort((a, b) => Number(b.year) - Number(a.year))
    .map((item) => resolveCertificate(item, locale));
}
