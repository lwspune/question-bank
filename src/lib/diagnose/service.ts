import "server-only";
/**
 * "Find what's missing" runs, the server half: reads the skill graph, the student's earlier
 * answers and the probe questions, grades a probe, and stores the run (diagnose_runs, 0351).
 * The decisions are the pure core's (run.ts, session.ts, verdict.ts).
 *
 * Several subjects, one pilot each (pilots.ts): a question starts, and a run is answered, under
 * the pilot whose concept tags carry the question; a concept slug belongs to one subject only.
 *
 * Service role throughout: Learn content is revoked from the API roles (0192), and every
 * write to diagnose_runs is the server's by design. Each read is scoped to the signed-in
 * student by the caller's user id.
 *
 * A probe question reaches the browser without its key; the key and the worked solution come
 * back only with the graded answer (learn_check_answer, which records nothing: probe answers
 * stay out of Learn mastery, owner 2026-12-12).
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { toAnswerResult, type GradedAnswer, type RenderedSolution } from "@/lib/learn/answer";
import type { LessonItem } from "@/lib/learn/query";
import type { RenderedBlock } from "@/lib/learn/renderedText";
import { renderInlineText, renderRichText } from "@/lib/learn/richText";
import type { Figure } from "@/lib/learn/types";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { readInChunks } from "@/lib/supabase/readInChunks";
import type { Evidence } from "./belief";
import type { SkillId } from "./graph";
import type { PilotConfig } from "./pilot";
import { PILOTS } from "./pilots";
import { contextFrom, loadCourses, loadSkills } from "./query";
import {
  courseFor,
  diagnosableIds,
  levelFor,
  HISTORY_DAYS,
  historyEvidence,
  sessionOf,
  step,
  verdictView,
  type DiagnoseSource,
  type EarlierProbeRow,
  type RunState,
  type SkillInfo,
  type StoredProbe,
  type VerdictView,
} from "./run";
import { PROBE_BUDGET, type SkillContext } from "./session";
import type { Verdict } from "./verdict";

/** The most earlier runs read for evidence: HISTORY_MAX answers never need more than this. */
const RUNS_READ = 30;
/** Skill graph and tags change only on a Learn import or an ingest: re-read every 10 minutes. */
const CACHE_MS = 10 * 60 * 1000;
/** A finished run is shown again, rather than a new one started, for this long. */
const REUSE_FINISHED_MS = 24 * 60 * 60 * 1000;

/** A short question to answer, with the basic it is on (its title and class) for its label. */
export type ProbeView = { n: number; of: number; item: LessonItem; seed: string; skill: { title: string; level: number | null } | null };
export type ProbeFeedback = {
  correct: boolean;
  correctKey: string;
  remediation: RenderedBlock[] | null;
  solution: RenderedSolution;
};
/** What the panel shows next: a probe to answer, or the verdict. */
export type RunView = { runId: string } & ({ probe: ProbeView; verdict?: never } | { verdict: VerdictView; probe?: never });

type Pilot = { ctx: SkillContext; info: Map<SkillId, SkillInfo>; itemSkill: Map<string, SkillId> };
type Tags = Map<string, string>; // question id -> concept slug

type Slot<T> = { at: number; value: Promise<T> };
const pilotCache = new WeakMap<PilotConfig, Slot<Pilot>>();
const tagsCache = new WeakMap<PilotConfig, Slot<Tags>>();

function cached<T>(cache: WeakMap<PilotConfig, Slot<T>>, cfg: PilotConfig, load: () => Promise<T>): Promise<T> {
  const slot = cache.get(cfg);
  if (slot && Date.now() - slot.at < CACHE_MS) return slot.value;
  const fresh: Slot<T> = { at: Date.now(), value: load() };
  cache.set(cfg, fresh);
  // A failed read is not kept: the next request tries again.
  fresh.value.catch(() => {
    if (cache.get(cfg) === fresh) cache.delete(cfg);
  });
  return fresh.value;
}

async function loadPilot(db: SupabaseClient, cfg: PilotConfig): Promise<Pilot> {
  const loaded = await loadSkills(db, cfg.learnChapters);
  const ctx = contextFrom(loaded, cfg.fallbackCross());
  const courses = await loadCourses(db, [...loaded.concepts.values()].map((c) => c.id));
  const info = new Map<SkillId, SkillInfo>();
  for (const [skill, c] of loaded.concepts) {
    if (c.status !== "approved") continue;
    const links = courses.get(c.id) ?? [];
    info.set(skill, {
      title: c.title,
      chapter: c.chapter,
      slug: c.slug,
      course: courseFor(
        links.map((l) => l.course),
        cfg.courses,
      ),
      level: levelFor(links, cfg.courses),
    });
  }
  const itemSkill = new Map<string, SkillId>();
  for (const [skill, ids] of ctx.items) for (const id of ids) itemSkill.set(id, skill);
  return { ctx, info, itemSkill };
}

/** The pilot chapter's MCQs and their concept tags. */
async function loadTags(db: SupabaseClient, cfg: PilotConfig): Promise<Tags> {
  if (!cfg.bank.chapters.length) return new Map();
  // A whole subject's tags pass 1,000 rows (NDA Maths ~2,100): paged, ordered by the key.
  const rows = await readAllPages<{ question_id: string; concept_slug: string }>((from, to) =>
    db
      .from("question_concept_tags")
      .select("question_id, concept_slug, questions!inner(question_format, chapters!inner(name, subjects!inner(name, exams!inner(name))))")
      .eq("questions.question_format", "mcq")
      .in("questions.chapters.name", [...cfg.bank.chapters])
      .eq("questions.chapters.subjects.name", cfg.bank.subject)
      .eq("questions.chapters.subjects.exams.name", cfg.bank.exam)
      .order("question_id")
      .order("subtopic_slug")
      .order("concept_slug")
      .range(from, to),
  );
  return new Map(rows.map((r) => [r.question_id, r.concept_slug]));
}

const pilot = (db: SupabaseClient, cfg: PilotConfig) => cached(pilotCache, cfg, () => loadPilot(db, cfg));
const tags = (db: SupabaseClient, cfg: PilotConfig) => cached(tagsCache, cfg, () => loadTags(db, cfg));

/** Which of these questions can start a run: any pilot's mapped-chapter MCQs whose concept it maps. */
export async function diagnosableAmong(
  db: SupabaseClient,
  questionIds: readonly string[],
  pilots: readonly PilotConfig[] = PILOTS,
): Promise<string[]> {
  if (!questionIds.length) return [];
  const ok = new Set<string>();
  for (const [cfg, t] of await Promise.all(pilots.map(async (cfg) => [cfg, await tags(db, cfg)] as const))) {
    for (const id of diagnosableIds([...t].map(([questionId, conceptSlug]) => ({ questionId, conceptSlug })), cfg.skillsOf)) ok.add(id);
  }
  return questionIds.filter((id) => ok.has(id));
}

/** The pilot that maps this question, with its tags; null when none does. */
async function pilotFor(
  db: SupabaseClient,
  questionId: string,
  pilots: readonly PilotConfig[],
): Promise<{ cfg: PilotConfig; t: Tags; skills: SkillId[] } | null> {
  for (const [cfg, t] of await Promise.all(pilots.map(async (cfg) => [cfg, await tags(db, cfg)] as const))) {
    const slug = t.get(questionId);
    const skills = slug ? cfg.skillsOf(slug) : null;
    if (skills) return { cfg, t, skills };
  }
  return null;
}

async function readHistory(db: SupabaseClient, userId: string, questionId: string, p: Pilot, t: Tags, cfg: PilotConfig): Promise<Evidence[]> {
  const since = new Date(Date.now() - HISTORY_DAYS * 24 * 60 * 60 * 1000).toISOString();
  type ActivityRow = { ref_id: string; metadata: { correct?: unknown } | null; created_at: string };
  const activity = await readInChunks<ActivityRow>([...t.keys()], (ids, from, to) =>
    db
      .from("user_activity")
      .select("ref_id, metadata, created_at")
      .eq("user_id", userId)
      .eq("kind", "question_practiced")
      .gte("created_at", since)
      .in("ref_id", ids)
      .order("id")
      .range(from, to),
  );
  const practiced = activity.map((r) => {
    const c = r.metadata?.correct;
    return { questionId: r.ref_id, correct: typeof c === "boolean" ? c : null, at: r.created_at };
  });
  type AttemptRow = { item_id: string; correct: boolean; created_at: string };
  const attempts = await readInChunks<AttemptRow>([...p.itemSkill.keys()], (ids, from, to) =>
    db
      .from("learn_attempts")
      .select("item_id, correct, created_at")
      .eq("user_id", userId)
      .gte("created_at", since)
      .in("item_id", ids)
      .order("id")
      .range(from, to),
  );
  const learn = attempts.map((r) => ({ itemId: r.item_id, correct: r.correct, at: r.created_at }));
  // Earlier runs' short questions: an answer given in a run last week still says what they know.
  const { data: runs, error: re } = await db
    .from("diagnose_runs")
    .select("probes, created_at, finished_at")
    .eq("user_id", userId)
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(RUNS_READ);
  if (re) throw new Error(`diagnose_runs: ${re.message}`);
  const earlierProbes: EarlierProbeRow[] = [];
  for (const r of (runs ?? []) as { probes: StoredProbe[]; created_at: string; finished_at: string | null }[]) {
    for (const pr of r.probes) earlierProbes.push({ skill: pr.skill, correct: pr.correct, at: pr.at ?? r.finished_at ?? r.created_at });
  }
  return historyEvidence({
    practiced,
    learn,
    earlierProbes,
    isSkill: (skill) => p.info.has(skill),
    skillsOfQuestion: (id) => {
      const slug = t.get(id);
      return slug ? cfg.skillsOf(slug) : null;
    },
    skillOfItem: (id) => p.itemSkill.get(id),
    exclude: questionId,
  });
}

/** A probe question as the panel shows it: no key, maths rendered here. */
async function readProbeItem(db: SupabaseClient, itemId: string): Promise<LessonItem> {
  const { data, error } = await db
    .from("learn_items")
    .select("id, code, stem, figure, learn_item_options(key, text)")
    .eq("id", itemId)
    .single();
  if (error) throw new Error(`learn_items: ${error.message}`);
  const row = data as { id: string; code: string; stem: string; figure: Figure | null; learn_item_options: { key: string; text: string }[] };
  return {
    id: row.id,
    code: row.code,
    stem: renderRichText(row.stem),
    figure: row.figure,
    options: [...row.learn_item_options].sort((a, b) => a.key.localeCompare(b.key)).map((o) => ({ key: o.key, text: renderInlineText(o.text) })),
  };
}

type RunRow = {
  id: string;
  user_id: string;
  question_id: string;
  direct_skills: string[];
  history: Evidence[];
  probes: StoredProbe[];
  pending_item: string | null;
  pending_skill: string | null;
  verdict: Verdict | null;
  finished_at: string | null;
  created_at: string;
};

const RUN_COLUMNS = "id, user_id, question_id, direct_skills, history, probes, pending_item, pending_skill, verdict, finished_at, created_at";

async function viewOf(db: SupabaseClient, userId: string, row: RunRow, p: Pilot): Promise<RunView> {
  if (row.verdict) return { runId: row.id, verdict: verdictView(row.verdict, (s) => p.info.get(s), row.probes) };
  const item = await readProbeItem(db, row.pending_item!);
  const i = row.pending_skill ? p.info.get(row.pending_skill) : undefined;
  const skill = i ? { title: i.title, level: i.level } : null;
  return { runId: row.id, probe: { n: row.probes.length + 1, of: PROBE_BUDGET, item, seed: `${userId}:${item.id}`, skill } };
}

/** The run's next row fields: the next probe, or the verdict and finish. */
function advance(state: RunState, ctx: SkillContext) {
  const next = step(sessionOf(state), ctx);
  return next.kind === "probe"
    ? { pending_item: next.itemId, pending_skill: next.skill, verdict: null, finished_at: null }
    : { pending_item: null, pending_skill: null, verdict: next.verdict, finished_at: new Date().toISOString() };
}

export type StartOutcome = { kind: "not-eligible" } | { kind: "ok"; view: RunView };

export async function startRun(
  db: SupabaseClient,
  userId: string,
  questionId: string,
  source: DiagnoseSource,
  pilots: readonly PilotConfig[] = PILOTS,
): Promise<StartOutcome> {
  const found = await pilotFor(db, questionId, pilots);
  if (!found) return { kind: "not-eligible" };
  const { cfg, t, skills } = found;
  const p = await pilot(db, cfg);

  // An open run resumes; a run finished in the last day is shown again (a reload, a second tap).
  const { data: recent, error: re } = await db
    .from("diagnose_runs")
    .select(RUN_COLUMNS)
    .eq("user_id", userId)
    .eq("question_id", questionId)
    .order("created_at", { ascending: false })
    .limit(1);
  if (re) throw new Error(`diagnose_runs: ${re.message}`);
  const last = (recent ?? [])[0] as RunRow | undefined;
  if (last && (!last.finished_at || Date.now() - Date.parse(last.finished_at) < REUSE_FINISHED_MS)) {
    return { kind: "ok", view: await viewOf(db, userId, last, p) };
  }

  const history = await readHistory(db, userId, questionId, p, t, cfg);
  const state: RunState = { directSkills: skills, history, probes: [] };
  const { data, error } = await db
    .from("diagnose_runs")
    .insert({ user_id: userId, question_id: questionId, source, direct_skills: skills, history, probes: [], ...advance(state, p.ctx) })
    .select(RUN_COLUMNS)
    .single();
  if (error?.code === "23505") {
    // Two taps at once: the other request opened the run; resume it.
    const { data: open, error: oe } = await db
      .from("diagnose_runs")
      .select(RUN_COLUMNS)
      .eq("user_id", userId)
      .eq("question_id", questionId)
      .is("finished_at", null)
      .single();
    if (oe) throw new Error(`diagnose_runs: ${oe.message}`);
    return { kind: "ok", view: await viewOf(db, userId, open as RunRow, p) };
  }
  if (error) throw new Error(`diagnose_runs insert: ${error.message}`);
  return { kind: "ok", view: await viewOf(db, userId, data as RunRow, p) };
}

export type AnswerOutcome = { kind: "not-found" } | { kind: "ok"; answer: ProbeFeedback | null; view: RunView };

export async function answerRun(
  db: SupabaseClient,
  userId: string,
  runId: string,
  key: string,
  pilots: readonly PilotConfig[] = PILOTS,
): Promise<AnswerOutcome> {
  const read = async () => {
    const { data, error } = await db.from("diagnose_runs").select(RUN_COLUMNS).eq("id", runId).eq("user_id", userId).maybeSingle();
    if (error) throw new Error(`diagnose_runs: ${error.message}`);
    return data as RunRow | null;
  };
  const row = await read();
  if (!row) return { kind: "not-found" };
  // The run's subject: the pilot that maps its question (a map since removed ends the run here).
  const found = await pilotFor(db, row.question_id, pilots);
  if (!found) return { kind: "not-found" };
  const p = await pilot(db, found.cfg);
  // Already finished (a double tap): show where the run stands, grade nothing.
  if (row.finished_at || !row.pending_item || !row.pending_skill) return { kind: "ok", answer: null, view: await viewOf(db, userId, row, p) };

  const { data: g, error: ge } = await db.rpc("learn_check_answer", { p_item: row.pending_item, p_key: key });
  if (ge || !g) throw new Error(`learn_check_answer: ${ge?.message ?? "no result"}`);
  const graded = g as GradedAnswer;
  const probe: StoredProbe = {
    skill: row.pending_skill,
    itemId: row.pending_item,
    correct: graded.correct,
    misconception: graded.misconception_code ?? null,
    key,
    at: new Date().toISOString(),
  };
  const probes = [...row.probes, probe];
  const next = advance({ directSkills: row.direct_skills, history: row.history, probes }, p.ctx);

  // Only if this question is still the one pending: a second submit of the same answer loses.
  const { data: updated, error: ue } = await db
    .from("diagnose_runs")
    .update({ probes, ...next })
    .eq("id", row.id)
    .eq("user_id", userId)
    .eq("pending_item", row.pending_item)
    .is("finished_at", null)
    .select(RUN_COLUMNS);
  if (ue) throw new Error(`diagnose_runs update: ${ue.message}`);
  const saved = (updated ?? [])[0] as RunRow | undefined;
  const current = saved ?? (await read());
  if (!current) return { kind: "not-found" };

  const r = toAnswerResult(graded, false);
  return {
    kind: "ok",
    answer: saved ? { correct: r.correct, correctKey: r.correctKey, remediation: r.remediation, solution: r.solution } : null,
    view: await viewOf(db, userId, current, p),
  };
}

/** The student opened the lesson the verdict named (the readout's "did it lead anywhere"). */
export async function markLessonOpened(db: SupabaseClient, userId: string, runId: string): Promise<void> {
  const { error } = await db
    .from("diagnose_runs")
    .update({ lesson_opened_at: new Date().toISOString() })
    .eq("id", runId)
    .eq("user_id", userId)
    .not("finished_at", "is", null)
    .is("lesson_opened_at", null);
  if (error) throw new Error(`diagnose_runs lesson: ${error.message}`);
}
