/**
 * POST /api/chat/typed: a question a student TYPED to V (migrations 0145,
 * 0158, 0159).
 *
 * The question is stored with email addresses and phone numbers masked, and
 * the same masked text is all the model ever sees. When /dashboard/chat has
 * the AI switched on and the site's AI answers for the day are not used up,
 * Claude Haiku answers from the site's own facts and chapter pages
 * (lib/chat/context.ts); otherwise, or if that call fails, V gives the owner's
 * fixed reply. Each row records V's reply and, for AI, its token use.
 *
 * Conversations (0159): the body may carry the conversation id the chat window
 * keeps and the page it is on. V remembers the last exchanges of that
 * conversation, read from the TABLE (so a device cannot plant a reply V never
 * gave), and only when the conversation is this person's. Since 2026-10-21
 * (migration 0174) only the current session (an hour with no messages ends
 * one), each message marked with the question it was about, and `replyTo`
 * names an earlier message of that session the student is replying to.
 *
 * `links` lists the paths in the reply the widget may make tappable: only
 * pages V was given (lib/chat/replyLinks.ts). `id` is the stored row, for the
 * thumbs buttons; `source` says whether the reply was AI.
 *
 * Signed out (2026-10-16): one question per browser (lib/chat/anonLimit.ts).
 * The first is answered as above and marks the browser (`signInToContinue`);
 * a later one is stored with the sign-in reply and no AI call
 * (`signInRequired`). Since 2026-10-18 an AI reply that only asks back (no
 * links) leaves the question unused, up to ANON_FREE_REPLIES_MAX times.
 *
 * Reactions (2026-12-12, migration 0350): a message that is only "thanks" or
 * "ok" gets V's emoji on it (`reaction`) and no reply or AI call
 * (lib/chat/reaction.ts). It never uses up a visitor's question.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { saveVDiagramRequest, saveVFeedback } from "@/lib/feedback/vFeedback";
import { createSupabaseAnonClient, createSupabaseServerClient } from "@/lib/supabase/server";
import { getOwnPracticeCounts } from "@/lib/activity/practiceCounts";
import { profileFieldsFromRow } from "@/lib/header-session";
import { checkAndIncrement } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/http";
import { getSessionUser } from "@/lib/auth";
import {
  recordChatInteraction,
  readConversation,
  conversationBelongsTo,
} from "@/lib/chat/interactionsAdmin";
import { validateChatMessage } from "@/lib/chat/validate";
import { maskPersonal } from "@/lib/chat/maskPersonal";
import { abuseReply, isAbusive } from "@/lib/chat/abuse";
import { reactionFor } from "@/lib/chat/reaction";
import { TYPED_QUESTION_REPLY } from "@/lib/chat/typed";
import { personBucket } from "@/lib/chat/settings";
import { checkForReply, checksOn, replyChecksOn, resolveStoredCheck, type ReplyCheck } from "@/lib/chat/checkLine";
import { storedChecks, type StepCheck, type StepSet } from "@/lib/steps/core";
import { loadFreshSteps } from "@/lib/steps/service";
import { basicsCheckOn, isCareless, wantsExplanation } from "@/lib/basics/check";
import { studyOn } from "@/lib/study/core";
import { loadLessonNote } from "@/lib/study/forVServer";
import { loadBasicsNote } from "@/lib/basics/checkQuery";
import { getBasicsOffer } from "@/lib/basics/checkService";
import type { Basic } from "@/lib/basics/plan";
import { isHintMessage } from "@/lib/chat/tryFirst";
import { readChatSettings, countAiAnswersToday } from "@/lib/chat/settingsAdmin";
import { answerWithV, type VContextOptions } from "@/lib/chat/answer";
import {
  cleanPagePath,
  currentSession,
  findReplyTarget,
  isConversationId,
  lastVReply,
  modelHistory,
  replyContext,
  stepQuestionIdOf,
} from "@/lib/chat/conversation";
import { teachPickNote } from "@/lib/chat/teachChapter";
import { replyParts } from "@/lib/chat/stepChips";
import { createProgressMemo } from "@/lib/chat/progress";
import { getOwnPerformance } from "@/lib/performance/service";
import { buildPerformance } from "@/lib/performance/compute";
import {
  ANON_ASKED_COOKIE,
  ANON_ASKED_MAX_AGE_SECONDS,
  ANON_FREE_COOKIE,
  SIGN_IN_TO_ASK_REPLY,
  anonAskedFromCookieHeader,
  anonFreeRepliesFromCookieHeader,
  anonMustSignIn,
  anonReplyUsesQuestion,
} from "@/lib/chat/anonLimit";
import type { ToolCallLog } from "@/lib/chat/anthropic";
import { parseAskedQuestion } from "@/lib/chat/questionTools";
import { parseFollowsUp } from "@/lib/chat/followUp";
import type { VLesson } from "@/lib/chat/lesson";
import type { VTopCard } from "@/lib/chat/topQuestions";
import { loadTopSummary } from "@/lib/chat/topQuestionsServer";
import { notesPageOf, notesRefKey, parseNotesItemRef } from "@/lib/chat/notesItem";
import { isExplanation } from "@/lib/chat/understood";
import { fileVSolutionReport } from "@/lib/reports/fileVReport";
import { loadNotesItemBrief, loadNotesPageBrief, loadNotesPasteBrief } from "@/lib/chat/notesItemServer";
import { buildMyQuestionDeps } from "@/lib/chat/myQuestionsServer";
import { notesTappedFrom, tappedFrom, type QuestionToolDeps } from "@/lib/chat/questionToolSet";
import { parseVLanguage, type VLanguage } from "@/lib/chat/language";
import { loadNearbyId, loadSimilarId, loadVQuestion, searchVQuestions } from "@/lib/chat/questionToolsServer";
import { isNotMine, photoAwareSearch, photoNote, photoSearchTexts, type PhotoRead } from "@/lib/chat/photo";
import { loadOwnPhoto, recordPhotoOutcome } from "@/lib/chat/photoAdmin";
import { loadPaperRepeats } from "@/lib/chat/paperRepeatsServer";
import { shownDiagram, shownFigure, shownFigureIds } from "@/lib/chat/showDiagram";
import { explainedQuestionId } from "@/lib/chat/solutionFigure";
import { loadQuestionFigures, loadSolutionFigures, loadSolutionVisuals } from "@/lib/chat/solutionFigureServer";
import { chapterLessonSources } from "@/lib/chat/lessonReplayServer";
import { learnLinkForQuestion } from "@/lib/chat/learnServer";
import { revealedToday, spendVReveal } from "@/lib/chat/questionReveal";
import { weakFromPerformance, type PlanDeps } from "@/lib/chat/weekPlan";
import { loadCurrentPlan, loadPlanActivity, saveStudyPlan } from "@/lib/chat/weekPlanServer";
import { getPathForV } from "@/lib/path/service";
import { getOwnProfile, updateOwnProfile } from "@/lib/profile/service";
import { getOwnLadder } from "@/lib/drill/service";
import { passOnSale } from "@/lib/billing/passOnSale";
import { hourlyLimitLine, hourlyOutcome, vOfferScope, vPassTier } from "@/lib/chat/hourlyLimit";
import { planSiteForHost } from "@/lib/sites/intl";
import { loadEntitlements } from "@/lib/entitlements/query";
import { passTalkArm, type LimitFacts } from "@/lib/chat/passTalk";
import { loadLimitFacts, loadPassExtras } from "@/lib/chat/passTalkServer";
import { readCountry } from "@/lib/acquisition/country";
import type { Performance } from "@/lib/performance/compute";
import { loadExamCalendar } from "@/lib/exam/calendarQuery";
import { isBoardAnswerAsk, serveBoardAnswer } from "@/lib/chat/boardAnswer";
import { boardAnswerDeps, offersBoardAnswer } from "@/lib/chat/boardAnswerServer";
import { readLiveSlip, saveSlip } from "@/lib/chat/slipServer";
import { briefOn } from "@/lib/chat/studentBrief";
import { plusBriefFor } from "@/lib/plus/briefServer";
import { readPlusInV } from "@/lib/plus/inV";
import { dayIsFull } from "@/lib/plus/day";
import { DAY_LINE, MESSAGES_A_DAY } from "@/lib/plus/tutor";
import { mockDetailDeps } from "@/lib/chat/mockDetail";
import { loadReportAndPlan } from "@/lib/mocks/findingsServer";
import { loadStudentBrief, withinMs } from "@/lib/chat/studentBriefServer";
import type { StudentPerformancePayload } from "@/lib/performance/types";

// One AI answer can take two model calls (a chapter search, then the reply).
export const maxDuration = 30;

const HOUR_MS = 60 * 60 * 1000;

// A few minutes' memory of each student's results for V's my_progress tool and the student brief,
// so a follow-up does not repeat the heaviest per-student read (lib/chat/progress.ts). The raw results
// are kept once and shared: the brief adds them to practice (the mastery map), my_progress does not.
const payloadMemo = createProgressMemo<StudentPerformancePayload | null>(200);
const progressMemo = createProgressMemo(200);

function ownPayload(userId: string): Promise<StudentPerformancePayload | null> {
  return payloadMemo.get(userId, () => getOwnPerformance());
}

function ownProgress(userId: string): Promise<Performance | null> {
  return progressMemo.get(userId, async () => {
    const payload = await ownPayload(userId);
    return payload ? buildPerformance(payload, new Date()) : null;
  });
}

// V knows the student (2026-12-26, lib/chat/studentBrief.ts): each brief is remembered 10 minutes, and a read
// slower than BRIEF_WAIT_MS is left out of this answer (it finishes, and is remembered, in the background).
// Kept per student AND chat: the brief's earlier chats leave out the chat in progress (lib/chat/chatMemory.ts),
// and Clear chat starts a new chat id, so a cleared chat's brief is read afresh.
const BRIEF_MEMO_MS = 10 * 60 * 1000;
const BRIEF_WAIT_MS = 3000;
const briefMemo = createProgressMemo<string | null>(200, BRIEF_MEMO_MS);

async function ownBrief(userId: string, conversationId: string | null, plus: boolean): Promise<string | null> {
  const db = createSupabaseServerClient();
  const brief = await withinMs(
    briefMemo.get(`${userId}:${conversationId ?? ""}${plus ? ":plus" : ""}`, async () => {
      const [own, lessons] = await Promise.all([
        loadStudentBrief({ db, userId, now: new Date(), loadPayload: () => ownPayload(userId), conversationId }),
        // V+ (0406): their lessons and plan. One part failing leaves the other.
        plus
          ? plusBriefFor(createSupabaseAdminClient(), userId, new Date()).catch((err) => {
              console.error("V+ brief failed", err);
              return null;
            })
          : null,
      ]);
      return [own, lessons].filter(Boolean).join("\n\n") || null;
    }),
    BRIEF_WAIT_MS
  );
  if (brief === null) console.error("V brief: none for this answer (slow, failed or signed out)");
  return brief;
}

/**
 * The data sources of V's question tools (lib/chat/questionToolsServer.ts).
 * Questions through the anon client, so only PUBLIC ones; the free-answer
 * check and its record through the student's own login. Signed out: no
 * explanation (the tool says so), and no exclusion of the day's questions.
 */
function buildQuestionToolDeps(
  userId: string | null,
  tapped: QuestionToolDeps["tapped"],
  notesTapped: boolean,
  pagePath: string | null,
  out: {
    onSimilar: (id: string) => void;
    onMatch: (id: string) => void;
    onLimit: (limit: number) => void;
    /** Checks are on (0373): an explanation reads the question's stored steps, and V may name their checks (0374). */
    onSteps?: (set: StepSet) => void;
    /** The warmer limit reply's facts (lib/chat/passTalk.ts), for its half of accounts. */
    loadLimitFacts?: () => Promise<LimitFacts>;
  },
  // A photo question (0364): its stem is searched after V's own text, and a question it was told is not theirs is skipped.
  // After "No, it is another one" (noSearch) every search finds nothing, so V explains the concept instead.
  photo: { read: PhotoRead; exclude: string[]; noSearch: boolean } | null = null
): QuestionToolDeps {
  const anon = createSupabaseAnonClient();
  const search = (text: string, chapterId: string | null) => searchVQuestions(anon, text, chapterId);
  return {
    tapped,
    notesTapped,
    loadQuestion: (id) => loadVQuestion(anon, id, { extras: true }),
    spendReveal: userId ? (id) => spendVReveal(createSupabaseServerClient(), userId, id) : null,
    loadSimilar: async (q) =>
      loadSimilarId(anon, q, userId ? await revealedToday(createSupabaseServerClient(), userId, new Date()) : []),
    searchQuestions: photo?.noSearch ? async () => [] : photo ? photoAwareSearch(search, photo.read, photo.exclude) : search,
    // A question pasted on a notes page is looked for on that page first (2026-11-19).
    ...(notesPageOf(pagePath) ? { findNotesPaste: (text: string) => loadNotesPasteBrief(pagePath, text) } : {}),
    onSimilar: out.onSimilar,
    onMatch: out.onMatch,
    onExplained: () => {},
    onLimit: out.onLimit,
    ...(out.loadLimitFacts ? { loadLimitFacts: out.loadLimitFacts } : {}),
    ...(out.onSteps
      ? { loadSteps: async (id: string) => (await loadFreshSteps(anon, id))?.set ?? null, onSteps: (_id: string, set: StepSet) => out.onSteps!(set) }
      : {}),
    // A slip V spots in our solution reaches the team's report queue (migration 0183, 2026-10-23).
    reportSolution: (id, issue, kind) => fileVSolutionReport(createSupabaseAdminClient(), id, issue, kind),
    // "How many of this paper were repeated?" reads the paper on the student's page (2026-11-16).
    loadPaperRepeats: () => loadPaperRepeats(anon, pagePath),
    // After an explanation, the Learn lesson behind it where Learn teaches it (2026-11-22).
    learnFor: (q) => learnLinkForQuestion(q),
  };
}

/**
 * The data sources of V's week plan (lib/chat/weekPlan.ts), all through the
 * student's own login: study_plans, student_profiles and user_activity are
 * own-row under RLS. Weak chapters come from the same remembered results as
 * my_progress, so planning after "how am I doing?" reads them once.
 */
function buildPlanDeps(
  userId: string,
  loadProgress: () => Promise<Performance | null>,
  onPlan: () => void,
  onPath: () => void
): Omit<PlanDeps, "signedIn" | "loadChapters" | "loadStrategy"> {
  const db = createSupabaseServerClient();
  return {
    now: () => new Date(),
    loadProfile: async () => {
      const p = await getOwnProfile(db, userId);
      return { targetExams: p.targetExams, examDate: p.examDate, weeklyGoal: p.weeklyGoal };
    },
    loadCalendar: loadExamCalendar,
    saveExamDate: (date) => updateOwnProfile(db, userId, { examDate: date }),
    loadWeak: async (examName) => {
      const perf = await loadProgress();
      return perf ? weakFromPerformance(perf, examName) : [];
    },
    loadDue: async () => (await getOwnLadder(db, userId)).due.length,
    savePlan: (plan) => saveStudyPlan(db, userId, plan),
    loadPlan: () => loadCurrentPlan(db, userId),
    loadPlanActivity: (plan) => loadPlanActivity(db, userId, plan),
    onPlan,
    // The board path (MENTOR_SPEC.md Phase 2): a plan ask is answered from it.
    loadPath: () => getPathForV(db, userId),
    onPath,
  };
}

/**
 * The student's exams and saved V language, read with their own login (RLS own row, migrations 0045,
 * 0232). A failed read is no exams and no language.
 */
async function readProfileForV(userId: string): Promise<{ examSlugs: string[]; language: VLanguage | null }> {
  const { data, error } = await createSupabaseServerClient()
    .from("student_profiles")
    .select("stage, target_exams, v_language")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) console.error("V: profile read failed", error.message);
  return { examSlugs: profileFieldsFromRow(data).targetExams, language: parseVLanguage(data?.v_language) };
}

/** set_language's write, on the student's own row. A failure is logged and V told it was not saved. */
async function saveVLanguage(userId: string, lang: VLanguage): Promise<boolean> {
  try {
    await updateOwnProfile(createSupabaseServerClient(), userId, { vLanguage: lang });
    return true;
  } catch (err) {
    console.error("V: language save failed", err);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const admin = createSupabaseAdminClient();
    const settings = await readChatSettings(admin);
    // Every price V shows is the buyer's country price (2026-11-15).
    const country = readCountry(request.headers);
    // V on intl.pyqvault.com (2026-11-19): its own exams, passes and pages there.
    const site = planSiteForHost(request.headers.get("host"));

    // Outside a request scope (route tests) the session read throws: treat as signed out.
    let userId: string | null = null;
    try {
      userId = (await getSessionUser())?.id ?? null;
    } catch {
      userId = null;
    }

    let raw: { message?: unknown; conversationId?: unknown; pagePath?: unknown; question?: unknown; replyTo?: unknown; replyStep?: unknown; photoId?: unknown; screen?: unknown; teachPick?: unknown; lesson?: unknown };
    try {
      raw = (await request.json()) as typeof raw;
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    // V+ (0407): one daily limit for the chat and the lessons together, in place of the hourly one.
    const isPlus = userId !== null && site !== "intl" && (await readPlusInV(userId));
    const day = isPlus && userId ? await dayIsFull(admin, userId, new Date()) : null;
    if (day?.full) {
      return NextResponse.json(
        { error: DAY_LINE, retryAfter: day.retryAfter, hourlyLimit: { line: DAY_LINE, limit: MESSAGES_A_DAY, offer: false, pass: null, premiumLimit: settings.premiumPerPersonPerHour } },
        { status: 429, headers: { "Retry-After": String(day.retryAfter) } }
      );
    }
    const rl = await checkAndIncrement(admin, personBucket({ userId, ip: getClientIp(request) }), {
      // For V+ only against a burst: the day's count is read, not claimed.
      limit: isPlus ? Math.max(MESSAGES_A_DAY, settings.perPersonPerHour) : settings.perPersonPerHour,
      windowMs: HOUR_MS,
    });
    if (!rl.ok) {
      // Past the free limit (2026-11-07, 0226): a pass holder goes on to the pass limit (Practice too since 2026-12-22).
      // The pass is read only here, so a message within the free limit costs no extra read.
      const tier = userId ? vPassTier(await loadEntitlements(admin, userId), Date.now()) : "none";
      const outcome = hourlyOutcome({
        used: rl.used,
        freeLimit: settings.perPersonPerHour,
        premiumLimit: settings.premiumPerPersonPerHour,
        tier,
        signedIn: userId !== null,
      });
      if (!outcome.allowed) {
        const stopped = validateChatMessage({ message: typeof raw.message === "string" ? raw.message : "" });
        if (stopped.ok) {
          await recordChatInteraction(admin, {
            eventType: "hourly_limit",
            message: maskPersonal(stopped.value),
            userId,
            conversationId: isConversationId(raw.conversationId) ? raw.conversationId : null,
            pagePath: cleanPagePath(raw.pagePath),
            site,
            country,
          });
        }
        const line = hourlyLimitLine(outcome.limit, rl.retryAfter);
        const offerScope = vOfferScope(site, cleanPagePath(raw.pagePath));
        const pass = outcome.offerPass && offerScope ? await passOnSale(site, { scope: offerScope, country }) : null;
        return NextResponse.json(
          {
            error: line,
            retryAfter: rl.retryAfter,
            hourlyLimit: {
              line,
              limit: outcome.limit,
              offer: outcome.offerPass,
              pass,
              premiumLimit: settings.premiumPerPersonPerHour,
            },
          },
          { status: 429, headers: { "Retry-After": String(rl.retryAfter) } }
        );
      }
    }

    const v = validateChatMessage({ message: typeof raw.message === "string" ? raw.message : "" });
    if (!v.ok) {
      return NextResponse.json({ error: v.message }, { status: 400 });
    }
    const message = maskPersonal(v.value);
    // A bad id or page is dropped, not refused: the question still deserves an answer.
    const conversationId = isConversationId(raw.conversationId) ? raw.conversationId : null;
    const pagePath = cleanPagePath(raw.pagePath);
    // "Ask V about this question" (0168): the question the student tapped Ask V on, while it is switched on.
    const asked = settings.explainEnabled ? parseAskedQuestion(raw.question) : null;
    // Ask V on a practice question written into the notes (2026-10-20): read from the notes, by page and position.
    const askedNotes = settings.explainEnabled ? parseNotesItemRef((raw.question as { notes?: unknown } | null)?.notes) : null;
    // The question last on their screen (0400, lib/chat/onScreen), sent with a message that names none.
    const onScreen = settings.explainEnabled && settings.knowsScreen && userId && !asked && !askedNotes ? parseAskedQuestion(raw.screen) : null;
    // A chapter typed under the window's own "Which one?" (lib/chat/teachChapter); the lesson needs explanations on.
    const picksChapter = settings.explainEnabled && raw.teachPick === true;
    // "Show me where I went wrong" on a follow-up card (V_LEARNING_LOOP.md step 2): the question V explained before.
    const followsUpId = asked ? parseFollowsUp((raw.question as { after?: unknown } | null)?.after) : null;

    // Read from the TABLE, never the device, and only when the conversation is this person's.
    const earlier = conversationId ? await readConversation(admin, conversationId) : [];
    const ownConversation = conversationBelongsTo(earlier, userId);
    // V remembers only the current session (owner, 2026-10-21): an hour with no messages ends one.
    const session = ownConversation ? currentSession(earlier, Date.now()) : [];
    // "Reply" on an earlier message (0174): honoured only for one in this session, so a stale or foreign id is dropped.
    const replyTarget = findReplyTarget(session, isConversationId(raw.replyTo) ? raw.replyTo : null);
    // Reply on one step of a stepped explanation (step chips, 0259): kept only when the reply has that step.
    const replyStep =
      replyTarget && typeof raw.replyStep === "number" && Number.isInteger(raw.replyStep) && raw.replyStep >= 1 &&
      raw.replyStep <= (replyParts(replyTarget.reply ?? "")?.steps.length ?? 0)
        ? raw.replyStep
        : null;

    // Abuse (owner, 2026-10-20): one calm line, then no reply at all. No AI call, and a
    // signed-out visitor's question is not used up. Kept, so the dashboard shows it.
    if (isAbusive(message)) {
      const calm = abuseReply(ownConversation ? earlier.map((r) => r.reply) : []);
      const id = await recordChatInteraction(admin, {
        eventType: "typed_question",
        message,
        userId,
        ...(calm ? { reply: { text: calm, source: "fallback" as const } } : {}),
        conversationId,
        pagePath,
        site,
        country,
      });
      return NextResponse.json(
        calm
          ? { ok: true, reply: calm, links: [], id, source: "fallback" }
          : { ok: true, reply: null, links: [], id, source: "fallback", silent: true },
        { status: 200 }
      );
    }

    // "Thanks" or "ok" (owner, 2026-12-12, 0350): V's emoji on the message, no reply and no AI call. Never with a
    // tapped question (that "ok" is about it), and before the visitor check, so it never uses up their question.
    const reaction = raw.question ? null : reactionFor(message, lastVReply(session));
    if (reaction) {
      const id = await recordChatInteraction(admin, {
        eventType: "typed_question",
        message,
        userId,
        vReaction: reaction,
        conversationId,
        pagePath,
        site,
        country,
        replyToId: replyTarget?.id ?? null,
        replyToStep: replyStep,
      });
      return NextResponse.json({ ok: true, reply: null, links: [], id, reaction }, { status: 200 });
    }

    // A signed-out visitor's second question: kept (it shows what visitors want), answered with sign-in.
    const askedBefore = anonAskedFromCookieHeader(request.headers.get("cookie"));
    if (anonMustSignIn({ userId, askedBefore })) {
      const id = await recordChatInteraction(admin, {
        eventType: "typed_question",
        message,
        userId,
        reply: { text: SIGN_IN_TO_ASK_REPLY, source: "fallback" },
        conversationId,
        pagePath,
        site,
        country,
      });
      return NextResponse.json(
        { ok: true, reply: SIGN_IN_TO_ASK_REPLY, links: [], id, source: "fallback", signInRequired: true },
        { status: 200 }
      );
    }

    // "Give the topper answer" about the tapped question (2026-11-24, 0286): the stored board answer, word for
    // word, the same text the button gives. Anything else, or no board answer for it, goes to V as usual.
    if (userId && asked && settings.explainEnabled && isBoardAnswerAsk(message)) {
      const board = await serveBoardAnswer(asked.id, boardAnswerDeps(createSupabaseAnonClient(), admin, settings));
      if (board.kind === "ok") {
        const id = await recordChatInteraction(admin, {
          eventType: "typed_question",
          message,
          userId,
          reply: { text: board.answer, source: "board" },
          conversationId,
          pagePath,
          site,
          country,
          askedQuestionId: asked.id,
          replyToId: replyTarget?.id ?? null,
        });
        return NextResponse.json(
          { ok: true, reply: board.answer, links: [], id, source: "board", boardMarks: board.marks },
          { status: 200 }
        );
      }
    }

    // The tapped notes question, read from the page it is asked on. Null when it is not on that page (tapped on
    // one notes page, typed on another, 2026-11-19): V is then told of no tapped question, and none is stored.
    const notesBrief = askedNotes ? await loadNotesItemBrief(pagePath, askedNotes) : null;
    // A photo question (0364): only the student's own photo, while photos are on.
    const photo =
      userId && settings.photoEnabled && settings.explainEnabled && isConversationId(raw.photoId)
        ? await loadOwnPhoto(admin, raw.photoId, userId)
        : null;
    // "No, it is another one" on the photo's match: that question is set aside and the concept explained instead.
    const photoNotMine = photo !== null && photo.matchedQuestionId !== null && isNotMine(message);
    const photoExclude = photo
      ? [photo.rejectedQuestionId, photoNotMine ? photo.matchedQuestionId : null].filter((x): x is string => x !== null)
      : [];

    let reply = TYPED_QUESTION_REPLY;
    let links: string[] = [];
    // Set by V's question tools during the answer, for the chat window: a question to try, a pasted one to confirm.
    let similarQuestionId: string | null = null;
    // The stored checks of the question V explained, for a "Check after N: stored K" line (0374).
    let stepChecks: StepCheck[] | null = null;
    let matchQuestionId: string | null = null;
    // Set when the day's free answers stopped an explanation: the window shows the pass offer (2026-10-28).
    let limitHit: number | null = null;
    // Set when plan_week or my_plan ran: the chat window shows the plan under the reply.
    let planShown = false;
    // Set when the plan tools answered from the board path: the chat window shows the path card.
    let pathShown = false;
    // Set when chapter_overview ran: the window draws the lesson's map card, question to try and buttons.
    let lesson: VLesson | null = null;
    // Set when top_questions ran: the window shows the chapter's Top 10 card (2026-12-07).
    let topCard: VTopCard | null = null;
    // The three basics offered with this reply (0398, lib/basics/check): the window holds the explanation behind them.
    let basics: Basic[] | null = null;
    let recorded: {
      text: string;
      source: "ai" | "ai_failed" | "fallback";
      tokensIn?: number;
      tokensOut?: number;
      cacheReadTokens?: number;
      cacheWriteTokens?: number;
      cacheWrite1hTokens?: number;
      links?: string[];
      toolCalls?: ToolCallLog[];
      check?: ReplyCheck | null;
    } = { text: TYPED_QUESTION_REPLY, source: "fallback" };

    if (settings.aiEnabled) {
      const usedToday = await countAiAnswersToday(admin);
      // An unreadable count is treated as the cap reached: the cap is a cost guard.
      if (usedToday !== null && usedToday < settings.aiAnswersPerDay) {
        try {
          const history = modelHistory(session);
          const ownId = userId;
          const plus = ownId !== null && isPlus;
          // V remembers the slip (step 4, 0355): kept only for a signed-in student, with the ask-first question on.
          const slipsKept = settings.rememberSlip && settings.askFirst && ownId !== null;
          // Check as it goes (0373): a signed-in student's explanation or hint may hold its steps behind a check.
          // Not on the question card's box (lib/questions/askBox): the card shows the whole reply.
          // V checks the basics (0398): offered after working that shows something to check, in V's window. In that
          // reply, and in the one after the window asked them, V adds no check of its own.
          const basicsOn = basicsCheckOn(settings) && ownId !== null && site !== "intl" && asked !== null && !asked.onCard;
          const canOffer = basicsOn && asked?.working === true && !isCareless(message) && !wantsExplanation(message);
          const [offer, note] = await Promise.all([
            canOffer && asked ? getBasicsOffer(ownId!, asked.id, new Date()) : Promise.resolve(null),
            basicsOn && !canOffer
              ? loadBasicsNote(admin, ownId!, new Date()).catch((err) => {
                  console.error("V basics note failed", err);
                  return null;
                })
              : Promise.resolve(null),
          ]);
          const checks =
            replyChecksOn(settings, { signedIn: ownId !== null, onCard: asked?.onCard === true }) && !offer && !(basicsOn && asked?.basicsAsked);
          // Yes, same: the slip the window reminded them of, read with their own login. Gone = explained from the start.
          const askedForV =
            asked?.sameSlip && slipsKept
              ? {
                  ...asked,
                  slip:
                    (
                      await readLiveSlip(createSupabaseServerClient(), asked.id).catch((err) => {
                        console.error("V slip read failed", err);
                        return null;
                      })
                    )?.slip ?? undefined,
                }
              : asked;
          // The brief (0381) is read beside the profile, so it adds no wait of its own on a warm memory.
          const [profile, studentBrief, pageNotes, lessonSaid] = await Promise.all([
            ownId ? readProfileForV(ownId) : Promise.resolve(null),
            // V+ students get it whichever half of v-student-brief they fall in.
            ownId && (plus || briefOn(settings.studentBrief, ownId)) ? ownBrief(ownId, conversationId, plus) : Promise.resolve(null),
            // The notes topic on their page (0400); a tapped notes question already brings its own text.
            settings.knowsScreen && !notesBrief ? loadNotesPageBrief(pagePath, message) : Promise.resolve(null),
            // Sent from inside a Study with V lesson (2027-01-01): what is on its screen.
            ownId && studyOn(settings) && !replyTarget && !photo
              ? loadLessonNote(admin, raw.lesson).catch((err) => {
                  console.error("V lesson note failed", err);
                  return null;
                })
              : Promise.resolve(null),
          ]);
          // chapter_overview's sources, shared with the history route's map rebuild (lessonReplayServer).
          const lessonSources = settings.explainEnabled ? chapterLessonSources(ownId, site === "intl") : null;
          const context: VContextOptions = {
            page: pagePath,
            site,
            country,
            signedIn: ownId !== null,
            profileExamSlugs: profile?.examSlugs ?? [],
            // Their own pass and upgrade price (2026-11-27): V called a ₹300 upgrade price a payment outside the site.
            loadOwnPasses: ownId ? () => loadEntitlements(admin, ownId) : null,
            loadPassExtras: ownId && site !== "intl" ? (rows) => loadPassExtras(admin, ownId, rows) : null,
            // What V's hourly limit is and what a pass changes about it (2026-12-15; Practice lifts it since 12-22).
            hourlyLimits: { free: settings.perPersonPerHour, premium: settings.premiumPerPersonPerHour },
            language: profile?.language ?? null,
            saveLanguage: ownId ? (lang) => saveVLanguage(ownId, lang) : null,
            // A request or complaint V hears goes to /dashboard/feedback as theirs (0314).
            sendFeedback: ownId
              ? async (f) => {
                  try {
                    await saveVFeedback(admin, ownId, f);
                    return true;
                  } catch (err) {
                    console.error("V feedback save failed", err);
                    return false;
                  }
                }
              : null,
            // A drawing we do not have, asked for once per student (2026-12-28).
            requestDiagram: ownId
              ? async (message) => {
                  try {
                    await saveVDiagramRequest(admin, ownId, message);
                    return true;
                  } catch (err) {
                    console.error("V diagram request save failed", err);
                    return false;
                  }
                }
              : null,
            question: askedForV,
            notesBrief,
            // Only its stem: V is told which question it explained, and its memory holds the explanation.
            followsUp: followsUpId ? { stem: (await loadVQuestion(createSupabaseAnonClient(), followsUpId).catch(() => null))?.text ?? null } : null,
            myQuestions: ownId ? buildMyQuestionDeps(createSupabaseServerClient(), createSupabaseAnonClient(), ownId) : null,
            questionTools: settings.explainEnabled
              ? buildQuestionToolDeps(
                  ownId,
                  tappedFrom(asked, message),
                  notesTappedFrom(notesBrief !== null, message),
                  pagePath,
                  {
                    onSimilar: (id) => (similarQuestionId = id),
                    onMatch: (id) => (matchQuestionId = id),
                    onLimit: (limit) => (limitHit = limit),
                    // How V talks about passes (2026-12-29): www, half of accounts, experiment v-pass-talk.
                    ...(ownId && site !== "intl" && passTalkArm(ownId) === "talk"
                      ? {
                          loadLimitFacts: async () =>
                            loadLimitFacts(
                              createSupabaseServerClient(),
                              createSupabaseAnonClient(),
                              ownId,
                              (await passOnSale(site, { country }))?.label ?? null
                            ),
                        }
                      : {}),
                    onSteps: checks ? (set) => (stepChecks = storedChecks(set)) : undefined,
                  },
                  photo ? { read: photo.read, exclude: photoExclude, noSearch: photoNotMine } : null
                )
              : null,
            // Concepts read PUBLIC model answers with the anon client, and the notes (V_SPEC.md step 2).
            concepts: lessonSources?.concepts ?? null,
            // chapter_overview starts from the student's own waiting mistakes, read with their login (2026-11-21).
            chapterMisses: lessonSources?.chapterMisses ?? null,
            onLesson: settings.explainEnabled ? (l) => (lesson = l) : null,
            // "Imp questions of <chapter>": the plan's own Top 10, read with the anon client (published plans only).
            topQuestions: settings.explainEnabled
              ? { loadTop: (chapterId) => loadTopSummary(createSupabaseAnonClient(), chapterId), onTop: (c) => (topCard = c) }
              : null,
            // Learn's lessons first wherever Learn teaches the chapter; progress through the student's own login (2026-11-22).
            loadLearn: lessonSources?.loadLearn ?? null,
            // The student's own login does the reading (get_own_performance): no id is passed to the database.
            loadOwnProgress: ownId ? () => ownProgress(ownId) : undefined,
            // One own mock in detail (V_SPEC step 3): the result page's own reads, the brief's switch and half.
            mockDetail: mockDetailDeps(settings.studentBrief, ownId, {
              loadPayload: () => (ownId ? ownPayload(ownId) : Promise.resolve(null)),
              loadFindings: (payload, a) => loadReportAndPlan(payload, a.attemptId, a.mockSlug),
            }),
            planEnabled: settings.planEnabled,
            photoEnabled: settings.photoEnabled,
            noticedCard: settings.noticedCard,
            comeBack: settings.comeBack !== "off",
            stepByStep: settings.stepByStep,
            basicsCheck: basicsCheckOn(settings),
            knowsScreen: settings.knowsScreen && settings.explainEnabled,
            studyLesson: studyOn(settings),
            // Not under a photo or a reply: those say what the message is about.
            screen: onScreen && !photo && !replyTarget ? { id: onScreen.id, chose: onScreen.chose } : null,
            pageNotes,
            // The check rule in V's cached part follows the switch alone, so every student shares one cache (2026-12-26).
            checksSwitch: checksOn(settings),
            plan: ownId && settings.planEnabled ? buildPlanDeps(
                  ownId,
                  () => ownProgress(ownId),
                  () => (planShown = true),
                  () => (pathShown = true)
                ) : null,
            // Same login, not remembered: "today" should move between two questions.
            loadOwnPractice: ownId ? () => getOwnPracticeCounts(createSupabaseServerClient()) : undefined,
          };
          const result = await answerWithV({
            anon: createSupabaseAnonClient(),
            context,
            // The message is stored as typed; V alone is told what it replies to.
            message,
            // A photo's text and what to do with it go before the message, like a Reply's context.
            replyTo:
              [replyTarget ? replyContext(replyTarget, replyStep) : null, photo ? photoNote(photo.read, { notMine: photoNotMine }) : null, picksChapter && !replyTarget && !photo ? teachPickNote() : null, lessonSaid]
                .filter(Boolean)
                .join("\n\n") || null,
            history,
            askSlip: slipsKept,
            checks,
            basicsOffer: offer !== null,
            basicsNote: note,
            studentBrief,
          });
          if (result.ok) {
            reply = result.reply;
            links = result.links;
            basics = offer;
            // The step their working went wrong at, kept for that topic with the working itself (the proof on Home's
            // What V noticed card, 0367). Best effort: the answer goes out regardless.
            if (result.slip && ownId && asked) {
              await saveSlip(admin, { userId: ownId, questionId: asked.id, slip: result.slip, working: message }).catch((err) =>
                console.error("V slip save failed", err)
              );
            }
            const check = checks
              ? checkForReply({
                  raw: resolveStoredCheck(result.rawCheck ?? null, stepChecks),
                  reply,
                  stepped:
                    stepQuestionIdOf({ reply, toolCalls: result.toolCalls, message, askedQuestionId: asked?.id ?? null }) !== null,
                  hint: asked !== null && !followsUpId && isHintMessage(message),
                })
              : null;
            recorded = {
              text: reply,
              source: "ai",
              check,
              tokensIn: result.tokensIn,
              tokensOut: result.tokensOut,
              cacheReadTokens: result.cacheReadTokens,
              cacheWriteTokens: result.cacheWriteTokens,
              cacheWrite1hTokens: result.cacheWrite1hTokens,
              links,
              toolCalls: result.toolCalls,
            };
          } else {
            console.error("V answer failed:", result.error);
            // Failed part-way: earlier rounds were billed, so keep what they cost (migration 0162).
            const spent = result.tokensIn + result.tokensOut + result.cacheReadTokens + result.cacheWriteTokens;
            if (spent > 0) {
              recorded = {
                text: TYPED_QUESTION_REPLY,
                source: "ai_failed",
                tokensIn: result.tokensIn,
                tokensOut: result.tokensOut,
                cacheReadTokens: result.cacheReadTokens,
                cacheWriteTokens: result.cacheWriteTokens,
                cacheWrite1hTokens: result.cacheWrite1hTokens,
                toolCalls: result.toolCalls,
              };
            }
          }
        } catch (err) {
          // The fixed reply still goes out and the question is still recorded.
          console.error("V answer failed:", err);
        }
      }
    }

    // A notes question has no id: its key on its own page (0181), so V's memory can label the tap.
    const askedNotesItem = !asked && askedNotes && notesBrief !== null ? notesRefKey(askedNotes) : null;
    const id = await recordChatInteraction(admin, {
      eventType: "typed_question",
      message,
      userId,
      reply: recorded,
      conversationId,
      pagePath,
      site,
      country,
      askedQuestionId: asked?.id ?? null,
      askedNotesItem,
      replyToId: replyTarget?.id ?? null,
      replyToStep: replyStep,
    });

    // A photo not in the bank, or not the match: one of our questions on the same idea to try (owner's option a).
    if (photo && recorded.source === "ai" && !matchQuestionId && !similarQuestionId) {
      const texts = photoSearchTexts(photo.read);
      const exclude = [...photoExclude, ...(userId ? await revealedToday(createSupabaseServerClient(), userId, new Date()) : [])];
      similarQuestionId = texts.length > 0 ? await loadNearbyId(createSupabaseAnonClient(), texts[texts.length - 1], exclude) : null;
    }
    if (photo) {
      await recordPhotoOutcome(admin, photo.id, {
        interactionId: id,
        matchedQuestionId: matchQuestionId,
        rejectedQuestionId: photoNotMine ? photo.matchedQuestionId : null,
        similarQuestionId,
      });
    }

    // The explained question's solution figure, shown under the reply; V is never told (owner, 2026-10-24).
    const explainedId = recorded.source === "ai" ? explainedQuestionId(recorded.toolCalls) : null;
    // Or the drawing show_diagram found for "draw it" (2026-12-28).
    const shown = recorded.source === "ai" ? shownDiagram(recorded.toolCalls) : null;
    const [solutionFigure, solutionVisual] =
      explainedId || shown
        ? await (async () => {
            const anon = createSupabaseAnonClient();
            const own = explainedId ? [explainedId] : [];
            const ids = shownFigureIds([recorded.toolCalls]);
            const [figures, visuals, printed] = await Promise.all([
              loadSolutionFigures(anon, [...own, ...ids.answers]),
              loadSolutionVisuals(anon, own),
              loadQuestionFigures(anon, ids.questions),
            ]);
            return [
              (explainedId ? figures.get(explainedId) : undefined) ?? shownFigure(shown, figures, printed),
              explainedId ? visuals.get(explainedId) : undefined,
            ] as const;
          })()
        : [undefined, undefined];
    // A stepped explanation's steps can be tapped for Explain and Reply (step chips, 2026-11-15).
    // Signed in only: the taps are counted against the student, and a Reply needs a session.
    const stepQuestionId =
      recorded.source === "ai" && userId !== null
        ? stepQuestionIdOf({ reply, toolCalls: recorded.toolCalls, message, askedQuestionId: asked?.id ?? null })
        : null;
    // "Write it for the board" under an explanation of a written board question (0286). Signed in only, like the
    // button's route; read only for an explanation, so an ordinary reply costs nothing.
    const boardQuestionId =
      explainedId && userId !== null && settings.explainEnabled && (await offersBoardAnswer(createSupabaseAnonClient(), explainedId))
        ? explainedId
        : null;
    // Read only when the limit was met, so an ordinary reply reads no plans.
    // On intl the pass for the exam on the page (2026-11-19); www's offer is unchanged.
    const limitScope = site === "intl" ? vOfferScope(site, pagePath) : undefined;
    const passOffer =
      recorded.source === "ai" && limitHit !== null && limitScope !== null
        ? { limit: limitHit, pass: await passOnSale(site, { scope: limitScope, country }) }
        : null;

    // Only on an AI answer: a fallback reply never ran the tools.
    const questionFields =
      recorded.source === "ai"
        ? {
            ...(similarQuestionId ? { similarQuestionId } : {}),
            ...(matchQuestionId ? { matchQuestionId } : {}),
            // The card's "No, it is another one" sends the photo's id back with NOT_MINE_MESSAGE (0364).
            ...(photo ? { photoId: photo.id } : {}),
            ...(planShown ? { planShown: true } : {}),
            ...(pathShown ? { pathShown: true } : {}),
            ...(lesson ? { lesson } : {}),
            ...(topCard ? { topQuestions: topCard } : {}),
            // An explanation asks "Did you understand?" under it (0182).
            explained: isExplanation(recorded.toolCalls, message, askedNotesItem),
            ...(solutionFigure ? { solutionFigure } : {}),
            ...(shown?.kind === "picture" ? { picture: shown.picture } : {}),
            ...(shown?.kind === "drawn" ? { drawing: shown.figure } : {}),
            ...(solutionVisual ? { solutionVisual, solutionVisualQuestionId: explainedId } : {}),
            // "One more like this" under the explanation picks from this question's subtopic (2026-11-08).
            ...(explainedId ? { explainedQuestionId: explainedId } : {}),
            ...(stepQuestionId ? { stepQuestionId } : {}),
            // The check the window holds the next steps behind (0373); stored on this row, the pick goes to /api/chat/check.
            ...(recorded.check && userId !== null ? { check: recorded.check } : {}),
            ...(basics ? { basics } : {}),
            ...(boardQuestionId ? { boardQuestionId } : {}),
            ...(passOffer ? { passOffer } : {}),
          }
        : {};
    if (userId !== null) {
      return NextResponse.json(
        { ok: true, reply, links, id, source: recorded.source === "ai" ? "ai" : "fallback", ...questionFields },
        { status: 200 }
      );
    }
    const source = recorded.source === "ai" ? "ai" : "fallback";
    const cookieOpts = {
      maxAge: ANON_ASKED_MAX_AGE_SECONDS,
      path: "/",
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
    };
    // Signed out, and V only asked back: the question is still theirs. Count the free reply.
    const freeSoFar = anonFreeRepliesFromCookieHeader(request.headers.get("cookie"));
    if (!anonReplyUsesQuestion({ source: recorded.source, reply, links, freeSoFar })) {
      const res = NextResponse.json({ ok: true, reply, links, id, source, ...questionFields }, { status: 200 });
      res.cookies.set(ANON_FREE_COOKIE, String(freeSoFar + 1), cookieOpts);
      return res;
    }
    // Signed out: that was their one question. Mark the browser; the window shows the sign-in button.
    const res = NextResponse.json(
      { ok: true, reply, links, id, source, signInToContinue: true, ...questionFields },
      { status: 200 }
    );
    res.cookies.set(ANON_ASKED_COOKIE, "1", cookieOpts);
    return res;
  } catch (err) {
    console.error("chat/typed route error", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
