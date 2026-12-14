import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';

const BASE_URL = 'https://porto-mhdvk.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const langs = ['en', 'id'] as const;
  const staticEntries = langs.map((lang) => ({
    url: `${BASE_URL}/${lang}`,
    lastModified: new Date(),
  }));

  const projectEntries = langs.flatMap((lang) =>
    projects.map((p) => ({
      url: `${BASE_URL}/${lang}/projects/${p.slug}`,
      lastModified: new Date(),
    }))
  );

  return [...staticEntries, ...projectEntries];
}
