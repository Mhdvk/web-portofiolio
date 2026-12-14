'use client';

import { useState, type FormEvent } from 'react';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils';

export default function ContactForm({ lang }: { lang: Lang }) {
  const t = useTranslations(lang);
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || '';
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ msg: string; error: boolean } | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!formspreeId) {
      setStatus({ msg: t('contact.form.unconfigured'), error: true });
      return;
    }

    const data = new FormData(form);
    if (data.get('_gotcha')) return;

    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        form.reset();
        setStatus({ msg: t('contact.form.success'), error: false });
      } else {
        setStatus({ msg: t('contact.form.error'), error: true });
      }
    } catch {
      setStatus({ msg: t('contact.form.error'), error: true });
    } finally {
      setSending(false);
    }
  }

  async function copyEmail() {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
      >
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
            {t('contact.form.name')}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            minLength={2}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
            {t('contact.form.email')}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
            {t('contact.form.subject')}
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            minLength={3}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
            {t('contact.form.message')}
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            minLength={10}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={sending}
          className="w-full rounded-lg bg-[var(--accent-solid)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-solid-hover)] disabled:opacity-50"
        >
          {sending ? t('contact.form.sending') : t('contact.form.send')}
        </button>

        {status && (
          <p
            role="status"
            aria-live="polite"
            className={`rounded-lg border p-3 text-xs ${
              status.error
                ? 'border-red-500/40 bg-red-500/10 text-red-400'
                : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
            }`}
          >
            {status.msg}
          </p>
        )}
      </form>

      <aside className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="text-lg font-bold text-[var(--text)]">{t('contact.direct.title')}</h2>

        <div className="space-y-3 text-sm">
          <div>
            <div className="mb-1 font-mono text-xs text-[var(--muted)]">Email</div>
            <div className="flex flex-wrap items-center gap-2">
              <a href={`mailto:${profile.email}`} className="font-medium text-[var(--accent)] hover:underline">
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="rounded border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                {copied ? t('contact.copied') : t('contact.copy')}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--accent)]"
            >
              GitHub ↗
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--accent)]"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.cvPath}
              download
              className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--accent)]"
            >
              {t('home.cta.cv')} ↓
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
