import "server-only";
/** Study with V as its page, its route and Home use it: core.ts holds the rules, query.ts the reads. */
import type { SupabaseClient } from "@supabase/supabase-js";
import { conceptLabel } from "@/lib/basics/check";
import type { BasicsPlan } from "@/lib/basics/plan";
import { BASICS_MIN } from "@/lib/basics/plan";
import { commonBasicsCached, getBasicsPlan } from "@/lib/basics/service";
import type { DueQuestion } from "@/lib/drill/select";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { rankLessonChapters, minutesLeft, recallDue, recallIdea, type HomeStudy, type Lesson, type LessonChapter } from "./core";
import { lessonNow, loadChapterName, loadLessons, loadQuestionAnswers } from "./query";

/** Chapters looked at for one that has enough quick checks. */
const TRIED = 5;

/** The chapters that can carry a lesson, most mistakes first. The quick-check lists are read once a day. */
export async function lessonChapters(due: readonly DueQuestion[], examName: string | null): Promise<LessonChapter[]> {
  const ranked = rankLessonChapters(due, examName).slice(0, TRIED);
  const enough = await Promise.all(ranked.map((c) => commonBasicsCached(c.chapterId).then((b) => b.length >= BASICS_MIN)));
  return ranked.filter((_, i) => enough[i]);
}

/** The first of these chapters with a lesson to give now, and its plan. */
export async function firstLesson(
  userId: string,
  due: readonly DueQuestion[],
  chapters: readonly LessonChapter[],
  now: Date
): Promise<{ chapter: LessonChapter; plan: BasicsPlan } | null> {
  for (const chapter of chapters) {
    const plan = await getBasicsPlan(userId, chapter.chapterId, due, now, { skipToday: true });
    if (plan) return { chapter, plan };
  }
  return null;
}

/** Tomorrow's question, once it is due and until it is answered. */
export async function dueRecall(admin: SupabaseClient, userId: string, last: Lesson | null, now: Date): Promise<string | null> {
  if (!last || !recallDue(last, false, now)) return null;
  const got = await loadQuestionAnswers(admin, userId, [last.recallId!], last.finishedAt!);
  return recallDue(last, got.has(last.recallId!), now) ? last.recallId : null;
}

/** An idea's name as the quick checks write it. */
export async function ideaNames(admin: SupabaseClient, concepts: readonly string[]): Promise<Record<string, string>> {
  const out: Record<string, string> = Object.fromEntries(concepts.map((c) => [c, conceptLabel(c, null)]));
  if (concepts.length === 0) return out;
  const { data, error } = await admin.from("step_checks").select("concept, concept_name").in("concept", [...concepts]).not("concept_name", "is", null).limit(200);
  if (error) console.error("lesson idea names failed", error.message);
  for (const r of (data ?? []) as { concept: string; concept_name: string }[]) out[r.concept] = r.concept_name;
  return out;
}

/** What Home shows: the lesson left open, then tomorrow's question, then a new lesson. Null for none. */
export async function homeStudy(db: SupabaseClient, userId: string, due: readonly DueQuestion[], examName: string | null, now: Date): Promise<HomeStudy | null> {
  const admin = createSupabaseAdminClient();
  const { open, last } = await loadLessons(admin, userId, now);
  if (open) {
    const [state, name] = await Promise.all([lessonNow(db, admin, userId, open, now), loadChapterName(admin, open.chapterId)]);
    if (state.part.part !== "end") return { kind: "carryOn", chapter: name.chapter, minutes: minutesLeft(state.lesson, state.answers, state.servable) };
  }
  if (last && (await dueRecall(admin, userId, last, now))) {
    const idea = recallIdea(last);
    const [name, names] = await Promise.all([loadChapterName(admin, last.chapterId), ideaNames(admin, idea ? [idea] : [])]);
    return { kind: "recall", chapter: name.chapter, idea: idea ? names[idea] : null };
  }
  // The same rule as /study: a chapter can have quick checks with none behind this student's own mistakes.
  const first = await firstLesson(userId, due, await lessonChapters(due, examName), now);
  return first ? { kind: "offer", ...first.chapter } : null;
}
