import type { Doc, Fig } from '@/lib/docs';
import { TMJ_HERO } from '@/lib/content/tmjLanding';

/**
 * 쪽의 대표 사진 하나 — 구조화 데이터(MedicalWebPage·ImageObject)와 검색·공유 대표 사진(og:image)이 같은 것을 쓴다.
 *
 * 2026-12-07 본부장 "턱관절 쪽 검색 결과 사진이 흑백에 잘린 듯" — og:image 는 문서의 hero(옛 원본 조각)를,
 * 화면·구조화 데이터는 DOC_AI 를 써서 둘이 어긋나 있었다. 이제 화면 렌더러(DocPage·TmjPage·CustomImplantPage)와
 * generateMetadata 가 모두 pageHero() 하나만 부른다.
 */

/** 문서 경로별 대표 AI 사진 — 원본 사진이 없거나 반복될 때 hero 로 쓴다. (components/DocPage 에서 옮김) */
export const DOC_AI: Record<string, string> = {
  '/treatment/implant': 'sun/surgery-loupe',
  '/treatment/implant/navigation': 'orig/misc-nav-implant-set',
  /* 2026-09-29 원장 피드백 11번: 이해가 잘 되는 이미지로 — 원장이 예로 든 이고운 첫 화면처럼 보철·임플란트가 한눈에 보이는 렌더 */
  '/treatment/implant/full-arch': 'illust/fullarch-hero',
  '/treatment/implant/uv': 'ai/implant-uv',
  '/treatment/implant/prf': 'ai/implant-prf',
  '/treatment/implant/warranty': 'ai/implant-warranty',
  '/treatment/tmj': 'sun/tmj-explain-skull-2',
  '/treatment/tmj/symptoms': 'ai/tmj-symptoms',
  '/treatment/tmj/treatments': 'place/place04',
  '/treatment/aesthetic': 'ai/aesthetic-hub',
  '/treatment/aesthetic/prosthetics': 'ai/aesthetic-prosthetics',
  '/treatment/aesthetic/whitening': 'ai/aesthetic-whitening',
  '/treatment/insurance': 'ai/insurance-hub',
  '/treatment/insurance/denture': 'ai/insurance-denture',
  '/treatment/insurance/implant': 'ai/insurance-implant',
  '/treatment/wisdom-tooth': 'orig/wisdom-doctor',
  '/treatment/natural-tooth': 'orig/mta-hero',
  '/treatment/natural-tooth/mta': 'orig/mta-hero',
  '/treatment/natural-tooth/endosonic': 'orig/endo-handpiece',
  '/treatment/painless': 'ai/painless-hub',
  '/treatment/painless/anesthesia': 'orig/pain-nopain',
  '/treatment/painless/airflow': 'fit/airflow-device',
  '/insight': 'ai/insight-hub',
};

/** DOC_AI 사진의 설명 — 문서의 hero.alt 는 옛 사진(DOC_AI 로 바꾸기 전)을 설명하는 것이 많아, 사진과 맞는 설명을 따로 둔다.
 *  사이트 다른 곳(lib/content·heroCollage)에서 이미 쓰는 설명을 그대로 옮겼고, 없던 것(*)만 새로 적었다. */
const DOC_AI_ALT: Record<string, string> = {
  '/treatment/implant/warranty': '접수 데스크에서 보증서를 건네받는 손',
  '/treatment/aesthetic/prosthetics': '웃는 앞니 옆에 보철 색상 견본을 대어 보는 모습', // *
  '/treatment/aesthetic/whitening': '치아 옆에 색상 견본인 쉐이드 가이드를 대어 보는 모습',
  '/treatment/insurance': '상담 중 의료진이 어르신의 손을 잡고 이야기를 듣는 모습', // *
  '/treatment/insurance/denture': '부분 틀니를 두 손으로 살펴보는 어르신의 손',
  '/treatment/insurance/implant': '진료 의자에 앉은 어르신의 어깨에 손을 얹고 안내하는 의료진', // *
  '/treatment/wisdom-tooth': '확대경을 쓰고 사랑니를 발치하는 원장',
  '/treatment/natural-tooth/endosonic': '엔도소닉 초음파 세척기 핸드피스',
  '/treatment/painless': '진료 의자에 편안히 기대어 앉은 환자', // *
  '/treatment/painless/anesthesia': '컴퓨터 제어 무통마취기 NO PAIN III 장비',
};

/** 내비게이션·맞춤 임플란트 전용 화면(CustomImplantPage)의 첫 화면 사진 (components/CustomImplantPage 에서 옮김) */
export const CUSTOM_IMPLANT_HERO = { navigation: 'place2/doctor-scan', custom: 'illust/custom-abutment-seal' } as const;

export function pageHero(doc: Doc): Fig | undefined {
  const alt = doc.hero?.alt ?? doc.title;
  /* 턱관절 허브·하위 쪽(TmjPage) — 문서가 지정한 사진, 없으면 턱관절 대표 실사 */
  if (doc.hub === '/treatment/tmj') return doc.hero ?? TMJ_HERO.fig;
  if (doc.path === '/treatment/implant/navigation') return { key: CUSTOM_IMPLANT_HERO.navigation, alt: '구강스캐너로 스캔하며 모니터의 3D 치열 모형을 확인하는 양대일 대표원장' };
  if (doc.path === '/treatment/implant/custom') return { key: CUSTOM_IMPLANT_HERO.custom, alt };
  const ai = DOC_AI[doc.path];
  if (ai) return { key: ai, alt: DOC_AI_ALT[doc.path] ?? alt };
  return doc.hero;
}
