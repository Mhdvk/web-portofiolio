'use client';

import { useState } from 'react';
import Lightbox from '@/components/Lightbox';
import type { CertificateCategory, CertificateItem } from '@/data/certificates';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export default function CertificatesGrid({
  items,
  lang,
  showFilters = true,
}: {
  items: CertificateItem[];
  lang: Lang;
  showFilters?: boolean;
}) {
  const t = useTranslations(lang);
  const [filter, setFilter] = useState<'all' | CertificateCategory>('all');
  const [preview, setPreview] = useState<CertificateItem | null>(null);

  const allCategories: { key: 'all' | CertificateCategory; label: string }[] = [
    { key: 'all', label: t('cert.filter.all') },
    { key: 'competition', label: t('cert.filter.competition') },
    { key: 'course', label: t('cert.filter.course') },
    { key: 'language', label: t('cert.filter.language') },
    { key: 'webinar', label: t('cert.filter.webinar') },
    { key: 'committee', label: t('cert.filter.committee') },
  ];
  const categories = allCategories.filter(
    (c) => c.key === 'all' || items.some((item) => item.category === c.key)
  );

  const hasFilters = showFilters && categories.length > 2;
  const visible = !hasFilters || filter === 'all' ? items : items.filter((c) => c.category === filter);

  return (
    <>
      {hasFilters && (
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
      )}

      {visible.length === 0 ? (
        <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--muted)]">
          {t('cert.empty')}
        </p>
      ) : (
        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {visible.map((cert) => {
            const hasProof = Boolean(cert.image || cert.credentialUrl);
            const rowContent = (
              <>
                <span className="font-mono text-xs text-[var(--muted)]">{cert.date}</span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h2 className="text-sm font-semibold text-[var(--text)] sm:text-base">{cert.title[lang]}</h2>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      {t(`cert.filter.${cert.category}` as const)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">{cert.issuer}</p>
                </div>

                {(cert.result || hasProof) && (
                  <div className="flex flex-wrap items-center gap-3 text-xs sm:justify-end sm:text-right">
                    {cert.result && (
                      <span className="font-mono font-medium text-[var(--text)]">{cert.result[lang]}</span>
                    )}
                    {hasProof && (
                      <span className="font-mono text-xs text-[var(--muted)]">
                        {lang === 'en' ? 'View ↗' : 'Lihat ↗'}
                      </span>
                    )}
                  </div>
                )}
              </>
            );

            return hasProof ? (
              <button
                key={cert.id}
                type="button"
                onClick={() => setPreview(cert)}
                className="flex w-full cursor-pointer flex-col gap-2 py-4 text-left transition-colors hover:bg-[var(--surface-2)] sm:grid sm:grid-cols-[72px_1fr_auto] sm:items-baseline sm:gap-6 sm:px-2"
              >
                {rowContent}
              </button>
            ) : (
              <article
                key={cert.id}
                className="flex flex-col gap-2 py-4 sm:grid sm:grid-cols-[72px_1fr_auto] sm:items-baseline sm:gap-6 sm:px-2"
              >
                {rowContent}
              </article>
            );
          })}
        </div>
      )}

      <Lightbox
        open={Boolean(preview)}
        src={preview?.image ?? null}
        alt={preview ? (preview.alt?.[lang] ?? preview.title[lang]) : ''}
        title={preview?.title[lang]}
        meta={
          preview
            ? [preview.issuer, preview.date, preview.result?.[lang]].filter(Boolean).join(' · ')
            : undefined
        }
        externalUrl={preview?.credentialUrl}
        externalLabel={lang === 'en' ? 'Open original / Verify ↗' : 'Buka tautan / Verifikasi ↗'}
        lang={lang}
        onClose={() => setPreview(null)}
      />
    </>
  );
}
