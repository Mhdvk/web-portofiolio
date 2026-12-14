'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

const SECTIONS = ['projects', 'experience', 'certificates'] as const;

export default function TopBar({ lang }: { lang: Lang }) {
  const t = useTranslations(lang);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const targets = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navItems = [
    { id: 'projects', label: t('nav.projects') },
    { id: 'experience', label: t('nav.experience') },
    { id: 'certificates', label: t('nav.certificates') },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-900 bg-[#09090B]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
        <a
          href="#top"
          className="shrink-0 text-sm font-semibold tracking-[-0.03em] text-[#FAFAFA] transition-opacity hover:opacity-85"
        >
          Mahdavikia<span className="text-[#71717A]">.</span>
        </a>

        <nav className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-xs text-zinc-400 sm:gap-x-5">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`underline-offset-4 transition-colors ${
                active === item.id ? 'text-[#FAFAFA] underline' : 'hover:text-[#FAFAFA]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.cvPath}
            download
            className="font-mono text-[#FAFAFA] underline-offset-4 hover:underline"
          >
            CV
          </a>
          <span className="text-zinc-800" aria-hidden="true">|</span>
          <span className="flex items-center gap-1 font-mono">
            <Link href="/en" className={lang === 'en' ? 'font-semibold text-[#FAFAFA]' : 'hover:text-[#FAFAFA]'}>
              EN
            </Link>
            <span className="text-zinc-700">/</span>
            <Link href="/id" className={lang === 'id' ? 'font-semibold text-[#FAFAFA]' : 'hover:text-[#FAFAFA]'}>
              ID
            </Link>
          </span>
        </nav>
      </div>
    </header>
  );
}
