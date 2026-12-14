'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

interface LightboxProps {
  src: string | null;
  alt: string;
  lang: Lang;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  open?: boolean;
  title?: string;
  meta?: string;
  externalUrl?: string;
  externalLabel?: string;
}

export default function Lightbox({
  src,
  alt,
  lang,
  onClose,
  onPrev,
  onNext,
  open,
  title,
  meta,
  externalUrl,
  externalLabel,
}: LightboxProps) {
  const t = useTranslations(lang);
  const [zoomed, setZoomed] = useState(false);
  const isOpen = open ?? Boolean(src);

  useEffect(() => {
    if (!isOpen) return;
    setZoomed(false);

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightboxCaption"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-[#09090B]/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-xl border border-zinc-800 bg-[#18181B] p-4 text-[#FAFAFA] shadow-2xl"
      >
        <div className="mb-3 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p id="lightboxCaption" className="text-sm font-semibold text-[#FAFAFA]">
              {title ?? alt}
            </p>
            {meta && <p className="mt-0.5 font-mono text-xs text-zinc-400">{meta}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {src && (
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="cursor-pointer rounded-md border border-zinc-800 px-2.5 py-1 text-xs text-zinc-300 hover:border-zinc-600 hover:text-[#FAFAFA]"
              >
                {t('cert.zoom')}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t('cert.close')}
              className="cursor-pointer rounded-md border border-zinc-800 px-2.5 py-1 text-xs text-zinc-300 hover:border-zinc-600 hover:text-[#FAFAFA]"
            >
              ✕
            </button>
          </div>
        </div>

        {src && (
          <div className="relative overflow-auto overscroll-contain rounded-lg bg-[#09090B] p-2">
            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label={lang === 'en' ? 'Previous image' : 'Gambar sebelumnya'}
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full border border-zinc-800 bg-[#18181B]/90 px-2.5 py-1.5 font-mono text-sm text-[#FAFAFA] hover:border-zinc-600"
              >
                ←
              </button>
            )}
            <Image
              src={src}
              alt={alt}
              width={1200}
              height={900}
              unoptimized={src.startsWith('data:') || src.startsWith('blob:')}
              className={`mx-auto max-h-[72vh] w-auto rounded object-contain transition-transform duration-200 ${
                zoomed ? 'scale-150 cursor-zoom-out' : ''
              }`}
            />
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label={lang === 'en' ? 'Next image' : 'Gambar berikutnya'}
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full border border-zinc-800 bg-[#18181B]/90 px-2.5 py-1.5 font-mono text-sm text-[#FAFAFA] hover:border-zinc-600"
              >
                →
              </button>
            )}
          </div>
        )}

        {!src && externalUrl?.toLowerCase().endsWith('.pdf') && (
          <div className="overflow-hidden rounded-lg border border-zinc-800 bg-white overscroll-contain">
            <iframe
              src={externalUrl}
              title={title ?? alt}
              className="h-[68vh] w-full"
            />
          </div>
        )}

        {externalUrl && (
          <div className="mt-3 flex justify-end">
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-800 bg-[#09090B] px-3 py-1.5 font-mono text-xs text-[#FAFAFA] hover:border-zinc-600"
            >
              {externalLabel ?? 'Open original / Verify ↗'}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
