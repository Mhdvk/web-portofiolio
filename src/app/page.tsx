'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem('lang');
    router.replace(saved === 'id' ? '/id' : '/en');
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center text-sm text-[var(--muted)]">
      Redirecting to <a href="/en" className="ml-1 text-[var(--accent)] underline">/en</a>...
    </div>
  );
}
