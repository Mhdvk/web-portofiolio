'use client';

import { useState } from 'react';
import Lightbox from '@/components/Lightbox';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';
import type { LocalizedCertificate } from '@/lib/content';
import type { CertificateCategory } from '@/types/portfolio';

export default function CertificatesGrid({
  items,
  lang,
  showFilters = true,
}: {
  items: LocalizedCertificate[];
  lang: Lang;
  showFilters?: boolean;
}) {
  const t = useTranslations(lang);
  const [filter, setFilter] = useState<'all' | CertificateCategory>('all');
  const [preview, setPreview] = useState<LocalizedCertificate | null>(null);

  const allCategories: { key: 'all' | CertificateCategory; label: string }[] = [
    { key: 'all', label: t('cert.filter.all') },
    { key: 'competition', label: t('cert.filter.competition') },
    { key: 'course', label: t('cert.filter.course') },
    { key: 'language', label: t('cert.filter.language') },
    { key: 'committee', label: t('cert.filter.committee') },
    { key: 'volunteering', label: t('cert.filter.volunteering') },
  ];
  const categories = allCategories.filter(
    (c) => c.key === 'all' || items.some((item) => item.category === c.key)
  );

  const hasFilters = showFilters && categories.length > 2;
  const visible = !hasFilters || filter === 'all' ? items : items.filter((c) => c.category === filter);

  const isImageProof = (file?: string) =>
    Boolean(file && /\.(png|jpe?g|webp|gif)$/i.test(file));

  const previewSrc = preview && isImageProof(preview.proofFile) ? preview.proofFile! : null;
  const previewUrl =
    preview?.verifyUrl ?? (preview?.proofFile && !isImageProof(preview.proofFile) ? preview.proofFile : undefined);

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
        <div className="group/list divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {visible.map((cert) => {
            const hasProof = Boolean(cert.proofFile || cert.verifyUrl);
            const rowContent = (
              <>
                <span className="font-mono text-xs text-[var(--muted)]">{cert.year}</span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h2 className="text-sm font-semibold text-[var(--text)] sm:text-base">{cert.title}</h2>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      {t(`cert.filter.${cert.category}` as const)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">{cert.issuer}</p>
                </div>

                {(cert.result || hasProof) && (
                  <div className="flex flex-wrap items-center gap-3 text-xs sm:justify-end sm:text-right">
                    {cert.result && (
                      <span className="font-mono font-medium text-[var(--text)]">{cert.result}</span>
                    )}
                    {hasProof && (
                      <span className="inline-flex items-center gap-0.5 font-mono text-xs text-[var(--muted)]">
                        <span>{lang === 'en' ? 'View' : 'Lihat'}</span>
                        <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5">↗</span>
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
                className="group/row flex w-full cursor-pointer flex-col gap-2 py-4 text-left transition-[colors,opacity] duration-200 hover:bg-[var(--surface-2)] sm:grid sm:grid-cols-[72px_1fr_auto] sm:items-baseline sm:gap-6 sm:px-2 md:group-hover/list:opacity-50 md:hover:!opacity-100"
              >
                {rowContent}
              </button>
            ) : (
              <article
                key={cert.id}
                className="flex flex-col gap-2 py-4 transition-opacity duration-200 sm:grid sm:grid-cols-[72px_1fr_auto] sm:items-baseline sm:gap-6 sm:px-2 md:group-hover/list:opacity-50 md:hover:!opacity-100"
              >
                {rowContent}
              </article>
            );
          })}
        </div>
      )}

      <Lightbox
        open={Boolean(preview)}
        src={previewSrc}
        alt={preview?.title ?? ''}
        title={preview?.title}
        meta={
          preview
            ? [preview.issuer, preview.year, preview.result].filter(Boolean).join(' · ')
            : undefined
        }
        externalUrl={previewUrl}
        externalLabel={lang === 'en' ? 'Open original / Verify ↗' : 'Buka tautan / Verifikasi ↗'}
        lang={lang}
        onClose={() => setPreview(null)}
      />
    </>
  );
}
