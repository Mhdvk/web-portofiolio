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
  const [active, setActive] = useState<{ src: string; alt: string } | null>(null);

  if (images.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/50 p-6 font-mono text-xs text-[var(--muted)]">
        {t('proj.detail.noScreenshots')}
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActive({ src: img.src, alt: img.alt[lang] })}
            className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-left"
          >
            <img src={img.src} alt={img.alt[lang]} loading="lazy" className="h-72 w-full object-contain p-2" />
          </button>
        ))}
      </div>
      <Lightbox src={active?.src ?? null} alt={active?.alt ?? ''} lang={lang} onClose={() => setActive(null)} />
    </>
  );
}
