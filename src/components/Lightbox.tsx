'use client';

import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

interface LightboxProps {
  src: string | null;
  alt: string;
  lang: Lang;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export default function Lightbox({ src, alt, lang, onClose, onPrev, onNext }: LightboxProps) {
  const t = useTranslations(lang);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (src) {
      setZoomed(false);
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [src]);

  useEffect(() => {
    if (!src || (!onPrev && !onNext)) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [src, onPrev, onNext]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto max-h-[90vh] max-w-4xl rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text)] backdrop:bg-black/80"
      aria-labelledby="lightboxCaption"
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <p id="lightboxCaption" className="text-sm font-medium text-[var(--text)]">{alt}</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="rounded-md border border-[var(--border)] px-2.5 py-1 text-xs hover:border-[var(--accent)]"
          >
            {t('cert.zoom')}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('cert.close')}
            className="rounded-md border border-[var(--border)] px-2.5 py-1 text-xs hover:border-[var(--accent)]"
          >
            ✕
          </button>
        </div>
      </div>
      {src && (
        <div className="relative overflow-auto rounded-lg bg-black/20 p-2">
          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label={lang === 'en' ? 'Previous image' : 'Gambar sebelumnya'}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-2.5 py-1.5 font-mono text-sm text-[var(--text)] hover:border-[var(--accent)]"
            >
              ←
            </button>
          )}
          <img
            src={src}
            alt={alt}
            className={`mx-auto max-h-[72vh] w-auto rounded object-contain transition-transform duration-200 ${
              zoomed ? 'scale-150 cursor-zoom-out' : ''
            }`}
          />
          {onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label={lang === 'en' ? 'Next image' : 'Gambar berikutnya'}
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-2.5 py-1.5 font-mono text-sm text-[var(--text)] hover:border-[var(--accent)]"
            >
              →
            </button>
          )}
        </div>
      )}
    </dialog>
  );
}
