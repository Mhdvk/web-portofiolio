import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import salesflowPensfestImg from '@/assets/salesflow-pensfest.jpg';
import ProjectScreenshots from '@/components/ProjectScreenshots';
import SalesFlowStepper from '@/components/SalesFlowStepper';
import SubpageHeader from '@/components/SubpageHeader';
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
  const roleLines = project.role[lang].split('\n').map((l) => l.trim()).filter(Boolean);
  const firstParts = roleLines[0].split(':');
  const roleTitle = firstParts[0].trim();
  const roleLead = firstParts.slice(1).join(':').trim();
  const roleBullets = roleLines.length > 1 ? roleLines.slice(1) : [];
  const roleNarrative = (roleLead || (roleBullets.length === 0 ? project.role[lang] : ''))
    .replace(/^./, (c) => c.toUpperCase());

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 md:py-14">
      <SubpageHeader lang={lang} />

      <Link href={`/${lang}/projects`} className="mb-4 inline-block font-mono text-xs text-[var(--muted)] hover:text-[var(--text)]">
        ← {t('proj.back')}
      </Link>

      <header className="mb-5">
        <h1 className="mb-2 text-3xl font-extrabold text-[var(--text)] sm:text-4xl">{project.title}</h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--muted)]">{project.description[lang]}</p>
      </header>

      <section className="mb-6 grid divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        <div className="py-2.5 sm:pr-4 lg:py-3">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            {t('proj.detail.role')}
          </div>
          <div className="mt-0.5 text-sm font-medium text-[var(--text)]">
            {roleTitle}
          </div>
        </div>
        <div className="py-2.5 sm:px-0 lg:px-4 lg:py-3">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            {lang === 'en' ? 'Timeline' : 'Tahun'}
          </div>
          <div className="mt-0.5 font-mono text-sm font-medium text-[var(--text)]">{project.year}</div>
        </div>
        <div className="py-2.5 sm:pr-4 lg:px-4 lg:py-3">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            Platform
          </div>
          <div className="mt-0.5 font-mono text-sm font-medium text-[var(--text)]">
            {project.categories.map((c) => c.toUpperCase()).join(' · ')}
          </div>
        </div>
        <div className="py-2.5 lg:py-3 lg:pl-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            {t('proj.detail.stack')}
          </div>
          <div className="mt-0.5 font-mono text-xs leading-relaxed text-[var(--muted)]">
            {project.techStack.join(' · ')}
          </div>
        </div>
      </section>

      <div className="mb-7 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            {lang === 'en' ? 'Context & Approach' : 'Konteks & Solusi'}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text)]">{project.problem[lang]}</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.solution[lang]}</p>
        </section>

        <section>
          <h2 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
            {lang === 'en' ? 'Contributions & Outcome' : 'Kontribusi & Hasil'}
          </h2>
          {roleBullets.length > 0 ? (
            <ul className="space-y-1.5 text-sm leading-relaxed text-[var(--muted)]">
              {roleBullets.map((line, i) => {
                const idx = line.indexOf(':');
                if (idx === -1) return <li key={i}>{line}</li>;
                return (
                  <li key={i}>
                    <strong className="font-semibold text-[var(--text)]">{line.slice(0, idx + 1)}</strong>
                    {line.slice(idx + 1)}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-sm leading-relaxed text-[var(--muted)]">{roleNarrative}</p>
          )}
          <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">{project.outcome[lang]}</p>
        </section>
      </div>

      {project.id === 'salesflow' && (
        <>
          <figure className="mb-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950">
              <Image
                src={salesflowPensfestImg}
                alt={
                  lang === 'en'
                    ? 'Presenting SalesFlow (Quotation & Customer Management) at PENS Fest'
                    : 'Mempresentasikan SalesFlow (Quotation & Customer Management) di PENS Fest'
                }
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 font-mono text-xs text-zinc-500">
              {lang === 'en'
                ? 'Presenting SalesFlow (Quotation & Customer Management) at PENS Fest'
                : 'Mempresentasikan SalesFlow (Quotation & Customer Management) di PENS Fest'}
            </figcaption>
          </figure>

          <section className="mb-7">
            <SalesFlowStepper lang={lang} />
          </section>
        </>
      )}

      <section className="mb-7 border-t border-[var(--border)] pt-5">
        <h2 className="mb-3 text-base font-bold text-[var(--text)]">
          {lang === 'en' ? 'Key Features' : 'Fitur Utama'}
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--muted)]">
          {project.features[lang].map((feat, i) => (
            <li key={i}>{feat}</li>
          ))}
        </ul>
      </section>

      {project.images.length > 0 && (
        <section className="mb-7">
          <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            {t('proj.detail.screenshots')}
          </h2>
          <ProjectScreenshots images={project.images} lang={lang} />
        </section>
      )}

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
    </main>
  );
}
