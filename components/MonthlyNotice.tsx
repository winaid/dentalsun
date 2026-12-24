'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { noticeOf, type MonthlyNotice } from '@/lib/monthlyNotice';

/**
 * 이달의 진료일정 — 사이드바 카드와 /visit 구역. 일정은 lib/monthlyNotice.ts.
 * 쪽은 빌드할 때 한 번 만들어지므로, 받은 달(initial)로 먼저 그리고 방문자 브라우저가 오늘 날짜로 다시 고른다.
 */
function useNotice(initial: MonthlyNotice) {
  const [notice, setNotice] = useState(initial);
  useEffect(() => {
    setNotice((n) => {
      const now = noticeOf();
      return now.month === n.month ? n : now;
    });
  }, []);
  return notice;
}

/** 오른쪽 사이드바 — 날짜 | 내용 을 줄마다 표처럼(오너 2026-09-11: "줄바꿈 잘 해줘 표처럼"). 한 줄에 · 로 이어 붙였더니 어디서 끊기는지 안 보였다 */
export function RailNotice({ initial }: { initial: MonthlyNotice }) {
  const notice = useNotice(initial);
  return (
    <div className="mt-4 rounded-xl bg-sun-50 px-4 py-3 text-[12.5px] leading-[1.6] text-sun-700">
      <p className="font-bold">{notice.title}</p>
      <dl className="mt-1.5 divide-y divide-sun-200/70">
        {notice.items.map((it) => (
          <div key={it.dates} className="flex items-baseline justify-between gap-3 py-1">
            <dt className="shrink-0 font-semibold tabular-nums">{it.dates}</dt>
            <dd className="text-right">{it.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** /visit#notice — 제목 · 안내문(children) · 날짜 목록 · 병원이 준 그림 */
export function VisitNotice({ initial, children }: { initial: MonthlyNotice; children: ReactNode }) {
  const notice = useNotice(initial);
  return (
    <div className="wrap grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
      <div className="reveal">
        <p className="eyebrow">MONTHLY SCHEDULE</p>
        <h2 className="display-sm mt-4">{notice.title}</h2>
        {children}
        <ul className="mt-6 divide-y divide-hairline rounded-2xl border border-hairline bg-white">
          {notice.items.map((it) => (
            <li key={it.dates} className="flex items-center justify-between px-5 py-3.5 text-[16px]">
              <span className="font-semibold text-ink">{it.dates}</span>
              <span className={`font-bold ${/휴진/.test(it.label) ? 'text-sun-600' : 'text-brand-700'}`}>{it.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="reveal mx-auto w-full max-w-[520px]">
        <Image key={notice.month} src={notice.image} alt={notice.title} width={notice.width} height={notice.height} sizes="(max-width: 1024px) 100vw, 520px" className="h-auto w-full rounded-2xl border border-hairline" />
      </div>
    </div>
  );
}
