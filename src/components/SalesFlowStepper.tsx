'use client';

import { useState } from 'react';
import { salesFlowStages } from '@/data/projects';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export default function SalesFlowStepper({ lang }: { lang: Lang }) {
  const t = useTranslations(lang);
  const [active, setActive] = useState(0);
  const current = salesFlowStages[active];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
      <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
        {t('proj.flow.label')}
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label={t('proj.flow.label')}>
        {salesFlowStages.map((stage, idx) => (
          <button
            key={stage.title}
            type="button"
            onClick={() => setActive(idx)}
            aria-pressed={active === idx}
            className="cursor-pointer rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--accent-soft-border)] hover:text-[var(--text)] aria-[pressed=true]:border-[var(--accent-soft-border)] aria-[pressed=true]:bg-[var(--accent-soft)] aria-[pressed=true]:text-[var(--accent-soft-fg)]"
          >
            0{idx + 1} {stage.title}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3" aria-live="polite">
        <h4 className="mb-1 text-sm font-semibold text-[var(--text)]">{current.title}</h4>
        <p className="text-sm text-[var(--muted)]">{current.desc[lang]}</p>
      </div>
    </div>
  );
}
