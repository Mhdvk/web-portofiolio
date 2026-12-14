'use client';

import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import type { ProjectCategory, ProjectItem } from '@/data/projects';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export default function ProjectsFilter({
  projects,
  lang,
}: {
  projects: ProjectItem[];
  lang: Lang;
}) {
  const t = useTranslations(lang);
  const [cat, setCat] = useState<'all' | ProjectCategory>('all');
  const [query, setQuery] = useState('');

  const allCategories: { key: 'all' | ProjectCategory; label: string }[] = [
    { key: 'all', label: t('proj.filter.all') },
    { key: 'ui-ux', label: t('proj.filter.uiux') },
    { key: 'web', label: t('proj.filter.web') },
    { key: 'mobile', label: t('proj.filter.mobile') },
    { key: 'backend', label: t('proj.filter.backend') },
  ];
  const categories = allCategories.filter(
    (c) => c.key === 'all' || projects.some((p) => p.categories.includes(c.key as ProjectCategory))
  );

  const q = query.trim().toLowerCase();
  const visible = projects.filter((p) => {
    const catOk = cat === 'all' || p.categories.includes(cat);
    const searchOk =
      !q ||
      `${p.title} ${p.summary[lang]} ${p.techStack.join(' ')}`.toLowerCase().includes(q);
    return catOk && searchOk;
  });

  const handleTagClick = (tag: string) => {
    setQuery((prev) => (prev.trim().toLowerCase() === tag.toLowerCase() ? '' : tag));
  };

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
          {categories.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCat(c.key)}
              aria-pressed={cat === c.key}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors aria-[pressed=true]:border-[var(--accent-soft-border)] aria-[pressed=true]:bg-[var(--accent-soft)] aria-[pressed=true]:text-[var(--accent-soft-fg)]"
            >
              {c.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('proj.search')}
          aria-label={t('proj.search')}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent-soft-border)] focus:outline-none sm:w-64"
        />
      </div>

      {visible.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="mb-3 text-sm text-[var(--muted)]">{t('proj.empty')}</p>
          <button
            type="button"
            onClick={() => {
              setCat('all');
              setQuery('');
            }}
            className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--accent)]"
          >
            {t('proj.reset')}
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              activeTag={query.trim()}
              onTagClick={handleTagClick}
            />
          ))}
        </div>
      )}
    </>
  );
}
