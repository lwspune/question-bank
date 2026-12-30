/**
 * Everything /me shows, read for one student. Shared by /me (the student's own,
 * read with their JWT) and the staff view of a student's /me
 * (/dashboard/students/[id]/me, read with the service-role client), so the
 * staff view cannot drift from what the student sees.
 *
 * Every read here filters on `userId` itself. The one read SQL counts for "the
 * caller" (the week's study days) arrives as a promise from the page.
 */
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/db";
import { getUserAttempts, type UserAttempt } from "@/lib/mocks/query";
import { startNextExam, type ChapterWeight } from "@/lib/me/startNext";
import { loadChapterWeights, loadStartNext } from "@/lib/me/startNextServer";
import { summarizeUserMocks } from "@/lib/mocks/perf";
import { listOwnNotesProgress } from "@/lib/notes/progressService";
import { summarizeNotesProgress } from "@/lib/notes/progress";
import { notesTopicTitles } from "@/lib/notes/topicTitles";
import { getLastNpsAt } from "@/lib/feedback/service";
import { needsNps } from "@/lib/feedback/nps";
import { loadContinue } from "@/lib/me/continueServer";
import { nextInSubject, type NextIn } from "@/lib/me/nextIn";
import { continueLine, type ContinueItem, type StudyingPlace } from "@/lib/me/continue";
import { loadMeHeader, type MeHeaderData } from "@/lib/me/header";
import type { OwnWeekly } from "@/lib/goals/service";
import { listMyAssignments } from "@/lib/assignments/service";
import type { StudentAssignmentView } from "@/lib/assignments/core";
import { loadPendingResultChecks, loadSuggestedName } from "@/lib/results/service";
import type { OpenAnnouncement } from "@/lib/results/check";
import { istDayKey } from "@/lib/email/dueNudge";
import { getOnboardingState } from "@/lib/profile/service";
import { meWhatsappAsk, type MeWhatsappAsk } from "@/lib/profile/whatsapp";
import { isStage, needsStageNudge, sanitizeTargetExams, type Stage } from "@/lib/profile/onboarding";
import { getExamIdMap } from "@/lib/exam/examIdMap";
import { getNotesExamGroups } from "@/lib/notes/notesNav";
import { firstMockHref, firstNotesHref } from "@/lib/exam/examLinks";
import { loadStudyCard, studyExamOf, type StudyExam } from "@/lib/studyTime/reportServer";
import type { StudyCard } from "@/lib/studyTime/report";
import { answerCheckHomeExam } from "@/lib/answerSheets/promo";
import { loadSyllabusBars } from "@/lib/me/syllabusServer";
import type { SyllabusBars } from "@/lib/me/syllabus";

/** The header fields (greeting, exams, focus) plus the Home tab's own cards. */
export type MeData = MeHeaderData & {
  resultCheck: OpenAnnouncement | null;
  suggestedName: string;
  stage: Stage | null;
  showStageNudge: boolean;
  pushPromptedAt: string | null;
  /** The one-time WhatsApp ask on Home (2026-12-08): none, one tap, or the number too. */
  whatsappAsk: MeWhatsappAsk;
  resume: { title: string; href: string } | undefined;
  cont: { title: string; chapter: string; href: string } | undefined;
  mockHref: string;
  notesHref: string;
  weekly: OwnWeekly;
  assigned: StudentAssignmentView[];
  attempts: UserAttempt[];
  mocks: ReturnType<typeof summarizeUserMocks>;
  continueItems: ContinueItem[];
  showNps: boolean;
  /** "Start next" (2026-11-09, migration 0242): the highest-value chapters of
   *  their exam not started yet. Optional so older fixtures stay small. */
  startNext?: ChapterWeight[];
  /** "Next in Maths" (2026-12-30): every chapter not started in the subject
   *  they are studying, in place of Start next; null with no question answered
   *  or none left there, and Start next shows. */
  nextIn?: NextIn | null;
  /** Study time (2026-11-21, migration 0278): today and the last 7 days in
   *  the exam Start next ranks by, or null under 15 minutes. Optional so older
   *  fixtures stay small. */
  study?: { card: StudyCard; exam: StudyExam | null } | null;
  /** Answer-sheet checking (2026-12-04): the exam whose past papers to write,
   *  for a board student who has never sent a sheet; else null. Optional so
   *  older fixtures stay small. */
  answerCheck?: { slug: string; name: string; href: string } | null;
  /** Syllabus bars on the Today card (2026-12-08): null before any answer,
   *  with no exam, or on a failed read (the card is then as before).
   *  Optional so older fixtures stay small. */
  syllabus?: SyllabusBars | null;
};

export async function loadMe(
  db: SupabaseClient,
  typed: SupabaseClient<Database>,
  user: { id: string; name?: string | null; preferredName?: string | null },
  weekly: Promise<OwnWeekly>,
  now: Date = new Date(),
  /** The staff view reads the path without storing today's pick or grants. */
  opts: { staffView?: boolean } = {}
): Promise<MeData> {
  // ROUND 1: every read that needs nothing from another, at once. Each read
  // that waits for another costs a database round trip (2026-11-08: the page
  // ran six in a row; the tabs' loading screens hide the rest of the wait).
  const [attempts, notesRows, lastNpsAt, week, assigned, profile, examIds, header] =
    await Promise.all([
    getUserAttempts(db, user.id),
    listOwnNotesProgress(db, user.id),
    getLastNpsAt(db, user.id),
    weekly,
    // Best-effort: a failed read costs the due list, never the dashboard.
    listMyAssignments(user.id).catch((e) => {
      console.error("assignments read failed", e);
      return [] as StudentAssignmentView[];
    }),
    getOnboardingState(db, user.id),
    getExamIdMap(),
    // The header (greeting, exams, focus), shared with /performance and /account.
    getExamIdMap().then((ids) => loadMeHeader(db, user, ids, { now })),
  ]);

  const focusSlug = header.focus.filterExamName ? header.focus.selected : null;

  // The open mock is resumed whatever the focus: a sitting on the clock is not
  // something to hide. The feedback ask counts every mock too.
  const allMocks = summarizeUserMocks(attempts);
  // Focused (a two-exam student, 2026-11-08): the Home cards show that exam.
  const shownAttempts = focusSlug ? attempts.filter((a) => a.examSlug === focusSlug) : attempts;
  const mocks = focusSlug ? summarizeUserMocks(shownAttempts) : allMocks;
  const notes = summarizeNotesProgress(notesRows);
  const showNps = needsNps({ completedMocks: allMocks.completed, lastNpsAt, now: now.getTime() });

  // Continue-where-you-left-off: an open mock beats a recently-read chapter.
  const resumeAttempt = allMocks.resumeAttempt;

  // The exam-scoped home (EXAM_TIER_SPEC.md §4.2): the student's target exams
  // and the per-exam destinations they unlock.
  const targets = sanitizeTargetExams(profile.targetExams);
  const stage = isStage(profile.stage) ? profile.stage : null;
  const notesSlugs = new Set(getNotesExamGroups().map((g) => g.slug));

  // ROUND 2: the reads that need round 1 (the focus, the exams), at once.
  // Each is best effort: a failed read costs its card, never the page.
  const studySlug = startNextExam({ focusSlug, targets });
  const [continued, resultChecked, startNext, studyCard, sentASheet, syllabusRead] = await Promise.all([
    // Where they were last working, across the bank, /board, notes and
    // homework (2026-11-06).
    loadContinue(
      typed,
      user.id,
      notes.recent.map((r) => ({ ...r, ...notesTopicTitles(r) })),
      examIds,
      focusSlug
    ).catch((e) => {
      console.error("continue read failed", e instanceof Error ? e.message : e);
      return { items: [] as ContinueItem[], studying: null };
    }),
    // "Did you clear it?" after a result is announced (migration 0149), with
    // the name to suggest for it.
    loadPendingResultChecks(user.id, targets, istDayKey(now))
      .catch((e) => {
        console.error("result checks read failed", e instanceof Error ? e.message : e);
        return [] as OpenAnnouncement[];
      })
      .then(async ([check]) => ({
        check,
        suggestedName: check ? await loadSuggestedName(user.id).catch(() => "") : "",
      })),
    // "Start next" (2026-11-09): the exam in focus, else their first exam.
    loadStartNext(db, user.id, startNextExam({ focusSlug, targets }), examIds).catch((e) => {
      console.error("start next read failed", e instanceof Error ? e.message : e);
      return [] as ChapterWeight[];
    }),
    // Study time (2026-11-21): the same exam as Start next, so the two cards
    // speak about one exam.
    loadStudyCard(db, user.id, studySlug, examIds, now).catch((e) => {
      console.error("study time read failed", e instanceof Error ? e.message : e);
      return null;
    }),
    // Answer-sheet checking (2026-12-04): has this student ever sent a sheet?
    // A failed read counts as yes, so the card is left out rather than wrong.
    hasSentAnswerSheet(db, user.id).catch((e) => {
      console.error("answer sheets read failed", e instanceof Error ? e.message : e);
      return true;
    }),
    // Syllabus bars (2026-12-08): every chapter of each exam, mastered /
    // practising / not started. A failed read leaves the card as it was.
    loadSyllabusBars(db, user.id, header.focus, now, { staffView: opts.staffView }).catch((e) => {
      console.error("syllabus bars read failed", e instanceof Error ? e.message : e);
      return null;
    }),
  ]);
  const continueItems = continued.items;
  const nextIn = await loadNextIn(continued.studying, syllabusRead).catch((e) => {
    console.error("next chapters read failed", e instanceof Error ? e.message : e);
    return null;
  });
  const cont = continueItems[0];
  const resultCheck = resultChecked.check;
  const suggestedName = resultChecked.suggestedName;
  // The focus exam first, so "Browse mocks" and notes links open on it.
  const linkOrder = focusSlug ? [focusSlug, ...targets.filter((t) => t !== focusSlug)] : targets;

  return {
    ...header,
    resultCheck: resultCheck ?? null,
    suggestedName,
    stage,
    showStageNudge: needsStageNudge({ stage, now }),
    pushPromptedAt: profile.pushPromptedAt,
    whatsappAsk: meWhatsappAsk({ hasMobile: profile.hasMobile, whatsappPromptedAt: profile.whatsappPromptedAt }),
    resume: resumeAttempt
      ? {
          title: resumeAttempt.mockTitle,
          href: `/mock/${resumeAttempt.mockSlug}/attempt/${resumeAttempt.attemptId}`,
        }
      : undefined,
    cont: cont ? { title: cont.title, chapter: continueLine(cont), href: cont.href } : undefined,
    mockHref: firstMockHref(linkOrder),
    notesHref: firstNotesHref(linkOrder, notesSlugs),
    weekly: week,
    assigned,
    attempts: shownAttempts,
    mocks,
    continueItems,
    showNps,
    startNext,
    nextIn,
    study: studyCard ? { card: studyCard, exam: studyExamOf(studySlug) } : null,
    answerCheck: answerCheckHomeExam(linkOrder, sentASheet),
    syllabus: syllabusRead?.bars ?? null,
  };
}

/** The next chapters of the subject being studied. The weights are cached
 *  site-wide; everything else was read for the syllabus bars. */
async function loadNextIn(
  place: StudyingPlace | null,
  read: Awaited<ReturnType<typeof loadSyllabusBars>>
): Promise<NextIn | null> {
  const examId = place && read?.chapters.find((c) => c.examName === place.exam)?.examId;
  if (!place || !read || !examId) return null;
  return nextInSubject({ place, lanes: read.lanes, chapters: read.chapters, weights: await loadChapterWeights(examId) });
}

/** Any sheet sent for checking, ever (an unfinished upload is not one). */
async function hasSentAnswerSheet(db: SupabaseClient, userId: string): Promise<boolean> {
  const { count, error } = await db
    .from("answer_submissions")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .neq("status", "uploading");
  if (error) throw new Error(error.message);
  return (count ?? 0) > 0;
}
