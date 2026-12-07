import { CLINIC, HOURS } from '@/lib/clinic';
import { DOCTORS, isCertCareer } from '@/lib/doctors';
import { NAV } from '@/lib/nav';
import { ALL_DOCS } from '@/lib/content';

/**
 * 관리자 글쓰기가 쓰는 Gemini 공용 조각 — /api/admin/draft(글 한 편) 와 /api/admin/topics(주제 N개) 가 함께 쓴다.
 *
 * ★ 사이트 페이지 목록(siteContext)은 두 라우트 모두에 들어간다. 이유 —
 *   1) 같은 주제를 다시 쓰면 기존 페이지와 검색에서 서로 다툰다(자기 잠식).
 *   2) 본문 링크는 여기 적힌 주소만 쓰게 한다. 지어낸 주소는 404 다.
 * ⚠️ 모델은 GEMINI_MODEL 로 바꿀 수 있다. 기본은 이 프로젝트가 블로그에 쓰는 것과 같은 pro.
 */
export const MODEL = process.env.GEMINI_MODEL || 'gemini-3.1-pro-preview';

/* 2026-09-29 — '무통·수면치료' → '무통치료'. 광화문 선치과는 수면치료(의식하 진정)를 하지 않는다 — 분류·주제에 되살리지 말 것 */
export const CATEGORIES = ['임플란트', '턱관절', '심미치료', '보험 틀니·임플란트', '사랑니', '자연치아 살리기', '무통치료', '잇몸·예방', '치과 선택'];

/**
 * '무통' 은 의료법 낱말 검사(MEDLAW_HARD)에서 문맥과 무관하게 걸린다. 그런데 사이트 페이지 이름('무통 & 저자극 시스템', '무통마취')을
 * 그대로 모델에 보여 주면 초안·감수가 그 말을 옮겨 적어, 11-11~12-02 자동 글 8번 중 6번이 이 낱말 하나로 버려졌다 (2026-12-07).
 * 모델에게 보여 주는 사이트·병원 설명에서만 풀어 쓴다 — 사이트 화면의 글자는 그대로다.
 * ★ 같은 표를 normalize(adminDraft)가 응답에도 한 번 더 적용한다. 긴 말부터 바꾼다.
 */
export const PAINLESS_PLAIN: Array<[RegExp, string]> = [
  [/무통\s?&\s?저자극\s?시스템/g, '저자극 진료'],
  [/무통마취기/g, '컴퓨터 제어 마취기'],
  [/무통\s?마취/g, '통증을 줄이는 마취'],
  [/무통\s?치료/g, '통증을 줄이는 진료'],
  [/무통\s?치과/g, '통증을 줄이는 진료'],
];
export const plainPainless = (s: string) => PAINLESS_PLAIN.reduce((acc, [re, to]) => acc.replace(re, to), s);

export function siteContext(): string {
  return plainPainless(siteContextRaw());
}

function siteContextRaw(): string {
  const lines: string[] = [];
  lines.push('## 이미 사이트에 있는 페이지 (이 주제를 통째로 다시 쓰지 말 것. 링크는 아래 주소만 쓸 것)');
  for (const d of ALL_DOCS) lines.push(`- ${d.path} — ${d.title}: ${d.summary.split(/(?<=다\.)\s/)[0]}`);
  lines.push('- /about — 치과소개 · /about/doctors — 의료진 · /about/equipment — 디지털 장비 · /visit — 오시는 길·진료시간 · /faq — 자주 묻는 질문');
  lines.push('- /insight/blog — 블로그 목록');
  lines.push('- /about/doctors — 의료진');
  return lines.join('\n');
}

export function allowedPaths(): Set<string> {
  const s = new Set<string>(['/insight/blog', '/about', '/about/doctors', '/about/equipment', '/visit', '/faq', '/treatment', '/insight']);
  for (const d of ALL_DOCS) s.add(d.path);
  return s;
}

export function clinicLine(): string {
  return `${CLINIC.shortName}(${CLINIC.address.region} ${CLINIC.address.locality} 광화문역 6번 출구)`;
}

/** JSON 응답을 강제해서 부른다. schema 는 Gemini responseSchema 형식. */
export async function callGeminiJson<T>(key: string, text: string, schema: Record<string, unknown>, temperature = 0.65): Promise<T> {
  const call = () =>
    fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text }] }],
        generationConfig: { temperature, responseMimeType: 'application/json', responseSchema: schema },
      }),
    });
  /* 2026-12-07 — 11-24 자동 글이 'Gemini 503(붐빔)' 한 번에 그날 통째로 실패했다. 붐빔·한도(429·5xx)는 잠깐 쉬고 두 번까지 다시 부른다. */
  let r = await call();
  for (const wait of [15_000, 30_000]) {
    if (r.ok || ![429, 500, 502, 503, 504].includes(r.status)) break;
    await new Promise((res) => setTimeout(res, wait));
    r = await call();
  }
  if (!r.ok) throw new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const j = (await r.json()) as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
  const raw = j.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  if (!raw) throw new Error('Gemini 가 빈 응답을 보냈습니다.');
  return JSON.parse(raw.replace(/^```json\s*|```\s*$/g, '')) as T;
}

/**
 * 병원 사실 — 자동 글이 병원에 관해 쓸 수 있는 것은 이 목록뿐이다 (2026-11-10 오너 "절대 문제 없도록 전부 보완해").
 * 초안·감수·최종 심의가 모두 이 목록을 본다. 경력 목록은 넣지 않는다(상품명·학회명이 섞여 있다).
 */
export function clinicFacts(): string {
  return plainPainless([
    '## 병원 사실 (병원에 관한 이야기는 이 목록에 있는 것만 씁니다)',
    '- 이름: ' + CLINIC.name + ' / 주소: ' + CLINIC.address.full,
    '- 진료시간: ' + HOURS.display.map((h) => `${h.label} ${h.time}${h.note ? `(${h.note})` : ''}`).join(' / ') + ' / ' + HOURS.closed,
    '- 의료진: ' + DOCTORS.map((d) => `${d.name} ${d.role}(${d.specialty})`).join(' / '),
    '- 진료 항목: ' + NAV.filter((n) => ['임플란트', '턱관절', '일반진료'].includes(n.label)).flatMap((n) => (n.children ?? []).map((c) => c.label)).join(', '),
    '- 이 목록에 없는 장비 이름·의료진 경력·수상·학회·논문·환자 수·통계·병원 운영 사정(예약 마감·대기 시간·붐빔)은 쓰지 않습니다. 의료진 이름은 쓰지 말고 "대표원장" "의료진" 으로만 씁니다.',
    '- "무통" 이라는 낱말은 제목·요약·본문 어디에도 쓰지 않습니다(의료광고 심의 낱말). "통증을 줄이는 마취" "저자극 진료" 처럼 풀어 씁니다.',
  ].join('\n'));
}

/** 의료진 자격 문자열 — 'OO과 전문의' 대조용(adminDraft.credentialProblems). */
export function credentialText(): string {
  return DOCTORS.map((d) => [d.specialty, ...d.career.filter(isCertCareer)].join(' ')).join(' ');
}
