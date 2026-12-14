import { redirect } from 'next/navigation';

export default async function CertificatesRedirect({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  redirect(`/${lang}#certificates`);
}
