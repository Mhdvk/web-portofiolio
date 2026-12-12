import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  return {
    title: `${t('contact.title')} · ${profile.name}`,
    description: t('contact.sub'),
  };
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);

  return (
    <>
      <header className="mb-8">
        <h1 className="mb-2 text-3xl font-extrabold text-[var(--text)]">{t('contact.title')}</h1>
        <p className="text-[var(--muted)]">{t('contact.sub')}</p>
      </header>
      <ContactForm lang={lang} />
    </>
  );
}
