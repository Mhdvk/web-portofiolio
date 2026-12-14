import Link from 'next/link';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export default function TopBar({ lang }: { lang: Lang }) {
  const t = useTranslations(lang);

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
          <a href="#projects" className="transition-colors hover:text-[#FAFAFA]">
            {t('nav.projects')}
          </a>
          <a href="#experience" className="transition-colors hover:text-[#FAFAFA]">
            {t('nav.experience')}
          </a>
          <a href="#certificates" className="transition-colors hover:text-[#FAFAFA]">
            {t('nav.certificates')}
          </a>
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
