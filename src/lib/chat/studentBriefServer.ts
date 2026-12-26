/**
 * The reads behind V's student brief (lib/chat/studentBrief.ts), all through
 * the student's OWN login, so row security and auth.uid() keep each student to
 * their own rows: the same reads /me, the mastery map and V's "Your day" card
 * make (lib/chat/dayCardServer.ts), never a new query of its own.
 *
 * - profile: exams and exam date (student_profiles, own row)
 * - get_own_performance (passed in, so the typed route shares one read with
 *   my_progress) and get_own_practice_evidence: the mastery map's bands
 * - get_own_day_card: the main exam's answers per day, with mock days added
 * - get_own_practice_counts: today's answers
 * - get_study_time: the last 14 days (security invoker, RLS own rows)
 * - the drill's ladder: mistakes waiting and fixed
 * - v_my_slips: slips V noted, live ones only
 * - study_plans: the current week plan
 * - v_my_recent_chats: their earlier chats with V (0383, lib/chat/chatMemory.ts),
 *   reads auth.uid() alone like v_my_slips
 *
 * Every read but the exam pick fails alone and costs only its own line, so a
 * slow or broken read never stops V answering. Picks the exam the day card
 * picks (pickProgressExams), so V's brief and its card talk about one exam.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { resolveExamDate } from "@/lib/exam/calendar";
import { loadExamCalendar } from "@/lib/exam/calendarQuery";
import { getOwnProfile } from "@/lib/profile/service";
import { getOwnLadder } from "@/lib/drill/service";
import { buildPerformance } from "@/lib/performance/compute";
import { latestEvidenceExam, withPractice } from "@/lib/performance/practice";
import { fetchOwnPracticeEvidence } from "@/lib/performance/practiceQuery";
import { EMPTY_PRACTICE, type StudentPerformancePayload } from "@/lib/performance/types";
import { getOwnPracticeCounts } from "@/lib/activity/practiceCounts";
import { loadStudyRows } from "@/lib/studyTime/reportServer";
import type { StudyRow } from "@/lib/studyTime/report";
import type { SittingEntry } from "@/lib/exam/calendar";
import { mergeDays } from "./dayCard";
import { mockDays, pickProgressExams } from "./progressCard";
import { examByName, examBySlug, examIdOf } from "./progressCardServer";
import { loadCurrentPlan } from "./weekPlanServer";
import { buildStudentBrief, type BriefDay, type BriefInput } from "./studentBrief";
import { chatMemory, type ChatMemoryRow } from "./chatMemory";

/** Study time read for the brief: the last 7 days and the 7 before. */
const STUDY_DAYS = 14;

type DayPayload = {
  exam_id: string | null;
  exam_name: string | null;
  days?: { day: string; answered: number; right: number; top_chapter: string | null; top_answered: number }[];
};

type SlipRow = { chapter_name: string | null; subtopic_name: string; slip: string; created_at: string; fixed_at: string | null };

type RecentChatRow = {
  conversation_id: string | null;
  created_at: string;
  page_path: string | null;
  message: string;
  asked: boolean;
  chapter_name: string | null;
  understood: boolean | null;
  feedback: number | null;
};

export type StudentBriefDeps = {
  /** The student's own login (createSupabaseServerClient). */
  db: SupabaseClient;
  userId: string;
  now: Date;
  /** get_own_performance through the same login; null = signed out. */
  loadPayload: () => Promise<StudentPerformancePayload | null>;
  /** The exam calendar; defaults to the day-cached read. */
  loadCalendar?: () => Promise<readonly SittingEntry[]>;
  /** The chat in progress, left out of the earlier chats (V already has it as history). */
  conversationId?: string | null;
};

function settle<T>(label: string, p: PromiseLike<T>, fallback: T): Promise<T> {
  return Promise.resolve(p).catch((e: unknown) => {
    console.error(`V brief: ${label} read failed`, e instanceof Error ? e.message : e);
    return fallback;
  });
}

/** The brief's inputs, read. Exported for the integration test and the smoke script. */
export async function loadStudentBriefInput(deps: StudentBriefDeps): Promise<BriefInput | null> {
  const { db, userId, now } = deps;
  const [profile, payload, practice, ladder, study, counts, slips, plan, calendar, chats] = await Promise.all([
    settle("profile", getOwnProfile(db, userId), null),
    settle("performance", deps.loadPayload(), null),
    settle("practice evidence", fetchOwnPracticeEvidence(db), EMPTY_PRACTICE),
    settle("ladder", getOwnLadder(db as Parameters<typeof getOwnLadder>[0], userId, now), null),
    settle("study time", loadStudyRows(db, userId, now, STUDY_DAYS), [] as StudyRow[]),
    settle("practice counts", getOwnPracticeCounts(db), null),
    settle("slips", readLiveSlips(db), [] as SlipRow[]),
    settle("week plan", loadCurrentPlan(db, userId, now), null),
    settle("calendar", (deps.loadCalendar ?? loadExamCalendar)(), [] as readonly SittingEntry[]),
    settle("earlier chats", readRecentChats(db), [] as ChatMemoryRow[]),
  ]);
  // No performance payload means the login is gone: nothing about this person can be read.
  if (!payload) return null;

  const perf = buildPerformance(payload, now);
  const map = withPractice(payload, perf, practice, now);
  const targetExams = profile?.targetExams ?? [];
  const picked = pickProgressExams({
    asked: null,
    targetExams,
    latestMockExam: examByName(latestEvidenceExam(perf, practice))?.slug ?? null,
  });
  let exam = picked.exam ? examBySlug(picked.exam) : null;

  // With no exam picked, the day read picks the one with most answers in 30 days, as on the day card.
  const examId = exam ? await settle("exam id", examIdOf(db, exam.examName), null) : null;
  const dayPayload =
    !exam || examId
      ? await settle(
          "day card",
          db.rpc("get_own_day_card", { p_exam_id: examId }).then(({ data, error }) => {
            if (error) throw new Error(error.message);
            return (data ?? {}) as DayPayload;
          }),
          {} as DayPayload
        )
      : ({} as DayPayload);
  exam ??= examByName(dayPayload.exam_name ?? null);

  let days: BriefDay[] = [];
  if (exam) {
    const practiceDays: BriefDay[] = (dayPayload.days ?? []).map((d) => ({
      day: d.day,
      answered: Number(d.answered),
      right: Number(d.right),
      topChapter: d.top_chapter ? { name: d.top_chapter, answered: Number(d.top_answered) } : null,
    }));
    days = mergeDays(practiceDays, mockDays(payload, exam.examName));
  }

  const examDate = exam
    ? resolveExamDate(
        { targetExams: [exam.slug], examDate: targetExams[0] === exam.slug ? (profile?.examDate ?? null) : null },
        now,
        calendar
      )
    : null;

  return {
    now,
    exam: exam ? { displayName: exam.displayName, examName: exam.examName } : null,
    otherExams: picked.exams
      .filter((s) => s !== exam?.slug)
      .map((s) => examBySlug(s)?.displayName)
      .filter((n): n is string => Boolean(n)),
    daysLeft: examDate?.daysLeft ?? null,
    days,
    today: counts ? { answered: counts.today.answered, right: counts.today.right } : null,
    study,
    lanes: map.lanes,
    mocks: { graded: perf.summary.graded, latest: perf.summary.latest, deltaPoints: perf.summary.deltaPoints },
    due: ladder?.due ?? [],
    fixedTotal: ladder?.fixed ?? 0,
    slips: slips
      .filter((s) => s.fixed_at === null)
      .map((s) => ({ chapter: s.chapter_name, subtopic: s.subtopic_name, slip: s.slip, at: s.created_at })),
    plan: plan
      ? {
          startsOn: plan.startsOn,
          subject: plan.subject,
          chapters: plan.items.flatMap((i) => (i.kind === "chapter" ? [i.chapter] : [])),
        }
      : null,
    chats: chatMemory(chats, { currentConversationId: deps.conversationId ?? null, now }),
  };
}

/** The brief, or null when nothing about the student could be read. */
export async function loadStudentBrief(deps: StudentBriefDeps): Promise<string | null> {
  const input = await loadStudentBriefInput(deps);
  return input ? buildStudentBrief(input) : null;
}

/** Slips V noted, through the student's own login (v_my_slips takes no id). */
async function readLiveSlips(db: SupabaseClient): Promise<SlipRow[]> {
  const { data, error } = await db.rpc("v_my_slips");
  if (error) throw new Error(error.message);
  return (data ?? []) as SlipRow[];
}

/** Their earlier typed messages to V, through their own login (v_my_recent_chats takes no id). */
async function readRecentChats(db: SupabaseClient): Promise<ChatMemoryRow[]> {
  const { data, error } = await db.rpc("v_my_recent_chats");
  if (error) throw new Error(error.message);
  return ((data ?? []) as RecentChatRow[]).map((r) => ({
    conversationId: r.conversation_id,
    at: r.created_at,
    page: r.page_path,
    message: r.message,
    asked: r.asked,
    chapter: r.chapter_name,
    understood: r.understood,
    feedback: r.feedback,
  }));
}

/**
 * A brief read under `ms` milliseconds, or none: a slow read must never hold up
 * V's answer. The read is left to finish (and is remembered) in the background.
 */
export function withinMs<T>(p: Promise<T>, ms: number): Promise<T | null> {
  return Promise.race([
    p.catch(() => null),
    new Promise<null>((resolve) => setTimeout(() => resolve(null), ms)),
  ]);
}
