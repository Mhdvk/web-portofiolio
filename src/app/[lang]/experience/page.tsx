import type { Metadata } from 'next';
import ExperienceList from '@/components/ExperienceList';
import SubpageHeader from '@/components/SubpageHeader';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';
import { getAllExperiences } from '@/lib/content';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  return {
    title: `${t('exp.title')} · ${profile.name}`,
    description: t('exp.sub'),
  };
}

export default async function ExperienceArchivePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  const items = getAllExperiences(lang);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 md:py-14">
      <SubpageHeader lang={lang} />

      <header className="mb-10">
        <h1 className="mb-2 text-3xl font-extrabold text-[#FAFAFA]">{t('exp.title')}</h1>
        <p className="text-sm text-[#A1A1AA] sm:text-base">{t('exp.sub')}</p>
      </header>

      <ExperienceList items={items} lang={lang} showFilters />
    </main>
  );
}
