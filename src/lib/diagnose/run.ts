/**
 * One "Find what's missing" run, the pure half: what the two routes decide, with no reads or
 * writes. The routes (src/app/api/diagnose/*) read the student's answers and the skill graph,
 * call these, and store the run in `diagnose_runs` (migration 0351).
 *
 * Spec: tests/diagnose-run.test.ts.
 */
import { z } from "zod";
import type { Evidence } from "./belief";
import type { SkillId } from "./graph";
import { nextProbe, type ProbeAnswer, type Session, type SkillContext } from "./session";
import { verdictFor, type Verdict } from "./verdict";
import { lessonHref, type LessonTarget } from "@/lib/learn/links";

/** How far back a student's earlier answers count as evidence. */
export const HISTORY_DAYS = 60;
/** The most earlier answers a run reads: recent ones say more about today than old ones. */
export const HISTORY_MAX = 20;
/** NDA questions and Learn's checked questions both have four options. */
const OPTIONS = 4;

export type PracticedRow = { questionId: string; correct: boolean | null; at: string };
export type LearnAttemptRow = { itemId: string; correct: boolean; at: string };
/** A short question from one of the student's earlier runs, with when it was answered. */
export type EarlierProbeRow = { skill: SkillId; correct: boolean; at: string };
/**
 * A short question as a run stores it: the engine's answer plus the option picked and when, kept
 * so a later per-class readout can use them (nothing reads `key` yet).
 */
export type StoredProbe = ProbeAnswer & { key?: string; at?: string };

/**
 * The student's earlier answers the engine can place: a PYQ whose concept the pilot maps, and a
 * Learn question of a skill in the graph. The question that started the run is left out (its
 * miss is the run's own starting evidence), and so is an answer with no recorded verdict.
 * Earlier runs' short questions count too, unless their skill has left the graph since.
 */
export function historyEvidence(input: {
  practiced: readonly PracticedRow[];
  learn: readonly LearnAttemptRow[];
  skillsOfQuestion: (questionId: string) => readonly SkillId[] | null;
  skillOfItem: (itemId: string) => SkillId | undefined;
  earlierProbes?: readonly EarlierProbeRow[];
  isSkill?: (skill: SkillId) => boolean;
  exclude: string;
  max?: number;
}): Evidence[] {
  const dated: { at: string; ev: Evidence }[] = [];
  for (const p of input.practiced) {
    if (p.questionId === input.exclude || p.correct === null) continue;
    const skills = input.skillsOfQuestion(p.questionId);
    if (skills?.length) dated.push({ at: p.at, ev: { skills, correct: p.correct, options: OPTIONS } });
  }
  for (const a of input.learn) {
    const skill = input.skillOfItem(a.itemId);
    if (skill) dated.push({ at: a.at, ev: { skills: [skill], correct: a.correct, options: OPTIONS } });
  }
  for (const p of input.earlierProbes ?? []) {
    if (input.isSkill && !input.isSkill(p.skill)) continue;
    dated.push({ at: p.at, ev: { skills: [p.skill], correct: p.correct, options: OPTIONS } });
  }
  dated.sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
  return dated.slice(-(input.max ?? HISTORY_MAX)).map((d) => d.ev);
}

/** What a run stores between requests. */
export type RunState = { directSkills: readonly SkillId[]; history: readonly Evidence[]; probes: readonly ProbeAnswer[] };

export function sessionOf(state: RunState): Session {
  return {
    directSkills: state.directSkills,
    missed: { skills: state.directSkills, correct: false, options: OPTIONS },
    history: state.history,
    probes: state.probes,
  };
}

export type Step = { kind: "probe"; skill: SkillId; itemId: string } | { kind: "done"; verdict: Verdict };

export function step(s: Session, ctx: SkillContext): Step {
  const probe = nextProbe(s, ctx);
  return probe ? { kind: "probe", ...probe } : { kind: "done", verdict: verdictFor(s, ctx) };
}

/**
 * A skill as the check shows it: its title, its lesson's address parts, the course to name, and
 * its class (levelFor: the student's own board first; null when no course carries it).
 */
export type SkillInfo = { title: string; chapter: string; slug: string; course: string | null; level: number | null };

/** "Class 9", or nothing when the class is not known. */
export function levelLabel(level: number | null): string | null {
  return level === null ? null : `Class ${level}`;
}

/** One step of the verdict's trail. Soft words on purpose: "needs a look", never "missed". */
export type TrailStep = { title: string; level: number | null; status: "fine" | "needs-a-look"; root: boolean };

/**
 * The trail from the question they missed down to the skill the verdict names: each skill a
 * short question was on, once, in the order asked, "needs a look" if any answer on it went
 * wrong; the named skill marked and always last, so the trail ends where it points (it is
 * there even when no short question was on it: the verdict can rest on earlier answers).
 * A skill with no lesson is left out, as the card does.
 */
export function trailOf(
  probes: readonly ProbeAnswer[],
  root: SkillId,
  info: (skill: SkillId) => SkillInfo | undefined,
): TrailStep[] {
  const steps = new Map<SkillId, TrailStep>();
  for (const p of probes) {
    const i = info(p.skill);
    if (!i) continue;
    const seen = steps.get(p.skill);
    const status = !p.correct || seen?.status === "needs-a-look" ? "needs-a-look" : "fine";
    steps.set(p.skill, { title: i.title, level: i.level, status, root: p.skill === root });
  }
  const r = info(root);
  const last = steps.get(root) ?? (r ? { title: r.title, level: r.level, status: "needs-a-look" as const, root: true } : null);
  steps.delete(root);
  return last ? [...steps.values(), last] : [...steps.values()];
}

type LessonOf = { title: string; lessonHref: string; lesson: LessonTarget; level: number | null };

/** The verdict card's content. `below`: the gap sits under the question they got wrong. */
export type VerdictView =
  | ({ kind: "missing"; misses: number; below: boolean; trail: TrailStep[] } & LessonOf)
  | { kind: "basics-ok" }
  | { kind: "unsure"; suspect: LessonOf | null };

export function verdictView(
  v: Verdict,
  info: (skill: SkillId) => SkillInfo | undefined,
  probes: readonly ProbeAnswer[] = [],
): VerdictView {
  const lessonOf = (skill: SkillId): LessonOf | null => {
    const i = info(skill);
    return i
      ? {
          title: i.title,
          lessonHref: lessonHref(i.chapter, i.slug, { course: i.course }),
          lesson: { chapter: i.chapter, concept: i.slug, course: i.course },
          level: i.level,
        }
      : null;
  };
  if (v.kind === "basics-ok") return v;
  if (v.kind === "missing") {
    const lesson = lessonOf(v.skill);
    // A gap we cannot send them to learn is no use named: say nothing rather than a dead end.
    if (!lesson) return { kind: "unsure", suspect: null };
    return { kind: "missing", ...lesson, misses: v.misses, below: v.depth > 0, trail: trailOf(probes, v.skill, info) };
  }
  return { kind: "unsure", suspect: v.suspect ? lessonOf(v.suspect) : null };
}

/** The course a lesson link names: the first of the pilot's own courses that carries the skill, else none. */
export function courseFor(courses: readonly string[], own: readonly string[]): string | null {
  return own.find((c) => courses.includes(c)) ?? null;
}

/** One Learn course that carries a skill, and the class it teaches it in. */
export type CourseLevel = { course: string; standard: number };

/**
 * A skill's class (owner, 2026-12-13: own course first): the lowest class among the pilot's own
 * courses that carry it, so an HSC student sees the class their own board teaches it in; when
 * none of them carries it, the lowest class of any course; null when no course does.
 */
export function levelFor(links: readonly CourseLevel[], own: readonly string[]): number | null {
  const mine = links.filter((l) => own.includes(l.course));
  const pool = mine.length ? mine : links;
  return pool.length ? Math.min(...pool.map((l) => l.standard)) : null;
}

/** The questions a run can start from: those whose concept tag the pilot maps to skills. */
export function diagnosableIds(
  tags: readonly { questionId: string; conceptSlug: string }[],
  skillsOf: (conceptSlug: string) => readonly SkillId[] | null,
): Set<string> {
  return new Set(tags.filter((t) => skillsOf(t.conceptSlug) !== null).map((t) => t.questionId));
}

/** Where a run starts: mock review, /drill, the question bank, the /board reader (0352). */
export const DIAGNOSE_SOURCES = ["mock", "drill", "bank", "board"] as const;
export type DiagnoseSource = (typeof DIAGNOSE_SOURCES)[number];

const StartBody = z.object({ questionId: z.uuid(), source: z.enum(DIAGNOSE_SOURCES) });
const EligibleBody = z.object({ questionId: z.uuid() });
const AnswerBody = z.object({ runId: z.uuid(), key: z.enum(["A", "B", "C", "D"]) });

type Parsed<T> = ({ ok: true } & T) | { ok: false; error: string };

export function parseStartBody(raw: unknown): Parsed<{ questionId: string; source: DiagnoseSource }> {
  const r = StartBody.safeParse(raw);
  return r.success ? { ok: true, ...r.data } : { ok: false, error: "Invalid request" };
}

export function parseEligibleBody(raw: unknown): Parsed<{ questionId: string }> {
  const r = EligibleBody.safeParse(raw);
  return r.success ? { ok: true, ...r.data } : { ok: false, error: "Invalid request" };
}

export function parseAnswerBody(raw: unknown): Parsed<{ runId: string; key: "A" | "B" | "C" | "D" }> {
  const r = AnswerBody.safeParse(raw);
  return r.success ? { ok: true, ...r.data } : { ok: false, error: "Invalid request" };
}

/** "A", "A and B", "A, B and C". */
function listOf(names: readonly string[]): string {
  return names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

/** V's sentence on the button, naming the subjects it runs on (they arrive one by one). */
export function diagnoseVFact(subjects: readonly string[]): string {
  return (
    "Find what's missing: a button under a wrong answer to a multiple-choice question in mock review, in /drill, in " +
    `the question bank and in the /board reader, on ${listOf(subjects)} questions for now (a trial; more subjects are ` +
    "being added). It asks up to 3 short questions on the basics that question is built on (older ones too, from " +
    "earlier classes), then says the most basic one the student is missing with a link to its Learn lesson, or that " +
    "their basics look fine, or that it could not tell. Signed-in students only; the short questions do not count " +
    "towards Learn progress or any limit."
  );
}
