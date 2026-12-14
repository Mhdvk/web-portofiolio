'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Lang } from '@/i18n/ui';
import { getLocalizedPath } from '@/i18n/utils';

export default function SubpageHeader({ lang }: { lang: Lang }) {
  const pathname = usePathname() || `/${lang}`;
  const enHref = getLocalizedPath(pathname, 'en');
  const idHref = getLocalizedPath(pathname, 'id');

  return (
    <header className="mb-8 flex items-center justify-between border-b border-zinc-900 pb-4">
      <Link
        href={`/${lang}`}
        className="text-sm font-semibold tracking-[-0.03em] text-[#FAFAFA] transition-opacity hover:opacity-80"
      >
        ← Mahdavikia<span className="text-[#71717A]">.</span>
      </Link>

      <div className="flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA]" aria-label="Language switcher">
        <Link href={enHref} className={lang === 'en' ? 'font-semibold text-[#FAFAFA]' : 'hover:text-[#FAFAFA]'}>
          EN
        </Link>
        <span className="text-[#3F3F46]">/</span>
        <Link href={idHref} className={lang === 'id' ? 'font-semibold text-[#FAFAFA]' : 'hover:text-[#FAFAFA]'}>
          ID
        </Link>
      </div>
    </header>
  );
}
