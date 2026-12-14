'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

const SECTIONS = ['projects', 'experience', 'certificates', 'about'] as const;

export default function Navbar({ lang }: { lang: Lang }) {
  const pathname = usePathname() || `/${lang}`;
  const t = useTranslations(lang);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;

  useEffect(() => {
    if (!isHome) {
      setActiveSection(pathname.includes('/projects/') ? 'projects' : '');
      return;
    }

    const targets = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, pathname]);

  const links = [
    { id: 'projects', label: t('nav.projects') },
    { id: 'experience', label: t('nav.experience') },
    { id: 'certificates', label: t('nav.certificates') },
    { id: 'about', label: t('nav.about') },
  ];

  const sectionHref = (id: string) => (isHome ? `#${id}` : `/${lang}#${id}`);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-900 bg-[#09090B]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={isHome ? '#top' : `/${lang}#top`}
          onClick={() => setMenuOpen(false)}
          className="shrink-0 whitespace-nowrap text-base font-semibold tracking-[-0.03em] text-[#FAFAFA] transition-opacity hover:opacity-85"
        >
          Mahdavikia<span className="text-[#71717A]">.</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.id}
              href={sectionHref(link.id)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                activeSection === link.id
                  ? 'border-[#3F3F46] bg-[#27272A] text-[#FAFAFA]'
                  : 'border-transparent text-[var(--muted)] hover:text-[#FAFAFA]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.cvPath}
            download
            className="rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-1.5 font-mono text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#27272A]"
          >
            CV
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#27272A] bg-[#18181B] text-[#FAFAFA] md:hidden"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-zinc-900 bg-[#09090B]/95 px-4 py-3 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.id}
                href={sectionHref(link.id)}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg border px-3 py-2 text-sm font-medium ${
                  activeSection === link.id
                    ? 'border-[#3F3F46] bg-[#27272A] text-[#FAFAFA]'
                    : 'border-transparent text-[var(--muted)] hover:text-[#FAFAFA]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
