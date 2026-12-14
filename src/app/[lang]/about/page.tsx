import { redirect } from 'next/navigation';

export default async function AboutRedirect({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  redirect(`/${lang}#about`);
}
