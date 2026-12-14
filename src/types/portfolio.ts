import type { Lang } from '@/i18n/ui';

export type ExperienceCategory = 'engineering' | 'teaching' | 'community' | 'committee';

export interface ExperienceItem {
  id: string;
  featured: boolean;
  category: ExperienceCategory;
  period: Record<Lang, string>;
  role: Record<Lang, string>;
  organization: string;
  location?: string;
  description?: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  tags?: string[];
  projectSlug?: string;
  photos?: { src: string; caption: Record<Lang, string> }[];
  proofUrl?: string;
}

export type CertificateCategory =
  | 'language'
  | 'competition'
  | 'course'
  | 'committee'
  | 'volunteering';

export interface CertificateItem {
  id: string;
  featured: boolean;
  year: string;
  category: CertificateCategory;
  title: Record<Lang, string>;
  issuer: string;
  result?: Record<Lang, string>;
  proofFile?: string;
  verifyUrl?: string;
}
