import type { Metadata } from 'next';
import ProjectCard from '@/components/ProjectCard';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  return {
    title: `${t('about.title')} · ${profile.name}`,
    description: t('about.sub'),
  };
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  const highlighted = projects.filter((p) => p.featured).slice(0, 2);

  return (
    <>
      <header className="mb-10">
        <h1 className="mb-2 text-3xl font-extrabold text-[var(--text)]">{t('about.title')}</h1>
        <p className="text-[var(--muted)]">{t('about.sub')}</p>
      </header>

      <section className="mb-12 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="mb-3 text-lg font-bold text-[var(--text)]">{t('about.bio.title')}</h2>
        <div className="space-y-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {profile.bio[lang].map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-[var(--text)]">{t('about.skills.title')}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((group) => (
            <div key={group.area.en} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                {group.area[lang]}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span key={skill} className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--text)]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-[var(--text)]">{t('about.edu.title')}</h2>
        <div className="space-y-3">
          {profile.education.map((edu) => (
            <article key={edu.institution} className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold text-[var(--text)]">{edu.institution}</h3>
                <p className="text-sm text-[var(--muted)]">{edu.degree[lang]}</p>
              </div>
              <span className="font-mono text-xs text-[var(--accent)]">{edu.period[lang]}</span>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-[var(--text)]">{t('about.highlights.title')}</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {highlighted.map((project) => (
            <ProjectCard key={project.id} project={project} lang={lang} />
          ))}
        </div>
      </section>
    </>
  );
}
