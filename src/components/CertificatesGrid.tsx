'use client';

import { useState } from 'react';
import Lightbox from '@/components/Lightbox';
import type { CertificateCategory, CertificateItem } from '@/data/certificates';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export default function CertificatesGrid({
  items,
  lang,
}: {
  items: CertificateItem[];
  lang: Lang;
}) {
  const t = useTranslations(lang);
  const [filter, setFilter] = useState<'all' | CertificateCategory>('all');
  const [preview, setPreview] = useState<{ src: string; alt: string } | null>(null);

  const categories: { key: 'all' | CertificateCategory; label: string }[] = [
    { key: 'all', label: t('cert.filter.all') },
    { key: 'competition', label: t('cert.filter.competition') },
    { key: 'course', label: t('cert.filter.course') },
    { key: 'webinar', label: t('cert.filter.webinar') },
    { key: 'committee', label: t('cert.filter.committee') },
  ];

  const visible = filter === 'all' ? items : items.filter((c) => c.category === filter);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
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
          {t('cert.empty')}
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((cert) => {
            const altText = cert.alt?.[lang] ?? cert.title[lang];
            return (
              <article key={cert.id} className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div>
                  {cert.image ? (
                    <button
                      type="button"
                      onClick={() => setPreview({ src: cert.image!, alt: altText })}
                      className="mb-4 block w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-2)]"
                    >
                      <img
                        src={cert.image}
                        alt={altText}
                        loading="lazy"
                        className="h-40 w-full object-cover transition-transform duration-200 hover:scale-105"
                      />
                    </button>
                  ) : (
                    <div className="mb-4 flex h-28 items-center justify-center rounded-lg border border-dashed border-[var(--border)] bg-[var(--surface-2)]/60 font-mono text-xs text-[var(--muted)]">
                      {t('cert.noImage')}
                    </div>
                  )}

                  <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="rounded border border-[var(--accent-soft-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] uppercase text-[var(--accent-soft-fg)]">
                      {t(`cert.filter.${cert.category}` as const)}
                    </span>
                    <span className="text-[var(--muted)]">{cert.date}</span>
                  </div>

                  <h2 className="mb-1 text-base font-bold text-[var(--text)]">{cert.title[lang]}</h2>
                  <p className="mb-2 text-xs text-[var(--muted)]">{cert.issuer}</p>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs">
                  {cert.result && (
                    <span className="font-mono font-medium text-[var(--accent)]">{cert.result[lang]}</span>
                  )}
                  <div className="flex gap-3">
                    {cert.image && (
                      <button
                        type="button"
                        onClick={() => setPreview({ src: cert.image!, alt: altText })}
                        className="font-medium text-[var(--text)] hover:text-[var(--accent)]"
                      >
                        {t('cert.preview')}
                      </button>
                    )}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--muted)] hover:text-[var(--accent)]"
                      >
                        {t('cert.credential')} ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Lightbox src={preview?.src ?? null} alt={preview?.alt ?? ''} lang={lang} onClose={() => setPreview(null)} />
    </>
  );
}
