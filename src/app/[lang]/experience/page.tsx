import type { Metadata } from 'next';
import ExperienceFilter from '@/components/ExperienceFilter';
import { experiences } from '@/data/experience';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  return {
    title: `${t('exp.title')} · ${profile.name}`,
    description: t('exp.sub'),
  };
}

export default async function ExperiencePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  const sorted = [...experiences].sort((a, b) => b.startDate.localeCompare(a.startDate));

  return (
    <>
      <header className="mb-8">
        <h1 className="mb-2 text-3xl font-extrabold text-[var(--text)]">{t('exp.title')}</h1>
        <p className="text-[var(--muted)]">{t('exp.sub')}</p>
      </header>
      <ExperienceFilter items={sorted} lang={lang} />
    </>
  );
}
