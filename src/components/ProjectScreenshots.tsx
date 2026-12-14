'use client';

import { useRef, useState } from 'react';
import Lightbox from '@/components/Lightbox';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export default function ProjectScreenshots({
  images,
  lang,
}: {
  images: { src: string; alt: Record<Lang, string> }[];
  lang: Lang;
}) {
  const t = useTranslations(lang);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  if (images.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/50 p-6 font-mono text-xs text-[var(--muted)]">
        {t('proj.detail.noScreenshots')}
      </div>
    );
  }

  const active = activeIdx !== null ? images[activeIdx] : null;
  const hasMultiple = images.length > 1;
  const scrollBy = (dir: -1 | 1) => trackRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  return (
    <>
      <div className="group relative">
        {hasMultiple && (
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label={lang === 'en' ? 'Scroll screenshots left' : 'Geser screenshot ke kiri'}
            className="absolute left-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 text-sm text-[var(--text)] shadow-md backdrop-blur-sm transition-opacity hover:border-[var(--accent)] sm:inline-flex sm:opacity-0 sm:group-hover:opacity-100"
          >
            ‹
          </button>
        )}

        <div ref={trackRef} className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActiveIdx(i)}
              className="max-w-[85vw] shrink-0 snap-start overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)] transition-colors hover:border-[var(--accent-soft-border)]"
            >
              <img
                src={img.src}
                alt={img.alt[lang]}
                loading="lazy"
                className="h-72 w-auto object-contain sm:h-96"
              />
            </button>
          ))}
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label={lang === 'en' ? 'Scroll screenshots right' : 'Geser screenshot ke kanan'}
            className="absolute right-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 text-sm text-[var(--text)] shadow-md backdrop-blur-sm transition-opacity hover:border-[var(--accent)] sm:inline-flex sm:opacity-0 sm:group-hover:opacity-100"
          >
            ›
          </button>
        )}
      </div>
      <Lightbox
        src={active?.src ?? null}
        alt={active ? active.alt[lang] : ''}
        lang={lang}
        onClose={() => setActiveIdx(null)}
        onPrev={hasMultiple ? () => setActiveIdx((i) => (i! - 1 + images.length) % images.length) : undefined}
        onNext={hasMultiple ? () => setActiveIdx((i) => (i! + 1) % images.length) : undefined}
      />
    </>
  );
}
