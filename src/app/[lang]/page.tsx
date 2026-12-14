import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import aboutStageImg from '@/assets/profile-mahdavikia.jpg';
import CertificatesGrid from '@/components/CertificatesGrid';
import CopyEmailButton from '@/components/CopyEmailButton';
import ProjectCard from '@/components/ProjectCard';
import Reveal from '@/components/Reveal';
import TopBar from '@/components/TopBar';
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

const NOTABLE_CERT_IDS = ['toeic-875', 'pmw-2025', 'sic-batch8-stage2', 'ukbi-688'] as const;

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const t = useTranslations(lang);
  const featuredProjects = projects.filter((p) => p.featured);
  const notableCerts = NOTABLE_CERT_IDS.map((id) => certificates.find((c) => c.id === id)).filter(
    (c): c is (typeof certificates)[number] => Boolean(c)
  );
  const year = new Date().getFullYear();

  const coreLines: { label: Record<Lang, string>; items: string }[] = [
    {
      label: { en: 'Frontend & Mobile', id: 'Frontend & Mobile' },
      items: 'Next.js · React · Vite · TypeScript · Tailwind CSS · Flutter · Dart · Riverpod',
    },
    {
      label: { en: 'Backend & Database', id: 'Backend & Database' },
      items: 'ASP.NET Core · C# · EF Core · PostgreSQL · SQLite / Drift · JWT & Sessions',
    },
    {
      label: { en: 'Testing & Cloud', id: 'Testing & Cloud' },
      items: 'Functional & Regression QA · API Contract Testing · OpenAPI / Swagger · Cloud Run · Metabase',
    },
  ];

  return (
    <div id="top">
      <TopBar lang={lang} />

      <main className="mx-auto max-w-3xl px-6">
        <section className="border-b border-zinc-900 pb-10 pt-12">
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {t('home.status')}
          </p>

          <h1 className="text-2xl font-semibold tracking-tight text-[#FAFAFA] sm:text-3xl">
            {profile.name}
          </h1>
          <p className="mt-1 font-mono text-sm text-zinc-400">{t('home.role')}</p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {t('home.tagline')}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
            <a
              href={profile.cvPath}
              download
              className="rounded-md bg-[#FAFAFA] px-3.5 py-1.5 font-medium text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
            >
              {t('home.cta.cv')}
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/ext inline-flex items-center gap-0.5 font-mono text-xs text-zinc-400 transition-colors hover:text-[#FAFAFA]"
            >
              <span>GitHub</span>
              <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5">↗</span>
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group/ext inline-flex items-center gap-0.5 font-mono text-xs text-zinc-400 transition-colors hover:text-[#FAFAFA]"
            >
              <span>LinkedIn</span>
              <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5">↗</span>
            </a>
            <CopyEmailButton
              email={profile.email}
              label={t('contact.copy')}
              copiedLabel={t('contact.copied')}
            />
          </div>
        </section>

        <Reveal>
          <section id="projects" className="scroll-mt-16 border-b border-zinc-900 py-12">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-[#FAFAFA]">{t('home.featured.title')}</h2>
              <p className="mt-1 text-sm text-zinc-400">{t('home.featured.sub')}</p>
            </div>

            <div className="group/list grid grid-cols-1 gap-5 sm:grid-cols-2">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} lang={lang} />
              ))}
            </div>

            <div className="mt-6">
              <Link
                href={`/${lang}/projects`}
                className="group/link inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#FAFAFA] underline-offset-4 hover:underline"
              >
                <span>{lang === 'en' ? `View all ${projects.length} projects` : `Lihat semua ${projects.length} proyek`}</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5">→</span>
              </Link>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="experience" className="scroll-mt-16 border-b border-zinc-900 py-12">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-[#FAFAFA]">{t('exp.title')}</h2>
              <p className="mt-1 text-sm text-zinc-400">{t('exp.sub')}</p>
            </div>

            <div className="group/list divide-y divide-zinc-900 border-t border-zinc-900">
              {experiences.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-2 py-6 transition-opacity duration-200 sm:grid-cols-[140px_1fr] sm:gap-6 md:group-hover/list:opacity-50 md:hover:!opacity-100"
                >
                  <div className="font-mono text-xs text-zinc-400">
                    {item.startDate} — {item.endDate === 'Present' && lang === 'id' ? 'Sekarang' : item.endDate}
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-[#FAFAFA]">{item.title[lang]}</h3>
                    <p className="mb-2 text-xs text-zinc-400">{item.organization}</p>
                    <p className="mb-3 text-sm leading-relaxed text-zinc-300">{item.description[lang]}</p>

                    <ul className="mb-3 list-disc space-y-1 pl-4 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {item.highlights[lang].map((hl, i) => (
                        <li key={i}>{hl}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[11px] text-zinc-500">{item.tags.join(' · ')}</p>
                      {item.projectSlug && (
                        <Link
                          href={`/${lang}/projects/${item.projectSlug}`}
                          className="group/link inline-flex items-center gap-1 font-mono text-xs text-[#FAFAFA] underline-offset-4 hover:underline"
                        >
                          <span>{t('exp.relatedProject')}</span>
                          <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5">→</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="certificates" className="scroll-mt-16 border-b border-zinc-900 py-12">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-[#FAFAFA]">{t('cert.title')}</h2>
              <p className="mt-1 text-sm text-zinc-400">{t('cert.sub')}</p>
            </div>

            <CertificatesGrid items={notableCerts} lang={lang} showFilters={false} />

            <div className="mt-6">
              <Link
                href={`/${lang}/certificates`}
                className="group/link inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#FAFAFA] underline-offset-4 hover:underline"
              >
                <span>{lang === 'en' ? 'View all certificates' : 'Lihat semua sertifikat'}</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5">→</span>
              </Link>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="about" className="scroll-mt-16 border-b border-zinc-900 py-12">
            <h2 className="mb-5 text-lg font-semibold text-[#FAFAFA]">
              {lang === 'en' ? 'Background & Core Stack' : 'Latar Belakang & Stack Utama'}
            </h2>

            <div className="grid gap-8 sm:grid-cols-[1fr_200px] sm:items-start">
              <div>
                <p className="mb-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {lang === 'en'
                    ? 'Informatics Engineering (D4) student at Politeknik Elektronika Negeri Surabaya (PENS), focused on shipping maintainable systems backed by clean schemas, structured test cases, and edge-case QA before release.'
                    : 'Mahasiswa D4 Teknik Informatika di Politeknik Elektronika Negeri Surabaya (PENS) yang berfokus merilis sistem terstruktur dengan skema data rapi, test case terarah, serta pengujian edge-case sebelum produksi.'}
                </p>

                <div className="divide-y divide-zinc-900 border-y border-zinc-900">
                  {coreLines.map((line) => (
                    <div key={line.label.en} className="py-3">
                      <span className="font-mono text-xs font-medium text-[#FAFAFA]">{line.label[lang]}: </span>
                      <span className="font-mono text-xs text-zinc-400">{line.items}</span>
                    </div>
                  ))}
                </div>
              </div>

              <figure className="w-44 sm:w-[200px]">
                <div className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950">
                  <Image
                    src={aboutStageImg}
                    alt={lang === 'en' ? `${profile.name} at PENS Fest Surabaya` : `${profile.name} di PENS Fest Surabaya`}
                    fill
                    sizes="200px"
                    className="object-cover object-top grayscale-[80%] brightness-[0.88] contrast-[1.06] transition-all duration-500 ease-out group-hover:grayscale-[15%] group-hover:brightness-95 motion-reduce:transition-none"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/55 via-transparent to-[#09090B]/20"
                    aria-hidden="true"
                  />
                </div>
                <figcaption className="mt-2 font-mono text-xs text-zinc-500">
                  PENS Fest · Surabaya
                </figcaption>
              </figure>
            </div>
          </section>
        </Reveal>

        <footer className="flex flex-col justify-between gap-3 py-10 font-mono text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name} ·{' '}
            <a href={`mailto:${profile.email}`} className="text-[#FAFAFA] underline-offset-4 hover:underline">
              {profile.email}
            </a>
          </p>
          <div className="flex items-center gap-4">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#FAFAFA]">
              GitHub ↗
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#FAFAFA]">
              LinkedIn ↗
            </a>
            <a href={profile.cvPath} download className="hover:text-[#FAFAFA]">
              CV
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
