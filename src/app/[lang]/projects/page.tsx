import type { Metadata } from 'next';
import ProjectsFilter from '@/components/ProjectsFilter';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  return {
    title: `${t('proj.title')} · ${profile.name}`,
    description: t('proj.sub'),
  };
}

export default async function ProjectsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);

  return (
    <>
      <header className="mb-8">
        <h1 className="mb-2 text-3xl font-extrabold text-[var(--text)]">{t('proj.title')}</h1>
        <p className="text-[var(--muted)]">{t('proj.sub')}</p>
      </header>
      <ProjectsFilter projects={projects} lang={lang} />
    </>
  );
}
