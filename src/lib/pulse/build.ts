/**
 * The pulse (due drill count, the week, the exam countdown, Answered / Right /
 * Fixed, weak chapters, per-chapter due) for one student, server side.
 *
 * Shared by GET /api/me/pulse (the student's own, read with their JWT) and the
 * staff view of a student's /me (/dashboard/students/[id]/me, read with the
 * service-role client), so the two can never compute it differently.
 *
 * The two numbers that SQL counts for "the caller" (the week's study days, the
 * answer totals) arrive as promises: the caller decides whether they are the
 * student's own reads or the staff reads (migration 0222). Everything else
 * filters on `userId` itself.
 */
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getOwnLadder } from "@/lib/drill/service";
import { dueByChapter, scopeToExam, weakChapters } from "@/lib/drill/select";
import { getExamIdMap } from "@/lib/exam/examIdMap";
import { loadFocus } from "@/lib/me/focusServer";
import type { AnswerTotals } from "@/lib/celebrate/service";
import type { OwnWeekly } from "@/lib/goals/service";
import { getOwnProfile } from "@/lib/profile/service";
import { resolveExamDate } from "@/lib/exam/calendar";
import { loadExamCalendar } from "@/lib/exam/calendarQuery";
import type { Pulse } from "./cache";
import { isPathExam, pathPulseState, type PathExam } from "@/lib/path/model";
import { countUnreadReplies } from "@/lib/feedback/replyService";
import { readLeftCheckout } from "@/lib/billing/leftCheckoutService";
import { readEarnedGift } from "@/lib/chat/giftServer";
import { readComeBack } from "@/lib/chat/comeBackServer";

export async function buildPulse(
  db: SupabaseClient,
  userId: string,
  now: Date,
  counts: {
    week: Promise<OwnWeekly>;
    answers: Promise<AnswerTotals | null>;
    /** The viewer's country (readCountry), so the checkout bar shows their country price; absent = sold-everywhere price. */
    country?: string | null;
    /**
     * Read V's gift (2026-11-21, lib/chat/gift): only for the student's own
     * pulse on www. Absent = no gift, which keeps the staff view of a
     * student's /me from showing that student's gift in the staff member's V.
     */
    gift?: boolean;
    /**
     * Read V's comeback offer (2026-12-26, lib/chat/comeBack): only for the
     * student's own pulse, when chat_settings.come_back gives it to them. It
     * reads through `db` as the caller (auth.uid()), so it must be the
     * student's own login. Absent = no offer (the staff view).
     */
    comeBack?: boolean | Promise<boolean>;
    /**
     * The student's drill ladder and exam focus, when the caller reads them
     * itself too (/me's "What V noticed" card, 2026-12-22): passed in so the
     * page reads each once. Absent = read here, as before.
     */
    ladder?: ReturnType<typeof getOwnLadder>;
    focusExam?: Promise<string | null>;
  }
): Promise<Required<Pulse>> {
  // Started first so it runs beside the reads below; never throws (an empty calendar on failure).
  const calendarRead = loadExamCalendar();
  const [ladder, week, profile, answers, focusExam, replies, leftCheckout, gift, comeBack] = await Promise.all([
    counts.ladder ?? getOwnLadder(db, userId, now),
    counts.week,
    getOwnProfile(db, userId),
    counts.answers,
    // The exam focus (2026-11-08): a two-exam student focused on one exam is
    // counted that exam's mistakes, the ones /drill will serve. A failed read
    // is no focus: every mistake counted, as before.
    counts.focusExam ?? readFocusExam(db, userId),
    // Unread replies to their feedback (0243). A failed read shows no line.
    countUnreadReplies(db, userId).catch((e: unknown) => {
      console.error("pulse replies read failed", e instanceof Error ? e.message : e);
      return 0;
    }),
    // A pass checkout left on an earlier day (2026-11-12). A failed read shows no bar.
    readLeftCheckout(db, userId, now, counts.country ?? null).catch((e: unknown) => {
      console.error("pulse left checkout read failed", e instanceof Error ? e.message : e);
      return null;
    }),
    // V's gift (2026-11-21). A failed read is no gift, never a wrong one.
    counts.gift
      ? readEarnedGift(db, userId, now).catch((e: unknown) => {
          console.error("pulse gift read failed", e instanceof Error ? e.message : e);
          return null;
        })
      : null,
    // V comes back (2026-12-26). A failed read is no offer, never a wrong one.
    Promise.resolve(counts.comeBack ?? false)
      .then((on) => (on ? readComeBack(db, now) : null))
      .catch((e: unknown) => {
        console.error("pulse comeback read failed", e instanceof Error ? e.message : e);
        return null;
      }),
  ]);
  const countdown = resolveExamDate(profile, now, await calendarRead);
  const exam = countdown
    ? { label: countdown.label, daysLeft: countdown.daysLeft, official: countdown.official }
    : null;
  const totals = answers ? { answered: answers.answered, right: answers.right, fixed: ladder.fixed } : null;
  // /me's Weak spots (2026-11-06): grouped from the same due pool, so a
  // chapter's count is the number its Fix button will serve from.
  const focused = scopeToExam(ladder.due, focusExam);
  const weak = weakChapters(focused);
  // The chapter pages' "Fix N mistakes in this chapter" line (2026-11-07):
  // every chapter's count from the same pool, so the line's number is what
  // /drill?chapter= serves. One small object; no extra read. NOT focused: a
  // chapter belongs to one exam, and its own page asks about that chapter.
  const chapterDue = dueByChapter(ladder.due);
  // The board path (Phase 2): one indexed read, and only for a student with a
  // Class 12 board among their exams. A failed read shows no path line.
  const active = profile.targetExams.some(isPathExam) ? await activePathExam(db, userId) : undefined;
  const path = active === undefined ? null : pathPulseState(profile.targetExams, active);
  return { due: focused.length, week, exam, totals, weak, chapterDue, path, replies, leftCheckout, gift, comeBack };
}

/** The active path's board, null with none, undefined when the read failed. */
async function activePathExam(db: SupabaseClient, userId: string): Promise<PathExam | null | undefined> {
  const { data, error } = await db.from("study_paths").select("exam_slug").eq("user_id", userId).is("ended_at", null).maybeSingle();
  if (error) {
    console.error("pulse path read failed", error.message);
    return undefined;
  }
  return data && isPathExam(data.exam_slug) ? data.exam_slug : null;
}

/**
 * The exam the student's mistakes are counted for (lib/me/focus). A failed
 * read is no focus: every mistake counted. Never throws.
 */
export function readFocusExam(db: SupabaseClient, userId: string): Promise<string | null> {
  return getExamIdMap()
    .then((ids) => loadFocus(db, userId, ids))
    .then((f) => f.filterExamName)
    .catch((e: unknown) => {
      console.error("pulse focus read failed", e instanceof Error ? e.message : e);
      return null;
    });
}
