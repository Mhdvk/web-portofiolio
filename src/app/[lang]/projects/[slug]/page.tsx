import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectScreenshots from '@/components/ProjectScreenshots';
import SalesFlowStepper from '@/components/SalesFlowStepper';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export function generateStaticParams() {
  const langs: Lang[] = ['en', 'id'];
  return langs.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = (await params) as { lang: Lang; slug: string };
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: profile.name };
  return {
    title: `${project.title} · ${profile.name}`,
    description: project.summary[lang],
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = (await params) as { lang: Lang; slug: string };
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const t = useTranslations(lang);

  return (
    <>
      <Link href={`/${lang}/projects`} className="mb-6 inline-block font-mono text-xs text-[var(--accent)] hover:underline">
        ← {t('proj.back')}
      </Link>

      <header className="mb-8 pb-6">
        <div className="mb-2 font-mono text-xs text-[var(--muted)]">
          {project.categories.map((c) => c.toUpperCase()).join(' · ')} · {project.year}
        </div>
        <h1 className="mb-3 text-3xl font-extrabold text-[var(--text)] sm:text-4xl">{project.title}</h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--muted)]">{project.description[lang]}</p>
      </header>

      <section className="mb-10 grid divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        <div className="py-3 sm:pr-4 lg:py-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            {t('proj.detail.role')}
          </div>
          <div className="mt-1 text-sm font-medium text-[var(--text)]">
            {project.role[lang].split(':')[0]}
          </div>
        </div>
        <div className="py-3 sm:px-0 lg:px-4 lg:py-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            {lang === 'en' ? 'Timeline' : 'Tahun'}
          </div>
          <div className="mt-1 font-mono text-sm font-medium text-[var(--text)]">{project.year}</div>
        </div>
        <div className="py-3 sm:pr-4 lg:px-4 lg:py-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            Platform
          </div>
          <div className="mt-1 font-mono text-sm font-medium text-[var(--text)]">
            {project.categories.map((c) => c.toUpperCase()).join(' · ')}
          </div>
        </div>
        <div className="py-3 lg:pl-4 lg:py-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            {t('proj.detail.stack')}
          </div>
          <div className="mt-1 font-mono text-xs leading-relaxed text-[var(--muted)]">
            {project.techStack.join(' · ')}
          </div>
        </div>
      </section>

      <div className="mb-10 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            {t('proj.detail.problem')}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--muted)]">{project.problem[lang]}</p>
        </section>

        <section>
          <h2 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            {t('proj.detail.solution')}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--muted)]">{project.solution[lang]}</p>
        </section>

        <section>
          <h2 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            {t('proj.detail.role')}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--muted)]">{project.role[lang]}</p>
        </section>

        <section>
          <h2 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            {t('proj.detail.outcome')}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--muted)]">{project.outcome[lang]}</p>
        </section>
      </div>

      {project.id === 'salesflow' && (
        <section className="mb-10">
          <SalesFlowStepper lang={lang} />
        </section>
      )}

      <section className="mb-10 border-t border-[var(--border)] pt-6">
        <h2 className="mb-3 text-base font-bold text-[var(--text)]">
          {lang === 'en' ? 'Key Features' : 'Fitur Utama'}
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--muted)]">
          {project.features[lang].map((feat, i) => (
            <li key={i}>{feat}</li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          {t('proj.detail.screenshots')}
        </h2>
        <ProjectScreenshots images={project.images} lang={lang} />
      </section>

      <section className="flex flex-wrap gap-3">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[var(--accent-solid)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-solid-hover)]"
          >
            Live Demo ↗
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent-soft-border)] hover:bg-[var(--surface-2)]"
          >
            GitHub ↗
          </a>
        )}
        {project.extraLinks?.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent-soft-border)] hover:bg-[var(--surface-2)]"
          >
            {link.label[lang]} ↗
          </a>
        ))}
      </section>
    </>
  );
}
