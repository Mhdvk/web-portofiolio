'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { getLocalizedPath, useTranslations } from '@/i18n/utils';

export default function Navbar({ lang }: { lang: Lang }) {
  const pathname = usePathname() || `/${lang}`;
  const t = useTranslations(lang);
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: `/${lang}`, label: t('nav.home'), exact: true },
    { href: `/${lang}/about`, label: t('nav.about') },
    { href: `/${lang}/experience`, label: t('nav.experience') },
    { href: `/${lang}/projects`, label: t('nav.projects') },
    { href: `/${lang}/certificates`, label: t('nav.certificates') },
    { href: `/${lang}/contact`, label: t('nav.contact') },
  ];

  const isActive = (href: string, exact = false) =>
    exact ? pathname === href || pathname === `${href}/` : pathname.startsWith(href);

  const enHref = getLocalizedPath(pathname, 'en');
  const idHref = getLocalizedPath(pathname, 'id');

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={`/${lang}`} className="shrink-0 whitespace-nowrap font-mono text-sm font-bold tracking-tight text-[var(--text)] hover:text-[var(--muted)]">
          {profile.shortName}<span className="text-[var(--muted)]">.dev</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive(link.href, link.exact)
                  ? 'border-[var(--accent-soft-border)] bg-[var(--accent-soft)] text-[var(--accent-soft-fg)]'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-0.5">
            <Link
              href={enHref}
              onClick={() => localStorage.setItem('lang', 'en')}
              className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold transition-all ${
                lang === 'en'
                  ? 'border-[var(--accent-soft-border)] bg-[var(--accent-soft)] text-[var(--accent-soft-fg)]'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              EN
            </Link>
            <Link
              href={idHref}
              onClick={() => localStorage.setItem('lang', 'id')}
              className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold transition-all ${
                lang === 'id'
                  ? 'border-[var(--accent-soft-border)] bg-[var(--accent-soft)] text-[var(--accent-soft-fg)]'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              ID
            </Link>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t('nav.theme')}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <svg className="hidden h-4 w-4 dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg className="block h-4 w-4 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] md:hidden"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg border px-3 py-2 text-sm font-medium ${
                  isActive(link.href, link.exact)
                    ? 'border-[var(--accent-soft-border)] bg-[var(--accent-soft)] text-[var(--accent-soft-fg)]'
                    : 'border-transparent text-[var(--muted)] hover:text-[var(--text)]'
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
