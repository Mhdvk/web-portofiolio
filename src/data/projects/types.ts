import type { Lang } from '../../i18n/ui';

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
