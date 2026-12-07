import Image from 'next/image';
import Link from '@/components/SiteLink';
import { Fragment, type ReactNode } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { HeroCollage, type CollageCard } from '@/components/HeroCollage';
import { JsonLd } from '@/components/JsonLd';
import { TmjSelfCheck } from '@/components/TmjSelfCheck';
import { CaseGallery } from '@/components/CaseGallery';
import { Compare } from '@/components/CustomImplantPage';
import { ContactBand, FaqList, MedicalNotice, Sentences, lastRowStart } from '@/components/ui';
import { ContactCard, DoctorCard } from '@/components/SideRail';
import { docCharCount, figSize, figSrc, fitsBox, type Doc, type Fig } from '@/lib/docs';
import { docByPath, docsOfHub } from '@/lib/content';
import { CASE_ORDER, casesOf } from '@/lib/caseLibrary';
import { HERO_COLLAGE, splitAccent } from '@/lib/heroCollage';
import {
  BRUX_CARE,
  BRUX_CAUSES,
  BRUX_COMPARE,
  BRUX_DAMAGE,
  BRUX_DIAGNOSIS,
  BRUX_DIAGNOSIS_FIG,
  BRUX_SELF_CHECK,
  BRUX_TREATMENT_NOTE,
  BRUX_TREATMENTS,
  BRUX_WHAT,
  SECTIONS,
  TMJ_ANATOMY,
  TMJ_ARTHRO,
  TMJ_ASYMMETRY_CAUSES,
  TMJ_ASYMMETRY_SIGNS,
  TMJ_BODY_CHAIN,
  TMJ_BODY_CHECK,
  TMJ_BODY_NOTE,
  TMJ_CAUSE_DETAIL,
  TMJ_CAUSES,
  TMJ_CONTACT,
  TMJ_DISC,
  TMJ_EQUIP,
  TMJ_FOCUS,
  TMJ_FAQ_HEAD,
  TMJ_PHYSIO,
  TMJ_LETTER,
  TMJ_AWARD,
  TMJ_HABITS,
  TMJ_HERO,
  TMJ_HERO_ITEMS,
  TMJ_HUB_HERO_ITEMS,
  TMJ_KNOWHOW,
  TMJ_PRINCIPLE,
  TMJ_PROCESS,
  TMJ_RELATED_SYMPTOMS,
  TMJ_SELF_CHECK,
  TMJ_SELF_CTA,
  TMJ_SELF_INTRO,
  TMJ_SELF_KEY,
  TMJ_SELF_PHOTO_NOTE,
  TMJ_SELF_PHOTOS,
  TMJ_SELF_TESTS,
  TMJ_SPLINT_ROLE,
  TMJ_SPLINT_TIPS,
  TMJ_STEPS,
  TMJ_SUPPORT_CARE,
  TMJ_SYMPTOMS,
  TMJ_TYPES,
  type TmjSection,
} from '@/lib/content/tmjLanding';
import { articleSchema, breadcrumbSchema, faqSchema, imageObjectSchema, itemListSchema, medicalWebPageSchema } from '@/lib/seo';
import { CLINIC } from '@/lib/clinic';
import { pageHero } from '@/lib/pageHero';

/**
 * 턱관절 — 허브 1 + 하위 3쪽이 **이 한 화면**을 쓴다. 경로별로 보여 줄 구역을 VIEWS 에서 고른다.
 *  허브(장애란): 진료 특징 → 장애란+3대 증상 → 구조(도해)·운동·관절원판 전방 변위(도해)·연관통 → 원인 → 진료 방식 → 장비 → FAQ → 하위 쪽 카드
 *  symptoms: 주요 증상 → 분류(도해) → 거울 앞 자가진단+점검표 → 전신 증상
 *  bruxism(2026-09-29 신설): 이갈이란 → 원인 → 나타나는 문제(도해) → 자가 체크 → 진단 → 치료(+기성 마우스피스와의 차이) → 생활 관리
 *  treatment: 치료 다섯 가지 → 원칙·교합안정장치·관절강 세척술·보조 치료 → 생활 관리 → 치료 경과 사례
 *  첫 화면은 하위 쪽이면 lib/heroCollage 표(카드 글은 TMJ_HERO_ITEMS), 허브면 TMJ_HERO. 구조화 데이터·FAQ 는 쪽마다의 Doc(lib/content/tmj.ts).
 *  오른쪽 사이드바: 원장 배너 · 네 쪽 안내(메뉴와 같은 순서, 지금 쪽 진하게) · 진단 과정 · 진료시간 · 질문.
 * ★ 2026-09-29 원장 피드백 16번 — 큰 장식 글자(TMJ·TMD·ANATOMY·!·?·3·5·6·FAQ·2갈래)와 영문 눈썹(MOTION·REFERRED PAIN·SELF TEST·
 *   PRINCIPLE·SUPPORT 등)을 전부 **짧은 한글 소제목(Label)** 으로 바꿨다. 한글을 큰 장식 크기로 키우면 어색해 눈썹 크기로 줄였다.
 * ★ 페이지 안 구역 이동 목차(점프 메뉴)는 두지 않는다(오너 지시) — 사이드바 안내는 메뉴와 같은 **쪽** 링크다.
 * ★ 카드에 3D 기울기(card-3d)를 쓰지 않는다(원장 피드백 5번 — 가독성을 해친다).
 */
const HERO_CARDS: [CollageCard, CollageCard, CollageCard] = [
  { fig: { key: 'sun/circle-treatment', alt: '확대경을 쓰고 치료하는 양대일 원장' }, shape: 'portrait' },
  /* 2026-11-03 새 프로필(2차수정.zip) 팔짱 사진으로 바꿈. 옛 사진 = sun/doctor-arms */
  { fig: { key: 'doctors/yang-arms', alt: '진료복을 입고 팔짱을 낀 양대일 원장' }, shape: 'wide' },
  { fig: { key: 'sun/tmj-explain-skull-2', alt: '두개골 모형으로 턱관절을 설명하는 양대일 원장' }, shape: 'std' },
];

/** 제목 — {중괄호}는 주황 강조, \n 은 줄바꿈 */
function Title({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {splitAccent(line).map((p, k) => (p.accent ? <span key={k} className="accent-sun">{p.text}</span> : <Fragment key={k}>{p.text}</Fragment>))}
        </Fragment>
      ))}
    </>
  );
}

/** 짧은 한글 소제목 — 옛 큰 장식 글자·영문 눈썹 자리. 가운데 정렬이면 양옆에, 왼쪽 정렬이면 앞에만 가는 선 */
function Label({ children, center = true, light = false }: { children: ReactNode; center?: boolean; light?: boolean }) {
  const line = <span aria-hidden className="h-px w-5 shrink-0 bg-current opacity-50 md:w-7" />;
  return (
    <p className={`inline-flex items-center gap-2.5 text-[14px] font-bold leading-none md:text-[15px] ${light ? 'text-sun-300' : 'text-sun-600'}`}>
      {line}
      {children}
      {center && line}
    </p>
  );
}

/** 구역 머리 — 한글 소제목 + 제목(h2) + 한 줄 */
function Head({ id, s, lead }: { id: string; s: TmjSection; lead?: string }) {
  const l = lead ?? s.lead;
  return (
    <div className="reveal text-center">
      <Label>{s.label}</Label>
      <h2 id={id} className="display-sm mt-4">
        <Title text={s.title} />
      </h2>
      {l && (
        <p className="lead mx-auto mt-4 max-w-[640px] lg:max-w-[960px]">
          <Sentences text={l} clauses={false} />
        </p>
      )}
    </div>
  );
}
/**
 * 구역 안 소제목 — 큰 구역(Head) 아래 덩어리가 여럿일 때 덩어리마다 붙인다(오너 "너무 몰려 있다", 2026-09-21).
 * 위 여백을 크게(mt-16/24) 두어 앞 덩어리와 갈라 보이게 하는 것이 역할의 절반이다.
 */
function SubHead({ s, id }: { s: TmjSection; id?: string }) {
  return (
    <div id={id} className={`reveal mt-16 text-center md:mt-24${id ? ' scroll-mt-[96px]' : ''}`}>
      <Label>{s.label}</Label>
      <h3 className="mt-3 text-[1.4rem] font-extrabold leading-tight text-ink md:text-[1.7rem]">
        <Title text={s.title} />
      </h3>
      {s.lead && (
        <p className="mx-auto mt-3 max-w-[640px] text-[17px] leading-[1.75] text-ink-soft lg:max-w-[880px]">
          <Sentences text={s.lead} clauses={false} />
        </p>
      )}
    </div>
  );
}

/** 설명 도해(illust/*, 1200×800) — 흰 바탕에 잘리지 않게 통째로 */
function Illust({ fig, sizes, className = '' }: { fig: Fig; sizes: string; className?: string }) {
  return (
    <figure className={className}>
      <span className="img-in relative block aspect-[3/2] overflow-hidden rounded-[24px] border border-hairline bg-white">
        <Image src={figSrc(fig.key)} alt={fig.alt} fill sizes={sizes} className="object-contain" />
      </span>
      {fig.caption && <figcaption className="mt-2.5 text-center text-[15px] leading-snug text-ink-muted">{fig.caption}</figcaption>}
    </figure>
  );
}

const Check = () => (
  <svg aria-hidden viewBox="0 0 20 20" className="mt-[3px] h-4 w-4 shrink-0 text-sun-500" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="10" cy="10" r="8.5" className="opacity-30" />
    <path d="m6.5 10.3 2.4 2.4 4.8-5" />
  </svg>
);
const Dot = ({ tone = 'bg-sun-500' }: { tone?: string }) => <span className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${tone}`} aria-hidden />;

/**
 * 생활 관리 다섯 줄의 선 그림(TMJ_HABITS 순서) — 단순한 선만(이모지 금지, 오너). pathLength=1 이라 CSS 가 획을 0→1 로 그린다(.habit-ico).
 * 1 칼과 포크(작게 잘라 먹기) · 2 위아래 치아 사이 틈(떼어 두기) · 3 곧게 선 사람(바른 자세) · 4 어깨와 물결(긴장 풀기) · 5 소리 막대에 빗금(소리 시험 안 하기)
 */
const HABIT_ICONS: ReactNode[] = [
  <Fragment key="1"><path pathLength={1} d="M6 3v6a2 2 0 0 0 4 0V3" /><path pathLength={1} d="M8 3v18" /><path pathLength={1} d="M17 21V3c-2 1.6-3 4.2-3 7.5h3" /></Fragment>,
  <Fragment key="2"><path pathLength={1} d="M5 6.5h14v2.8a1.7 1.7 0 0 1-1.7 1.7H6.7A1.7 1.7 0 0 1 5 9.3z" /><path pathLength={1} d="M5 17.5h14v-2.8a1.7 1.7 0 0 0-1.7-1.7H6.7A1.7 1.7 0 0 0 5 14.7z" /><path pathLength={1} d="M9.7 6.5V11M14.3 6.5V11M9.7 13v4.5M14.3 13v4.5" /></Fragment>,
  <Fragment key="3"><circle pathLength={1} cx="12" cy="4.8" r="2.2" /><path pathLength={1} d="M12 8v7.5M12 15.5 9.2 21M12 15.5l2.8 5.5M8 10.6h8" /></Fragment>,
  <Fragment key="4"><circle pathLength={1} cx="12" cy="7.5" r="3" /><path pathLength={1} d="M4.5 20c1.4-3.8 4.2-5.8 7.5-5.8s6.1 2 7.5 5.8" /><path pathLength={1} d="M2 12.5c1-1.1 2-1.1 3 0M19 12.5c1-1.1 2-1.1 3 0" /></Fragment>,
  <Fragment key="5"><path pathLength={1} d="M7.5 9.5v5M11 7v10M14.5 9.5v5M18 11v2" /><path pathLength={1} d="M4 4l16 16" /></Fragment>,
];

/** 전신 증상 체크리스트 갈래 아이콘 — 단순한 선 그림만(이모지 금지, 오너). 이름이 안 맞으면 점 세 개 */
function BodyIcon({ name }: { name: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const d: Record<string, ReactNode> = {
    '입안': <><path d="M4 9c2.5-1.5 13.5-1.5 16 0-1 6-3.5 9-8 9s-7-3-8-9Z" /><path d="M7 10.5c3 1 7 1 10 0" /></>,
    '귀': <><path d="M8 18a4 4 0 0 0 4-3c.3-1.6 1.2-2.2 2.2-3.2A5 5 0 0 0 7 7.5" /><path d="M11 12a2 2 0 1 1 3-2" /></>,
    '머리·눈': <><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.6" /></>,
    /* lucide person-standing(ISC) */
    '목·어깨': <><circle cx="12" cy="5" r="1.6" /><path d="m9 20 3-6 3 6" /><path d="m6 8 6 2 6-2" /><path d="M12 10v4" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden {...p}>
      {d[name] ?? <><circle cx="6" cy="12" r="1.2" /><circle cx="12" cy="12" r="1.2" /><circle cx="18" cy="12" r="1.2" /></>}
    </svg>
  );
}

/** 턱관절 장애의 3대 증상 — 허브(장애란)와 구조 구역이 같은 상자를 쓴다 */
function Triad({ className = '' }: { className?: string }) {
  return (
    <div className={`reveal rounded-[28px] bg-night p-7 text-white md:p-10 ${className}`}>
      <Label center={false} light>{SECTIONS.triad.label}</Label>
      <h3 className="mt-3 text-[1.3rem] font-extrabold md:text-[1.5rem]">{SECTIONS.triad.title}</h3>
      {/* 다섯 칸 — 마지막 줄이 덜 차면 가운데로(원장 PPT 261026 20쪽 '한 칸이 비어 보여 … 가운데 정렬' 과 같은 꼴, 2026-10-28 전체 점검).
          격자를 반 칸 단위(두 줄=4, 세 줄=6)로 두고 각 칸은 두 칸씩 차지 — 남는 칸만 시작 자리를 옮긴다 */}
      <ol className="mt-6 grid gap-5 sm:grid-cols-4 lg:grid-cols-6">
        {TMJ_ANATOMY.triad.map((t, i, all) => (
          <li key={t.n} className={`border-t border-white/15 pt-4 sm:col-span-2 ${lastRowStart(i, all.length)}`}>
            <span className="block text-[13px] font-extrabold tracking-[0.18em] text-sun-300">{t.n}</span>
            <span className="mt-1.5 block text-[1.1rem] font-bold">{t.title}</span>
            <span className="mt-1.5 block text-[16.5px] leading-[1.7] text-white/70"><Sentences text={t.desc} /></span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * 상장 자리 — 사진이 오면(TMJ_AWARD.photo) 그 사진을, 오기 전에는 글자로 그린 액자를 둔다.
 * ★ 액자 틀은 사진 비율(세로 3:4)과 같은 크기라 사진이 와도 짜임이 흔들리지 않는다.
 * 2026-10-07 원장 PPT 46쪽 '홈화면에 턱관절 상장 이미지 추가' — 홈 턱관절 띠도 이걸 쓴다(사진이 오면 두 곳이 함께 바뀐다).
 */
export function AwardCard({ className = 'mt-10', tone = 'light' }: { className?: string; /** dark = 짙은 남색 판(흰 바탕 구역에서 상장을 돋보이게). 홈 턱관절 띠는 이미 어두운 사진 띠라 흰 판(light) 그대로 */ tone?: 'light' | 'dark' }) {
  const a = TMJ_AWARD;
  /* 2026-11-02 원장 PPT(261030) 21쪽 '대상, 턱관절치료 부분 강조' — 두 낱말만 주황 굵게(남색 판은 밝은 주황) */
  /* 흰 판 주황은 sun-700 — sun-600(#e0570f)은 흰 바탕 대비 3.8 로 작은 글자 기준(4.5) 미달이었다(2026-11-04 치과소개 턱관절 구역 점검, 5.4 로) */
  const hot = tone === 'dark' ? 'font-extrabold text-sun-400' : 'font-extrabold text-sun-700';
  const mark = (text: string, word: string) => {
    const at = text.indexOf(word);
    if (at < 0) return text;
    return (
      <>
        {text.slice(0, at)}
        <span className={hot}>{word}</span>
        {text.slice(at + word.length)}
      </>
    );
  };
  const titleNode = mark(a.title, '대상');
  const categoryNode = mark(a.category, '턱관절치료 부문');
  /* 가로로 긴 사진(대기실 수상 현수막 등)은 카드 위에 크게, 수상 내용은 그 아래 — 세로 상장 칸(3:4)에 넣으면 글자가 잘린다 */
  const size = a.photo ? figSize(a.photo.key) : null;
  if (a.photo && size && size.w / size.h > 1.4)
    return (
      <figure className={`reveal mx-auto max-w-[720px] overflow-hidden rounded-2xl border border-hairline bg-white text-left shadow-[var(--shadow-soft)] ${className}`}>
        <span className="relative block w-full" style={{ aspectRatio: `${size.w} / ${size.h}` }}>
          <Image src={figSrc(a.photo.key)} alt={a.photo.alt} fill sizes="(max-width: 767px) 100vw, 720px" className="object-cover" />
        </span>
        <figcaption className="px-5 py-4 md:px-7 md:py-5">
          <p className="text-[13px] font-bold text-sun-700">
            {a.year} {a.by}
          </p>
          <p className="mt-1 text-[1.15rem] font-extrabold leading-snug text-ink md:text-[1.3rem]">
            {titleNode} <span className="whitespace-nowrap text-[15px] font-semibold text-brand-700 md:text-[16px]">{categoryNode} 수상</span>
          </p>
        </figcaption>
      </figure>
    );
  /*
   * ★ 상장 사진 카드 — 두 가지 판 (2026-10-29 오너 '상장 좀 돋보이게 · 둘 다 모션그래픽도').
   *   dark  = 짙은 남색 판(턱관절 첫 화면, 흰 바탕 구역). 흰 종이 상장은 남색 위에서 가장 또렷하다 — 주황 바탕은 상장 테두리 금색과 부딪힌다.
   *   light = 흰 판 + 왼쪽 옅은 회색 받침(홈 턱관절 띠, 이미 어두운 사진 띠). 흰 상장이 흰 카드에 묻히던 것을 회색 받침이 가른다.
   *   주황은 연도·짧은 선 강조에만. 상장은 원래 비율(자르지 않음) + 흰 테두리 + 그림자로 액자처럼. 누르는 동작 없음(오너: 새 탭 확대는 끄는 법이 없다).
   * ★ 모션(globals.css '.award-card') — 스크롤로 카드가 보이면(.is-shown) 상장이 기울어진 채 올라와 제자리에 앉고,
   *   그림자가 깊어지며, 글이 차례로 올라오고 주황 선이 그어진다. 움직임 줄이기 설정이면 전부 끈다.
   *   ⚠️ 그라데이션 바탕·번지는 빛·반짝이 금지(오너 'AI 티 난다' 반려 요소).
   */
  if (a.photo && size) {
    const dark = tone === 'dark';
    return (
      <div
        className={`reveal award-card mx-auto flex max-w-[640px] items-stretch overflow-hidden rounded-2xl text-left md:max-w-[920px] ${
          dark ? 'bg-brand-900' : 'bg-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]'
        } ${className}`}
      >
        <div className={`flex shrink-0 items-center justify-center p-4 sm:p-6 md:p-9 ${dark ? 'md:pr-3' : 'bg-canvas-2'}`}>
          {/* 2026-10-29 오너 "확대되면 끄는 방법이 없네, 클릭해도 커지지 말자 · 보이는 크기를 키우자" — 링크 없이 그림만, 폭 140/220/300px */}
          <div className="award-frame relative w-[140px] rounded-md bg-white p-1.5 sm:w-[220px] md:w-[300px] md:p-2.5">
            <span className="relative block" style={{ aspectRatio: `${size.w} / ${size.h}` }}>
              <Image src={figSrc(a.photo.key)} alt={a.photo.alt} fill sizes="(max-width: 639px) 140px, 300px" className="object-contain" />
            </span>
          </div>
        </div>
        <div className="flex min-w-0 flex-col justify-center py-5 pr-5 pl-1 sm:pl-0 md:py-9 md:pr-10 md:pl-6">
          <p className={`award-line text-[13px] font-bold tracking-[0.02em] md:text-[15px] ${dark ? 'text-sun-400' : 'text-sun-700'}`}>
            {a.year} {a.by}
          </p>
          <p className={`award-line mt-1.5 text-[1.15rem] font-extrabold leading-snug [word-break:keep-all] md:mt-2 md:text-[1.7rem] ${dark ? 'text-white' : 'text-ink'}`}>{titleNode}</p>
          <span aria-hidden className="award-rule mt-3.5 block h-[2px] w-10 bg-sun-500 md:mt-5" />
          <p className={`award-line mt-3 text-[14.5px] font-semibold md:mt-4 md:text-[17px] ${dark ? 'text-white/80' : 'text-brand-700'}`}>{categoryNode} 수상</p>
        </div>
      </div>
    );
  }
  return (
    <div className={`reveal mx-auto flex max-w-[640px] items-center gap-5 rounded-2xl border border-hairline bg-white p-4 text-left shadow-[var(--shadow-soft)] md:max-w-[820px] md:gap-10 md:p-7 ${className}`}>
      {/* 사진이 아직 없을 때의 글자 액자(사진이 오면 위 상장 사진 카드가 대신한다) */}
      <span className="relative block aspect-[3/4] w-[108px] shrink-0 overflow-hidden rounded-lg md:w-[132px]">
        {a.photo ? null : (
          <span aria-hidden className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-lg bg-gradient-to-br from-[#eef0f4] via-[#d9dde5] to-[#eef0f4] p-2">
            <span className="flex h-full w-full flex-col items-center justify-center rounded-[5px] border border-[#c6ccd6] bg-white px-2 text-center">
              <span className="text-[9px] font-bold tracking-[0.12em] text-ink-muted">{a.year}</span>
              <span className="mt-1 block h-5 w-5 rounded-full bg-gradient-to-br from-sun-400 to-brand-600 opacity-80" />
              {/* 좁은 액자 안 — 붙여 쓴 상 이름이 끝 글자 하나만 넘어가지 않게 '대상' 앞에서만 끊는다(폭 없는 띄어쓰기) */}
              <span className="mt-1.5 text-[10.5px] font-extrabold leading-tight text-ink">{a.title.replace(/(\S)(대상)$/, '$1​$2')}</span>
              <span className="mt-1 text-[9px] leading-tight text-ink-soft">{a.category}</span>
            </span>
          </span>
        )}
      </span>
      <div className="min-w-0">
        <p className="text-[13px] font-bold text-sun-700 md:text-[15px]">
          {a.year} {a.by}
        </p>
        <p className="mt-1 text-[1.2rem] font-extrabold leading-snug text-ink md:text-[1.75rem]">{titleNode}</p>
        <p className="mt-1.5 text-[15px] font-semibold text-brand-700 md:mt-2.5 md:text-[17px]">{categoryNode} 수상</p>
      </div>
    </div>
  );
}

/**
 * 맺음 편지 — 원장이 좋다고 한 참고 캡처의 짜임(어두운 진료실 사진 + 가운데 큰 글 + 단락). 글은 TMJ_LETTER.
 * ★ 본문 칸 안의 둥근 판 — 바로 아래 문의 띠(ContactBand)도 어두운 전폭 띠라, 전폭으로 두면 어두운 띠가 둘 겹친다.
 */
function TmjLetter() {
  const l = TMJ_LETTER;
  return (
    <section className="pt-24 md:pt-32" aria-labelledby="tmj-letter">
      <div className="reveal relative isolate overflow-hidden rounded-[28px] bg-night px-6 py-14 text-center text-white md:px-14 md:py-20">
        <Image src={figSrc(l.bg.key)} alt="" fill sizes="(max-width: 1024px) 380vw, 960px" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[rgba(9,11,20,0.8)]" />
        <h2 id="tmj-letter" className="mx-auto max-w-[780px] text-[1.4rem] font-bold leading-[1.6] tracking-[-0.01em] md:text-[1.85rem]">
          <Sentences text={l.title} />
        </h2>
        <span aria-hidden className="mx-auto mt-8 block h-px w-12 bg-sun-500 md:mt-10" />
        <div className="mx-auto mt-8 max-w-[720px] space-y-5 text-[16.5px] leading-[2] text-white/85 md:mt-10 md:text-[17px]">
          {l.body.map((p) => (
            <p key={p.slice(0, 12)}>
              <Sentences text={p} />
            </p>
          ))}
        </div>
        <p className="mt-10 text-[14.5px] font-semibold text-white/75 md:mt-12">
          {l.sign.role} <span className="ml-1 text-[1.2rem] font-extrabold text-white">{l.sign.name}</span>
        </p>
      </div>
    </section>
  );
}

/**
 * 쪽마다 보여 줄 구역. 한 파일의 구역을 경로별로 골라 쓴다 — 구역 JSX 를 쪽마다 복사하면 디자인을 고칠 때 여러 군데를 고쳐야 한다.
 * 목록 첫 구역은 위 여백을 두지 않는다(본문 격자의 위 여백만).
 */
const VIEWS: Record<string, string[]> = {
  '/treatment/tmj': ['intro', 'what', 'anatomy', 'causes', 'knowhow', 'focus', 'equip', 'children'],
  '/treatment/tmj/symptoms': ['symptoms', 'types', 'self-tests', 'whole-body'],
  '/treatment/tmj/bruxism': ['brux-what', 'brux-causes', 'brux-damage', 'brux-check', 'brux-diagnosis', 'brux-treatment', 'brux-cases', 'brux-care'],
  '/treatment/tmj/treatment': ['steps', 'steps-detail', 'habits', 'cases'],
};

/** 메뉴와 같은 네 쪽 — 사이드바 안내가 이 순서를 그대로 쓴다(메뉴 = 목차, lib/nav.ts) */
const PAGES = [
  { label: '턱관절 장애란 · 구조 · 원인', href: '/treatment/tmj' },
  { label: '증상 · 자가진단 · 전신 증상', href: '/treatment/tmj/symptoms' },
  { label: '이갈이 · 이악물기', href: '/treatment/tmj/bruxism' },
  { label: '턱관절 장애의 치료법', href: '/treatment/tmj/treatment' },
];

/** 하위 쪽 '더 자세히 알아보기' 설명 — 허브 설명은 하위 세 쪽 소개라, 하위 쪽에선 네 쪽 전체를 말한다(메뉴 이름 그대로) */
const TMJ_MORE_LEAD = '턱관절 장애의 구조와 원인, 증상과 자가진단, 이갈이·이악물기, 치료법을 페이지별로 나눠 정리했습니다.';

/** 허브 '더 알아보기' 카드 사진 — 쪽마다 다른 사진(같은 사진 반복 금지), 설명도 그 사진의 것 */
const CHILD_FIG: Record<string, Fig> = {
  /* 2026-11-20 하위 쪽 맨 아래에도 같은 카드(혜영 님) — 첫 쪽 카드는 '원인' 구역의 밝은 사진(하위 세 쪽엔 안 나오는 사진) */
  '/treatment/tmj': { key: 'ai/tmj-cause-habit', alt: '책상에 턱을 괴고 있는 모습' },
  /* 2026-10-20 원장 PPT 179쪽 '이미지 변경' — 구내 사진·도해·어두운 제품 사진이 섞여 있던 것을 밝은 사진 셋으로 */
  '/treatment/tmj/symptoms': { key: 'ai/tmj-hub', alt: '턱 옆을 손으로 감싸 쥔 모습' },
  '/treatment/tmj/bruxism': { key: 'ai/tmj-bruxism-guard', alt: '침대 옆 탁자 위 케이스에 담긴 투명 교합안정장치' },
  /* 2026-10-26 원장 PPT(261026) 21쪽 '턱관절 장애의 치료법 사진 교체' — AI 기구 사진 → 모니터의 턱관절 도해를 짚어 설명하는 대표원장 실제 사진
     2026-10-28 오너 "옆 이미지들이랑 분위기 맞게, 내용에 맞게 새로" — 옆 두 장(크림색 니트·침대 옆 장치)과 같은 밝은 크림 톤으로 새로 만듦(gpt-image-2):
     진료 의자에 기댄 환자의 턱관절에 저출력 레이저 물리치료기를 대는 장면, 눈은 안 보이게. 만든 도구 C:/tmp/sun-1028/gen.mjs */
  '/treatment/tmj/treatment': { key: 'ai/tmj-treatment-card', alt: '진료 의자에 기댄 환자의 귀 앞 턱관절에 장갑 낀 손으로 저출력 레이저 물리치료기를 대는 모습' },
};

/** 제목 두 줄 — 쉼표 뒤, 쉼표가 없으면 첫 '은 '·'는 ' 뒤에서 나눈다 */
function twoLines(t: string): string[] {
  const c = t.indexOf(', ');
  if (c > 0) return [t.slice(0, c + 1), t.slice(c + 2)];
  const m = t.match(/^(.+?[은는]) (.+)$/);
  return m ? [m[1], m[2]] : [t];
}

export function TmjPage({ doc }: { doc: Doc }) {
  const isHub = doc.path === doc.hub;
  const views = VIEWS[doc.path] ?? [];
  const show = (key: string) => views.includes(key);
  /** 쪽의 첫 구역이면 위 여백 없음 */
  const top = (key: string, cls = 'pt-20 md:pt-28') => (views[0] === key ? '' : cls);
  const trail = [{ name: '진료 안내', path: '/treatment' }, { name: doc.hubLabel, path: doc.hub }];
  if (!isHub) trail.push({ name: doc.title, path: doc.path });
  /* 대표 사진 — 허브는 오너 실사, 하위 쪽은 문서가 지정한 사진 */
  const hero = pageHero(doc) ?? TMJ_HERO.fig;
  const heroSize = figSize(hero.key);
  const first = (s: string) => s.split(/(?<=다\.)\s/)[0];
  const children = isHub ? docsOfHub(doc.hub) : [];
  /* 하위 쪽 맨 아래 '더 자세히 알아보기' = 지금 쪽을 뺀 나머지 턱관절 쪽(첫 쪽 포함, 메뉴 순서) */
  const more = isHub ? [] : ([docByPath(doc.hub), ...docsOfHub(doc.hub)].filter((d) => d && d.path !== doc.path) as Doc[]);
  /* 첫 화면 — 하위 쪽은 lib/heroCollage 표(제목 두 줄), 허브는 TMJ_HERO */
  const collage = isHub ? null : HERO_COLLAGE[doc.path];
  const heroLines: [ReactNode, ReactNode?] = collage
    ? (collage.lines.map((l) => (l ? <Title key={l} text={l} /> : undefined)) as [ReactNode, ReactNode?])
    : [TMJ_HERO.line1, <span key="l2" className="accent-sun">{TMJ_HERO.line2}</span>];
  const heroCards = collage?.cards ?? HERO_CARDS;
  const heroLead = collage?.lead ?? TMJ_HERO.desc;
  const heroCardsLead = collage?.cardsLead ?? TMJ_HERO.cardsLead;
  const heroItems = isHub
    ? TMJ_HUB_HERO_ITEMS
    : (TMJ_HERO_ITEMS[doc.path] ?? [{ title: doc.title, desc: first(doc.summary) }]);
  const faqHead = TMJ_FAQ_HEAD[doc.path] ?? TMJ_FAQ_HEAD['/treatment/tmj'];
  const contact = TMJ_CONTACT[doc.path] ?? TMJ_CONTACT['/treatment/tmj'];
  const hasCases = casesOf(['tmj']).length > 0;

  const schema: unknown[] = [
    breadcrumbSchema(trail),
    medicalWebPageSchema({
      title: doc.title,
      description: doc.description,
      path: doc.path,
      image: { src: figSrc(hero.key), caption: hero.alt, width: heroSize.w, height: heroSize.h },
      related: [...(doc.related ?? []), ...children.map((c) => c.path)],
    }),
    imageObjectSchema({ path: doc.path, src: figSrc(hero.key), caption: hero.alt, width: heroSize.w, height: heroSize.h }),
  ];
  if (!isHub) schema.push(articleSchema({ path: doc.path, title: doc.title, description: doc.description, wordCount: docCharCount(doc), hasImage: true, keywords: doc.keywords }));
  if (isHub && children.length) schema.push(itemListSchema(doc.path, children.map((c) => ({ name: c.title, path: c.path })), `${doc.title} 세부 안내`));
  if (doc.faq?.length) schema.push(faqSchema(doc.faq, doc.path));

  /* 사이드바 안내 — 메뉴와 같은 네 쪽 + 인사이트 두 편. 지금 쪽은 진하게 */
  const guides = [
    ...PAGES,
    { label: '턱에서 딱딱 소리가 나요', href: '/insight/symptom/jaw-clicking' },
    { label: '턱관절 치료는 어떤 순서로 하나요', href: '/insight/guide/tmj-treatment-flow' },
  ].filter((g) => g.href.startsWith('/treatment/tmj') || docByPath(g.href));

  return (
    <>
      <SiteHeader dark />
      <JsonLd data={schema} />
      <main id="main" className="bg-white">
        <HeroCollage
          trail={trail}
          eyebrow={doc.eyebrow}
          cardsLead={heroCardsLead}
          lines={heroLines}
          lead={heroLead}
          long
          bg={TMJ_HERO.bg.key}
          cards={heroCards}
          items={heroItems}
        >
          <div className="flex flex-wrap gap-3">
            <a href={CLINIC.booking.naver} target="_blank" rel="noopener" className="btn-sun">네이버 예약</a>
            <a href={CLINIC.phoneHref} className="btn-ghost-dark">전화 {CLINIC.phone}</a>
          </div>
        </HeroCollage>

        <div className="wrap grid gap-14 pt-16 lg:pt-24 xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-16">
          {/* ───────── 본문 ───────── */}
          <div className="min-w-0">
            {/* ── 허브: 진료 특징 — 옛 'TMJ' 큰 글자 자리 ── */}
            {show('intro') && (
              <section className={`text-center ${top('intro')}`} aria-labelledby="tmj-intro">
                <Head id="tmj-intro" s={SECTIONS.intro} />
                <ul className="reveal-stack mt-6 flex flex-wrap justify-center gap-2" aria-label="진료 특징">
                  {TMJ_HERO.tags.map((t, i) => (
                    <li key={t} className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2 text-[14px] font-bold text-ink">
                      <span className="text-[12px] font-extrabold text-sun-500">0{i + 1}</span>
                      {t}
                    </li>
                  ))}
                </ul>
                {TMJ_AWARD.show && <AwardCard tone="dark" />}
              </section>
            )}

            {/* ── 허브: 턱관절 장애란 + 3대 증상 ── */}
            {show('what') && (
              <section className={top('what')} aria-labelledby="tmj-what">
                <Head id="tmj-what" s={SECTIONS.what} />
                <Triad className="mt-10" />
              </section>
            )}

            {/* ── 허브: 구조(도해) → 운동 → 관절원판 전방 변위(도해) → 연관통 ── */}
            {show('anatomy') && (
              <section id="anatomy" className={`scroll-mt-[96px] ${top('anatomy')}`} aria-labelledby="tmj-anatomy">
                <Head id="tmj-anatomy" s={SECTIONS.anatomy} />
                {/* 도해는 이름표가 읽히게 넓게, 네 부분 설명은 그 아래 2열 */}
                <div className="reveal-stack mt-12">
                  <Illust fig={TMJ_ANATOMY.fig} sizes="(max-width: 1024px) 100vw, 860px" className="mx-auto max-w-[860px]" />
                  <ol className="mt-6 grid gap-3 md:grid-cols-2">
                    {TMJ_ANATOMY.parts.map((p, i) => (
                      <li key={p.title} className="card flex gap-4 p-5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-[13.5px] font-extrabold text-brand-700">{String(i + 1).padStart(2, '0')}</span>
                        <span className="min-w-0">
                          <span className="block text-[1.05rem] font-extrabold text-ink">{p.title}</span>
                          <span className="mt-1 block text-[16.5px] leading-[1.7] text-ink-soft">
                            <Sentences text={p.desc} clauses={false} />
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <SubHead s={SECTIONS.motion} />
                <ul className="reveal-stack mt-8 grid gap-4 md:grid-cols-2">
                  {TMJ_ANATOMY.motions.map((m) => (
                    <li key={m.title} className="card p-6 md:p-7">
                      <h4 className="text-[1.1rem] font-extrabold text-ink">{m.title}</h4>
                      <p className="mt-2 text-[16.5px] leading-[1.8] text-ink-soft">
                        <Sentences text={m.desc} clauses={false} />
                      </p>
                    </li>
                  ))}
                </ul>
                <SubHead s={SECTIONS.disc} />
                <Illust fig={TMJ_DISC.fig} sizes="(max-width: 1024px) 100vw, 860px" className="reveal mx-auto mt-8 max-w-[860px]" />
                <ul className="reveal-stack mt-6 grid gap-4 md:grid-cols-2">
                  {TMJ_DISC.types.map((t, i) => (
                    <li key={t.title} className="card p-6 md:p-7">
                      <span className={`inline-block rounded-full px-3 py-1 text-[12px] font-bold ${i === 0 ? 'bg-brand-50 text-brand-700' : 'bg-sun-50 text-sun-700'}`}>{t.tag}</span>
                      <h4 className="mt-3 text-[1.1rem] font-extrabold text-ink">{t.title}</h4>
                      <p className="mt-2 text-[16.5px] leading-[1.8] text-ink-soft">
                        <Sentences text={t.desc} clauses={false} />
                      </p>
                    </li>
                  ))}
                </ul>
                {!show('what') && <Triad className="mt-16 md:mt-24" />}
                <SubHead s={SECTIONS.pain} />
                {/* 경로 3 — 긴 문단 대신 '증상 ← 이유' 한 줄씩 */}
                <ul className="reveal-stack mt-8 grid gap-3 md:grid-cols-3">
                  {TMJ_ANATOMY.pain.routes.map((r) => (
                    <li key={r.label} className="rounded-2xl bg-canvas p-5">
                      <span className="block text-[15px] font-extrabold text-ink">{r.label}</span>
                      <span className="mt-1.5 block text-[16px] leading-[1.7] text-ink-soft">{r.desc}.</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* ── 증상: 주요 증상 네 가지 + 함께 오는 증상 ── */}
            {show('symptoms') && (
              <section id="symptoms" className={`scroll-mt-[96px] ${top('symptoms')}`} aria-labelledby="tmj-symptoms">
                <Head id="tmj-symptoms" s={SECTIONS.symptoms} />
                <ol className="reveal-stack mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
                  {TMJ_SYMPTOMS.map((s, i) => (
                    <li key={s.num} className="relative text-center">
                      <span className={`mx-auto flex h-[128px] w-[128px] flex-col items-center justify-center rounded-full text-white shadow-[var(--shadow-lift)] md:h-[148px] md:w-[148px] ${s.tone === 'sun' ? 'bg-sun-500' : 'bg-night-2'}`}>
                        <span className="text-[1.35rem] font-extrabold leading-none tracking-[-0.02em] md:text-[1.6rem]">{s.num}</span>
                        <span className="mt-2 text-[15px] font-bold md:text-[17px]">{s.label}</span>
                      </span>
                      {i < TMJ_SYMPTOMS.length - 1 && <span aria-hidden className="absolute right-[-14px] top-[60px] hidden text-[1.4rem] text-ink-muted/60 lg:block">›</span>}
                      <span className="img-in mx-auto mt-6 block aspect-square w-full max-w-[220px] overflow-hidden rounded-2xl bg-canvas-2">
                        <Image src={figSrc(s.fig.key)} alt={s.fig.alt} width={figSize(s.fig.key).w} height={figSize(s.fig.key).h} sizes="220px" className="h-full w-full object-cover" />
                      </span>
                      <p className="mx-auto mt-4 max-w-[230px] text-[17px] leading-[1.75] text-ink-soft">
                        <Sentences text={s.desc} clauses={false} />
                      </p>
                    </li>
                  ))}
                </ol>
                <ul className="reveal mt-10 flex flex-wrap justify-center gap-2" aria-label="함께 나타날 수 있는 증상">
                  {TMJ_RELATED_SYMPTOMS.map((s) => (
                    <li key={s} className="rounded-full bg-canvas px-4 py-2 text-[14px] font-semibold text-ink-soft">{s}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* ── 증상: 분류 세 갈래 + 관절원판 전방 변위 도해 ── */}
            {show('types') && (
              <section className={top('types')} aria-labelledby="tmj-types">
                <Head id="tmj-types" s={SECTIONS.types} />
                <div className="reveal-stack mt-12">
                  <Illust fig={TMJ_TYPES.fig} sizes="(max-width: 1024px) 100vw, 860px" className="mx-auto max-w-[860px]" />
                  <ol className="mt-6 grid gap-3 xl:grid-cols-3">
                    {TMJ_TYPES.items.map((t) => (
                      <li key={t.title} className="card p-5 md:p-6">
                        <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[12px] font-bold text-brand-700">{t.tag}</span>
                        <h3 className="mt-2 text-[1.08rem] font-extrabold text-ink">{t.title}</h3>
                        <p className="mt-1.5 text-[16.5px] leading-[1.75] text-ink-soft">
                          <Sentences text={t.desc} clauses={false} />
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            )}

            {/* ── 증상: 거울 앞 자가진단 다섯 가지 + 점검표 — 소개 → 핵심 → 확인 사진 3장 → 다섯 단계 → 안내 → 점검표 ── */}
            {show('self-tests') && (
              <section id="self-test" className={`scroll-mt-[96px] ${top('self-tests')}`} aria-labelledby="tmj-self-tests">
                <Head id="tmj-self-tests" s={SECTIONS['self-tests']} lead={TMJ_SELF_INTRO} />
                <div className="reveal mt-8 grid gap-4 rounded-2xl bg-night p-6 text-white md:grid-cols-[auto_1fr] md:items-center md:gap-6 md:p-7">
                  <span className="inline-flex w-max items-center rounded-full bg-sun-500 px-3 py-1 text-[12.5px] font-extrabold">자가진단 핵심</span>
                  <p className="text-[16.5px] font-semibold leading-[1.75] text-white/90 md:text-[17.5px]">
                    <Sentences text={TMJ_SELF_KEY} clauses={false} />
                  </p>
                </div>
                <ul className="reveal-stack mt-8 grid gap-4 sm:grid-cols-3">
                  {TMJ_SELF_PHOTOS.map((f) => (
                    <li key={f.key} className="card overflow-hidden">
                      <span className="relative block aspect-[4/3] overflow-hidden bg-canvas-2">
                        <Image src={figSrc(f.key)} alt={f.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                      </span>
                      <p className="px-4 py-3 text-center text-[15px] font-semibold leading-snug text-ink-soft">{f.caption}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[13.5px] text-ink-muted"><Sentences text={TMJ_SELF_PHOTO_NOTE} /></p>
                <p className="reveal mt-10 text-center text-[1.2rem] font-extrabold text-ink md:text-[1.35rem]">이렇게 확인해 보세요</p>
                <ol className="reveal-stack mt-6 grid gap-4">
                  {TMJ_SELF_TESTS.map((t) => (
                    <li key={t.n} className="card grid gap-5 p-5 md:grid-cols-[112px_1fr] md:gap-7 md:p-6">
                      <span className="flex h-[64px] w-[64px] items-center justify-center rounded-xl bg-night text-[1.5rem] font-extrabold text-white md:h-[112px] md:w-[112px] md:text-[2.4rem]" aria-hidden>{t.n}</span>
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-2 text-[13px] font-extrabold text-sun-600">
                          {t.tag}
                          {t.normal && <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[12px] font-bold text-brand-700">{t.normal}</span>}
                        </p>
                        <h3 className="mt-1.5 text-[1.15rem] font-extrabold leading-snug text-ink md:text-[1.25rem]">{t.title}</h3>
                        {/* '방법' · '의미' — 라벨 열 + 글 열, 두 줄의 시작선이 같게 */}
                        <dl className="mt-3 grid gap-2.5">
                          <div className="grid grid-cols-[48px_1fr] items-start gap-3">
                            <dt className="mt-[3px] inline-flex justify-center rounded-md bg-night px-1.5 py-0.5 text-[11.5px] font-extrabold text-white">방법</dt>
                            <dd className="text-[16.5px] leading-[1.75] text-ink-soft"><Sentences text={t.how} clauses={false} /></dd>
                          </div>
                          <div className="grid grid-cols-[48px_1fr] items-start gap-3">
                            <dt className="mt-[3px] inline-flex justify-center rounded-md bg-sun-500 px-1.5 py-0.5 text-[11.5px] font-extrabold text-white">의미</dt>
                            <dd className="text-[16.5px] leading-[1.75] text-ink-soft"><Sentences text={t.means} clauses={false} /></dd>
                          </div>
                        </dl>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="reveal mt-6 grid gap-4 rounded-2xl border border-hairline bg-canvas p-6 md:grid-cols-[1fr_auto] md:items-center md:p-7">
                  <div>
                    <p className="text-[1.15rem] font-extrabold text-ink">{TMJ_SELF_CTA.title}</p>
                    <p className="mt-1.5 text-[16.5px] leading-[1.7] text-ink-soft"><Sentences text={TMJ_SELF_CTA.desc} clauses={false} /></p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <a href={CLINIC.phoneHref} className="btn-ghost !px-4 !py-2.5 text-[14px]">{CLINIC.phone}</a>
                    <a href={CLINIC.booking.naver} target="_blank" rel="noopener" className="btn-sun !px-4 !py-2.5 text-[14px]">네이버 예약</a>
                  </div>
                </div>
                {/* 점검표 — 움직이거나 기울지 않는다(오너) */}
                <div className="reveal mx-auto mt-10 max-w-[820px]">
                  <TmjSelfCheck items={TMJ_SELF_CHECK} />
                </div>
              </section>
            )}

            {/* ── 허브: 원인 카드 셋 + 상세 세 갈래 ── */}
            {show('causes') && (
              <section className={top('causes', 'pt-24 md:pt-32')} aria-labelledby="tmj-causes">
                <Head id="tmj-causes" s={SECTIONS.causes} />
                <ul className="reveal-stack mt-12 grid gap-6 sm:grid-cols-3">
                  {TMJ_CAUSES.map((c) => (
                    <li key={c.title} className="card card-hover flex flex-col overflow-hidden text-center">
                      <span className="relative block aspect-[4/3] overflow-hidden bg-canvas-2">
                        <Image src={figSrc(c.fig.key)} alt={c.fig.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                      </span>
                      <span className="block p-6">
                        <h3 className="text-[1.15rem] font-extrabold text-ink">{c.title}</h3>
                        <p className="mx-auto mt-2 max-w-[280px] text-[16.5px] leading-[1.75] text-ink-soft">
                          <Sentences text={c.desc} clauses={false} />
                        </p>
                      </span>
                    </li>
                  ))}
                </ul>
                {/* 좌우 짜임 — 왼쪽 남색 패널에 번호·제목·핵심 한 줄, 오른쪽에 설명과 항목 목록 */}
                <ol className="reveal-stack mt-6 grid gap-4">
                  {TMJ_CAUSE_DETAIL.map((c) => (
                    <li key={c.n} className="card grid overflow-hidden md:grid-cols-[250px_1fr]">
                      <div className="relative bg-night p-6 text-white md:p-7">
                        <span aria-hidden className="absolute -right-2 -top-4 text-[6rem] font-extrabold leading-none text-white/[0.06] md:text-[7rem]">{c.n}</span>
                        <span className="relative inline-block rounded-full bg-sun-500 px-3 py-1 text-[12px] font-bold text-white">{c.tag}</span>
                        <h3 className="relative mt-3 text-[1.35rem] font-extrabold leading-tight md:text-[1.5rem]">{c.title}</h3>
                        <p className="relative mt-3 text-[15.5px] leading-[1.65] text-white/70" style={{ wordBreak: 'keep-all' }}>{c.key}</p>
                      </div>
                      <div className="p-6 md:p-7">
                        {c.paragraphs.map((p) => (
                          <p key={p} className="mt-0 text-[16.5px] leading-[1.8] text-ink-soft [&:not(:first-child)]:mt-2.5">
                            <Sentences text={p} clauses={false} />
                          </p>
                        ))}
                        {c.items && (
                          <ul className="mt-4 grid gap-x-6 gap-y-2 border-t border-hairline pt-4 sm:grid-cols-2">
                            {c.items.map((it) => (
                              <li key={it} className="flex gap-2.5 text-[16px] leading-[1.6] text-ink">
                                <Check />
                                <span>{it}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* ── 증상: 턱관절과 전신 ── */}
            {show('whole-body') && (
              <section id="whole-body" className={`scroll-mt-[96px] ${top('whole-body', 'pt-24 md:pt-32')}`} aria-labelledby="tmj-body">
                <Head id="tmj-body" s={SECTIONS['whole-body']} />
                <ol className="reveal-stack mt-12 grid gap-4 md:grid-cols-2">
                  {TMJ_BODY_CHAIN.map((b) => (
                    <li key={b.n} className="card p-6 md:p-7">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="text-[13px] font-extrabold tracking-[0.18em] text-sun-500">{b.n}</span>
                        <h3 className="text-[1.15rem] font-extrabold text-ink md:text-[1.25rem]">{b.title}</h3>
                      </div>
                      <p className="mt-3 text-[16.5px] leading-[1.8] text-ink-soft">
                        <Sentences text={b.desc} clauses={false} />
                      </p>
                    </li>
                  ))}
                </ol>
                <SubHead s={SECTIONS.asym} />
                <div className="reveal-stack mt-8 grid gap-4 md:grid-cols-2">
                  <div className="card p-6 md:p-7">
                    <p className="text-[13px] font-bold text-brand-700">생기는 원인</p>
                    <h4 className="mt-1.5 text-[1.1rem] font-extrabold text-ink">이런 경우 얼굴의 좌우 균형이 달라질 수 있습니다</h4>
                    <ul className="mt-3 space-y-2.5">
                      {TMJ_ASYMMETRY_CAUSES.map((c) => (
                        <li key={c} className="flex gap-2.5 text-[16.5px] leading-[1.7] text-ink-soft">
                          <Dot tone="bg-brand-400" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="card p-6 md:p-7">
                    <p className="text-[13px] font-bold text-sun-600">확인할 신호</p>
                    <h4 className="mt-1.5 text-[1.1rem] font-extrabold text-ink">거울 앞에서 살펴볼 비대칭 신호</h4>
                    <ul className="mt-3 space-y-2.5">
                      {TMJ_ASYMMETRY_SIGNS.map((s) => (
                        <li key={s} className="flex gap-2.5 text-[16.5px] leading-[1.7] text-ink-soft">
                          <Dot />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {/* 함께 보고되는 증상 네 갈래(입안·귀·머리·목어깨) — 인과를 단정하지 않는 안내문을 반드시 함께 둔다 */}
                <SubHead s={SECTIONS['body-check']} />
                <div className="reveal mt-8 rounded-[28px] border border-hairline bg-canvas p-6 md:p-9">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-2 2xl:grid-cols-4">
                    {TMJ_BODY_CHECK.map((g) => (
                      <div key={g.group} className="rounded-2xl border border-hairline bg-white p-5">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                            <BodyIcon name={g.group} />
                          </span>
                          <span className="min-w-0 flex-1 text-[15px] font-extrabold text-ink">{g.group}</span>
                          <span className="rounded-full bg-canvas px-2 py-0.5 text-[11.5px] font-bold text-ink-muted">{g.items.length}</span>
                        </div>
                        <ul className="mt-4 space-y-2">
                          {g.items.map((it) => (
                            <li key={it} className="flex gap-2 text-[15.5px] leading-[1.6] text-ink-soft">
                              <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sun-400" />
                              <span>{it}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-3 rounded-2xl bg-white p-4 md:p-5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-700 text-[13px] font-extrabold text-white" aria-hidden>i</span>
                    <p className="text-[15.5px] leading-[1.8] text-ink-soft">
                      <Sentences text={TMJ_BODY_NOTE} clauses={false} />
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* ═════════ 이갈이 · 이악물기 (2026-09-29 신설) ═════════ */}
            {show('brux-what') && (
              <section className={top('brux-what')} aria-labelledby="brux-what">
                <Head id="brux-what" s={SECTIONS['brux-what']} />
                <div className="reveal-stack mt-12 grid gap-4 md:grid-cols-2">
                  {BRUX_WHAT.types.map((t, i) => (
                    <div key={t.title} className="card p-6 md:p-7">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-[1.2rem] font-extrabold text-ink">{t.title}</h3>
                        <span className={`rounded-full px-3 py-1 text-[12px] font-bold ${i === 0 ? 'bg-night text-white' : 'bg-sun-50 text-sun-700'}`}>{t.tag}</span>
                      </div>
                      <ul className="mt-4 space-y-2.5">
                        {t.points.map((p) => (
                          <li key={p} className="flex gap-2.5 text-[16.5px] leading-[1.75] text-ink-soft">
                            <Dot />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="reveal mt-5 flex gap-3 rounded-2xl bg-canvas p-5 md:p-6">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-700 text-[13px] font-extrabold text-white" aria-hidden>i</span>
                  <p className="text-[16.5px] leading-[1.8] text-ink-soft">
                    <Sentences text={BRUX_WHAT.note} clauses={false} />
                  </p>
                </div>
              </section>
            )}

            {show('brux-causes') && (
              <section className={top('brux-causes')} aria-labelledby="brux-causes">
                <Head id="brux-causes" s={SECTIONS['brux-causes']} />
                <ul className="reveal-stack mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {BRUX_CAUSES.map((c, i) => (
                    <li key={c.title} className="card p-6">
                      <span className="num">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="mt-3 text-[1.08rem] font-extrabold text-ink">{c.title}</h3>
                      <p className="mt-1.5 text-[16.5px] leading-[1.75] text-ink-soft">
                        <Sentences text={c.desc} clauses={false} />
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {show('brux-damage') && (
              <section className={top('brux-damage', 'pt-24 md:pt-32')} aria-labelledby="brux-damage">
                <Head id="brux-damage" s={SECTIONS['brux-damage']} />
                {/* 도해 왼쪽 · 설명 오른쪽 — 좁은 칸에 셋을 나란히 두면 목록이 잘게 꺾여 한 줄씩 쌓았다 */}
                <ol className="reveal-stack mt-12 grid gap-4">
                  {BRUX_DAMAGE.map((d, i) => (
                    <li key={d.title} className="card grid overflow-hidden md:grid-cols-[280px_1fr]">
                      <span className="relative block aspect-[3/2] border-b border-hairline bg-white md:aspect-auto md:min-h-[210px] md:border-b-0 md:border-r">
                        <Image src={figSrc(d.fig.key)} alt={d.fig.alt} fill sizes="(max-width: 768px) 100vw, 280px" className="object-contain p-2" />
                      </span>
                      <div className="p-6 md:p-7">
                        <span className="text-[13px] font-extrabold tracking-[0.18em] text-sun-500">{String(i + 1).padStart(2, '0')}</span>
                        <h3 className="mt-1.5 text-[1.2rem] font-extrabold text-ink md:text-[1.3rem]">{d.title}</h3>
                        <p className="mt-2 text-[16.5px] leading-[1.75] text-ink-soft">
                          <Sentences text={d.desc} clauses={false} />
                        </p>
                        <ul className="mt-4 grid gap-x-6 gap-y-2 border-t border-hairline pt-4 sm:grid-cols-2">
                          {d.items.map((it) => (
                            <li key={it} className="flex gap-2.5 text-[16px] leading-[1.6] text-ink">
                              <Check />
                              <span>{it}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {show('brux-check') && (
              <section className={top('brux-check')} aria-labelledby="brux-check">
                <Head id="brux-check" s={SECTIONS['brux-check']} />
                {/* 점검표 — 움직이거나 기울지 않는다(오너) */}
                <div className="reveal mx-auto mt-10 max-w-[820px]">
                  <TmjSelfCheck items={BRUX_SELF_CHECK} title="이갈이·이악물기 자가 점검표" exam="치아 마모와 저작근 검사" />
                </div>
              </section>
            )}

            {show('brux-diagnosis') && (
              <section className={top('brux-diagnosis')} aria-labelledby="brux-diagnosis">
                <Head id="brux-diagnosis" s={SECTIONS['brux-diagnosis']} />
                <div className="reveal-stack mt-12 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
                  <span className="img-in relative block aspect-[3/2] overflow-hidden rounded-[24px] bg-canvas-2">
                    <Image src={figSrc(BRUX_DIAGNOSIS_FIG.key)} alt={BRUX_DIAGNOSIS_FIG.alt} fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
                  </span>
                  <ol className="grid gap-3">
                    {BRUX_DIAGNOSIS.map((d, i) => (
                      <li key={d.title} className="card flex gap-4 p-5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-night text-[13.5px] font-extrabold text-white">{String(i + 1).padStart(2, '0')}</span>
                        <span className="min-w-0">
                          <span className="block text-[1.05rem] font-extrabold text-ink">{d.title}</span>
                          <span className="mt-1 block text-[16.5px] leading-[1.7] text-ink-soft">
                            <Sentences text={d.desc} clauses={false} />
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            )}

            {show('brux-treatment') && (
              <section className={top('brux-treatment', 'pt-24 md:pt-32')} aria-labelledby="brux-treatment">
                <Head id="brux-treatment" s={SECTIONS['brux-treatment']} />
                <ol className="reveal-stack mt-12 grid gap-4">
                  {BRUX_TREATMENTS.map((t, i) => (
                    <li key={t.title} className="card grid items-start gap-5 p-4 md:grid-cols-[240px_1fr] md:gap-7 md:p-5">
                      <span className={`relative block aspect-[3/2] overflow-hidden rounded-xl ${t.fig.key.startsWith('illust/') ? 'border border-hairline bg-white' : 'bg-canvas-2'}`}>
                        <Image
                          src={figSrc(t.fig.key)}
                          alt={t.fig.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 240px"
                          className={t.fig.key.startsWith('illust/') ? 'object-contain' : fitsBox(t.fig.key, 3, 2) ? 'object-cover' : '!object-contain p-2'}
                        />
                      </span>
                      <div className="md:py-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-[13px] font-extrabold tracking-[0.18em] text-sun-500">{String(i + 1).padStart(2, '0')}</span>
                          <h3 className="text-[1.2rem] font-extrabold text-ink md:text-[1.3rem]">{t.title}</h3>
                          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[12px] font-bold text-brand-700">{t.tag}</span>
                        </div>
                        {t.paragraphs.map((p) => (
                          <p key={p} className="mt-2.5 text-[16.5px] leading-[1.8] text-ink-soft">
                            <Sentences text={p} clauses={false} />
                          </p>
                        ))}
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="reveal mt-4 text-[15px] leading-[1.75] text-ink-muted"><Sentences text={BRUX_TREATMENT_NOTE} /></p>

                {/* 기성 마우스피스와의 차이 — 우열이 아니라 차이만(의료광고) */}
                <SubHead s={SECTIONS['brux-compare']} />
                {/* 2026-11-02 원장 PPT(261030) 33쪽 '맞춤 교합안정장치 강조 효과' + 모바일은 '맞춤 임플란트처럼' —
                     맞춤 지대주 쪽과 같은 비교 부품(Compare): 넓은 화면은 맞춤 칸 머리 주황·칸 옅은 주황, 폰은 항목마다 기성/맞춤 꼬리표 두 줄 */}
                <Compare columns={BRUX_COMPARE.columns} rows={BRUX_COMPARE.rows} />
                <p className="reveal mt-4 text-[16px] leading-[1.75] text-ink-soft">
                  <Sentences text={BRUX_COMPARE.note} clauses={false} />
                </p>
              </section>
            )}

            {/* ── 이갈이 치료 전후사례 — 2026-11-02 원장 PPT(261030) 41쪽 '이갈이 이악물기 섹션에 추가 · 턱관절처럼 세 가지 사진' ── */}
            {show('brux-cases') && (
              <section className={top('brux-cases', 'pt-24 md:pt-32')} aria-labelledby="brux-cases">
                <Head id="brux-cases" s={SECTIONS['brux-cases']} />
                <div className="reveal mt-10">
                  <CaseGallery categories={['bruxism']} order={CASE_ORDER.bruxism} />
                </div>
              </section>
            )}

            {show('brux-care') && (
              <section className={top('brux-care', 'pt-24 md:pt-32')} aria-labelledby="brux-care">
                <Head id="brux-care" s={SECTIONS['brux-care']} />
                <ul className="reveal-stack mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {BRUX_CARE.map((h, i) => (
                    <li key={h.title} className="card p-6">
                      <span className="num">{String(i + 1).padStart(2, '0')}</span>
                      <p className="mt-3 text-[1.05rem] font-bold text-ink">{h.title}</p>
                      <p className="mt-1.5 text-[16.5px] leading-[1.7] text-ink-soft"><Sentences text={h.desc} clauses={false} /></p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* ── 허브: 진료 방식 세 가지 + 실사 띠 + 원 사진 셋 ── */}
            {show('knowhow') && (
              <section id="knowhow" className={`scroll-mt-[96px] ${top('knowhow', 'pt-24 md:pt-32')}`} aria-labelledby="tmj-knowhow">
                <Head id="tmj-knowhow" s={SECTIONS.knowhow} lead={TMJ_KNOWHOW.title} />
                <div className="reveal relative mt-12 overflow-hidden rounded-[28px] bg-night">
                  {/* ★ aspect-ratio 에 min-h 를 같이 주면 높이에 맞춰 폭이 늘어나 글이 잘린다 — 화면 폭별 비율로만 정한다 */}
                  <div className="relative aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9]">
                    <Image src={figSrc(TMJ_KNOWHOW.band.key)} alt={TMJ_KNOWHOW.band.alt} fill sizes="(max-width: 1024px) 100vw, 1100px" className="object-cover object-[50%_30%]" data-parallax="0.12" />
                    <div className="absolute inset-0 bg-gradient-to-b from-night/75 via-night/25 to-night/70" />
                    <div className="absolute inset-x-0 top-0 px-5 py-6 text-center md:p-10">
                      <Label light>{TMJ_KNOWHOW.bandLabel}</Label>
                      <p className="on-photo mt-3 text-[1.25rem] font-extrabold leading-[1.3] text-white sm:text-[1.6rem] md:text-[2.1rem]" style={{ wordBreak: 'keep-all' }}>
                        {/* 쉼표 뒤 덩어리는 통째로 — 폰에서 '편안한 / 턱관절' 로 갈라졌다 */}
                        {TMJ_KNOWHOW.bandTitle.split(', ').map((part, i, arr) => (
                          <span key={i}>{i > 0 ? ' ' : ''}<span className="inline-block">{part}{i < arr.length - 1 ? ',' : ''}</span></span>
                        ))}
                      </p>
                    </div>
                  </div>
                </div>
                <ol className="reveal-stack relative z-10 -mt-14 grid gap-8 px-4 sm:grid-cols-3 md:-mt-20 md:px-8">
                  {TMJ_KNOWHOW.items.map((k, i) => (
                    <li key={k.title} className="text-center">
                      <span className="relative mx-auto block h-[150px] w-[150px] overflow-hidden rounded-full border-[6px] border-white bg-canvas-2 shadow-[var(--shadow-lift)] md:h-[180px] md:w-[180px]">
                        <Image src={figSrc(k.fig.key)} alt={k.fig.alt} fill sizes="180px" className="object-cover" />
                      </span>
                      <p className="mt-5 text-[13px] font-extrabold tracking-[0.18em] text-sun-500">0{i + 1}</p>
                      {/* 2026-10-26 원장 PPT(261026) 18쪽 '모바일에서 줄바꿈이 다르게 나옴' — PC 처럼 쉼표 뒤(없으면 '은' 뒤)에서 늘 두 줄 */}
                      <h3 className="mt-1.5 text-[1.15rem] font-extrabold leading-snug text-ink md:text-[1.25rem]">{twoLines(k.title).map((p) => <span key={p} className="block">{p}</span>)}</h3>
                      <p className="mx-auto mt-3 max-w-[300px] text-[16.5px] leading-[1.75] text-ink-soft">
                        <Sentences text={k.desc} clauses={false} />
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* ── 치료법: 다섯 가지 + 원칙·교합안정장치·관절강 세척술·보조 치료 ── */}
            {show('steps') && (
              <section id="treatments" className={`scroll-mt-[96px] ${top('steps', 'pt-24 md:pt-32')}`} aria-labelledby="tmj-steps">
                <Head id="tmj-steps" s={SECTIONS.steps} />
                <ol className="reveal-stack mt-12 grid gap-4">
                  {TMJ_STEPS.map((s, i) => (
                    <li key={s.title} className="card grid items-center gap-5 p-4 md:grid-cols-[210px_64px_1fr] md:gap-7 md:p-5">
                      <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-canvas-2">
                        <Image src={figSrc(s.fig.key)} alt={s.fig.alt} fill sizes="(max-width: 768px) 100vw, 210px" className={fitsBox(s.fig.key, 16, 10) ? 'object-cover' : '!object-contain p-2'} />
                      </span>
                      <span className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-night text-[1.3rem] font-extrabold text-white md:h-[64px] md:w-[64px]" aria-hidden>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="text-[1.2rem] font-extrabold text-ink md:text-[1.3rem]">{s.title}</h3>
                        <p className="mt-2 text-[17px] leading-[1.75] text-ink-soft">
                          <Sentences text={s.desc} clauses={false} />
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                {show('steps-detail') && (
                  <>
                    {/* ── 치료 원칙 — 가로 4단 ── */}
                    <SubHead s={{ ...SECTIONS.principle, lead: TMJ_PRINCIPLE.lead }} />
                    <ol className="reveal-stack mt-8 grid gap-4 md:grid-cols-4 xl:grid-cols-2 2xl:grid-cols-4">
                      {TMJ_PRINCIPLE.steps.map((s, i) => (
                        <li key={s.n} className="relative rounded-2xl bg-night p-6 text-white">
                          <span className="text-[12.5px] font-extrabold text-sun-300">{s.n}</span>
                          <span className="mt-2 block text-[15.5px] font-bold leading-snug">{s.label}</span>
                          <span className="mt-2 block text-[15.5px] leading-[1.7] text-white/70"><Sentences text={s.desc} /></span>
                        </li>
                      ))}
                    </ol>

                    {/* ── 교합안정장치 — 하는 일(왼쪽) · 쓰는 법(오른쪽) ── */}
                    <SubHead s={SECTIONS.splint} />
                    <div className="reveal card mt-8 grid gap-8 p-7 md:grid-cols-2 md:gap-10 md:p-9">
                      <div>
                        <h4 className="text-[1.15rem] font-extrabold text-ink">{TMJ_SPLINT_ROLE.title}</h4>
                        <p className="mt-3 text-[16.5px] leading-[1.8] text-ink-soft">
                          <Sentences text={TMJ_SPLINT_ROLE.lead} clauses={false} />
                        </p>
                        <dl className="mt-5 space-y-3">
                          {TMJ_SPLINT_ROLE.points.map((p) => (
                            <div key={p.label} className="grid grid-cols-[64px_1fr] gap-3">
                              <dt className="pt-0.5 text-[13px] font-extrabold text-brand-700">{p.label}</dt>
                              <dd className="text-[16px] leading-[1.7] text-ink-soft"><Sentences text={p.desc} /></dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                      <div className="border-t border-hairline pt-7 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                        <h4 className="text-[1.15rem] font-extrabold text-ink">착용 안내</h4>
                        <ul className="mt-4 space-y-3">
                          {TMJ_SPLINT_TIPS.map((t) => (
                            <li key={t.title} className="flex gap-3">
                              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sun-500" aria-hidden />
                              <span>
                                <span className="block text-[15px] font-bold text-ink">{t.title}</span>
                                <span className="block text-[15.5px] leading-[1.6] text-ink-soft"><Sentences text={t.desc} /></span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* ── 관절강 세척술 — 방법·기대 효과(왼쪽) · 특징(오른쪽) ── */}
                    <SubHead s={SECTIONS.arthro} />
                    <div className="reveal card mt-8 grid gap-8 p-7 md:grid-cols-2 md:gap-10 md:p-9">
                      <div>
                        <p className="text-[16.5px] leading-[1.8] text-ink-soft">
                          <Sentences text={TMJ_ARTHRO.lead} clauses={false} />
                        </p>
                        <p className="mt-5 text-[13px] font-extrabold text-brand-700">기대 효과</p>
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {TMJ_ARTHRO.effects.map((e) => (
                            <li key={e} className="rounded-xl bg-brand-50 px-3 py-2 text-[14.5px] font-semibold leading-snug text-brand-700">{e}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="border-t border-hairline pt-7 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                        <p className="text-[13px] font-extrabold text-brand-700">특징</p>
                        <ul className="mt-2 space-y-2">
                          {TMJ_ARTHRO.merits.map((m) => (
                            <li key={m} className="flex gap-2 text-[16px] leading-[1.6] text-ink-soft">
                              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-sun-500" aria-hidden />
                              <span>{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* ── 보조 치료 세 가지 ── */}
                    <SubHead s={SECTIONS.support} />
                    <ul className="reveal-stack mt-8 grid gap-4 md:grid-cols-2">
                      {TMJ_SUPPORT_CARE.map((s, i) => (
                        <li key={s.title} className="card p-6 md:p-7">
                          <div className="flex items-center justify-between gap-3">
                            <span className="num">{String(i + 1).padStart(2, '0')}</span>
                            <span className="rounded-full bg-sun-50 px-3 py-1 text-[12px] font-bold text-sun-700">{s.tag}</span>
                          </div>
                          <h3 className="mt-3 text-[1.1rem] font-extrabold text-ink">{s.title}</h3>
                          <p className="mt-2 text-[16.5px] leading-[1.75] text-ink-soft">
                            <Sentences text={s.desc} clauses={false} />
                          </p>
                        </li>
                      ))}
                    </ul>

                    {/* ── 물리치료 네 가지 — 번호 붙은 사진 카드(원장 참고 캡처 짜임, 2026-09-29) · 2026-11-02 04 초음파 치료 추가로 2칸 두 줄 ── */}
                    <SubHead s={SECTIONS.physio} id="physio" />
                    <ul className="reveal-stack mt-8 grid gap-5 sm:grid-cols-2">
                      {TMJ_PHYSIO.map((p, i) => (
                        <li key={p.title} className="card flex h-full flex-col overflow-hidden">
                          <span className="relative block aspect-[4/3] overflow-hidden border-b border-hairline bg-white">
                            <Image
                              src={figSrc(p.fig.key)}
                              alt={p.fig.alt}
                              fill
                              sizes="(max-width: 639px) 100vw, 45vw"
                              className={fitsBox(p.fig.key, 4, 3) ? 'object-cover' : '!object-contain p-3'}
                            />
                            <span aria-hidden className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-sun-500 text-[14px] font-extrabold text-white shadow-[var(--shadow-soft)]">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                          </span>
                          <span className="flex flex-1 flex-col p-6">
                            <h3 className="text-[1.15rem] font-extrabold text-sun-600">{p.title}</h3>
                            <span className="mt-2 text-[16.5px] leading-[1.75] text-ink-soft">
                              <Sentences text={p.desc} clauses={false} />
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
            )}

            {/* ── 허브: 턱관절 집중 진료 환경 세 칸 — 2026-10-28 원장 PPT(261026) 16쪽 '내용 추가'(오너 "16쪽 해줘" → "2번으로 가": 장비 구역은 아래에 그대로 두고 새로 더함).
                 세 칸을 한 줄씩 세로로 — 두 칸 격자면 셋째가 혼자 남아 빈 칸이 보였다(20쪽 지적과 같은 꼴) ── */}
            {show('focus') && (
              <section className={top('focus')} aria-labelledby="tmj-focus">
                <Head id="tmj-focus" s={SECTIONS.focus} />
                <ol className="reveal-stack mx-auto mt-12 grid max-w-[1040px] gap-5">
                  {TMJ_FOCUS.map((e, i) => (
                    /* 폰: 사진 옆에는 번호·제목만, 설명·꼬리표는 아래 전체 폭(사진 옆 좁은 칸에 끼면 5줄·두 줄 꼬리표가 됐다). sm 부터 사진 | 글 두 칸 */
                    <li key={e.title} className="card grid grid-cols-[76px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 p-5 sm:grid-cols-[118px_minmax(0,1fr)] sm:items-start sm:gap-x-7 md:p-7 lg:grid-cols-[140px_minmax(0,1fr)]">
                      {/* 사진은 3:4 상자를 꽉 채운다 */}
                      <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-canvas-2 sm:row-span-2">
                        <Image src={figSrc(e.fig.key)} alt={e.fig.alt} fill sizes="150px" className="object-cover" style={e.pos ? { objectPosition: e.pos } : undefined} />
                      </span>
                      <div className="min-w-0">
                        <span className="num">{String(i + 1).padStart(2, '0')}</span>
                        <h3 className="mt-2 text-[1.2rem] font-extrabold leading-snug text-ink">{e.title}</h3>
                      </div>
                      <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
                        <p className="text-[16.5px] leading-[1.75] text-ink-soft"><Sentences text={e.desc} /></p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {e.tags.map((p) => (
                            <li key={p} className="rounded-full bg-brand-50 px-2.5 py-1 text-[13.5px] font-semibold text-brand-700">{p}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* ── 허브: 장비 두 가지(3D CT·PHL-15) — 10-28 16쪽 구역으로 잠깐 바뀌었다가 오너 "2번으로 가"로 원래 글 그대로 되살림 ── */}
            {show('equip') && (
              <section className={top('equip')} aria-labelledby="tmj-equip">
                <Head id="tmj-equip" s={SECTIONS.equip} />
                <ul className="reveal-stack mt-12 grid gap-5 md:grid-cols-2">
                  {TMJ_EQUIP.map((e) => (
                    <li key={e.title} className="card flex gap-5 p-5 md:p-6">
                      {/* 사진은 3:4 상자를 꽉 채운다 */}
                      <span className="relative block aspect-[3/4] w-[104px] shrink-0 self-start overflow-hidden rounded-xl bg-canvas-2 md:w-[118px] lg:w-[132px]">
                        <Image src={figSrc(e.fig.key)} alt={e.fig.alt} fill sizes="150px" className="object-cover" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13px] font-bold text-sun-600">{e.eyebrow}</p>
                        <h3 className="mt-1.5 text-[1.15rem] font-extrabold leading-snug text-ink">{e.title}</h3>
                        <p className="mt-2 text-[16.5px] leading-[1.7] text-ink-soft"><Sentences text={e.lead} /></p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {e.points.map((p) => (
                            <li key={p} className="rounded-full bg-brand-50 px-2.5 py-1 text-[12.5px] font-semibold text-brand-700">{p}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* ── 치료법: 생활 관리 여섯 가지 ── */}
            {show('habits') && (
              <section className={top('habits', 'pt-24 md:pt-32')} aria-labelledby="tmj-habits">
                <Head id="tmj-habits" s={SECTIONS.habits} />
                {/* 2026-10-28 원장 PPT(261026) 20쪽 '한 칸이 비어 보여' + 오너 "카드로 하지 말고 카드 하나당 한 줄씩, 모션그래픽이랑 같이 나오게" —
                    칸 격자를 버리고 다섯 줄 목록으로. 줄마다 선 그림이 그려지고(획 그리기) 밑줄이 왼쪽부터 차오르며 한 줄씩 차례로 나온다(globals.css .habit-rows).
                    빈 칸 문제는 칸이 없어져 사라진다 — 06 은 문구가 없어 더하지 않았다. */}
                <ol className="reveal-stack habit-rows mx-auto mt-12 max-w-[980px]">
                  {TMJ_HABITS.map((h, i) => (
                    <li key={h.title} className="habit-row">
                      <span className="habit-ico" aria-hidden>
                        <svg viewBox="0 0 24 24">{HABIT_ICONS[i]}</svg>
                      </span>
                      <span className="habit-num">{String(i + 1).padStart(2, '0')}</span>
                      <div className="min-w-0 flex-1 md:flex md:items-baseline md:gap-6">
                        <p className="text-[1.12rem] font-bold text-ink md:w-[230px] md:shrink-0">{h.title}</p>
                        <p className="mt-1 text-[16.5px] leading-[1.7] text-ink-soft md:mt-0"><Sentences text={h.desc} clauses={false} /></p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* ── 치료법: 실제 치료 경과 사례(lib/caseLibrary 의 tmj) — 사례가 없으면 구역째 숨긴다 ── */}
            {show('cases') && hasCases && (
              <section className={top('cases', 'pt-24 md:pt-32')} aria-labelledby="tmj-cases">
                <Head id="tmj-cases" s={SECTIONS.cases} />
                <div className="reveal mt-10">
                  <CaseGallery categories={['tmj']} />
                </div>
              </section>
            )}

            {/* ── FAQ — 화면 = FAQPage 스키마 ── */}
            {doc.faq && doc.faq.length > 0 && (
              <section className="pt-24 md:pt-32" aria-labelledby="tmj-faq" id="faq-section">
                <Head id="tmj-faq" s={faqHead} />
                <div className="reveal mt-10 rounded-[28px] border border-hairline bg-canvas p-5 md:p-10">
                  <FaqList items={doc.faq} />
                </div>
              </section>
            )}

            {/* ── 맺음 편지 — 어두운 사진 판 위 대표원장의 글(원장 요청 2026-09-29). 모든 턱관절 쪽의 본문 끝 ── */}
            <TmjLetter />

            {/* ── '더 자세히 알아보기' 카드 — 본문 맨 끝(FAQ·맺음 편지 뒤). 다른 쪽으로 보내는 카드는 다 읽은 뒤에 (오너 2026-09-21)
                 허브 = 하위 세 쪽. 하위 쪽 = 지금 쪽을 뺀 나머지 셋, 넓은 화면(사이드바가 옆에 있는 xl~)에서만 —
                 2026-11-20 혜영 님 "PC 에서 다 읽고 나면 다른 쪽으로 갈 길이 맨 위 사이드바뿐, 허브와 같은 자리에 넣어 달라".
                 폰·좁은 화면은 사이드바(턱관절 안내)가 이미 본문 아래에 와서 그대로 둔다. ── */}
            {((show('children') && children.length > 0) || more.length > 0) && (
              <section className={`pt-20 md:pt-28 ${isHub ? '' : 'hidden xl:block'}`} aria-labelledby="tmj-children">
                <Head id="tmj-children" s={SECTIONS.children} lead={isHub ? undefined : TMJ_MORE_LEAD} />
                <ul className="reveal-stack mt-12 grid gap-5 md:grid-cols-3">
                  {(isHub ? children : more).map((c) => {
                    const f = CHILD_FIG[c.path] ?? c.hero ?? { key: 'ai/tmj-hub', alt: c.title };
                    return (
                      <li key={c.path}>
                        <Link href={c.path} className="card card-hover flex h-full flex-col overflow-hidden">
                          <span className={`relative block aspect-[4/3] overflow-hidden ${f.key.startsWith('illust/') ? 'border-b border-hairline bg-white' : 'bg-canvas-2'}`}>
                            <Image src={figSrc(f.key)} alt={f.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className={f.key.startsWith('illust/') ? 'object-contain' : 'object-cover'} />
                          </span>
                          <span className="flex flex-1 flex-col p-6">
                            <span className="text-[1.15rem] font-extrabold text-ink">{c.path === doc.hub ? PAGES[0].label : c.title}</span>
                            <span className="mt-2 text-[16px] leading-[1.7] text-ink-soft">{first(c.summary)}</span>
                            <span className="mt-auto pt-4 text-[13.5px] font-bold text-brand-700">자세히 보기 ›</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>

          {/* ───────── 사이드바 (넓은 화면은 오른쪽, 좁은 화면은 본문 아래) ───────── */}
          <aside className="space-y-6 xl:self-start" aria-label="턱관절 진료 안내">
            <DoctorCard />

            <div className="card p-5">
              <p className="text-[1.15rem] font-extrabold text-ink">턱관절 <span className="text-sun-500">안내</span></p>
              <ul className="mt-3 divide-y divide-hairline">
                {guides.map((g) => (
                  <li key={g.href}>
                    <Link
                      href={g.href}
                      aria-current={g.href === doc.path ? 'page' : undefined}
                      className={`flex items-center justify-between gap-3 py-2.5 text-[14.5px] font-semibold hover:text-brand-700 ${g.href === doc.path ? 'text-brand-700' : 'text-ink-soft'}`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        {g.href === doc.path && <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-sun-500" />}
                        <span className="truncate">{g.label}</span>
                      </span>
                      <span aria-hidden className="text-ink-muted">›</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-night p-5 text-white">
              <p className="text-[1.1rem] font-extrabold">정밀 진단 과정</p>
              <ol className="mt-4 space-y-4">
                {TMJ_PROCESS.map((p) => (
                  <li key={p.label} className="flex items-start gap-4">
                    <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-[3px] border-sun-500 text-[14px] font-extrabold">{p.label}</span>
                    <span className="min-w-0 pt-1">
                      <span className="block text-[16px] font-bold">{p.title}</span>
                      <span className="mt-0.5 block text-[15px] leading-[1.6] text-white/75">{p.desc}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <ContactCard />

            {doc.faq && doc.faq.length > 0 && (
              <div className="card p-5">
                <p className="flex items-baseline justify-between">
                  <span className="text-[1.1rem] font-extrabold text-ink">자주 묻는 질문</span>
                  <a href="#faq-section" className="text-[12.5px] font-semibold text-ink-muted hover:text-brand-700">전체 보기</a>
                </p>
                <ul className="mt-3 space-y-2">
                  {doc.faq.slice(0, 4).map((q) => (
                    <li key={q.q}>
                      <a href="#faq-section" className="flex items-start gap-2.5 text-[14px] font-semibold leading-snug text-ink-soft hover:text-brand-700">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-night text-[11px] font-extrabold text-white" aria-hidden>Q</span>
                        <span className="line-clamp-1">{q.q}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        <div className="mt-24 md:mt-32">
          {/* 2026-10-28 오너 "사진 겹치는 거 바꿔" — 첫 화면 배경과 같은 원장 사진이 맨 아래에 또 나왔다(턱관절 네 쪽 모두) → 다른 쪽과 같은 기본 배경 */}
          <ContactBand title={contact.title} text={contact.text} />
        </div>
        <MedicalNotice />
      </main>
    </>
  );
}
