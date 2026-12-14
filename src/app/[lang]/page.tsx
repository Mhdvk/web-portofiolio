import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import profileImg from '@/assets/profile.png';
import CertificatesGrid from '@/components/CertificatesGrid';
import ProjectCard from '@/components/ProjectCard';
import { certificates } from '@/data/certificates';
import { experiences } from '@/data/experience';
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
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <>
      <section id="top" className="flex min-h-[82vh] items-center py-20 md:py-28">
        <div className="grid w-full items-center gap-10 md:grid-cols-[1fr_240px]">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {t('home.status')}
            </p>

            <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mb-4 font-mono text-sm font-medium text-[var(--muted)] sm:text-base">
              {t('home.role')}
            </p>
            <p className="mb-8 max-w-2xl text-base leading-relaxed text-[var(--muted)]">
              {t('home.tagline')}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-[#FAFAFA] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
              >
                {t('home.cta.projects')} →
              </a>
              <a
                href={profile.cvPath}
                download
                className="rounded-xl border border-[#27272A] bg-[#18181B] px-5 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#27272A]"
              >
                {t('home.cta.cv')}
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium text-[var(--muted)] transition-colors hover:text-[#FAFAFA]"
              >
                GitHub ↗
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-xs font-medium text-[var(--muted)] transition-colors hover:text-[#FAFAFA]"
              >
                Email
              </a>
            </div>
          </div>

          <div className="mx-auto w-48 sm:w-56 md:w-full">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#18181B]">
              <Image
                src={profileImg}
                alt={lang === 'en' ? `Photo of ${profile.name}` : `Foto ${profile.name}`}
                width={346}
                height={520}
                priority
                className="h-full w-full object-cover object-top brightness-[0.9] contrast-[1.04] grayscale-[20%]"
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-[#09090B]/55 via-transparent to-transparent ring-1 ring-inset ring-white/5"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-20 border-t border-[#27272A] py-20 md:py-28">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#FAFAFA]">{t('home.featured.title')}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{t('home.featured.sub')}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} lang={lang} />
          ))}
        </div>

        {otherProjects.length > 0 && (
          <div className="mt-14">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              {lang === 'en' ? 'Other Projects' : 'Proyek Lainnya'}
            </h3>
            <div className="divide-y divide-[#27272A] border-y border-[#27272A]">
              {otherProjects.map((project) => (
                <article
                  key={project.id}
                  className="group relative flex flex-col gap-2 py-4 transition-colors hover:bg-[#18181B]/60 sm:grid sm:grid-cols-[56px_1fr_auto] sm:items-baseline sm:gap-6 sm:px-2"
                >
                  <span className="font-mono text-xs text-[var(--muted)]">{project.year}</span>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-[#FAFAFA] sm:text-base">
                      <Link
                        href={`/${lang}/projects/${project.slug}`}
                        className="after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none"
                      >
                        {project.title}
                      </Link>
                    </h4>
                    <p className="mt-0.5 text-xs text-[var(--muted)] sm:text-sm">{project.summary[lang]}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--muted)] sm:justify-end">
                    <span>{project.categories.map((c) => c.toUpperCase()).join(' · ')}</span>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 hover:text-[#FAFAFA]"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      <section id="experience" className="scroll-mt-20 border-t border-[#27272A] py-20 md:py-28">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#FAFAFA]">{t('exp.title')}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{t('exp.sub')}</p>
        </div>

        <div className="divide-y divide-[#27272A] border-t border-[#27272A]">
          {experiences.map((item) => (
            <article key={item.id} className="grid gap-3 py-7 md:grid-cols-[180px_1fr] md:gap-8">
              <div className="flex flex-row items-baseline justify-between gap-2 md:flex-col md:justify-start">
                <span className="font-mono text-xs text-[var(--muted)]">
                  {item.startDate} — {item.endDate === 'Present' && lang === 'id' ? 'Sekarang' : item.endDate}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  {t(`exp.filter.${item.category}` as const)}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#FAFAFA]">{item.title[lang]}</h3>
                <p className="mb-3 text-sm font-medium text-[var(--muted)]">{item.organization}</p>
                <p className="mb-3 text-sm leading-relaxed text-[var(--muted)]">{item.description[lang]}</p>

                <ul className="mb-4 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
                  {item.highlights[lang].map((hl, i) => (
                    <li key={i}>{hl}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs text-[var(--muted)]">{item.tags.join(' · ')}</p>

                  {item.projectSlug && (
                    <Link
                      href={`/${lang}/projects/${item.projectSlug}`}
                      className="font-mono text-xs font-medium text-[#FAFAFA] underline-offset-4 hover:underline"
                    >
                      {t('exp.relatedProject')} →
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="certificates" className="scroll-mt-20 border-t border-[#27272A] py-20 md:py-28">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#FAFAFA]">{t('cert.title')}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{t('cert.sub')}</p>
        </div>

        <CertificatesGrid items={certificates} lang={lang} />
      </section>

      <section id="about" className="scroll-mt-20 border-t border-[#27272A] py-20 md:py-28">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#FAFAFA]">{t('about.title')}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{t('about.sub')}</p>
        </div>

        <div className="grid gap-10 md:grid-cols-[1.15fr_1fr]">
          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              {t('about.bio.title')}
            </h3>
            <div className="space-y-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {profile.bio[lang].map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <h3 className="mb-3 mt-8 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              {t('about.edu.title')}
            </h3>
            <div className="divide-y divide-[#27272A] border-y border-[#27272A]">
              {profile.education.map((edu) => (
                <div key={edu.institution} className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                  <div>
                    <div className="text-sm font-semibold text-[#FAFAFA]">{edu.institution}</div>
                    <div className="text-xs text-[var(--muted)]">{edu.degree[lang]}</div>
                  </div>
                  <span className="font-mono text-xs text-[var(--muted)]">{edu.period[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              {lang === 'en' ? 'Stack & Capabilities' : 'Stack & Kemampuan'}
            </h3>
            <div className="divide-y divide-[#27272A] border-y border-[#27272A]">
              {profile.skills.map((group) => (
                <div key={group.area.en} className="py-3.5">
                  <div className="mb-1 font-mono text-xs font-medium text-[#FAFAFA]">{group.area[lang]}</div>
                  <p className="font-mono text-xs leading-relaxed text-[var(--muted)]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
