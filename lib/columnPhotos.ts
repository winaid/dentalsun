import { callGeminiJson } from '@/lib/adminGemini';
import { figSize } from '@/lib/docs';

/**
 * 자동 칼럼 사진 — 병원 실사만 (2026-12-07 본부장 "콘텐츠를 조금 더 신경써 주면, 블로그 내용을 사진과 함께").
 *
 * ★ 왜 이 목록인가 — 네이버 블로그(sundent21)의 실사는 홈페이지 촬영본과 같은 사진이라 이미 public/img 에 있다.
 *   블로그의 글자 든 안내 카드('디지털 가이드 vs 일반 임플란트' 비교표, '최상의 진료' 문구)는 자동 글에 붙이면
 *   의료광고 심의에 걸릴 수 있어 넣지 않는다. 수상 현수막·인증서·상품 사진·AI 인물·치료 전후 사진도 뺐다.
 * ★ tags 는 lib/adminGemini CATEGORIES 와 같은 이름. 'any' 는 어느 글에나 맞는 진료실·상담 사진.
 * ⚠️ 사진 설명(alt)에 의료진 이름을 쓰지 않는다 — 자동 글 규칙("대표원장" "의료진" 으로만)과 같게.
 */
export type PoolPhoto = { key: string; alt: string; tags: string[] };

export const COLUMN_PHOTOS: PoolPhoto[] = [
  { key: 'sun/consult-monitor', alt: '모니터의 검사 화면을 가리키며 환자에게 설명하는 대표원장', tags: ['any', '치과 선택', '보험 틀니·임플란트', '임플란트', '자연치아 살리기'] },
  { key: 'sun/doctor-arms', alt: '진료실에서 팔짱을 끼고 선 대표원장', tags: ['any', '치과 선택'] },
  { key: 'sun/hero-loupe', alt: '확대경을 쓰고 수술하는 대표원장', tags: ['임플란트', '사랑니'] },
  { key: 'sun/hero-scan', alt: '구강스캐너로 치아를 스캔하며 모니터의 3D 치열을 확인하는 대표원장', tags: ['임플란트', '심미치료', '보험 틀니·임플란트'] },
  { key: 'sun/hero-surgery', alt: '수술실에서 함께 수술하는 의료진', tags: ['임플란트'] },
  { key: 'sun/hero-tmj', alt: '턱관절 도해 화면과 두개골 모형으로 환자에게 설명하는 대표원장', tags: ['턱관절'] },
  { key: 'sun/tmj-explain-monitor', alt: '모니터의 두개골·턱관절 도해를 짚어 가며 환자에게 설명하는 대표원장', tags: ['턱관절'] },
  { key: 'sun/tmj-explain-skull', alt: '두개골 모형을 들고 턱관절 구조를 설명하는 대표원장', tags: ['턱관절'] },
  { key: 'sun/treat-loupe', alt: '확대경을 쓰고 진료하는 대표원장', tags: ['any', '자연치아 살리기', '잇몸·예방', '사랑니', '심미치료'] },
  { key: 'place/place01', alt: '광화문 선치과 진료실 복도', tags: ['any', '치과 선택'] },
  { key: 'place/place03', alt: '파노라마 화면이 걸린 진료실', tags: ['any', '잇몸·예방'] },
  { key: 'place/place04', alt: '모니터와 장비가 갖춰진 진료 의자', tags: ['any', '자연치아 살리기', '무통치료'] },
  { key: 'place/place05', alt: '수술실 입구', tags: ['임플란트', '사랑니'] },
  { key: 'place/place06', alt: '수술 장비가 놓인 수술실', tags: ['임플란트'] },
  { key: 'place/place08', alt: '3D CT 촬영 장비', tags: ['임플란트', '사랑니', '턱관절', '치과 선택'] },
  { key: 'place2/doctor-scan', alt: '구강스캐너로 스캔하며 벽 모니터의 3D 영상을 확인하는 대표원장', tags: ['임플란트', '심미치료', '보험 틀니·임플란트'] },
  { key: 'place2/entrance', alt: '광화문 선치과 입구', tags: ['any', '치과 선택'] },
  { key: 'place2/physio-room', alt: '턱관절 물리치료 장비가 있는 진료실', tags: ['턱관절'] },
  { key: 'place2/reception', alt: '광화문 선치과 접수 데스크', tags: ['any', '치과 선택', '보험 틀니·임플란트'] },
  { key: 'place2/surgery-color', alt: '확대경을 쓰고 임플란트 수술을 하는 대표원장', tags: ['임플란트'] },
  { key: 'place2/treatment-bays', alt: '유리벽으로 나뉜 진료실', tags: ['any', '잇몸·예방', '무통치료'] },
  { key: 'place2/waiting', alt: '광화문 선치과 대기실', tags: ['any', '치과 선택'] },
  { key: 'orig/mta-hero', alt: '확대경을 쓰고 신경치료를 하는 대표원장', tags: ['자연치아 살리기'] },
  { key: 'orig/pain-hero', alt: '컴퓨터 제어 마취기를 쓰며 진료하는 대표원장', tags: ['무통치료'] },
  { key: 'orig/wisdom-doctor', alt: '확대경을 쓰고 사랑니를 발치하는 대표원장', tags: ['사랑니'] },
  { key: 'orig/wisdom-ct-screen', alt: '사랑니와 신경의 위치를 보는 CT 화면', tags: ['사랑니'] },
  { key: 'orig/endo-hero', alt: '초음파 근관 세척 기구를 든 손', tags: ['자연치아 살리기'] },
  { key: 'orig/tmj-hero', alt: '확대경을 쓰고 진료하는 대표원장', tags: ['턱관절', '자연치아 살리기'] },
  { key: 'orig/denture-hero', alt: '보철물을 다듬는 대표원장', tags: ['보험 틀니·임플란트', '심미치료'] },
  { key: 'orig/intro-hero', alt: '구강스캐너 영상을 모니터로 확인하며 진료하는 대표원장', tags: ['임플란트', '심미치료'] },
  { key: 'orig/intro-p01-scan-monitor', alt: '모니터에 띄운 3D 구강 스캔 영상', tags: ['임플란트', '심미치료', '보험 틀니·임플란트'] },
  { key: 'equip/airflow', alt: '에어플로우 스케일링 장비', tags: ['잇몸·예방', '무통치료'] },
];

const POOL_KEYS = new Set(COLUMN_PHOTOS.map((p) => p.key));
const byKey = (k: string) => COLUMN_PHOTOS.find((p) => p.key === k);
export const photoSrc = (key: string) => `/img/${key}.webp`;
/** '/img/sun/x.webp' → 'sun/x' (목록에 없는 경로면 '') */
export const keyOfSrc = (src?: string) => (src && /^\/img\/(.+)\.webp$/.test(src) ? src.replace(/^\/img\/|\.webp$/g, '') : '');

export type ClinicalMeta = { slug: string; title: string; summary?: string; category?: string; kind?: string };
export type ColumnMedia = {
  image: string;
  imageAlt: string;
  images: Array<{ src: string; alt: string; w: number; h: number }>;
  /** 관련 임상 사례(content/clinical 의 slug) — 맞는 것이 없으면 없음 */
  clinical?: string;
  /** 무엇이 고른 것인지 — 기록용 */
  by: 'ai' | 'rule';
};

/** 규칙으로 고르기 — AI 가 실패했을 때. 분류에 맞는 사진 → 'any' 순, 최근 글이 쓴 사진은 뒤로. */
export function ruleMedia(category: string | undefined, recent: string[], seed: string): ColumnMedia {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rank = (p: PoolPhoto) => (recent.includes(p.key) ? 1 : 0);
  const rotate = <T,>(a: T[]) => (a.length ? [...a.slice(h % a.length), ...a.slice(0, h % a.length)] : a);
  const own = rotate(COLUMN_PHOTOS.filter((p) => category && p.tags.includes(category))).sort((a, b) => rank(a) - rank(b));
  const any = rotate(COLUMN_PHOTOS.filter((p) => p.tags.includes('any') && !own.includes(p))).sort((a, b) => rank(a) - rank(b));
  const pick = [...own, ...any].slice(0, 3);
  return toMedia(pick.map((p) => p.key), undefined, 'rule');
}

function toMedia(keys: string[], clinical: string | undefined, by: 'ai' | 'rule'): ColumnMedia {
  const [cover, ...body] = keys.map((k) => byKey(k)!).filter(Boolean);
  return {
    image: photoSrc(cover.key),
    imageAlt: cover.alt,
    images: body.slice(0, 2).map((p) => {
      const s = figSize(p.key);
      return { src: photoSrc(p.key), alt: p.alt, w: s?.w ?? 1600, h: s?.h ?? 1067 };
    }),
    ...(clinical ? { clinical } : {}),
    by,
  };
}

/**
 * AI 로 고르기 — 글의 소제목에 맞는 실사 세 장(대표 1 + 본문 2)과 관련 임상 사례 하나(없으면 없음).
 * ★ '글 판별은 규칙 말고 AI'(오너 10-26) — 어느 사례가 이 글과 이어지는지는 낱말 겹침으로 못 가린다.
 * ★ 응답은 목록 안의 값만 받는다(지어낸 키·주소는 버림). 모자라면 규칙으로 채운다.
 */
export async function chooseMedia(
  key: string,
  post: { title: string; summary?: string; category?: string; html: string },
  clinical: ClinicalMeta[],
  recent: string[],
  seed: string,
): Promise<ColumnMedia> {
  const heads = [...post.html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
  const cases = clinical.filter((c) => c.kind === 'clinical');
  const text = [
    '치과 블로그 글에 붙일 병원 실제 사진과 관련 임상 사례를 고릅니다.',
    '',
    `제목: ${post.title}`,
    `분류: ${post.category || '(없음)'}`,
    `요약: ${post.summary || ''}`,
    `소제목: ${heads.join(' / ') || '(없음)'}`,
    '',
    '## 사진 목록 (key — 무엇이 찍혔는지)',
    ...COLUMN_PHOTOS.map((p) => `- ${p.key} — ${p.alt}`),
    '',
    `## 최근 글이 이미 쓴 사진 (되도록 피함): ${recent.join(', ') || '(없음)'}`,
    '',
    '## 임상 사례 목록 (slug — 제목)',
    ...cases.map((c) => `- ${c.slug} — ${c.title}`),
    '',
    '## 고르는 법',
    '- photos: 서로 다른 key 세 개. 첫째는 대표 사진(글 전체 주제), 둘째·셋째는 소제목 순서대로 그 내용에 맞는 사진.',
    '  우선순위: ① 글 내용과 맞을 것 — 어긋나는 사진(예: 턱관절 글에 임플란트 수술, 스케일링 글에 구강스캐너, 술·음식 글에 마취기)은 고르지 않습니다. ② 맞는 것이 적으면 진료실·상담·대표원장 사진으로 채웁니다. ③ 그 안에서 최근 글이 쓴 사진은 되도록 피합니다(①보다 앞서지 않음).',
    '- clinical: 이 글이 다루는 치료와 **같은 치료**를 실제로 한 임상 사례의 slug 하나. 치료 이름이 같아야 합니다(임플란트↔임플란트, 신경치료↔신경치료·치근단 치료, 충치 치료↔충치·레진, 크라운↔크라운, 미백↔미백, 이악물기·턱관절↔턱관절). 비슷한 부위·증상일 뿐 치료가 다르면(예: 스케일링 글에 잇몸 고름 발치 사례, 라미네이트 글에 충치 레진 사례, 보험 틀니 글에 임플란트 사례) 빈 문자열. 애매하면 빈 문자열.',
    '',
    'JSON: { photos: [key, key, key], clinical: "slug 또는 빈 문자열" }',
  ].join('\n');
  try {
    const r = await callGeminiJson<{ photos: string[]; clinical: string }>(
      key,
      text,
      { type: 'OBJECT', properties: { photos: { type: 'ARRAY', items: { type: 'STRING' } }, clinical: { type: 'STRING' } }, required: ['photos', 'clinical'] },
      0.2,
    );
    const keys = [...new Set((r.photos || []).map((k) => String(k).trim()).filter((k) => POOL_KEYS.has(k)))].slice(0, 3);
    const fill = ruleMedia(post.category, [...recent, ...keys], seed);
    for (const src of [fill.image, ...fill.images.map((i) => i.src)]) if (keys.length < 3 && !keys.includes(keyOfSrc(src))) keys.push(keyOfSrc(src));
    const c = cases.some((x) => x.slug === r.clinical) ? r.clinical : undefined;
    return toMedia(keys, c, 'ai');
  } catch {
    return ruleMedia(post.category, recent, seed);
  }
}
