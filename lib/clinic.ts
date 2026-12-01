/**
 * 광화문선치과의원 — 병원 정보 단일 소스(single source of truth).
 *
 * ★ 이 파일이 사이트 전체의 유일한 사실 출처다.
 *   전화번호·주소·진료시간은 화면 여러 곳(헤더, 푸터, 오시는 길, JSON-LD, llms.txt)에 나간다.
 *   두 벌로 적으면 반드시 어긋난다. 여기서만 고친다.
 *
 * ★★ 출처 원칙 ★★
 *   모든 값은 기존 홈페이지(dentalsun.co.kr, 2026-09-08 확인)에 적혀 있던 것이다.
 *   VERIFIED = 기존 홈페이지 본문·푸터·배너에서 그대로 옮긴 값.
 *   UNVERIFIED = 홈페이지에 없어서 아직 확인 못 한 값 — **추측으로 채우지 않는다.**
 *   확인 안 된 값은 화면에서 빠지고 JSON-LD 에서도 빠진다.
 */

export const CLINIC = {
  /** VERIFIED — 푸터 상호명 */
  name: '광화문선치과의원',
  shortName: '광화문 선치과',
  nameEn: 'SUN DENTAL CLINIC',

  /** VERIFIED — 기존 홈페이지 치과소개 첫 배너 문구 */
  tagline: '환자중심의 디지털 치과 진료',
  /*
   * 푸터·메타 설명에 나가는 한 줄. 앞에 지역명을 둔다 — 전 페이지 푸터에 한 번씩 실려
   * 지역 검색에 잡히는 자리다.
   */
  description:
    '서울 중구 세종대로, 광화문역 5호선 6번 출구 도보 2분 광화문선치과의원입니다. 내비게이션·풀아치 디지털 임플란트, 턱관절 치료, 무통·저자극 시스템, MTA 신경치료로 자연치아를 지키는 진료를 합니다.',
  /* 푸터 첫 문단 — 2026-11-02 원장 PPT(홈페이지 261030) 2쪽 '시청역 1,2호선 3번 출구 도보 5분 추가'(원장 글 그대로).
     메타 설명(description)은 80자에서 잘려 진료 낱말이 밀려나므로 푸터에만 넣는다. */
  footerDescription:
    '서울 중구 세종대로, 광화문역 5호선 6번 출구 도보 2분, 시청역 1,2호선 3번 출구 도보 5분 광화문선치과의원입니다. 내비게이션·풀아치 디지털 임플란트, 턱관절 치료, 무통·저자극 시스템, MTA 신경치료로 자연치아를 지키는 진료를 합니다.',

  phone: '02-734-8272',
  phoneHref: 'tel:027348272',
  /** VERIFIED — 푸터 */
  fax: '02-720-8272',

  /**
   * VERIFIED — 기존 홈페이지 퀵메뉴·상담 메뉴가 실제로 연결하던 채널.
   * ★ 네이버 예약은 지역 검색(GEO)에 직접 기여한다 — 플레이스와 연결된 예약이라
   *   여기로 들어온 예약이 플레이스 지표로 쌓인다.
   */
  booking: {
    naver: 'https://booking.naver.com/booking/13/bizes/610939',
    /* 네이버 톡톡(talk.naver.com/ct/w4mcd2)은 2026-09-21 오너 "이제 안 한대" 로 사이트 전체에서 뺐다 — 되살리려면 git 이력 */
    /** 치료후기 메뉴 → 네이버 플레이스 방문자 리뷰 (플레이스 ID 37932471) */
    naverReview: 'https://m.place.naver.com/hospital/37932471/review/visitor',
  },

  /**
   * 지도 서비스의 이 병원 항목 — 기존 홈페이지 오시는 길에 심어져 있던 카카오맵 ID 와
   * 치료후기 링크에 들어 있던 네이버 플레이스 ID 에서 얻었다. sameAs 로 나간다.
   */
  maps: {
    naverPlace: 'https://map.naver.com/p/entry/place/37932471',
    /* 2026-10-20 카카오맵 검색 '광화문선치과' 결과 하나 = 624215116(세종대로 135-9 3층·02-734-8272·리뷰 557). 옛 홈페이지 ID 733212103 은 검색에 안 나온다 */
    kakaoPlace: 'https://place.map.kakao.com/624215116',
  },

  address: {
    /** VERIFIED — 푸터 */
    full: '서울시 중구 세종대로 135-9, 3층',
    street: '세종대로 135-9',
    floor: '3층',
    /** VERIFIED — 치과소개 "세종로 파출소 뒤편".
     *  2026-10-08 원장 요청으로 '투썸플레이스 건물' 표기를 뺐다(옛 홈 배너에 있던 말). 지도 옆·꼬리말·FAQ·llms 모두 이 값을 쓴다 — 다시 넣지 말 것. */
    landmark: '세종로 파출소 뒤편',
    locality: '중구',
    region: '서울특별시',
    country: 'KR',
    /** UNVERIFIED — 우편번호는 홈페이지에 없다. 확인 전까지 비워 둔다. */
    postalCode: '',
  },

  /** VERIFIED — 푸터 */
  bizNo: '452-95-01400',
  /** VERIFIED — 푸터 "대표자 : 양대일" */
  director: '양대일',

  /**
   * VERIFIED — 기존 홈페이지 머리말의 역 안내 배지(그림) 그대로.
   *   5호선 광화문역 6번 출구 도보 2분 / 1호선 시청역 3번 출구 도보 5분 / 2호선 시청역 3번 출구 도보 5분
   */
  /* 노선 색 = 서울 지하철 공식 노선색(1호선 #0052A4 · 2호선 #00A84D · 5호선 #996CAC) — 2026-11-03 오너 "역 색깔에 맞춰서, 딱 알 수 있게" */
  transit: [
    { line: '5호선', station: '광화문역', exit: '6번 출구', walk: '도보 2분', color: '#996CAC' },
    { line: '1호선', station: '시청역', exit: '3번 출구', walk: '도보 5분', color: '#0052A4' },
    { line: '2호선', station: '시청역', exit: '3번 출구', walk: '도보 5분', color: '#00A84D' },
  ],
  nearestStation: '5호선 광화문역 6번 출구 도보 2분',

  /** VERIFIED — 홈 하단 "주차안내 : 코리아나 호텔 야외주차장 무료주차" */
  parking: { place: '코리아나 호텔 야외주차장', fee: '무료주차' },

  /** 검색·지역 신호용 지역명 */
  serviceArea: ['광화문', '서울 중구', '종로', '시청', '세종대로'],

  /** VERIFIED — 기존 홈페이지 유튜브 임베드 4편(ID 순서 그대로) */
  videos: [
    { id: '0U9Sm-aEung', title: '광화문 선치과의 디지털 임플란트 — 치료과정 살펴보기', thumb: '/img/video/you-1.webp' },
    { id: 'm2PbHPf0xLM', title: '하루에 완성되는 디지털 임플란트 — 치료과정 살펴보기', thumb: '/img/video/you-2.webp' },
    { id: 'YpRmFDXzq6Y', title: '동영상으로 살펴보는 디지털 풀아치 임플란트 CHAPTER 01', thumb: '/img/video/you-3.webp' },
    { id: 'Et2t4Xt_RQo', title: '동영상으로 살펴보는 디지털 풀아치 임플란트 CHAPTER 02', thumb: '/img/video/you-4.webp' },
  ],

  /** 배포 주소 — Vercel 기본 도메인. 커스텀 도메인을 붙이면 여기만 바꾼다. */
  url: process.env.SITE_URL?.replace(/\/$/, '') || 'https://dentalsun-cyan.vercel.app',
} as const;

/** 역별로 묶은 오시는 길 — 같은 역·같은 출구는 한 줄(시청역 1·2호선). 머리말 알약·오시는 길·홈 첫 화면이 같이 쓴다 */
export const STATIONS = CLINIC.transit.reduce<Array<{ station: string; exit: string; walk: string; lines: Array<{ n: string; color: string }> }>>((acc, t) => {
  const n = t.line.replace('호선', '');
  const hit = acc.find((s) => s.station === t.station && s.exit === t.exit);
  if (hit) hit.lines.push({ n, color: t.color });
  else acc.push({ station: t.station, exit: t.exit, walk: t.walk, lines: [{ n, color: t.color }] });
  return acc;
}, []);

/**
 * 진료시간 — VERIFIED (홈 하단 안내 + 치과소개 진료시간 표).
 *
 *   월·수·금 10:00–19:00 / 화·목 10:00–21:00(야간) / 토 10:00–14:00
 *   점심시간 13:30–14:30 (토요일은 점심시간 없이 진료)
 *   2·4째주 토요일 진료 · 일요일/공휴일 휴진 · 대체공휴일 정상진료
 *
 * ⚠️ 토요일은 **2·4째주** 진료(오너 확정 2026-09-09, 옛 홈페이지 진료시간 안내 "2, 4째주 토요일 진료합니다" 그대로).
 *    달마다 일정표(MONTHLY_NOTICE)로 다시 확인한다 — 월 일정이 우선.
 *    그래서 구조화 데이터(openingHoursSpecification)에는 토요일을 **넣지 않는다** — 지도가
 *    휴진 토요일에 '진료 중' 이라고 답하면 환자가 헛걸음한다.
 */
export interface HourRow { day: string; ko: string; open: string; close: string; note?: string; biweekly?: boolean }
/** short = 좁은 자리(첫 화면 띠)용 아주 짧은 단서. note 는 표에 쓰는 긴 설명 */
export interface HourDisplay { label: string; time: string; note?: string; short?: string }
export const HOURS: { lunch: { start: string; end: string }; rows: HourRow[]; display: HourDisplay[]; closed: string } = {
  lunch: { start: '13:30', end: '14:30' },
  rows: [
    { day: 'Monday', ko: '월요일', open: '10:00', close: '19:00' },
    { day: 'Tuesday', ko: '화요일', open: '10:00', close: '21:00', note: '야간진료' },
    { day: 'Wednesday', ko: '수요일', open: '10:00', close: '19:00' },
    { day: 'Thursday', ko: '목요일', open: '10:00', close: '21:00', note: '야간진료' },
    { day: 'Friday', ko: '금요일', open: '10:00', close: '19:00' },
    { day: 'Saturday', ko: '토요일', open: '10:00', close: '14:00', note: '2·4째주 진료 · 점심시간 없음', biweekly: true },
  ],
  /** 화면에 보여 주는 묶음 표기 — 기존 홈페이지 표기 순서 그대로 */
  display: [
    { label: '월 · 수 · 금', time: '10:00 – 19:00' },
    { label: '화 · 목', time: '10:00 – 21:00', note: '야간진료', short: '야간' },
    { label: '토요일', time: '10:00 – 14:00', note: '2·4째주 진료 · 점심시간 없음', short: '2·4주' },
    { label: '점심시간', time: '13:30 – 14:30' },
  ],
  closed: '일요일 · 공휴일 휴진 (대체공휴일 정상진료)',
};

/**
 * 이달의 진료 일정 — 기존 홈페이지 팝업(dentalsun.co.kr/img/10.jpg, 병원이 2026-09-29 올림)에서 옮김. VERIFIED.
 * ⚠️ 달이 바뀌면 이 표를 바꾼다. 지난 달 일정이 그대로 남으면 틀린 안내가 된다(2026-10-07 점검: 10월에 9월 일정이 9곳에 걸려 있었음).
 *    1·3·5째 토요일은 원래 쉬는 날이지만 병원 그림에 휴진으로 적혀 있어 그대로 옮긴다.
 */
export const MONTHLY_NOTICE = {
  // 2026-12-01 병원 '12월 진료일정' 그림(팝업과 같은 것)에서 옮김 — 본부장 "12월로 바꿔 주세요"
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
} as const;

/**
 * 확인 안 된 값. 화면에도 스키마에도 나가지 않는다(verified: false 인 동안).
 * geo: 2026-11-03 확인 — 네이버 지역 검색 공식 API(openapi.naver.com/v1/search/local) '광화문선치과의원' 결과의 좌표
 *   (mapx 1269763175 · mapy 375688261, 주소 '세종대로 135-9 충방빌딩 3층' 일치). 구글 권장 = 소수점 5자리 이상.
 */
export const UNVERIFIED = {
  geo: { verified: true, lat: 37.5688261, lng: 126.9763175 },
  email: { verified: false, value: '' },
} as const;

/**
 * 기존 홈페이지에 있던 병원 강점 문구 — 홈 첫 화면과 소개에 쓴다. 전부 원문.
 */
export const STRENGTHS = [
  /* 2026-09-29 원장 피드백으로 다시 씀 — 병원이 스스로 내세우는 축(1:1 책임진료·원칙 진료·디지털·감염관리)으로. '빠르고 정확한'·'최우선' 같은 단정은 뺐다 */
  /* 2026-09-29 오후 오너 "용어가 너무 전문적" + 이 카드들 줄바꿈 지적 → 01·03 을 쉬운 말로 짧게(뜻은 그대로). 좁은 카드(≈17자)라 긴 나열을 뺐다 */
  /*
   * 2026-10-06 원장 PPT 53쪽 — 카드 02 제목(카톡 '02번'), 카드 05 신설, "사진 추가 필요"(54쪽 예시처럼 카드마다 사진).
   * 사진(fig)은 홈 카드에서만 쓴다. 카드 문장이 말하는 장면을 병원 실사에서 골랐고, 03 만 54쪽 '사진 예시'(반투명 턱뼈 렌더)와 같은 결의
   * AI 도해(illust/why-digital, gpt-image-2, 원본 C:/tmp/sun-ppt-1006/gen)다. pos = 4:3 칸에서 얼굴·대상이 잘리지 않는 자리.
   * 홈 위생 구역이 이미 쓰는 scene/sterile·sterile2 와 첫 화면 hero-* 는 겹치지 않게 뺐다.
   * 04 소독기는 4:3 흰 판에 구운 fit/why-inos(cover) — 예전엔 원본을 contain+여백으로 넣어 혼자 작게 보였다(2026-10-28 전체 점검, 19쪽 '사이즈 맞춰서' 꼴).
   */
  { title: '대표원장 1:1 책임진료', desc: '첫 상담부터 수술과 정기검진까지 대표원장이 직접 진료합니다. 진료 중간에 담당 의사가 바뀌지 않습니다.', fig: { key: 'sun/treat-loupe', alt: '확대경을 쓰고 환자를 직접 치료하는 양대일 대표원장', pos: 'object-[38%_50%]' } },
  { title: '정확한 진단, 정직한 진료', desc: '검사 영상과 사진으로 현재 상태를 먼저 보여 드립니다. 살릴 수 있는 치아인지부터 확인하고, 필요한 치료만 단계별로 권해 드립니다.', fig: { key: 'sun/consult-monitor', alt: '모니터의 검사 화면을 가리키며 환자에게 설명하는 양대일 대표원장', pos: 'object-[55%_50%]' } },
  { title: '3D 디지털 진단·수술', desc: '3D CT와 구강스캐너로 뼈와 신경의 위치를 먼저 확인하고, 모의 수술부터 보철 제작까지 디지털로 이어서 진행합니다.', fig: { key: 'illust/why-digital', alt: '반투명한 턱뼈 속에 계획한 위치대로 나란히 식립한 임플란트 세 개를 보여 주는 3D 도해', pos: 'object-center' } },
  { title: '멸균·감염 관리', desc: '모든 진료 기구를 멸균해 1인 1기구로 사용하고, 치과위생사 면허를 가진 진료 스태프가 진료를 보조합니다.', fig: { key: 'fit/why-inos', alt: '진료 기구를 소독하는 INOS 실시간 소독기', pos: 'object-center' } },
  { title: '정기검진 및 사후관리', desc: '치료가 끝난 뒤에도 안내한 주기에 맞춰 정기검진을 하며, 보철과 잇몸 상태를 대표원장이 직접 확인합니다.', fig: { key: 'sun/circle-experience', alt: '진료 의자에 앉은 환자의 상태를 확인하는 양대일 대표원장', pos: 'object-[50%_30%]' } },
] as const;

/** 위생관리 항목 — 홈 배너 원문 */
export const HYGIENE = [
  '모든 진료 기구 멸균 소독 진행',
  '개별 포장된 1인 1기구 사용',
  '의료용 장갑, 마스크 착용',
  '정수 및 살균 처리 된 위생수 사용',
  '공기살균기 에어로사이드 사용',
] as const;

/** 의료 정보 고지 — 모든 진료 페이지 하단 */
export const MEDICAL_DISCLAIMER =
  '이 페이지의 내용은 일반적인 치과 진료 정보이며 개별 환자의 진단과 치료를 대신하지 않습니다. 치료 방법·기간·결과는 구강 상태에 따라 달라질 수 있으며, 모든 의료 행위에는 부작용이 따를 수 있습니다. 정확한 진단은 내원 후 검사로 가능합니다.';
