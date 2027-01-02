/**
 * Reads behind V's basics check (check.ts) and Back to basics (back.ts).
 * Service role, like the rest of lib/steps: the picks table has no read
 * policy, so every read here is scoped to one user id by the caller's session.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/db";
import { istDayKey } from "@/lib/email/dueNudge";
import type { StepSet } from "@/lib/steps/core";
import { keepStepAnswer, loadFreshSteps, loadFreshStepsMany } from "@/lib/steps/service";
import { readInChunks } from "@/lib/supabase/readInChunks";
import { backList, groupBack, type BackChapter, type BackName, type BackPick } from "./back";
import { basicsNote, conceptLabel, declinedLately, pickThree, subtopicsOf, type OfferAnswer } from "./check";
import type { Basic } from "./plan";
import { teachFor, type Teach } from "./teach";
import { loadLiveLessons } from "./teachQuery";
import { KNOWN_DAYS, type CommonBasicRef } from "./query";

export type TopicBasics = (chapterId: string, topics: string[]) => Promise<CommonBasicRef[]>;

/** Shared checks of these notes topics, most used first, each with a question that carries it. */
export async function loadTopicBasics(db: SupabaseClient, chapterId: string, topics: string[]): Promise<CommonBasicRef[]> {
  if (topics.length === 0) return [];
  const { data, error } = await db.rpc("get_topic_basics", { p_chapter: chapterId, p_topics: topics });
  if (error) throw new Error(`topic basics: ${error.message}`);
  return ((data ?? []) as { check_id: string; question_id: string }[]).map((r) => ({ checkId: r.check_id, questionId: r.question_id }));
}

/** Checks not worth asking now: right in the last week, or answered today (a second pick today is not kept). */
async function loadSkip(db: SupabaseClient, userId: string, checkIds: readonly string[], now: Date): Promise<Set<string>> {
  const since = new Date(now.getTime() - KNOWN_DAYS * 86_400_000).toISOString();
  const today = istDayKey(now);
  const rows = await readInChunks<{ id: string; check_id: string; correct: boolean | null; day: string }>(checkIds, (ids, from, to) =>
    db.from("step_check_answers").select("id, check_id, correct, day").eq("user_id", userId).gte("created_at", since).in("check_id", ids).order("id").range(from, to)
  );
  return new Set(rows.filter((r) => r.correct === true || r.day === today).map((r) => r.check_id));
}

/** How this student answered the last offers. */
async function loadOfferAnswers(db: SupabaseClient, userId: string): Promise<OfferAnswer[]> {
  const { data, error } = await db
    .from("user_activity")
    .select("metadata, created_at")
    .eq("user_id", userId)
    .eq("kind", "surface_viewed")
    .eq("metadata->>surface", "v_basics")
    .in("metadata->>action", ["yes", "no"])
    .order("created_at", { ascending: false })
    .limit(2);
  if (error) throw new Error(`basics offers: ${error.message}`);
  return ((data ?? []) as { metadata: { action?: string } | null; created_at: string }[]).map((r) => ({ action: r.metadata?.action ?? "", at: r.created_at }));
}

/** The three basics to offer on this question, or null when there is nothing to offer. */
export async function loadBasicsOffer(
  db: SupabaseClient,
  input: { userId: string; questionId: string; now: Date; topicBasics?: TopicBasics }
): Promise<Basic[] | null> {
  const { userId, questionId, now } = input;
  const [own, answers, q] = await Promise.all([
    loadFreshSteps(db, questionId),
    loadOfferAnswers(db, userId),
    db.from("questions").select("chapter_id").eq("id", questionId).maybeSingle(),
  ]);
  if (q.error) throw new Error(`basics question: ${q.error.message}`);
  const chapterId = (q.data as { chapter_id: string | null } | null)?.chapter_id;
  if (!own || !chapterId || declinedLately(answers, now)) return null;
  const refs = await (input.topicBasics ?? ((c, t) => loadTopicBasics(db, c, t)))(chapterId, subtopicsOf(own.set));
  const ownIds = own.set.steps.flatMap((s) => (s.check?.checkId ? [s.check.checkId] : []));
  const skip = await loadSkip(db, userId, [...new Set([...ownIds, ...refs.map((r) => r.checkId)])], now);
  // Their questions' steps are read only for the ones that can still be asked.
  const open = refs.filter((r) => !skip.has(r.checkId) && !ownIds.includes(r.checkId));
  const hosts = await loadFreshStepsMany(db, [...new Set(open.map((r) => r.questionId))]);
  return pickThree({ own: { questionId, set: own.set }, siblings: withSets(open, hosts), skip });
}

function withSets(refs: readonly CommonBasicRef[], hosts: ReadonlyMap<string, { set: StepSet }>) {
  return refs.flatMap((r) => {
    const h = hosts.get(r.questionId);
    return h ? [{ ...r, set: h.set }] : [];
  });
}

/** A check finished this recently is what the next message follows. */
const JUST_NOW_MS = 15 * 60_000;

/** What V is told of the basics this student was just asked in its window; null when none. */
export async function loadBasicsNote(db: SupabaseClient<Database>, userId: string, now: Date): Promise<string | null> {
  const { data, error } = await db
    .from("step_check_answers")
    .select("correct, concept, step_checks(concept_name)")
    .eq("user_id", userId)
    .eq("surface", "v_basics")
    .gte("created_at", new Date(now.getTime() - JUST_NOW_MS).toISOString())
    .order("created_at", { ascending: false })
    .limit(3);
  if (error) throw new Error(`basics note: ${error.message}`);
  return basicsNote(
    (data ?? []).flatMap((r) => (r.concept ? [{ name: conceptLabel(r.concept, r.step_checks?.concept_name ?? null), correct: r.correct }] : []))
  );
}

/** The newest picks read for the list: the busiest student had 159 in all on 2026-12-30. */
const PICKS_READ = 1000;

/** The student's Back to basics list, by chapter. Shared checks only: a question's own check is not an idea to go back to. */
export async function loadBackToBasics(db: SupabaseClient, userId: string): Promise<BackChapter[]> {
  const { data, error } = await db
    .from("step_check_answers")
    .select("concept, correct, day, created_at")
    .eq("user_id", userId)
    .not("check_id", "is", null)
    .not("concept", "is", null)
    .order("created_at", { ascending: false })
    .limit(PICKS_READ);
  if (error) throw new Error(`back to basics: ${error.message}`);
  const picks: BackPick[] = ((data ?? []) as { concept: string; correct: boolean | null; day: string; created_at: string }[]).map((r) => ({
    concept: r.concept,
    correct: r.correct,
    day: r.day,
    at: r.created_at,
  }));
  const items = backList(picks);
  const concepts = items.map((i) => i.concept);
  const [names, teach] = await Promise.all([loadIdeaNames(db, concepts), loadTeach(db, concepts)]);
  return groupBack(items, names).map((c) => ({ ...c, ideas: c.ideas.map((i) => ({ ...i, teach: teach.get(i.concept)?.kind ?? "read" })) }));
}

/** What teaches each idea now. A failed read falls back to the notes: the list must not go because a lesson could not be read. */
async function loadTeach(db: SupabaseClient, concepts: readonly string[]): Promise<Map<string, Teach>> {
  try {
    const live = await loadLiveLessons(db, concepts);
    return new Map(concepts.map((c) => [c, teachFor(c, live)]));
  } catch (e) {
    console.error("back to basics lessons failed", e instanceof Error ? e.message : e);
    return new Map();
  }
}

type CheckRow = {
  id: string;
  concept: string;
  concept_name: string | null;
  chapter_id: string;
  chapters: { name: string; subjects: { name: string; exams: { name: string } | null } | null } | null;
};

async function loadIdeaChecks(db: SupabaseClient<Database>, concepts: readonly string[]): Promise<CheckRow[]> {
  return readInChunks<CheckRow>([...new Set(concepts)], async (ids, from, to) => {
    return db
      .from("step_checks")
      .select("id, concept, concept_name, chapter_id, chapters(name, subjects(name, exams(name)))")
      .in("concept", ids)
      .is("retired_at", null)
      .order("id")
      .range(from, to);
  }, { chunk: 60 }); // a concept key is longer than a uuid, so fewer go in one address
}

const nameOf = (r: CheckRow): BackName => ({
  name: conceptLabel(r.concept, r.concept_name),
  chapterId: r.chapter_id,
  chapter: r.chapters?.name ?? "",
  place: [r.chapters?.subjects?.exams?.name, r.chapters?.subjects?.name].filter(Boolean).join(" "),
});

export async function loadIdeaNames(db: SupabaseClient, concepts: readonly string[]): Promise<Map<string, BackName>> {
  const out = new Map<string, BackName>();
  if (concepts.length === 0) return out;
  for (const r of await loadIdeaChecks(db, concepts)) if (!out.has(r.concept)) out.set(r.concept, nameOf(r));
  return out;
}

export type BackIdeaPage = BackName & { concept: string; /** Still to answer today; empty when all were. */ basics: Basic[]; answeredToday: boolean; /** What to learn it from first. */ teach: Teach };

/** One idea's page: its name, and up to three of its quick questions not yet answered today. Null for an unknown idea. */
export async function loadBackIdea(
  db: SupabaseClient,
  input: { userId: string; concept: string; now: Date; topicBasics?: TopicBasics }
): Promise<BackIdeaPage | null> {
  const checks = await loadIdeaChecks(db, [input.concept]);
  if (checks.length === 0) return null;
  const { chapter_id: chapterId } = checks[0];
  const ids = new Set(checks.map((c) => c.id));
  const refs = (await (input.topicBasics ?? ((c, t) => loadTopicBasics(db, c, t)))(chapterId, [input.concept.split("/")[0]])).filter((r) => ids.has(r.checkId));
  const [hosts, today, teach] = await Promise.all([
    loadFreshStepsMany(db, [...new Set(refs.map((r) => r.questionId))]),
    db.from("step_check_answers").select("check_id").eq("user_id", input.userId).eq("day", istDayKey(input.now)).in("check_id", [...ids]),
    loadTeach(db, [input.concept]),
  ]);
  if (today.error) throw new Error(`back idea: ${today.error.message}`);
  const done = new Set(((today.data ?? []) as { check_id: string }[]).map((r) => r.check_id));
  const basics = withSets(refs, hosts).flatMap((r): Basic[] => {
    const step = r.set.steps.findIndex((s) => s.check?.checkId === r.checkId);
    const check = step < 0 ? null : r.set.steps[step].check;
    return check && !done.has(r.checkId) ? [{ ...check, checkId: r.checkId, questionId: r.questionId, step, behind: [] }] : [];
  });
  return { ...nameOf(checks[0]), concept: input.concept, basics: basics.slice(0, 3), answeredToday: done.size > 0, teach: teach.get(input.concept) ?? { kind: "read" } };
}

/**
 * V's own check inside an explanation, when it used a stored shared one: kept
 * as a pick like any other, so a missed idea reaches Back to basics. Returns
 * the idea's name, or null when the check is not in the question's set now.
 */
export async function keepVCheckPick(
  db: SupabaseClient,
  input: { userId: string; questionId: string; checkId: string; /** The option as the student saw it: V shuffles them. */ picked: string; now: Date }
): Promise<{ concept: string; name: string } | null> {
  const fresh = await loadFreshSteps(db, input.questionId);
  const step = fresh?.set.steps.findIndex((s) => s.check?.checkId === input.checkId) ?? -1;
  const check = step < 0 ? null : fresh!.set.steps[step].check;
  const pick = check?.options.findIndex((o) => o.text === input.picked) ?? -1;
  if (!fresh || !check?.concept || pick < 0) return null;
  await keepStepAnswer(db, {
    question_id: input.questionId,
    step,
    solution_hash: fresh.hash,
    kind: check.kind,
    concept: check.concept,
    check_id: input.checkId,
    pick,
    correct: pick === check.right,
    seconds: null,
    surface: "v_check",
    who: `u:${input.userId}`,
    user_id: input.userId,
    day: istDayKey(input.now),
  });
  return { concept: check.concept, name: conceptLabel(check.concept, check.conceptName) };
}
