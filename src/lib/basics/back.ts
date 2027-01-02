/**
 * Back to basics (owner, 2026-12-30): the ideas a student missed in quick
 * checks and has not yet shown they know. Shown on Home by chapter, in full at
 * /me/basics, each with a short read and its own quick questions.
 *
 * Nothing is stored for it: the list is read from the picks themselves
 * (step_check_answers), wherever they were made (Step by step, Practise the
 * basics, V's chat). An idea is on it from the last miss until it is answered
 * right on two different days after that. Without that rule the list only
 * grows: 820 of 2,036 student and idea pairs had a miss, and few were answered
 * again.
 *
 * Pure. Spec: tests/basics-back.test.ts.
 */
export const BACK_RIGHT_DAYS = 2;
export const HOME_CHAPTERS = 2;
export const HOME_IDEAS = 2;

export type BackPick = { concept: string; correct: boolean | null; /** The IST day it was made. */ day: string; at: string };
export type BackItem = { concept: string; missedDay: string; missedAt: string; /** Days answered right since, oldest first. */ rightDays: string[] };

export function backList(picks: readonly BackPick[]): BackItem[] {
  const byConcept = new Map<string, BackPick[]>();
  for (const p of picks) {
    if (p.correct === null) continue;
    const have = byConcept.get(p.concept);
    if (have) have.push(p);
    else byConcept.set(p.concept, [p]);
  }
  const out: BackItem[] = [];
  for (const [concept, rows] of byConcept) {
    const sorted = [...rows].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
    const last = sorted.map((r) => r.correct).lastIndexOf(false);
    if (last < 0) continue;
    const rightDays = [...new Set(sorted.slice(last + 1).map((r) => r.day))];
    if (rightDays.length >= BACK_RIGHT_DAYS) continue;
    out.push({ concept, missedDay: sorted[last].day, missedAt: sorted[last].at, rightDays });
  }
  return out.sort((a, b) => Date.parse(b.missedAt) - Date.parse(a.missedAt));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayNumber = (day: string) => Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000);

/** The small line under an idea. `today` is the IST day. */
export function backLine(item: BackItem, today: string): string {
  if (item.rightDays.length > 0) {
    return item.rightDays[item.rightDays.length - 1] === today ? "Right once. Try it again tomorrow" : "Right once. Once more and it leaves this list";
  }
  const ago = dayNumber(today) - dayNumber(item.missedDay);
  if (ago <= 0) return "Missed today";
  if (ago === 1) return "Missed yesterday";
  const [, m, d] = item.missedDay.split("-").map(Number);
  return `Missed on ${d} ${MONTHS[m - 1]}`;
}

export type BackName = { name: string; chapterId: string; chapter: string; /** "NDA Mathematics" */ place: string };
/** What the idea's link opens: its lesson's video, its Learn lesson, or our short note (./teach). */
export type TeachKind = "watch" | "learn" | "read";
export type BackIdea = BackItem & { name: string; teach?: TeachKind };
export type BackChapter = { chapterId: string; chapter: string; place: string; ideas: BackIdea[] };

/** By chapter, the chapter with the newest miss first. An idea no live check carries any more is left out. */
export function groupBack(items: readonly BackItem[], names: ReadonlyMap<string, BackName>): BackChapter[] {
  const out = new Map<string, BackChapter>();
  for (const item of items) {
    const n = names.get(item.concept);
    if (!n) continue;
    const have = out.get(n.chapterId) ?? { chapterId: n.chapterId, chapter: n.chapter, place: n.place, ideas: [] };
    have.ideas.push({ ...item, name: n.name });
    out.set(n.chapterId, have);
  }
  return [...out.values()];
}

export type HomeBack = { chapters: BackChapter[]; total: number; more: number };

/** What fits on Home; the rest is behind See all. */
export function homeBack(chapters: readonly BackChapter[]): HomeBack {
  const shown = chapters.slice(0, HOME_CHAPTERS).map((c) => ({ ...c, ideas: c.ideas.slice(0, HOME_IDEAS) }));
  const count = (cs: readonly BackChapter[]) => cs.reduce((n, c) => n + c.ideas.length, 0);
  return { chapters: shown, total: count(chapters), more: count(chapters) - count(shown) };
}

export const BACK_PATH = "/me/basics";
const SLUG_RE = /^[a-z0-9-]{1,100}$/;

export function backHref(concept: string): string {
  return `${BACK_PATH}/${concept}`;
}

/** The idea an address names, or null. */
export function backConcept(topic: string, idea: string): string | null {
  return SLUG_RE.test(topic) && SLUG_RE.test(idea) ? `${topic}/${idea}` : null;
}
