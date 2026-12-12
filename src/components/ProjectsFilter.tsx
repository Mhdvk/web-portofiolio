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
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [query, setQuery] = useState('');

  const categories: { key: 'all' | ProjectCategory; label: string }[] = [
    { key: 'all', label: t('proj.filter.all') },
    { key: 'ui-ux', label: t('proj.filter.uiux') },
    { key: 'web', label: t('proj.filter.web') },
    { key: 'mobile', label: t('proj.filter.mobile') },
    { key: 'backend', label: t('proj.filter.backend') },
  ];

  const allTags = Array.from(new Set(projects.flatMap((p) => p.techStack))).sort();

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]));
  };

  const q = query.trim().toLowerCase();
  const visible = projects.filter((p) => {
    const catOk = cat === 'all' || p.categories.includes(cat);
    const tagsOk = selectedTags.every((tg) => p.techStack.includes(tg));
    const searchOk =
      !q ||
      `${p.title} ${p.summary[lang]} ${p.techStack.join(' ')}`.toLowerCase().includes(q);
    return catOk && tagsOk && searchOk;
  });

  return (
    <>
      <div className="mb-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
            {categories.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCat(c.key)}
                aria-pressed={cat === c.key}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors aria-[pressed=true]:border-[var(--accent)] aria-[pressed=true]:bg-[var(--accent-soft)] aria-[pressed=true]:text-[var(--accent)]"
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
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none sm:w-64"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Tag filter">
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              aria-pressed={selectedTags.includes(tag)}
              className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1 font-mono text-[11px] text-[var(--muted)] transition-colors aria-[pressed=true]:border-[var(--accent)] aria-[pressed=true]:bg-[var(--accent-soft)] aria-[pressed=true]:text-[var(--accent)]"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="mb-3 text-sm text-[var(--muted)]">{t('proj.empty')}</p>
          <button
            type="button"
            onClick={() => {
              setCat('all');
              setSelectedTags([]);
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
            <ProjectCard key={project.id} project={project} lang={lang} />
          ))}
        </div>
      )}
    </>
  );
}
