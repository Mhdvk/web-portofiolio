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
        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {visible.map((cert) => {
            const altText = cert.alt?.[lang] ?? cert.title[lang];
            return (
              <article
                key={cert.id}
                className="flex flex-col gap-2 py-4 sm:grid sm:grid-cols-[72px_1fr_auto] sm:items-baseline sm:gap-6"
              >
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

                {(cert.result || cert.image || cert.credentialUrl) && (
                  <div className="flex flex-wrap items-center gap-3 text-xs sm:justify-end sm:text-right">
                    {cert.result && (
                      <span className="font-mono font-medium text-[var(--text)]">{cert.result[lang]}</span>
                    )}
                    {cert.image && (
                      <button
                        type="button"
                        onClick={() => setPreview({ src: cert.image!, alt: altText })}
                        className="font-mono text-xs text-[var(--muted)] underline-offset-4 hover:text-[var(--text)] hover:underline"
                      >
                        {t('cert.preview')}
                      </button>
                    )}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-[var(--muted)] underline-offset-4 hover:text-[var(--text)] hover:underline"
                      >
                        {t('cert.credential')} ↗
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      <Lightbox src={preview?.src ?? null} alt={preview?.alt ?? ''} lang={lang} onClose={() => setPreview(null)} />
    </>
  );
}
