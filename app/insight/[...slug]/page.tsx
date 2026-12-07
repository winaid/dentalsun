import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocPage } from '@/components/DocPage';
import { ALL_DOCS, docByPath } from '@/lib/content';
import { metaDesc, alt, og } from '@/lib/seo';
import { figSize, figSrc } from '@/lib/docs';
import { pageHero } from '@/lib/pageHero';

/**
 * 진료 문서 — /insight/<허브>[/<세부>] 전부 여기서 나온다. 목록은 lib/content 의 ALL_DOCS.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_DOCS.filter((d) => d.path.startsWith('/insight/')).map((d) => ({ slug: d.path.replace('/insight/', '').split('/') }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = `/insight/${slug.join('/')}`;
  const doc = docByPath(path);
  if (!doc) return {};
  const description = metaDesc(path, doc.description);
  /* 대표 사진 = 화면·구조화 데이터와 같은 사진(lib/pageHero) */
  const fig = pageHero(doc);
  const hero = fig ? figSize(fig.key) : null;
  return {
    title: doc.title,
    description,
    keywords: doc.keywords,
    alternates: alt(path),
    openGraph: og({
      title: doc.title,
      description,
      path,
      images: fig && hero ? [{ url: figSrc(fig.key), width: hero.w, height: hero.h, alt: fig.alt }] : undefined,
    }),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const doc = docByPath(`/insight/${slug.join('/')}`);
  if (!doc) notFound();
  return <DocPage doc={doc} />;
}
