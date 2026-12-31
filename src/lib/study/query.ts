/**
 * Study with V's reads and writes (core.ts holds the rules, migration 0401).
 *
 * `admin` is the service role: v_lessons and the quick-check picks have no
 * read policy, so every call here is scoped to one user id, the caller's
 * session. `db` is the student's own login, for what they may read themselves.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { BasicsPlan } from "@/lib/basics/plan";
import { loadSeenQuestionIds } from "@/lib/drill/query";
import { loadFreshStepsMany } from "@/lib/steps/service";
import type { StepCheck } from "@/lib/steps/core";
import type { Database } from "@/types/db";
import {
  LESSON,
  OPEN_DAYS,
  lessonPart,
  missedIdeas,
  pickPractice,
  pickRecall,
  recallIdea,
  type Answered,
  type Candidate,
  type Lesson,
  type LessonAnswers,
  type LessonCheck,
  type LessonPart,
  type Minutes,
  type PracticeItem,
} from "./core";

type Row = {
  id: string;
  chapter_id: string;
  minutes: number;
  checks: LessonCheck[];
  ideas: string[] | null;
  practice: PracticeItem[];
  fix_id: string | null;
  recall_id: string | null;
  started_at: string;
  learnt_at: string | null;
  finished_at: string | null;
};
const COLUMNS = "id, chapter_id, minutes, checks, ideas, practice, fix_id, recall_id, started_at, learnt_at, finished_at";

const toLesson = (r: Row): Lesson => ({
  id: r.id,
  chapterId: r.chapter_id,
  minutes: r.minutes === 10 ? 10 : 20,
  checks: r.checks,
  ideas: r.ideas,
  practice: r.practice,
  fixId: r.fix_id,
  recallId: r.recall_id,
  startedAt: r.started_at,
  learntAt: r.learnt_at,
  finishedAt: r.finished_at,
});

/** The lesson not yet finished, and the last one finished; either can be null. */
export async function loadLessons(admin: SupabaseClient, userId: string, now: Date): Promise<{ open: Lesson | null; last: Lesson | null }> {
  const base = () => admin.from("v_lessons").select(COLUMNS).eq("user_id", userId).is("dropped_at", null);
  const [open, last] = await Promise.all([
    base().is("finished_at", null).gte("started_at", new Date(now.getTime() - OPEN_DAYS * 86_400_000).toISOString()).maybeSingle(),
    base().not("finished_at", "is", null).order("finished_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  if (open.error) throw new Error(`open lesson: ${open.error.message}`);
  if (last.error) throw new Error(`last lesson: ${last.error.message}`);
  return { open: open.data ? toLesson(open.data as Row) : null, last: last.data ? toLesson(last.data as Row) : null };
}

/** The first answer to each of these questions since the lesson began, as the drill graded it. */
export async function loadQuestionAnswers(db: SupabaseClient, userId: string, ids: readonly string[], since: string): Promise<Map<string, Answered>> {
  const out = new Map<string, Answered>();
  if (ids.length === 0) return out;
  const { data, error } = await db
    .from("user_activity")
    .select("ref_id, kind, metadata")
    .eq("user_id", userId)
    .in("kind", ["answer_wrong", "answer_correct", "question_practiced"])
    .eq("metadata->>surface", "drill")
    .in("ref_id", [...ids])
    .gte("created_at", since)
    .order("created_at", { ascending: true })
    .limit(500);
  if (error) throw new Error(`lesson answers: ${error.message}`);
  for (const r of (data ?? []) as { ref_id: string; kind: string; metadata: { selfMark?: string } | null }[]) {
    if (!out.has(r.ref_id)) out.set(r.ref_id, { correct: r.kind !== "answer_wrong", marked: r.metadata?.selfMark !== undefined });
  }
  return out;
}

export async function loadAnswers(admin: SupabaseClient, userId: string, l: Lesson): Promise<LessonAnswers> {
  const ids = [...l.practice.map((p) => p.id), ...(l.fixId ? [l.fixId] : [])];
  const [picks, questions] = await Promise.all([
    admin
      .from("step_check_answers")
      .select("check_id, correct")
      .eq("user_id", userId)
      .in("check_id", l.checks.map((c) => c.checkId))
      .gte("created_at", l.startedAt)
      .order("created_at", { ascending: true })
      .limit(100),
    loadQuestionAnswers(admin, userId, ids, l.startedAt),
  ]);
  if (picks.error) throw new Error(`lesson picks: ${picks.error.message}`);
  const checks = new Map<string, boolean | null>();
  for (const r of (picks.data ?? []) as { check_id: string; correct: boolean | null }[]) if (!checks.has(r.check_id)) checks.set(r.check_id, r.correct);
  return { checks, questions };
}

/** Which of the lesson's questions can still be shown. */
async function loadServable(admin: SupabaseClient, l: Lesson): Promise<Set<string>> {
  const ids = [...l.practice.map((p) => p.id), ...(l.fixId ? [l.fixId] : [])];
  if (ids.length === 0) return new Set();
  const { data, error } = await admin.from("questions").select("id").in("id", ids).eq("visibility", "PUBLIC").is("cancelled_note", null);
  if (error) throw new Error(`lesson questions: ${error.message}`);
  return new Set(((data ?? []) as { id: string }[]).map((r) => r.id));
}

async function loadCandidates(admin: SupabaseClient, chapterId: string, concepts: readonly string[]): Promise<Candidate[]> {
  const { data, error } = await admin.rpc("get_lesson_questions", {
    p_chapter: chapterId,
    p_concepts: [...concepts],
    p_topics: [...new Set(concepts.map((c) => c.split("/")[0]))],
  });
  if (error) throw new Error(`lesson candidates: ${error.message}`);
  return ((data ?? []) as { question_id: string; rank: number; idea: string | null; written: boolean; difficulty: string }[]).map((r) => ({
    id: r.question_id,
    rank: r.rank as Candidate["rank"],
    idea: r.idea,
    written: r.written,
    difficulty: r.difficulty,
  }));
}

/** Starts a lesson; the one left open, if any, is dropped for it. */
export async function startLesson(
  admin: SupabaseClient,
  i: { userId: string; chapterId: string; minutes: Minutes; plan: BasicsPlan; now: Date }
): Promise<Lesson> {
  const checks = lessonChecks(i.plan, i.minutes);
  const drop = await admin.from("v_lessons").update({ dropped_at: i.now.toISOString() }).eq("user_id", i.userId).is("finished_at", null).is("dropped_at", null);
  if (drop.error) throw new Error(`drop lesson: ${drop.error.message}`);
  const { data, error } = await admin
    .from("v_lessons")
    .insert({ user_id: i.userId, chapter_id: i.chapterId, minutes: i.minutes, checks, fix_id: i.plan.finalQuestionId, started_at: i.now.toISOString() })
    .select(COLUMNS)
    .single();
  // Two taps at once: the one-open index refuses the second, and the first one's lesson is the lesson.
  if (error?.code === "23505") {
    const { open } = await loadLessons(admin, i.userId, i.now);
    if (open) return open;
  }
  if (error) throw new Error(`start lesson: ${error.message}`);
  return toLesson(data as Row);
}

/** The first basics of the plan, the ideas behind most mistakes first. */
export function lessonChecks(plan: BasicsPlan, minutes: Minutes): LessonCheck[] {
  return plan.basics
    .filter((b) => b.concept !== null)
    .slice(0, LESSON[minutes].checks)
    .map((b) => ({ checkId: b.checkId, questionId: b.questionId, step: b.step, concept: b.concept! }));
}

export async function markLearnt(admin: SupabaseClient, userId: string, lessonId: string, now: Date): Promise<void> {
  const { error } = await admin
    .from("v_lessons")
    .update({ learnt_at: now.toISOString() })
    .eq("id", lessonId)
    .eq("user_id", userId)
    .is("learnt_at", null)
    .not("ideas", "is", null);
  if (error) throw new Error(`lesson learnt: ${error.message}`);
}

/** The quick checks not answered yet, as they stand today, by check id. */
async function loadCards(admin: SupabaseClient, l: Lesson, a: LessonAnswers): Promise<Map<string, StepCheck>> {
  const waiting = l.checks.filter((c) => !a.checks.has(c.checkId));
  const hosts = await loadFreshStepsMany(admin, waiting.map((c) => c.questionId));
  return new Map(
    waiting.flatMap((c) => {
      const check = hosts.get(c.questionId)?.set.steps[c.step]?.check;
      return check?.checkId === c.checkId ? [[c.checkId, check] as const] : [];
    })
  );
}

export type LessonNow = { lesson: Lesson; answers: LessonAnswers; servable: Set<string>; part: LessonPart; /** The quick checks still to ask. */ cards: Map<string, StepCheck> };

/** Writes down the ideas to teach and the questions to practise. With none missed, the ideas asked about are practised. */
export async function pickQuestions(db: SupabaseClient, admin: SupabaseClient, userId: string, lesson: Lesson, ideas: string[]): Promise<Lesson> {
  const on = ideas.length > 0 ? ideas : [...new Set(lesson.checks.map((c) => c.concept))];
  const [candidates, seen] = await Promise.all([loadCandidates(admin, lesson.chapterId, on), loadSeenQuestionIds(db, userId)]);
  const practice = pickPractice(candidates, { seen, ideas: on, size: LESSON[lesson.minutes].practice, not: lesson.fixId ? [lesson.fixId] : [] });
  return update(admin, userId, lesson, { ideas, practice }, "ideas");
}

/**
 * The lesson as it stands. Two things happen here, each once: when the quick
 * checks are done the questions are picked, and when everything is answered it
 * is finished, with a question kept for a later day.
 */
export async function lessonNow(db: SupabaseClient, admin: SupabaseClient, userId: string, start: Lesson, now: Date): Promise<LessonNow> {
  let lesson = start;
  let [answers, servable] = await Promise.all([loadAnswers(admin, userId, lesson), loadServable(admin, lesson)]);
  let cards = new Map<string, StepCheck>();
  if (lesson.ideas === null && lessonPart(lesson, answers, new Set()).part === "check") {
    cards = await loadCards(admin, lesson, answers);
    // One that can no longer be asked (its solution was corrected) is taught, as a skip is.
    const checks = new Map(answers.checks);
    for (const c of lesson.checks) if (!checks.has(c.checkId) && !cards.has(c.checkId)) checks.set(c.checkId, null);
    answers = { ...answers, checks };
  }
  if (lessonPart(lesson, answers, new Set()).part === "pick") {
    lesson = await pickQuestions(db, admin, userId, lesson, missedIdeas(lesson.checks, answers.checks, LESSON[lesson.minutes].ideas));
    [answers, servable] = await Promise.all([loadAnswers(admin, userId, lesson), loadServable(admin, lesson)]);
  }
  const part = lessonPart(lesson, answers, servable);
  if (part.part === "end" && !lesson.finishedAt) {
    const idea = recallIdea(lesson);
    let recall: string | null = null;
    if (idea) {
      const [candidates, seen] = await Promise.all([loadCandidates(admin, lesson.chapterId, [idea]), loadSeenQuestionIds(db, userId)]);
      recall = pickRecall(candidates, { used: new Set([...seen, ...lesson.practice.map((p) => p.id), ...(lesson.fixId ? [lesson.fixId] : [])]), idea });
    }
    lesson = await update(admin, userId, lesson, { finished_at: now.toISOString(), recall_id: recall }, "finished_at");
  }
  return { lesson, answers, servable, part, cards };
}

/** Writes once: when another tab got there first, its row is the lesson. */
async function update(admin: SupabaseClient, userId: string, l: Lesson, patch: Record<string, unknown>, empty: "ideas" | "finished_at"): Promise<Lesson> {
  const { data, error } = await admin.from("v_lessons").update(patch).eq("id", l.id).eq("user_id", userId).is(empty, null).select(COLUMNS).maybeSingle();
  if (error) throw new Error(`lesson update: ${error.message}`);
  if (data) return toLesson(data as Row);
  const again = await admin.from("v_lessons").select(COLUMNS).eq("id", l.id).eq("user_id", userId).single();
  if (again.error) throw new Error(`lesson reread: ${again.error.message}`);
  return toLesson(again.data as Row);
}

/** A chapter's name and exam ("Physics · NDA"). */
export async function loadChapterName(admin: SupabaseClient<Database>, chapterId: string): Promise<{ chapter: string; place: string }> {
  const { data, error } = await admin.from("chapters").select("name, subjects(name, exams(name))").eq("id", chapterId).single();
  if (error) throw new Error(`lesson chapter: ${error.message}`);
  return { chapter: data.name, place: [data.subjects?.name, data.subjects?.exams?.name].filter(Boolean).join(" · ") };
}

