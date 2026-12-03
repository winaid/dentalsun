import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { Breadcrumb } from '@/components/ui';
import { CLINIC } from '@/lib/clinic';
import { metaDesc, alt } from '@/lib/seo';
import popupData from '@/content/popups.json';
import { isLive, todayKst, type Popup } from '@/lib/popups';

/**
 * 진행 중인 이벤트 (2026-12-03) — 첫 화면 팝업 가운데 '이벤트' 팝업만 한곳에 모아 둔다.
 *   팝업을 닫았거나 '오늘 하루 보지 않기' 를 누른 분도 다시 볼 수 있게. 내용은 /admin 팝업(content/popups.json) 그대로라 따로 고칠 것 없음.
 *   진료일정 팝업은 /visit 에 있으므로 여기엔 싣지 않는다.
 */
export const revalidate = 3600;

const TITLE = '진행 중인 이벤트';

export const metadata: Metadata = {
  title: TITLE,
  description: metaDesc('/event', `${CLINIC.name}에서 지금 진행 중인 이벤트와 기간을 안내합니다. 자세한 조건은 상담 때 다시 안내드립니다.`),
  alternates: alt('/event'),
};

export default function EventPage() {
  const today = todayKst();
  const events = (popupData.popups as Popup[]).filter((p) => isLive(p, today) && /이벤트|할인|event/i.test(p.alt));
  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-[72px] md:pt-[88px]">
        <section className="section">
          <div className="wrap max-w-[1080px]">
            <Breadcrumb trail={[{ name: TITLE, path: '/event' }]} />
            <h1 className="display-sm mt-6">{TITLE}</h1>
            <p className="mt-4 text-[16px] leading-[1.75] text-ink-soft">기간과 대상은 이벤트마다 다르며, 적용 여부와 자세한 조건은 검사와 상담 뒤 안내드립니다.</p>
            {events.length ? (
              <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {events.map((p) => (
                  <li key={p.id} className="overflow-hidden rounded-[12px] border border-hairline bg-white">
                    {p.link ? (
                      <Link href={p.link} className="block">
                        <Image src={p.image} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 639px) 100vw, 340px" className="block h-auto w-full" />
                      </Link>
                    ) : (
                      <Image src={p.image} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 639px) 100vw, 340px" className="block h-auto w-full" />
                    )}
                    <div className="border-t border-hairline px-5 py-4 text-[14.5px] leading-[1.6] text-ink-soft">
                      <p>게시 기간 {p.start.replaceAll('-', '.')} ~ {p.end.replaceAll('-', '.')}</p>
                      {p.link ? (
                        <Link href={p.link} className="mt-2 inline-flex min-h-[44px] items-center font-semibold text-brand-700 hover:underline">
                          자세히 보기 →
                        </Link>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-10 text-[16px] text-ink-soft">지금 진행 중인 이벤트가 없습니다. 문의는 전화({CLINIC.phone})로 주세요.</p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
