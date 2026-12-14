import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import profileImg from '@/assets/profile.png';
import ProjectCard from '@/components/ProjectCard';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  return {
    title: `${profile.name} | ${t('home.role')}`,
    description: t('home.tagline'),
  };
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <section className="relative grid items-center gap-8 pb-10 md:grid-cols-[1fr_210px]">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs font-medium text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {t('home.status')}
          </p>

          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mb-4 font-mono text-base font-medium text-[var(--muted)] sm:text-lg">
            {t('home.role')}
          </p>
          <p className="mb-6 max-w-2xl text-base leading-relaxed text-[var(--muted)]">
            {t('home.tagline')}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/${lang}/projects`}
              className="rounded-xl bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-solid-hover)]"
            >
              {t('home.cta.projects')}
            </Link>
            <a
              href={profile.cvPath}
              download
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {t('home.cta.cv')}
            </a>
            <Link
              href={`/${lang}/contact`}
              className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
            >
              {t('home.cta.contact')}
            </Link>
          </div>
        </div>

        <div className="mx-auto flex flex-col items-center">
          <div className="relative h-44 w-44 overflow-hidden rounded-full border border-[#27272A] bg-[#18181B] p-1">
            <Image
              src={profileImg}
              alt={lang === 'en' ? `Photo of ${profile.name}` : `Foto ${profile.name}`}
              width={346}
              height={520}
              priority
              className="h-full w-full rounded-full object-cover object-top"
            />
          </div>
          <span className="mt-3 font-mono text-xs text-[var(--muted)]">
            <strong className="text-[var(--text)]">{profile.shortName}</strong> · SBY, ID
          </span>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
          {t('home.stack.title')}
        </h2>
        <div className="flex flex-wrap gap-2">
          {profile.coreStack.map((item) => (
            <span key={item} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text)]">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text)]">{t('home.featured.title')}</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">{t('home.featured.sub')}</p>
          </div>
          <Link href={`/${lang}/projects`} className="font-mono text-xs font-medium text-[var(--accent)] hover:underline">
            {t('home.featured.all')} →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} lang={lang} />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <h2 className="mb-2 text-xl font-bold text-[var(--text)]">{t('home.cta.box.title')}</h2>
        <p className="mb-5 max-w-2xl text-sm text-[var(--muted)]">{t('home.cta.box.desc')}</p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/${lang}/contact`}
            className="rounded-xl bg-[var(--accent-solid)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-solid-hover)]"
          >
            {t('home.cta.contact')}
          </Link>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)]"
          >
            GitHub ↗
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)]"
          >
            LinkedIn ↗
          </a>
        </div>
      </section>
    </>
  );
}
