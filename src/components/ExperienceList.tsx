'use client';

import Link from 'next/link';
import { useState } from 'react';
import Lightbox from '@/components/Lightbox';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';
import type { LocalizedExperience } from '@/lib/content';
import type { ExperienceCategory } from '@/types/portfolio';

export default function ExperienceList({
  items,
  lang,
  showFilters = true,
}: {
  items: LocalizedExperience[];
  lang: Lang;
  showFilters?: boolean;
}) {
  const t = useTranslations(lang);
  const [filter, setFilter] = useState<'all' | ExperienceCategory>('all');
  const [gallery, setGallery] = useState<{
    title: string;
    photos: { src: string; caption: string }[];
    idx: number;
  } | null>(null);

  const allCategories: { key: 'all' | ExperienceCategory; label: string }[] = [
    { key: 'all', label: t('exp.filter.all') },
    { key: 'engineering', label: t('exp.filter.engineering') },
    { key: 'teaching', label: t('exp.filter.teaching') },
    { key: 'community', label: t('exp.filter.community') },
    { key: 'committee', label: t('exp.filter.committee') },
  ];
  const categories = allCategories.filter(
    (c) => c.key === 'all' || items.some((item) => item.category === c.key)
  );

  const hasFilters = showFilters && categories.length > 2;
  const visible = !hasFilters || filter === 'all' ? items : items.filter((item) => item.category === filter);

  const activePhoto = gallery ? gallery.photos[gallery.idx] : null;
  const hasMultiple = (gallery?.photos.length ?? 0) > 1;

  return (
    <>
      {hasFilters && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter experience">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setFilter(cat.key)}
              aria-pressed={filter === cat.key}
              className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors aria-[pressed=true]:border-[var(--accent-soft-border)] aria-[pressed=true]:bg-[var(--accent-soft)] aria-[pressed=true]:text-[var(--accent-soft-fg)]"
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--muted)]">
          {t('exp.empty')}
        </p>
      ) : (
        <div className="group/list divide-y divide-zinc-900 border-t border-zinc-900">
          {visible.map((item) => (
            <article
              key={item.id}
              className="grid gap-2 py-6 transition-opacity duration-200 sm:grid-cols-[140px_1fr] sm:gap-6 md:group-hover/list:opacity-50 md:hover:!opacity-100"
            >
              <div>
                <div className="font-mono text-xs text-zinc-400">{item.period}</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {t(`exp.filter.${item.category}` as const)}
                </div>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#FAFAFA]">{item.role}</h3>
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
                  <span>
                    {item.organization}
                    {item.location ? ` · ${item.location}` : ''}
                  </span>
                  {item.photos.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setGallery({ title: `${item.role} · ${item.organization}`, photos: item.photos, idx: 0 })
                      }
                      className="group/ext inline-flex cursor-pointer items-center gap-0.5 font-mono text-xs text-[#FAFAFA] underline-offset-4 hover:underline"
                    >
                      <span>{lang === 'en' ? `Photos (${item.photos.length})` : `Foto (${item.photos.length})`}</span>
                      <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5">↗</span>
                    </button>
                  )}
                  {item.proofUrl && (
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/ext inline-flex items-center gap-0.5 font-mono text-xs text-[#FAFAFA] underline-offset-4 hover:underline"
                    >
                      <span>{lang === 'en' ? 'Certificate' : 'Sertifikat'}</span>
                      <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5">↗</span>
                    </a>
                  )}
                </div>

                {item.description && (
                  <p className="mb-3 text-sm leading-relaxed text-zinc-300">{item.description}</p>
                )}

                <ul className="mb-3 list-disc space-y-1 pl-4 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {item.highlights.map((hl, i) => (
                    <li key={i}>{hl}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[11px] text-zinc-500">{item.tags.join(' · ')}</p>
                  {item.projectSlug && (
                    <Link
                      href={`/${lang}/projects/${item.projectSlug}`}
                      className="group/link inline-flex items-center gap-1 font-mono text-xs text-[#FAFAFA] underline-offset-4 hover:underline"
                    >
                      <span>{t('exp.relatedProject')}</span>
                      <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5">→</span>
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Lightbox
        open={Boolean(gallery)}
        src={activePhoto?.src ?? null}
        alt={activePhoto?.caption ?? ''}
        title={gallery?.title}
        meta={activePhoto?.caption}
        lang={lang}
        onClose={() => setGallery(null)}
        onPrev={
          hasMultiple
            ? () => setGallery((g) => (g ? { ...g, idx: (g.idx - 1 + g.photos.length) % g.photos.length } : null))
            : undefined
        }
        onNext={
          hasMultiple
            ? () => setGallery((g) => (g ? { ...g, idx: (g.idx + 1) % g.photos.length } : null))
            : undefined
        }
      />
    </>
  );
}
