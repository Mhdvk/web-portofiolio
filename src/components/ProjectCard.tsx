import Link from 'next/link';
import type { ProjectItem } from '@/data/projects';
import type { Lang } from '@/i18n/ui';

export default function ProjectCard({
  project,
  lang,
  fromHome = false,
}: {
  project: ProjectItem;
  lang: Lang;
  fromHome?: boolean;
}) {
  const previewSrc = project.preview ?? project.images[0]?.src;
  const caseStudyHref = `/${lang}/projects/${project.slug}${fromHome ? '?from=home' : ''}`;

  return (
    <article className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-[colors,opacity] duration-200 hover:border-zinc-700 focus-within:ring-1 focus-within:ring-zinc-500 md:group-hover/list:opacity-50 md:hover:!opacity-100">
      <div className="aspect-[2/1] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-2)]">
        {previewSrc ? (
          <img
            src={previewSrc}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div
            className="relative flex h-full w-full items-center justify-center bg-[#121215] px-4 text-center"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          >
            <span className="absolute left-3 top-2.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              {project.categories[0]} · {project.techStack[0]}
            </span>
            <span className="text-sm font-semibold tracking-tight text-zinc-100">
              {project.title}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="mb-2 font-mono text-xs text-[var(--muted)]">
            {project.categories.map((c) => c.toUpperCase()).join(' · ')} · {project.year}
          </div>

          <h3 className="mb-2 text-lg font-bold text-[var(--text)]">
            <Link
              href={caseStudyHref}
              className="after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{project.summary[lang]}</p>
        </div>

        <div>
          <div className="mb-4 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span key={tech} className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-3 text-xs font-medium">
            <span className="pointer-events-none inline-flex items-center gap-1 text-[var(--muted)] transition-colors group-hover:text-[#FAFAFA]">
              <span>{lang === 'en' ? 'Case study' : 'Detail proyek'}</span>
              <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </span>
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="group/ext relative z-10 inline-flex items-center gap-0.5 text-[var(--muted)] hover:text-[var(--text)]">
                <span>Live</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5">↗</span>
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="group/ext relative z-10 inline-flex items-center gap-0.5 text-[var(--muted)] hover:text-[var(--text)]">
                <span>GitHub</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
