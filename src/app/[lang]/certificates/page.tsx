import type { Metadata } from 'next';
import CertificatesGrid from '@/components/CertificatesGrid';
import { certificates } from '@/data/certificates';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  return {
    title: `${t('cert.title')} · ${profile.name}`,
    description: t('cert.sub'),
  };
}

export default async function CertificatesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  const sorted = [...certificates].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <header className="mb-8">
        <h1 className="mb-2 text-3xl font-extrabold text-[var(--text)]">{t('cert.title')}</h1>
        <p className="text-[var(--muted)]">{t('cert.sub')}</p>
      </header>
      <CertificatesGrid items={sorted} lang={lang} />
    </>
  );
}
