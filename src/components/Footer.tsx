'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { getLocalizedPath, useTranslations } from '@/i18n/utils';

export default function Footer({ lang }: { lang: Lang }) {
  const t = useTranslations(lang);
  const pathname = usePathname() || `/${lang}`;
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  const enHref = getLocalizedPath(pathname, 'en');
  const idHref = getLocalizedPath(pathname, 'id');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts.
    }
  }

  return (
    <footer id="contact" className="border-t border-[#27272A] bg-[#09090B]">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#27272A] pb-10 sm:flex-row sm:items-end">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-[#FAFAFA]">{t('home.cta.box.title')}</h2>
            <p className="max-w-xl text-sm text-[var(--muted)]">{t('home.cta.box.desc')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-sm text-[#FAFAFA] underline-offset-4 hover:underline"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="cursor-pointer rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-1.5 font-mono text-xs text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#27272A]"
            >
              {copied ? t('contact.copied') : t('contact.copy')}
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name} · {profile.location} · {t('footer.rights')}
          </p>

          <div className="flex flex-wrap items-center gap-4 font-mono">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#FAFAFA]">
              GitHub ↗
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#FAFAFA]">
              LinkedIn ↗
            </a>
            <a href={profile.cvPath} download className="hover:text-[#FAFAFA]">
              {t('home.cta.cv')}
            </a>
            <span className="text-[#3F3F46]" aria-hidden="true">|</span>
            <div className="flex items-center gap-1.5" aria-label="Language switcher">
              <Link
                href={enHref}
                onClick={() => localStorage.setItem('lang', 'en')}
                className={lang === 'en' ? 'font-semibold text-[#FAFAFA]' : 'hover:text-[#FAFAFA]'}
              >
                EN
              </Link>
              <span className="text-[#3F3F46]">/</span>
              <Link
                href={idHref}
                onClick={() => localStorage.setItem('lang', 'id')}
                className={lang === 'id' ? 'font-semibold text-[#FAFAFA]' : 'hover:text-[#FAFAFA]'}
              >
                ID
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
