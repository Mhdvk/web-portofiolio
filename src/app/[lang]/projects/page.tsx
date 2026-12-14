import type { Metadata } from 'next';
import Link from 'next/link';
import SubpageHeader from '@/components/SubpageHeader';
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

export default async function ProjectsArchivePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 md:py-14">
      <SubpageHeader lang={lang} />

      <header className="mb-10">
        <h1 className="mb-2 text-3xl font-extrabold text-[#FAFAFA]">{t('proj.title')}</h1>
        <p className="text-sm text-[#A1A1AA] sm:text-base">{t('proj.sub')}</p>
      </header>

      <div className="group/list divide-y divide-[#27272A] border-y border-[#27272A]">
        {projects.map((project) => {
          const roleTitle = project.role[lang].split('\n')[0].split(':')[0].trim();
          return (
            <article
              key={project.id}
              className="group relative flex flex-col gap-3 py-5 transition-[colors,opacity] duration-200 hover:bg-[#18181B]/60 md:grid md:grid-cols-[56px_1.4fr_1fr_auto] md:items-baseline md:gap-6 md:px-2 md:group-hover/list:opacity-50 md:hover:!opacity-100"
            >
              <span className="font-mono text-xs text-[#A1A1AA]">{project.year}</span>

              <div className="min-w-0">
                <h2 className="text-base font-semibold text-[#FAFAFA]">
                  <Link
                    href={`/${lang}/projects/${project.slug}`}
                    className="after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none"
                  >
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                  {project.summary[lang]}
                </p>
              </div>

              <div className="min-w-0">
                <div className="text-xs font-medium text-[#FAFAFA]">{roleTitle}</div>
                <p className="mt-1 font-mono text-[11px] text-[#A1A1AA]">
                  {project.techStack.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#A1A1AA] md:justify-end">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/ext relative z-10 inline-flex items-center gap-0.5 hover:text-[#FAFAFA]"
                  >
                    <span>Live</span>
                    <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5">↗</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/ext relative z-10 inline-flex items-center gap-0.5 hover:text-[#FAFAFA]"
                  >
                    <span>GitHub</span>
                    <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5">↗</span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
