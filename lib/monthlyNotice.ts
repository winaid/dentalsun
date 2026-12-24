import { todayKst } from '@/lib/popups';

/**
 * 달마다의 진료 일정 — /visit#notice 와 오른쪽 사이드바 카드(ContactCard)가 쓴다. 병원이 준 '○월 진료일정' 그림(팝업과 같은 것)에서 옮긴다. VERIFIED.
 *
 * ★ 다음 달 일정을 미리 아래에 덧붙여 두면 그 달 1일 0시(한국 시간)에 저절로 바뀐다 — 방문자 브라우저가 오늘 날짜로 고르므로 재배포가 필요 없다
 *   (2026-12-24 오너 "이것도 저절로 바뀌게"). 첫 화면 팝업은 따로다 → content/popups.json.
 * ⚠️ 이번 달 것이 없으면 가장 최근 달이 그대로 남는다. 달이 바뀌기 전에 새 달을 꼭 덧붙일 것.
 */
export type MonthlyNotice = {
  /** 'YYYY-MM' */
  month: string;
  title: string;
  image: string;
  width: number;
  height: number;
  items: { dates: string; label: string }[];
};

/** 오래된 달 → 새 달 순서 */
export const MONTHLY_NOTICES: MonthlyNotice[] = [
  {
    month: '2026-12',
    title: '2026년 12월 진료일정',
    image: '/img/notice/2026-12.webp',
    width: 960,
    height: 1448,
    items: [
      { dates: '12월 12일 · 26일(토)', label: '휴진' },
      { dates: '12월 25일(금) 성탄절', label: '휴진' },
      { dates: '12월 5일 · 19일(토)', label: '정상진료 (10:00–14:00)' },
      { dates: '매주 일요일', label: '정기휴진' },
      { dates: '매주 화 · 목', label: '야간진료 (21:00까지)' },
    ],
  },
  {
    month: '2027-01',
    title: '2027년 1월 진료일정',
    image: '/img/notice/2027-01.webp',
    width: 960,
    height: 1449,
    items: [
      { dates: '1월 1일(금)', label: '휴진' },
      { dates: '1월 2일 · 16일 · 30일(토)', label: '휴진' },
      { dates: '1월 9일 · 23일(토)', label: '정상진료 (10:00–14:00)' },
      { dates: '매주 일요일', label: '정기휴진' },
      { dates: '매주 화 · 목', label: '야간진료 (21:00까지)' },
    ],
  },
];

/** 오늘 보여 줄 달 — 이번 달까지 가운데 가장 새 것 */
export function noticeOf(today = todayKst()): MonthlyNotice {
  const month = today.slice(0, 7);
  return MONTHLY_NOTICES.filter((n) => n.month <= month).at(-1) ?? MONTHLY_NOTICES[0];
}
