/**
 * Reads behind "The basics behind your mistakes" (plan.ts holds the rules).
 * Service role, like the rest of lib/steps: the picks table has no read
 * policy. `waiting` must come from the student's own drill pool.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { istDayKey } from "@/lib/email/dueNudge";
import { loadFreshStepsMany } from "@/lib/steps/service";
import { readInChunks } from "@/lib/supabase/readInChunks";
import { planBasics, type BasicsPlan } from "./plan";

/** The newest misses looked at: the chapter page shows the same number. */
const MISSED_CAP = 50;
/** More than a set needs, so known and stale ones can drop out. */
const COMMON_READ = 12;
/** A basic answered right within this many days is not asked again. */
export const KNOWN_DAYS = 7;

export type CommonBasicRef = { checkId: string; questionId: string };

/** The chapter's shared checks, most used first, each with a question that carries it. */
export async function loadCommonBasics(db: SupabaseClient, chapterId: string): Promise<CommonBasicRef[]> {
  const { data, error } = await db.rpc("get_chapter_basics", { p_chapter: chapterId, p_limit: COMMON_READ });
  if (error) throw new Error(`chapter basics: ${error.message}`);
  return ((data ?? []) as { check_id: string; question_id: string }[]).map((r) => ({ checkId: r.check_id, questionId: r.question_id }));
}

/** Right in the last week; with `today`, also answered at all today (a second pick today is not kept). */
async function loadKnown(db: SupabaseClient, userId: string, checkIds: readonly string[], now: Date, today: boolean): Promise<Set<string>> {
  const since = new Date(now.getTime() - KNOWN_DAYS * 86_400_000).toISOString();
  const rows = await readInChunks<{ id: string; check_id: string; correct: boolean | null; day: string }>(checkIds, (ids, from, to) =>
    db
      .from("step_check_answers")
      .select("id, check_id, correct, day")
      .eq("user_id", userId)
      .gte("created_at", since)
      .in("check_id", ids)
      .order("id")
      .range(from, to)
  );
  const day = istDayKey(now);
  return new Set(rows.filter((r) => r.correct === true || (today && r.day === day)).map((r) => r.check_id));
}

/** The student's set for one chapter, or null when there is none to offer. */
export async function loadBasicsPlan(
  db: SupabaseClient,
  input: {
    userId: string;
    chapterId: string;
    /** Their waiting questions in the chapter, newest miss first. */
    waiting: readonly string[];
    now: Date;
    /** The page passes the day-cached read. */
    common?: (chapterId: string) => Promise<CommonBasicRef[]>;
    /** Leave out the ones answered today too (Study with V reads the picks back). */
    skipToday?: boolean;
  }
): Promise<BasicsPlan | null> {
  if (input.waiting.length === 0) return null;
  const ids = input.waiting.slice(0, MISSED_CAP);
  const [settings, own] = await Promise.all([readChatSettings(db), loadFreshStepsMany(db, ids)]);
  if (!settings.stepByStep || own.size === 0) return null;

  // A chapter's common basics only top the set up, so a failed read is a shorter set.
  const refs = await (input.common ?? ((id: string) => loadCommonBasics(db, id)))(input.chapterId).catch((e: unknown) => {
    console.error("basics: common read failed", e instanceof Error ? e.message : e);
    return [] as CommonBasicRef[];
  });
  const ownChecks = [...own.values()].flatMap((f) => f.set.steps.flatMap((s) => (s.check?.checkId ? [s.check.checkId] : [])));
  const [hosts, known] = await Promise.all([
    loadFreshStepsMany(db, refs.map((r) => r.questionId)),
    loadKnown(db, input.userId, [...ownChecks, ...refs.map((r) => r.checkId)], input.now, input.skipToday === true),
  ]);
  return planBasics({
    missed: ids.flatMap((id) => {
      const f = own.get(id);
      return f ? [{ questionId: id, set: f.set, mcq: f.mcq }] : [];
    }),
    common: refs.flatMap((r) => {
      const f = hosts.get(r.questionId);
      return f ? [{ ...r, set: f.set }] : [];
    }),
    known,
  });
}
