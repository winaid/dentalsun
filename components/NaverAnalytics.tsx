'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

type Wcs = { wcs?: unknown; wcs_add?: Record<string, string>; wcs_do?: () => void };

/**
 * 네이버 애널리틱스 — 사이트 안 이동(링크 눌러 쪽 바뀜)을 한 번씩 센다(shop components/NaverAnalytics 와 같은 것).
 * 처음 연 쪽은 layout 의 네이버 공식 스크립트(components/Analytics NaverAnalyticsTags)가 세므로 첫 렌더는 건너뛴다(두 번 세지 않게).
 * ⚠️ /admin 은 세지 않는다(GA 와 같게).
 */
export function NaverAnalytics({ id }: { id: string }) {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (path?.startsWith('/admin')) return;
    const w = window as unknown as Wcs;
    w.wcs_add = w.wcs_add || {};
    w.wcs_add.wa = id;
    if (w.wcs && w.wcs_do) w.wcs_do();
  }, [path, id]);
  return null;
}
