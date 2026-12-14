'use client';

import { useState } from 'react';

export default function CopyEmailButton({
  email,
  label,
  copiedLabel,
}: {
  email: string;
  label: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="min-w-[82px] cursor-pointer text-left font-mono text-xs text-zinc-400 transition-colors hover:text-[#FAFAFA]"
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
