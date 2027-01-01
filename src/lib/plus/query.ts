/**
 * V+'s reads and writes (0402). `admin` is the service role: the V+ tables have
 * no read policy, so every call is scoped to one user id, the caller's session.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { logActivity } from "@/lib/activity/service";
import { gradeDrillAnswer } from "@/lib/drill/query";
import type { StepCheck } from "@/lib/steps/core";
import { loadFreshStepsMany } from "@/lib/steps/service";
import { weakestFirst } from "./ask";
import { liveChoice, type Choice } from "./choice";
import { readIdea, type Evidence, type IdeaReading } from "./ideas";
import { dueBack, marksAPaper, pickIdea, type IdeaCard } from "./pick";
import {
  CHECKS,
  NEEDS_TEACHING,
  TRY_QUESTIONS,
  gapOf,
  nextStep,
  questionStep,
  type PlusCheck,
  type PlusEvent,
  type PlusLesson,
  type Reason,
  type Step,
} from "./session";
import { trippedOn, type Past } from "./memory";
import { getTeaching } from "./teach";
import { TEACH_LABELS, stepDone, tapsOn } from "./teach/core";

export type Member = { userId: string; examId: string; /** Its name. */ exam: string; /** Days a week they can study; null = not asked yet (0405). */ days: number | null; subjects: string[]; /** The AI is on for them (0403). */ live: boolean };
export type CatalogIdea = { idea: string; name: string | null; chapterId: string; chapter: string; subject: string; pyq: number; usable: number };
export type Catalog = { papers: Record<string, number>; ideas: CatalogIdea[] };
export type IdeaRow = CatalogIdea & { reading: IdeaReading; card: IdeaCard; evidence: Evidence[] };

/** A lesson left open longer than this is dropped: what it was made from has moved on. */
export const OPEN_DAYS = 3;

/** Who has V+. Null also when the table is not there yet, so the page is simply not found; a missing `live` column reads as off. */
export async function loadMember(admin: SupabaseClient, userId: string): Promise<Member | null> {
  const { data, error } = await admin.from("v_plus_members").select("*, exams(name)").eq("user_id", userId).eq("active", true).maybeSingle();
  if (error) {
    console.error("v+ member", error.message);
    return null;
  }
  return data ? { userId, examId: data.exam_id as string, exam: String([data.exams].flat()[0]?.name ?? ""), days: (data.days as number | null | undefined) ?? null, subjects: data.subjects as string[], live: data.live === true } : null;
}

export async function loadCatalog(admin: SupabaseClient, examId: string): Promise<Catalog> {
  const { data, error } = await admin.rpc("get_v_plus_catalog", { p_exam: examId });
  if (error) throw new Error(`v+ catalog: ${error.message}`);
  const catalog = data as Catalog;
  // Some chapters are stored with a space at the end.
  return { ...catalog, ideas: catalog.ideas.map((i) => ({ ...i, chapter: i.chapter.trim() })) };
}

/** What they put in or took out (0408). The table is not there yet, or cannot be read: nothing chosen, and the plan still works. */
async function loadChoices(admin: SupabaseClient, userId: string): Promise<Map<string, { choice: Choice; at: string }>> {
  const { data, error } = await admin.from("v_plus_choices").select("idea, choice, created_at").eq("user_id", userId).limit(1000);
  if (error) console.error("v+ choices", error.message);
  return new Map(((data ?? []) as { idea: string; choice: Choice; created_at: string }[]).map((r) => [r.idea, { choice: r.choice, at: r.created_at }]));
}

/** "back" forgets the choice. */
export async function choose(admin: SupabaseClient, m: Member, ideas: readonly string[], to: Choice | "back", now: Date): Promise<void> {
  const { error } =
    to === "back"
      ? await admin.from("v_plus_choices").delete().eq("user_id", m.userId).in("idea", [...ideas])
      : await admin.from("v_plus_choices").upsert(ideas.map((idea) => ({ user_id: m.userId, idea, choice: to, created_at: now.toISOString() })));
  if (error) throw new Error(`v+ choose: ${error.message}`);
}

type History = { answers: { idea: string; questionId: string; at: string; correct: boolean | null }[]; checks: { idea: string; at: string; correct: boolean | null }[] };

/** Everything V+ believes about this student, idea by idea, in the subjects they sit. */
export async function loadBelief(admin: SupabaseClient, m: Member, catalog: Catalog, now: Date): Promise<IdeaRow[]> {
  const [history, lessons, choices] = await Promise.all([
    admin.rpc("get_v_plus_history", { p_user: m.userId, p_exam: m.examId }),
    admin.from("v_plus_lessons").select("idea, gap, planned_at, finished_at").eq("user_id", m.userId).not("planned_at", "is", null).order("planned_at", { ascending: false }).limit(1000),
    loadChoices(admin, m.userId),
  ]);
  if (history.error) throw new Error(`v+ history: ${history.error.message}`);
  if (lessons.error) throw new Error(`v+ lessons: ${lessons.error.message}`);
  const evidence = new Map<string, Evidence[]>();
  const add = (idea: string, e: Evidence) => evidence.set(idea, [...(evidence.get(idea) ?? []), e]);
  const { answers, checks } = history.data as History;
  for (const a of answers) add(a.idea, { kind: "question", questionId: a.questionId, at: a.at, correct: a.correct });
  for (const c of checks) add(c.idea, { kind: "check", at: c.at, correct: c.correct });
  // The idea it opened for and the gap it taught: both were worked on, so neither is proved that day and both come back.
  const taught = new Map<string, string[]>();
  const ended = new Map<string, string[]>();
  for (const l of lessons.data as { idea: string; gap: string | null; planned_at: string; finished_at: string | null }[]) {
    for (const idea of new Set([l.idea, l.gap ?? l.idea])) taught.set(idea, [...(taught.get(idea) ?? []), l.finished_at ?? l.planned_at]);
    if (l.finished_at) ended.set(l.gap ?? l.idea, [...(ended.get(l.gap ?? l.idea) ?? []), l.finished_at]);
  }
  return catalog.ideas
    .filter((i) => m.subjects.includes(i.subject))
    .map((i) => {
      const own = evidence.get(i.idea) ?? [];
      const reading = readIdea(own, now, taught.get(i.idea));
      const met = new Set(own.flatMap((e) => (e.kind === "question" ? [e.questionId] : [])));
      const card: IdeaCard = {
        idea: i.idea,
        chapterId: i.chapterId,
        marks: marksAPaper({ subject: i.subject, questions: i.pyq, papers: catalog.papers[i.subject] ?? 0 }),
        freshLeft: i.usable - met.size,
        state: reading.state,
        lastRight: reading.lastRight,
        lastAt: reading.lastAt,
        taughtAt: taught.get(i.idea)?.[0] ?? null,
        choice: liveChoice(choices.get(i.idea), ended.get(i.idea) ?? []),
        choiceAt: choices.get(i.idea)?.at ?? null,
      };
      return { ...i, reading, card, evidence: own };
    });
}

type LessonRow = {
  id: string;
  chapter_id: string;
  idea: string;
  recall: PlusLesson["recall"];
  checks: PlusCheck[];
  planned_at: string | null;
  gap: string | null;
  questions: string[];
  taught_at: string | null;
  started_at: string;
  finished_at: string | null;
  asked: boolean;
};
const COLUMNS = "id, chapter_id, idea, recall, checks, planned_at, gap, questions, taught_at, started_at, finished_at, asked";
const toLesson = (r: LessonRow): PlusLesson => ({
  id: r.id,
  chapterId: r.chapter_id,
  idea: r.idea,
  recall: r.recall,
  checks: r.checks,
  planned: r.planned_at !== null,
  gap: r.gap,
  questions: r.questions,
  taughtAt: r.taught_at,
  startedAt: r.started_at,
  finishedAt: r.finished_at,
  asked: r.asked,
});

export type LoggedEvent = PlusEvent & { at: string; seconds: number | null; note: string | null };

export async function loadEvents(admin: SupabaseClient, lessonIds: readonly string[]): Promise<Map<string, LoggedEvent[]>> {
  const out = new Map<string, LoggedEvent[]>();
  if (lessonIds.length === 0) return out;
  const { data, error } = await admin.from("v_plus_events").select("lesson_id, kind, ref, label, correct, reason, note, seconds, step, created_at").in("lesson_id", [...lessonIds]).order("id").limit(1000);
  if (error) throw new Error(`v+ events: ${error.message}`);
  for (const r of data as (PlusEvent & { lesson_id: string; created_at: string; seconds: number | null; note: string | null })[]) {
    const e = { kind: r.kind, ref: r.ref, label: r.label, correct: r.correct, reason: r.reason, at: r.created_at, seconds: r.seconds, note: r.note, step: r.step };
    out.set(r.lesson_id, [...(out.get(r.lesson_id) ?? []), e]);
  }
  return out;
}

export async function loadOpenLesson(admin: SupabaseClient, userId: string, now: Date): Promise<PlusLesson | null> {
  const { data, error } = await admin.from("v_plus_lessons").select(COLUMNS).eq("user_id", userId).is("finished_at", null).is("dropped_at", null).is("paused_at", null).maybeSingle();
  if (error) throw new Error(`v+ open lesson: ${error.message}`);
  const l = data ? toLesson(data as LessonRow) : null;
  return l && Date.parse(l.startedAt) >= oldestOpen(now) ? l : null;
}
const oldestOpen = (now: Date) => now.getTime() - OPEN_DAYS * 86_400_000;

/** The lesson set aside for one they asked for (0406), open again. Null when there is none, or it has waited too long. */
export async function resumeLesson(admin: SupabaseClient, userId: string, now: Date): Promise<PlusLesson | null> {
  const kept = await pausedLesson(admin, userId, now);
  if (!kept) return null;
  const { error } = await admin.from("v_plus_lessons").update({ paused_at: null }).eq("id", kept.id);
  // Another tab opened one first: that is the lesson.
  if (error?.code === "23505") return loadOpenLesson(admin, userId, now);
  if (error) throw new Error(`v+ resume: ${error.message}`);
  return kept;
}

export async function pausedLesson(admin: SupabaseClient, userId: string, now: Date): Promise<PlusLesson | null> {
  const { data, error } = await admin
    .from("v_plus_lessons")
    .select(COLUMNS)
    .eq("user_id", userId)
    .is("finished_at", null)
    .is("dropped_at", null)
    .not("paused_at", "is", null)
    .gte("started_at", new Date(oldestOpen(now)).toISOString())
    .order("paused_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw new Error(`v+ paused lesson: ${error.message}`);
  return data ? toLesson(data as LessonRow) : null;
}

export async function loadLastLessons(admin: SupabaseClient, userId: string, limit: number): Promise<PlusLesson[]> {
  const { data, error } = await admin.from("v_plus_lessons").select(COLUMNS).eq("user_id", userId).not("finished_at", "is", null).order("finished_at", { ascending: false }).limit(limit);
  if (error) throw new Error(`v+ last lessons: ${error.message}`);
  return (data as LessonRow[]).map(toLesson);
}

export async function setDays(admin: SupabaseClient, userId: string, days: number): Promise<void> {
  const { error } = await admin.from("v_plus_members").update({ days }).eq("user_id", userId);
  if (error) throw new Error(`v+ days: ${error.message}`);
}

/** Lessons with what was tapped in them and the teaching step that caught the student (memory.ts). */
export async function loadPast(admin: SupabaseClient, lessons: readonly PlusLesson[]): Promise<Past[]> {
  const [events, teachings] = await Promise.all([loadEvents(admin, lessons.map((l) => l.id)), Promise.all(lessons.map((l) => (l.gap && l.taughtAt ? getTeaching(l.gap) : null)))]);
  return lessons.map((lesson, i) => {
    const own = events.get(lesson.id) ?? [];
    return { lesson, events: own, tripped: teachings[i] ? trippedOn(teachings[i], own) : null };
  });
}

type Fresh = { question_id: string; idea: string; difficulty: string };
const EASE: Record<string, number> = { EASY: 0, MODERATE: 1, HARD: 2 };

/** Questions never met on each idea, easier first. */
async function loadFresh(admin: SupabaseClient, m: Member, ideas: readonly string[]): Promise<Map<string, string[]>> {
  if (ideas.length === 0) return new Map();
  const { data, error } = await admin.rpc("get_v_plus_fresh", { p_user: m.userId, p_exam: m.examId, p_ideas: [...new Set(ideas)] });
  if (error) throw new Error(`v+ questions: ${error.message}`);
  const rows = (data as Fresh[]).map((r, i) => ({ ...r, i })).sort((a, b) => (EASE[a.difficulty] ?? 1) - (EASE[b.difficulty] ?? 1) || a.i - b.i);
  const out = new Map<string, string[]>();
  for (const r of rows) out.set(r.idea, [...(out.get(r.idea) ?? []), r.question_id]);
  return out;
}

/** The quick questions behind the idea: what the questions the student missed on it rest on, one an idea, in the order they are used. */
async function loadChecks(admin: SupabaseClient, m: Member, idea: string): Promise<PlusCheck[]> {
  const { data, error } = await admin.rpc("get_v_plus_hosts", { p_user: m.userId, p_exam: m.examId, p_idea: idea });
  if (error) throw new Error(`v+ quick questions: ${error.message}`);
  const ids = (data as { question_id: string }[]).map((r) => r.question_id);
  const hosts = await loadFreshStepsMany(admin, ids);
  const out: PlusCheck[] = [];
  for (const id of ids) {
    hosts.get(id)?.set.steps.forEach((s, step) => {
      const c = s.check;
      if (out.length < CHECKS && c?.checkId && c.concept && !out.some((o) => o.idea === c.concept)) out.push({ checkId: c.checkId, questionId: id, step, idea: c.concept });
    });
  }
  return out;
}

export type Today = { idea: IdeaRow | null; back: IdeaRow[] };

/** `revise`: the last weeks before the exam (plan.ts). */
export function todayOf(rows: readonly IdeaRow[], now: Date, revise = false): Today {
  const cards = rows.map((r) => r.card);
  const at = (c: IdeaCard) => rows.find((r) => r.card === c)!;
  const back = dueBack(cards, now);
  const pick = pickIdea(cards.filter((c) => !back.includes(c)), now, revise) ?? back[0] ?? null;
  // One they asked for opens straight into teaching (startLesson).
  return { idea: pick ? at(pick) : null, back: pick?.choice === "in" ? [] : back.filter((c) => c !== pick).map(at) };
}

/**
 * The idea to teach behind a question V just explained (ask.ts): the weakest
 * with steps written for it, and none they took out. `stuck`: they say they do
 * not have it, so any of its ideas will do, the weak ones first.
 */
export async function askedIdea(admin: SupabaseClient, rows: readonly IdeaRow[], questionId: string, stuck = false): Promise<IdeaRow | null> {
  const { data, error } = await admin.from("question_concept_tags").select("subtopic_slug, concept_slug").eq("question_id", questionId);
  if (error) throw new Error(`v+ question's ideas: ${error.message}`);
  const ideas = new Set((data as { subtopic_slug: string; concept_slug: string }[]).map((t) => `${t.subtopic_slug}/${t.concept_slug}`));
  const own = rows.filter((r) => ideas.has(r.idea) && (stuck || r.card.choice !== "out"));
  const weak = weakestFirst(own, (r) => r.reading);
  return firstTaught(stuck ? [...weak, ...own.filter((r) => !weak.includes(r)).sort((a, b) => b.card.marks - a.card.marks)] : weak);
}

export async function firstTaught(rows: readonly IdeaRow[]): Promise<IdeaRow | null> {
  for (const row of rows) if (await getTeaching(row.idea)) return row;
  return null;
}

/** A lesson they asked for: straight to teaching. The open one is set aside, not dropped. */
export async function startAsked(admin: SupabaseClient, m: Member, row: IdeaRow, questionId: string | null, now: Date): Promise<PlusLesson | null> {
  const [open, fresh] = await Promise.all([loadOpenLesson(admin, m.userId, now), loadFresh(admin, m, [row.idea])]);
  if (open && (open.idea === row.idea || open.gap === row.idea)) return open;
  // By id, never "the open one": a second tap must not set aside the lesson the first one made.
  const aside = open
    ? await admin.from("v_plus_lessons").update({ paused_at: now.toISOString() }).eq("id", open.id).is("finished_at", null)
    : await admin.from("v_plus_lessons").update({ dropped_at: now.toISOString() }).eq("user_id", m.userId).is("finished_at", null).is("dropped_at", null).is("paused_at", null).lt("started_at", new Date(oldestOpen(now)).toISOString());
  if (aside.error) throw new Error(`v+ set aside: ${aside.error.message}`);
  const { data, error } = await admin
    .from("v_plus_lessons")
    .insert({
      user_id: m.userId,
      chapter_id: row.chapterId,
      idea: row.idea,
      gap: row.idea,
      // V has just explained this one.
      questions: (fresh.get(row.idea) ?? []).filter((id) => id !== questionId).slice(0, TRY_QUESTIONS),
      asked: true,
      planned_at: now.toISOString(),
      started_at: now.toISOString(),
    })
    .select(COLUMNS)
    .single();
  if (error?.code === "23505") return loadOpenLesson(admin, m.userId, now);
  if (error) throw new Error(`v+ start asked: ${error.message}`);
  return toLesson(data as LessonRow);
}

/** Starts today's lesson; one left open is dropped. Null when there is nothing to teach. */
export async function startLesson(admin: SupabaseClient, m: Member, rows: readonly IdeaRow[], now: Date, revise = false): Promise<PlusLesson | null> {
  const { idea, back } = todayOf(rows, now, revise);
  if (!idea) return null;
  // They said they do not have it (0408): nothing to find out first.
  if (idea.card.choice === "in") return startAsked(admin, m, idea, null, now);
  const [fresh, checks] = await Promise.all([loadFresh(admin, m, back.map((b) => b.idea)), loadChecks(admin, m, idea.idea)]);
  const recall = back.flatMap((b) => {
    const [first] = fresh.get(b.idea) ?? [];
    return first ? [{ questionId: first, idea: b.idea }] : [];
  });
  const drop = await admin.from("v_plus_lessons").update({ dropped_at: now.toISOString() }).eq("user_id", m.userId).is("finished_at", null).is("dropped_at", null);
  if (drop.error) throw new Error(`v+ drop: ${drop.error.message}`);
  const { data, error } = await admin
    .from("v_plus_lessons")
    .insert({ user_id: m.userId, chapter_id: idea.chapterId, idea: idea.idea, recall, checks, started_at: now.toISOString() })
    .select(COLUMNS)
    .single();
  // Two taps at once: the one-open index refuses the second, and the first one's lesson is the lesson.
  if (error?.code === "23505") return loadOpenLesson(admin, m.userId, now);
  if (error) throw new Error(`v+ start: ${error.message}`);
  return toLesson(data as LessonRow);
}

export type PlusNow = { lesson: PlusLesson; events: LoggedEvent[]; step: Step; /** The quick question to ask, on a check step. */ card: StepCheck | null };

/**
 * The lesson as it stands. Questions withdrawn since it was made, and quick
 * questions whose solution was corrected, are passed over. Two things are
 * written here, each once: the plan, and the end.
 */
export async function lessonNow(admin: SupabaseClient, m: Member, start: PlusLesson, now: Date): Promise<PlusNow> {
  let lesson = start;
  const events = (await loadEvents(admin, [lesson.id])).get(lesson.id) ?? [];
  let step = nextStep(await usable(admin, lesson, events), events);
  let card: StepCheck | null = null;
  if (step.step === "check") {
    const waiting = lesson.checks.filter((c) => !events.some((e) => e.kind === "check" && e.ref === c.checkId));
    const hosts = await loadFreshStepsMany(admin, waiting.map((c) => c.questionId));
    const cards = waiting.flatMap((c) => {
      const got = hosts.get(c.questionId)?.set.steps[c.step]?.check;
      return got?.checkId === c.checkId ? [got] : [];
    });
    card = cards[0] ?? null;
    step = card ? { step: "check", at: lesson.checks.findIndex((c) => c.checkId === card!.checkId) } : { step: "plan" };
  }
  if (step.step === "plan") {
    lesson = await plan(admin, m, lesson, events, now);
    step = nextStep(await usable(admin, lesson, events), events);
  }
  if (step.step === "end" && !lesson.finishedAt) lesson = await update(admin, lesson, { finished_at: now.toISOString() }, "finished_at");
  return { lesson, events, step, card };
}

async function usable(admin: SupabaseClient, l: PlusLesson, events: readonly PlusEvent[]): Promise<PlusLesson> {
  const waiting = [...l.recall.map((r) => r.questionId), ...l.questions].filter((id) => !events.some((e) => e.ref === id));
  if (waiting.length === 0) return l;
  const { data, error } = await admin.from("questions").select("id").in("id", waiting).eq("visibility", "PUBLIC").is("cancelled_note", null);
  if (error) throw new Error(`v+ usable: ${error.message}`);
  const ok = new Set((data as { id: string }[]).map((r) => r.id));
  const keep = (id: string) => ok.has(id) || !waiting.includes(id);
  return { ...l, recall: l.recall.filter((r) => keep(r.questionId)), questions: l.questions.filter(keep) };
}

async function plan(admin: SupabaseClient, m: Member, l: PlusLesson, events: readonly PlusEvent[], now: Date): Promise<PlusLesson> {
  const gap = gapOf(l, events);
  // An idea that did not stay takes the lesson over.
  const target = l.recall.some((r) => r.idea === gap) ? gap! : l.idea;
  const fresh = await loadFresh(admin, m, gap ? [gap, target] : [target]);
  const used = new Set(l.recall.map((r) => r.questionId));
  const on = (idea: string) => (fresh.get(idea) ?? []).filter((id) => !used.has(id));
  // One on the gap by itself, then the idea that rests on it.
  const questions = [...new Set([...(gap && gap !== target ? on(gap).slice(0, 1) : []), ...on(target), ...(gap ? on(gap) : [])])].slice(0, TRY_QUESTIONS);
  return update(admin, l, { planned_at: now.toISOString(), gap, questions }, "planned_at");
}

/** Writes once: when another tab got there first, its row is the lesson. */
async function update(admin: SupabaseClient, l: PlusLesson, patch: Record<string, unknown>, empty: "planned_at" | "finished_at" | "taught_at" | "gap"): Promise<PlusLesson> {
  const { data, error } = await admin.from("v_plus_lessons").update(patch).eq("id", l.id).is(empty, null).select(COLUMNS).maybeSingle();
  if (error) throw new Error(`v+ update: ${error.message}`);
  if (data) return toLesson(data as LessonRow);
  const again = await admin.from("v_plus_lessons").select(COLUMNS).eq("id", l.id).single();
  if (again.error) throw new Error(`v+ reread: ${again.error.message}`);
  return toLesson(again.data as LessonRow);
}

async function addEvent(admin: SupabaseClient, m: Member, l: PlusLesson, e: Partial<LoggedEvent> & Pick<PlusEvent, "kind" | "ref">): Promise<void> {
  const { error } = await admin.from("v_plus_events").insert({
    lesson_id: l.id,
    user_id: m.userId,
    kind: e.kind,
    ref: e.ref,
    label: e.label ?? null,
    correct: e.correct ?? null,
    reason: e.reason ?? null,
    note: e.note || null,
    seconds: e.seconds ?? null,
    step: e.step ?? null,
  });
  // A double tap: the first one stands.
  if (error && error.code !== "23505") throw new Error(`v+ event: ${error.message}`);
}

/** The lesson's current question, or null when `questionId` is not it. */
function current(state: PlusNow, questionId: string): boolean {
  return (state.step.step === "try" || state.step.step === "recall") && state.step.questionId === questionId;
}

export type Shown = { correctLabel: string | null; solution: string | null; solutionImageUrl: string | null; solutionVisual: unknown };
export type PickResult =
  | { status: "right"; firstTry: boolean; /** V+ helped before this, their first answer (0407). */ helped: boolean; shown: Shown }
  /** One more try; the hint when the question has one. */
  | { status: "again"; hint: string | null }
  /** The second wrong try. The answer is kept back until they say how they got there. */
  | { status: "how" };

export async function answerQuestion(admin: SupabaseClient, m: Member, l: PlusLesson, i: { questionId: string; label: string; seconds: number | null }, now: Date): Promise<PickResult | null> {
  const [state, verdict, hint] = await Promise.all([
    lessonNow(admin, m, l, now),
    gradeDrillAnswer(admin, i.questionId, i.label),
    admin.from("questions").select("hint").eq("id", i.questionId).maybeSingle(),
  ]);
  if (!verdict || !current(state, i.questionId)) return null;
  const at = questionStep(i.questionId, state.events);
  if (at.status !== "open" || at.struck.includes(i.label)) return null;
  const saved = addEvent(admin, m, l, { kind: "pick", ref: i.questionId, label: i.label, correct: verdict.correct, seconds: i.seconds });
  const second = at.struck.length > 0;
  const helped = !second && state.events.some((e) => e.kind === "ask" && e.ref === i.questionId);
  // The first wrong try goes to their mistakes as anywhere else on the site. A
  // right one after it is not a recovery (answer_correct would retire the
  // question from Fix your mistakes): it is practice, marked as a second try.
  // One right after V+ helped is kept without `correct`: met, and proof of nothing.
  if (verdict.correct || !second) {
    await Promise.all([saved, logActivity(admin, m.userId, {
      kind: verdict.correct ? "question_practiced" : "answer_wrong",
      refId: i.questionId,
      refKind: "question",
      metadata: { surface: "plus", chose: i.label, ...(verdict.correct ? (helped ? { asked: true } : { correct: true }) : {}), ...(second ? { try: 2 } : {}) },
    })]);
  }
  await saved;
  if (verdict.correct) return { status: "right", firstTry: !second && !helped, helped, shown: shownOf(verdict) };
  if (second) return { status: "how" };
  return { status: "again", hint: (hint.data as { hint: string | null } | null)?.hint ?? null };
}

const shownOf = (v: Shown): Shown => ({ correctLabel: v.correctLabel, solution: v.solution, solutionImageUrl: v.solutionImageUrl, solutionVisual: v.solutionVisual });

/** How they got there, after the second wrong try. Saying the idea is not there opens it, when V+ had thought nothing was missing. */
export async function sayHow(admin: SupabaseClient, m: Member, l: PlusLesson, i: { questionId: string; reason: Reason; note: string | null }, now: Date): Promise<Shown | null> {
  const [state, verdict] = await Promise.all([lessonNow(admin, m, l, now), gradeDrillAnswer(admin, i.questionId, "")]);
  if (!verdict || !current(state, i.questionId) || questionStep(i.questionId, state.events).status !== "how") return null;
  await addEvent(admin, m, l, { kind: "how", ref: i.questionId, reason: i.reason, note: i.note });
  if (state.lesson.planned && state.lesson.gap === null && NEEDS_TEACHING.includes(i.reason)) await update(admin, l, { gap: l.idea }, "gap");
  return shownOf(verdict);
}

/** A quick question's answer; null = skipped. Graded here, not by the browser. */
export async function answerCheck(admin: SupabaseClient, m: Member, l: PlusLesson, i: { checkId: string; pick: number | null; seconds: number | null }, now: Date): Promise<boolean> {
  const state = await lessonNow(admin, m, l, now);
  if (state.step.step !== "check" || state.card?.checkId !== i.checkId) return false;
  await addEvent(admin, m, l, { kind: "check", ref: i.checkId, correct: i.pick === null ? null : i.pick === state.card.right, seconds: i.seconds });
  return true;
}

/** A tap on a teaching step (lib/plus/teach). Never read as proof that they know it. */
export async function answerTeach(admin: SupabaseClient, m: Member, l: PlusLesson, i: { step: number; pick: number; seconds: number | null }, now: Date): Promise<boolean> {
  const { step, events } = await lessonNow(admin, m, l, now);
  const at = step.step === "teach" ? (await getTeaching(step.idea))?.steps[i.step] : null;
  if (!at) return false;
  const taps = tapsOn(events, i.step);
  if (stepDone(at, taps) || taps.includes(i.pick)) return false;
  await addEvent(admin, m, l, { kind: "teach", ref: l.id, step: i.step, label: TEACH_LABELS[i.pick], correct: i.pick === at.right, seconds: i.seconds });
  return true;
}

export async function markTaught(admin: SupabaseClient, l: PlusLesson, now: Date): Promise<void> {
  if (l.gap) await update(admin, l, { taught_at: now.toISOString() }, "taught_at");
}
