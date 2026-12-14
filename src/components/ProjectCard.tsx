import Link from 'next/link';
import type { ProjectItem } from '@/data/projects';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export default function ProjectCard({
  project,
  lang,
  activeTag,
  onTagClick,
}: {
  project: ProjectItem;
  lang: Lang;
  activeTag?: string;
  onTagClick?: (tag: string) => void;
}) {
  const t = useTranslations(lang);
  const previewSrc = project.preview ?? project.images[0]?.src;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]/60">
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
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
            <span>{project.categories.map((c) => c.toUpperCase()).join(' · ')} · {project.year}</span>
            {project.featured && (
              <span className="rounded-full border border-[var(--accent-soft-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-soft-fg)]">
                {t('proj.featured')}
              </span>
            )}
          </div>

          <h3 className="mb-2 text-lg font-bold text-[var(--text)]">
            <Link href={`/${lang}/projects/${project.slug}`} className="after:absolute after:inset-0 hover:text-[var(--accent)]">
              {project.title}
            </Link>
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{project.summary[lang]}</p>
        </div>

        <div>
          <div className="relative z-10 mb-4 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => {
              const isSelected = activeTag?.toLowerCase() === tech.toLowerCase();
              if (onTagClick) {
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => onTagClick(tech)}
                    aria-pressed={isSelected}
                    className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                      isSelected
                        ? 'border-[var(--accent-soft-border)] bg-[var(--accent-soft)] text-[var(--accent-soft-fg)]'
                        : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] hover:border-[var(--accent-soft-border)] hover:text-[var(--text)]'
                    }`}
                  >
                    {tech}
                  </button>
                );
              }
              return (
                <span key={tech} className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]">
                  {tech}
                </span>
              );
            })}
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-3 text-xs font-medium">
            <span className="text-[var(--accent)]">
              {lang === 'en' ? 'Case study →' : 'Detail proyek →'}
            </span>
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] hover:text-[var(--text)]">
                Live ↗
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] hover:text-[var(--text)]">
                GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
