'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { ExperienceCategory, ExperienceItem } from '@/data/experience';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export default function ExperienceFilter({
  items,
  lang,
}: {
  items: ExperienceItem[];
  lang: Lang;
}) {
  const t = useTranslations(lang);
  const [filter, setFilter] = useState<'all' | ExperienceCategory>('all');

  const allCategories: { key: 'all' | ExperienceCategory; label: string }[] = [
    { key: 'all', label: t('exp.filter.all') },
    { key: 'work', label: t('exp.filter.work') },
    { key: 'freelance', label: t('exp.filter.freelance') },
    { key: 'organization', label: t('exp.filter.organization') },
    { key: 'certification', label: t('exp.filter.certification') },
  ];
  const categories = allCategories.filter(
    (c) => c.key === 'all' || items.some((item) => item.category === c.key)
  );

  const visible = filter === 'all' ? items : items.filter((item) => item.category === filter);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter experience">
        {categories.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => setFilter(cat.key)}
            aria-pressed={filter === cat.key}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors aria-[pressed=true]:border-[var(--accent-soft-border)] aria-[pressed=true]:bg-[var(--accent-soft)] aria-[pressed=true]:text-[var(--accent-soft-fg)]"
          >
            {cat.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--muted)]">
          {t('exp.empty')}
        </p>
      ) : (
        <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {visible.map((item) => (
            <article key={item.id} className="grid gap-3 py-7 md:grid-cols-[180px_1fr] md:gap-8">
              <div className="flex flex-row items-baseline justify-between gap-2 md:flex-col md:justify-start">
                <span className="font-mono text-xs text-[var(--muted)]">
                  {item.startDate} — {item.endDate === 'Present' && lang === 'id' ? 'Sekarang' : item.endDate}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {t(`exp.filter.${item.category}` as const)}
                </span>
              </div>

              <div>
                <h2 className="text-lg font-bold text-[var(--text)]">{item.title[lang]}</h2>
                <p className="mb-3 text-sm font-medium text-[var(--muted)]">{item.organization}</p>
                <p className="mb-3 text-sm leading-relaxed text-[var(--muted)]">{item.description[lang]}</p>

                <ul className="mb-4 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
                  {item.highlights[lang].map((hl, i) => (
                    <li key={i}>{hl}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs text-[var(--muted)]">
                    {item.tags.join(' · ')}
                  </p>

                  {item.projectSlug && (
                    <Link
                      href={`/${lang}/projects/${item.projectSlug}`}
                      className="font-mono text-xs font-medium text-[var(--text)] underline-offset-4 hover:underline"
                    >
                      {t('exp.relatedProject')} →
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
