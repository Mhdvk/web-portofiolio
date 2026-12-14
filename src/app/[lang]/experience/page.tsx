import { redirect } from 'next/navigation';

export default async function ExperienceRedirect({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  redirect(`/${lang}#experience`);
}
