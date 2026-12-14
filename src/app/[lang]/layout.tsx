import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'id' }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== 'en' && lang !== 'id') notFound();

  return <>{children}</>;
}
