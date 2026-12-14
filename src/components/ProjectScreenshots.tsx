'use client';

import { useState } from 'react';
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

  if (images.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/50 p-6 font-mono text-xs text-[var(--muted)]">
        {t('proj.detail.noScreenshots')}
      </div>
    );
  }

  const active = activeIdx !== null ? images[activeIdx] : null;
  const hasMultiple = images.length > 1;

  return (
    <>
      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActiveIdx(i)}
            className="shrink-0 snap-start overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)] transition-colors hover:border-[var(--accent)]/60"
          >
            <img
              src={img.src}
              alt={img.alt[lang]}
              loading="lazy"
              className="h-80 w-auto object-contain sm:h-96"
            />
          </button>
        ))}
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
