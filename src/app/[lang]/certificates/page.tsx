import type { Metadata } from 'next';
import CertificatesGrid from '@/components/CertificatesGrid';
import SubpageHeader from '@/components/SubpageHeader';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';
import { getAllCertificates } from '@/lib/content';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  return {
    title: `${t('cert.title')} · ${profile.name}`,
    description: t('cert.sub'),
  };
}

export default async function CertificatesArchivePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  const items = getAllCertificates(lang);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 md:py-14">
      <SubpageHeader lang={lang} />

      <header className="mb-10">
        <h1 className="mb-2 text-3xl font-extrabold text-[#FAFAFA]">{t('cert.title')}</h1>
        <p className="text-sm text-[#A1A1AA] sm:text-base">{t('cert.sub')}</p>
      </header>

      <CertificatesGrid items={items} lang={lang} showFilters />
    </main>
  );
}
