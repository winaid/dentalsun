import { readFile, listDir, fileSha, commitFiles } from '@/lib/github';

/**
 * 무인 발행 설정 — 저장소의 content/auto-blog.json 한 파일이 전부다 (DB 없음).
 *
 * ★ 왜 저장소인가 — 이 사이트는 DB 가 없다. 설정을 저장소에 두면 관리자 화면(토글)과 크론이 같은 것을 본다.
 *   토글 한 번 = 커밋 한 번 = 빌드 한 번. 하루에 몇 번 누를 일이 아니라 괜찮다.
 * ⚠️ content/blog/ 안에 두지 않는다 — lib/blog.ts 가 그 폴더의 *.json 을 전부 글로 읽는다(제목이 없어 건너뛰긴 하지만).
 */
export const AUTO_PATH = 'content/auto-blog.json';

export type AutoConfig = {
  enabled: boolean;
  /** 며칠에 한 편. 기본 3. */
  everyDays: number;
  /** 발행 시각 HH:mm (한국 시간). 기본 09:00. */
  time: string;
  /**
   * 자동 글 제목 앞에 붙이는 검색어 (2026-11-10 오너: "광화문선치과도 광화문치과로 블로그 매일 1개" — 동그라미 co.kr 과 같은 꼴).
   * 비우면 붙이지 않는다. 겹침 검사는 이 앞머리를 떼고 본다 — 안 그러면 모든 제목이 서로 비슷하다고 걸린다.
   */
  titlePrefix?: string;
  /** 자동 글에 사진(OpenAI)을 만들지. false 면 만들지 않고 lib/blogCovers.ts 의 기존 사진을 쓴다. 없으면 만든다(예전 동작). */
  image?: boolean;
  /**
   * 평일(월~금)에만 쓴다 (2026-12-07 본부장 "칼럼 월 20건, 평일에 하루 한 건" — 정식 계약).
   * 주말에는 쉬되, 남은 평일만으로 이번 달 몫(monthlyQuota)을 못 채울 때만 주말에도 쓴다.
   */
  weekdaysOnly?: boolean;
  /** 한 달에 몇 편까지. 차면 그 달은 더 쓰지 않는다. 있으면 everyDays 대신 이 규칙(planToday)으로 날을 정한다. */
  monthlyQuota?: number;
  /** 마지막으로 크론이 무엇을 했는지 — 관리자 화면에 보여 준다. */
  last?: { at: string; result: string };
};

export const AUTO_DEFAULT: AutoConfig = { enabled: false, everyDays: 3, time: '09:00' };

/* ⚠️ 칸을 늘리면 여기서도 읽어야 한다 — 관리자 토글과 크론 기록이 이 결과를 펼쳐 다시 저장하므로,
   여기서 빠진 칸은 토글 한 번에 파일에서 지워진다. */
export async function readAutoConfig(token: string): Promise<AutoConfig> {
  try {
    const { text } = await readFile(token, AUTO_PATH);
    const j = JSON.parse(text) as Partial<AutoConfig>;
    return {
      enabled: !!j.enabled,
      everyDays: Math.min(14, Math.max(1, Math.round(Number(j.everyDays) || 3))),
      time: /^\d{2}:\d{2}$/.test(j.time || '') ? (j.time as string) : '09:00',
      ...(typeof j.titlePrefix === 'string' && j.titlePrefix.trim() ? { titlePrefix: j.titlePrefix.trim() } : {}),
      ...(typeof j.image === 'boolean' ? { image: j.image } : {}),
      ...(typeof j.weekdaysOnly === 'boolean' ? { weekdaysOnly: j.weekdaysOnly } : {}),
      ...(Number(j.monthlyQuota) > 0 ? { monthlyQuota: Math.min(31, Math.round(Number(j.monthlyQuota))) } : {}),
      last: j.last,
    };
  } catch {
    return { ...AUTO_DEFAULT };
  }
}

export async function writeAutoConfig(token: string, cfg: AutoConfig, message: string, extraFiles: Array<{ path: string; content: Buffer | string }> = []) {
  await fileSha(token, AUTO_PATH); /* 존재 여부와 무관하게 commitFiles 가 만들거나 덮어쓴다 */
  return commitFiles(token, [{ path: AUTO_PATH, content: JSON.stringify(cfg, null, 2) + '\n' }, ...extraFiles], message);
}

/** 제목 앞머리 떼기 — 겹침 검사용. */
export function stripTitlePrefix(title: string, prefix?: string): string {
  return prefix && title.startsWith(prefix) ? title.slice(prefix.length).trim() : title;
}

/** 제목 앞머리 붙이기 — 이미 그 말로 시작하면 그대로. */
export function withTitlePrefix(title: string, prefix?: string): string {
  if (!prefix) return title;
  const t = stripTitlePrefix(title.trim(), prefix);
  return `${prefix} ${t}`;
}

/** 저장소에 있는 글의 (date, title, summary, slug, image) — 크론이 다음 날짜·겹침 검사·대표 사진 고르기에 쓴다. */
export type PostMeta = { date: string; time?: string; title: string; summary?: string; slug: string; image?: string; images?: string[] };
export async function listPostsMeta(token: string): Promise<PostMeta[]> {
  const files = (await listDir(token, 'content/blog')).filter((f) => f.name.endsWith('.json'));
  const out: PostMeta[] = [];
  for (const f of files) {
    try {
      const { text } = await readFile(token, f.path);
      const j = JSON.parse(text) as { date?: string; time?: string; title?: string; summary?: string; slug?: string; image?: string; images?: Array<{ src?: string }> };
      if (!j.title) continue;
      out.push({ date: j.date || f.name.slice(0, 10), time: j.time, title: j.title, summary: j.summary, slug: j.slug || f.name.replace(/\.json$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''), image: j.image, images: (j.images || []).map((i) => i.src || '').filter(Boolean) });
    } catch { /* 깨진 파일은 건너뛴다 */ }
  }
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/** 네이버에서 가져온 임상 글 목록(content/clinical) — 자동 글에 '관련 임상 사례' 를 붙일 때 고르는 후보 */
export async function listClinicalMeta(token: string): Promise<Array<{ slug: string; title: string; summary?: string; category?: string; kind?: string }>> {
  const files = (await listDir(token, 'content/clinical').catch(() => [])).filter((f) => f.name.endsWith('.json'));
  const out: Array<{ slug: string; title: string; summary?: string; category?: string; kind?: string }> = [];
  for (const f of files) {
    try {
      const j = JSON.parse((await readFile(token, f.path)).text) as { title?: string; summary?: string; category?: string; kind?: string; slug?: string };
      if (j.title) out.push({ slug: j.slug || f.name.replace(/\.json$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''), title: j.title, summary: j.summary, category: j.category, kind: j.kind });
    } catch { /* 깨진 파일은 건너뛴다 */ }
  }
  return out;
}

export const todayKST = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
export const addDays = (iso: string, n: number) => new Date(new Date(`${iso}T00:00:00Z`).getTime() + n * 86400000).toISOString().slice(0, 10);

/**
 * 다음 글 날짜 — 예약된 마지막 글에서 everyDays 뒤. 그 날이 이미 지났으면(꺼 뒀다가 켠 경우) 오늘.
 * ★ 크론은 **미래 글이 하나도 없을 때만** 만든다. 그래서 늘 '다음 한 편' 만 예약돼 있고, 마케터가 실리기 전 며칠 동안 읽어 볼 수 있다.
 */
export function nextAutoDate(posts: Array<{ date: string }>, everyDays: number): { due: boolean; date: string } {
  const today = todayKST();
  const latest = posts.reduce((m, p) => (p.date > m ? p.date : m), '0000-00-00');
  if (latest > today) return { due: false, date: latest };
  const next = addDays(latest === '0000-00-00' ? today : latest, everyDays);
  return { due: true, date: next < today ? today : next };
}

/** 그 날짜(YYYY-MM-DD)가 토·일인지 */
export const isWeekend = (iso: string) => [0, 6].includes(new Date(`${iso}T00:00:00Z`).getUTCDay());

/** from 부터 그 달 마지막 날까지(둘 다 포함) 평일 수 */
export function weekdaysLeft(from: string): number {
  let n = 0;
  for (let d = from; d.slice(0, 7) === from.slice(0, 7); d = addDays(d, 1)) if (!isWeekend(d)) n++;
  return n;
}

/**
 * 오늘 한 편을 써야 하는지 — 달마다 몫(monthlyQuota)을 채우는 규칙 (2026-12-07, 월 20편 계약).
 *
 * ★ 크론은 하루 세 번(00·03·06시 KST) 들어온다. 앞 번이 의료법 검사 등으로 건너뛰었으면 뒤 번이 다시 시도하고,
 *   이미 오늘(또는 그 뒤) 날짜 글이 있으면 아무것도 하지 않는다 — 그래서 하루 한 편을 넘지 않는다.
 * ★ 이번 달 글이 몫만큼 있으면 멈춘다. 평일만 쓰기(weekdaysOnly)면 주말엔 쉬되,
 *   남은 평일(내일부터)로 남은 몫을 못 채우면 그 주말에도 쓴다.
 */
export function planToday(posts: Array<{ date: string }>, cfg: Pick<AutoConfig, 'monthlyQuota' | 'weekdaysOnly'>, today = todayKST()): { due: boolean; date: string; why: string; monthCount: number } {
  const month = today.slice(0, 7);
  const monthCount = posts.filter((p) => p.date.slice(0, 7) === month).length;
  const quota = cfg.monthlyQuota ?? 31;
  if (posts.some((p) => p.date >= today)) return { due: false, date: today, why: '오늘 글이 이미 있음', monthCount };
  if (monthCount >= quota) return { due: false, date: today, why: `이번 달 ${monthCount}편 — 몫(${quota}편)을 채움`, monthCount };
  if (cfg.weekdaysOnly && isWeekend(today)) {
    const need = quota - monthCount;
    const left = weekdaysLeft(addDays(today, 1));
    if (left >= need) return { due: false, date: today, why: `주말 — 남은 평일 ${left}일로 남은 ${need}편을 채울 수 있음`, monthCount };
    return { due: true, date: today, why: `주말이지만 남은 평일 ${left}일로 남은 ${need}편을 못 채워 씀`, monthCount };
  }
  return { due: true, date: today, why: '오늘 쓸 차례', monthCount };
}
