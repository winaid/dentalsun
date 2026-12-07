import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocPage } from '@/components/DocPage';
import { TmjPage } from '@/components/TmjPage';
import { CustomImplantPage } from '@/components/CustomImplantPage';
import { ALL_DOCS, docByPath } from '@/lib/content';
import { metaDesc, alt, og } from '@/lib/seo';
import { figSize, figSrc } from '@/lib/docs';
import { pageHero } from '@/lib/pageHero';

/**
 * 진료 문서 — /treatment/<허브>[/<세부>] 전부 여기서 나온다. 목록은 lib/content 의 ALL_DOCS.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_DOCS.filter((d) => d.path.startsWith('/treatment/')).map((d) => ({ slug: d.path.replace('/treatment/', '').split('/') }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = `/treatment/${slug.join('/')}`;
  const doc = docByPath(path);
  if (!doc) return {};
  const description = metaDesc(path, doc.description);
  /* 대표 사진 = 화면·구조화 데이터와 같은 사진(lib/pageHero) */
  const fig = pageHero(doc);
  const hero = fig ? figSize(fig.key) : null;
  return {
    title: doc.metaTitle ? { absolute: doc.metaTitle } : doc.title,
    description,
    keywords: doc.keywords,
    alternates: alt(path),
    openGraph: og({
      title: doc.metaTitle ?? doc.title,
      description,
      path,
      images: fig && hero ? [{ url: figSrc(fig.key), width: hero.w, height: hero.h, alt: fig.alt }] : undefined,
    }),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const doc = docByPath(`/treatment/${slug.join('/')}`);
  if (!doc) notFound();
  /* 턱관절 허브와 하위 6쪽은 전용 화면(components/TmjPage, 경로별로 구역을 고른다) — 데이터·FAQ·스키마는 같은 Doc 을 쓴다 */
  if (doc.hub === '/treatment/tmj') return <TmjPage doc={doc} />;
  /* 내비게이션 임플란트·맞춤 임플란트 — 같은 전용 화면(components/CustomImplantPage)에서 part 로 나눈다(2026-09-29 다시 분리) */
  if (doc.path === '/treatment/implant/navigation') return <CustomImplantPage doc={doc} part="navigation" />;
  if (doc.path === '/treatment/implant/custom') return <CustomImplantPage doc={doc} part="custom" />;
  return <DocPage doc={doc} />;
}
