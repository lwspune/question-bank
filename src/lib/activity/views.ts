/**
 * surface_viewed — "did the student SEE it?"
 *
 * Until 2026-09-27 nothing recorded a page as viewed, only as acted on, so the
 * engagement read could not tell "never opened /drill" from "opened it and
 * left", and 51 of the 265 students who signed in that month counted as
 * absent. One row per student per surface per IST day (dedupe_key), so a
 * refresh cannot inflate it and a view doubles as the day's heartbeat.
 *
 * Pure. Server pages call logActivityOnce with surfaceViewedEvent; the /start
 * page (cached, no session on the server) sends it through the client beacon.
 */
import { istDayKey } from "@/lib/email/dueNudge";
import type { ActivityEvent } from "./events";
import { PATH_SURFACES } from "@/lib/path/funnel";

export const SURFACES = [
  "site", // the header's pulse fetch — fires on any signed-in page, the heartbeat
  "drill",
  "me",
  "map",
  "start",
  "features", // /features (2026-12-26), every feature with its preview; cached, so sent by the client beacon
  "result",
  "mock_start",
  "pricing",
  "handout", // the notes print handout (2026-10-02); metadata.browser = "standard" | "inapp"; metadata.chapter since 2026-10-16
  // A tap on a chapter's "Download as PDF" (2026-10-16), with metadata.chapter.
  // Beside the handout opens it counts the downloads that never arrived.
  "handout_request",
  "performance", // /performance, where the projected score lives (2026-10-05); never recorded before
  // The /browse download box's download view, as a signed-in student meets it
  // (2026-10-12): under the cap, or over it with the buttons greyed out. Lets
  // the download-box signups who never download be told apart from those
  // the 200-question cap stopped.
  "download_box",
  "download_box_over_cap",
  // Reading pages (2026-10-19), with metadata.path: answers there were
  // recorded, a read was not. Sent by the header for signed-in students only.
  "notes",
  "board",
  "questions",
  "guide",
  "formula",
  "question_papers",
  "past_paper",
  // The ebook store and each book's page (2026-10-20), with metadata.path, so
  // the book a student opened is in the address; and a signed-in student's
  // tap on a book's free sample, written by the sample route (ebookSampleEvent).
  "store",
  "ebook_sample",
  // V's "How's my progress" card was opened (2026-10-27, migration 0191),
  // written by GET /api/chat/progress: how many look, and whether they drill after.
  "v_progress",
  // V's "Your day" card shown in place of the greeting, the first open of a day
  // (2026-11-15, migration 0262), with metadata.card yesterday | since | fresh:
  // growth experiment "v-day-card" reads whether students come back to it.
  "v_day",
  // The red "1" on V's button saying that card is waiting (2026-11-20), sent by
  // the browser once a day when it shows: the step before "opened V".
  "v_day_badge",
  // V's gift (2026-11-21, lib/chat/gift), with metadata.gift trial | points and
  // metadata.action badge | shown | open | activate | pricing: growth experiment
  // "v-gift" reads how far students get from the badge to the gift's button.
  "v_gift",
  // V's check-in (2026-11-21, lib/chat/checkIn), with metadata.action shown |
  // well | stuck | short | chapter | other | go: growth experiment "v-checkin".
  "v_checkin",
  // The Learn tab (2026-10-28): "learn" is a reading surface (every Learn page, by address);
  // "learn_start" is the student's first move through a lesson's slides, with the lesson's
  // address. Until then nothing told "nobody came" from "came and left before a question".
  "learn",
  "learn_start",
  // The Homework tab's pages (2026-11-04), with metadata.path: a plan, a day,
  // or a chapter's Top 10. Before this nothing counted a homework visit.
  "homework",
  // A /board chapter's Revision tab opened (2026-11-03), with the chapter's
  // address: whether board students read the quick-revision sheets at all.
  "board_revision",
  // "See it" opened under a board question's "Asked in NDA" line (2026-11-06,
  // migration 0220), with the /board chapter's or homework page's address:
  // whether students open the matched past question at all.
  "exam_twin",
  // "Fix N mistakes in this chapter" shown above a chapter's questions
  // (2026-11-07, lib/drill/chapterFix), with metadata.chapterId and
  // metadata.from (the page's drill tag): the denominator for its drill starts.
  "chapter_fix",
  // The board path's readout funnel (2026-11-08, lib/path/funnel): the start
  // offer seen on /me and /board, a path student's /board line seen, the
  // weekly review and "Pick up here" seen, V's "My plan for today" opened.
  ...PATH_SURFACES,
  // The Review tab (2026-11-08): "review" its To fix list (with
  // metadata.chapterId when one chapter is open), "review_saved" the saved
  // list. Before it, /saved recorded no visit at all.
  "review",
  "review_saved",
  // Home's "Start next" and the Chapters view's "Not started yet" (2026-11-09,
  // lib/me/startNext): "start_next" the card seen, with metadata.from (the
  // page), once a day; "start_next_tap" a chapter's Start tapped, with
  // metadata.chapterId and metadata.from. The tap leaves for /browse, which
  // records no source, so without these nothing says whether the card is used.
  "start_next",
  "start_next_tap",
  // Home's Study time card (2026-11-21, experiment study-time-card):
  // metadata.action — "seen" the card, "week" This week opened, "next_shown"
  // and "next_tap" the suggestion (with metadata.chapterId). Whether the
  // suggested chapter then gets time is read from study_time.
  "study_time",
  // The stuck offer under a bank answer (2026-11-10, lib/questions/stuckOffer):
  // metadata.action (shown, teach, easier, keep; returned and try_after since
  // 2026-11-11, after Teach me the idea; easier_close since 2026-12-24, the
  // question-to-try panel closed) and metadata.questionId.
  "stuck_offer",
  // The Review tab's traps panel on one chapter (2026-11-11, src/app/review/ChapterTraps):
  // metadata.action (shown, expand = Show more, playbook = the playbook link) and metadata.chapterId.
  "review_traps",
  // The repeat line under an answered question (2026-11-12, lib/questions/repeatLine):
  // metadata.action (shown, see_all), metadata.questionId and metadata.from
  // (card, drill, mock_review).
  "repeat_line",
  // The one line under a bank answer (2026-11-14, lib/questions/teachingMoment):
  // metadata.moment (same_mistake; ask_how 2026-12-23 to 2026-12-26, its shown row written by the practice
  // route, tell and later by the card), metadata.action and metadata.questionId.
  "teaching_moment",
  // "How did you get it?" box on the question card (2026-12-26, lib/questions/askBox): metadata.action
  // (shown, sent, calc, guessed, unknown, solution, more, relink) and metadata.questionId.
  "ask_box",
  // A feature preview popup (2026-12-26, lib/featurePreview): metadata.feature (ask_box) and
  // metadata.action (shown, got_it, closed), once ever per feature and student.
  "feature_preview",
  // The PYQs tab tapped (2026-12-04, lib/pyqs/tabSplit, experiment pyqs-tab):
  // metadata.to (browse, exam, chapter) and metadata.arm (old, new), the half
  // worked out on the server from the account id.
  "pyqs_tab",
  // "Are you a teacher or a student?" under a download box's buttons (2026-11-15,
  // migration 0258, lib/profile/userRole), with metadata.box. Written by
  // GET /api/profile/role when it says to ask: the answer rate's denominator.
  "role_question",
  // A notes drill link opening its questions in a panel on the notes page (2026-11-15,
  // lib/notes/drillPanel): metadata.action (open, more, close, full_page), metadata.link
  // (concept, topic) and metadata.subtopic (the notes topic slug).
  "notes_drill",
  // The "Teach me" buttons that open V on a chapter (2026-11-21, lib/chat/teachChapter,
  // experiment v-teach-chapter): metadata.action (shown, tap), metadata.from (me_weak,
  // mock_result, v_button, v_pick) and metadata.chapterId where the place has one.
  "teach_chapter",
  // "Try it first" before an Ask V explanation (2026-12-15, lib/chat/tryFirst, experiment
  // v-try-first): metadata.action (shown, hint, try, explain, hint_try, hint_explain) and
  // metadata.questionId, the tapped bank question.
  "v_try_first",
  // The card's Hint button (2026-12-23, migration 0370, experiment card-hint): metadata.action
  // (open, right, wrong, solution), metadata.from (card, notes) and metadata.questionId.
  "card_hint",
  // "How did you get it?" after a wrong pick (2026-12-15, lib/chat/askFirst, experiment
  // v-ask-first): metadata.action (shown, typed, guessed, explain) and metadata.questionId.
  "v_ask_first",
  // V remembers the slip (2026-12-15, lib/chat/rememberSlip, experiment v-remember-slip):
  // metadata.action (shown, same, other, explain, forget) and metadata.questionId.
  "v_slip",
  // "What V noticed about you" on Home (2026-12-22, lib/me/noticed, experiment v-noticed):
  // metadata.action (shown, why, try, forget, undo), metadata.line (slip, fixed, better)
  // and metadata.ref (the line's question, or the better line's chapter).
  "v_noticed",
  // The Visuals gallery (2026-11-23, experiment notes-visuals): metadata.action (page, open,
  // practise, notes), metadata.subject (the notes subject route) and metadata.slug (the visual).
  "visuals",
  // The Download Pass offer under a download box's "why not" chips (2026-11-30,
  // lib/billing/downloadPass, experiment download-pass): metadata.action
  // (shown, tap) and metadata.box. The checkout and the sale are read from
  // paywall_event (planId) and entitlements (scope download_pass).
  "download_pass",
  // Answer or skip (2026-12-03, lib/performance/answerOrSkip, experiment answer-or-skip):
  // metadata.action shown, metadata.where (progress, result) and the findings shown
  // (tryMore, costing, quick: chapter counts; flagged on a result).
  "answer_or_skip",
  // The common trap line (2026-12-03, lib/questions/commonTrap, experiment common-trap):
  // metadata.action shown, metadata.from (bank, drill, mock_review), metadata.questionId
  // (bank, drill) or metadata.count (mock_review: traps among the attempt's wrong answers).
  "common_trap",
  // The basics behind your mistakes (2026-12-29, lib/basics): metadata.action (offered on the
  // chapter's page in Fix your mistakes, open = /drill/basics), metadata.chapterId and, on open,
  // metadata.questionId (the missed question it ends on), basics and own (how many, how many theirs).
  "basics",
  // V's basics check (2026-12-30, 0398, lib/basics/check, experiment v-basics-check): metadata.action
  // (shown, yes, no, stop, done, learn) and metadata.questionId. yes and no also decide whether V asks
  // again (declinedLately). The picks are step_check_answers, surface v_basics.
  "v_basics",
  // V knows what is on the screen (2026-12-31, 0400, lib/chat/onScreen, experiment v-knows-screen):
  // metadata.action (shown, tap, typed, ask, yes, different, other, not_this, picked, none) and metadata.questionId.
  "v_screen",
  // Back to basics (2026-12-30, 0398, lib/basics/back): metadata.action (shown = the card on Home,
  // list = /me/basics, idea = one idea's page, with metadata.concept).
  "back_basics",
  // Study with V (2026-12-31, 0401, lib/study, experiment study-with-v): metadata.action (home_offer, home_carryOn,
  // home_recall = the card on Home; plan or none = the plan page, none with why (lib/study/none); end = the end screen) and metadata.chapterId.
  // Starts and finishes are public.v_lessons rows, answers are the drill's and the quick checks' own.
  "study",
  // /welcome (2026-12-22), with metadata.view confirm | cold: which version of
  // the exam question the student met (welcomeViewedEvent). Before this,
  // leaving it unanswered could not be split by screen.
  "welcome",
] as const;

export type Surface = (typeof SURFACES)[number];
const SURFACE_SET: ReadonlySet<string> = new Set(SURFACES);

export function isSurface(v: unknown): v is Surface {
  return typeof v === "string" && SURFACE_SET.has(v);
}

export type ReadingSurface = "notes" | "board" | "questions" | "guide" | "formula" | "question_papers" | "past_paper" | "store" | "learn" | "homework";

/** A section's first path segment -> its reading surface. */
const READING_SECTIONS: Record<string, ReadingSurface> = {
  notes: "notes",
  board: "board",
  questions: "questions",
  guide: "guide",
  formula: "formula",
  "question-papers": "question_papers",
  store: "store",
  learn: "learn",
  homework: "homework",
};
const READING_SET: ReadonlySet<string> = new Set(Object.values(READING_SECTIONS).concat("past_paper"));
const PATH_RE = /^\/[a-z0-9-]+(\/[a-z0-9-]+)*$/;
const MAX_PATH = 200;

export function isReadingSurface(v: unknown): v is ReadingSurface {
  return typeof v === "string" && READING_SET.has(v);
}

/**
 * The reading surface a page address belongs to, and the address cleaned
 * (query, fragment and trailing slash dropped), or null when it is not a
 * reading page or not safe to store. A mock's own reading page is
 * /mock/<paper>/paper; its start page and attempts are not reading.
 */
export function readingViewFor(pathname: string): { surface: ReadingSurface; path: string } | null {
  let path = pathname.split(/[?#]/)[0];
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (path.length > MAX_PATH || !PATH_RE.test(path)) return null;
  const segments = path.split("/").slice(1);
  const section = READING_SECTIONS[segments[0]];
  if (section) return { surface: section, path };
  if (segments.length === 3 && segments[0] === "mock" && segments[2] === "paper") return { surface: "past_paper", path };
  return null;
}

/** A /board chapter's cleaned address (/board/<exam>/<subject>/<chapter>), or null for any other page. */
export function boardChapterPath(pathname: string): string | null {
  const view = readingViewFor(pathname);
  if (view?.surface !== "board") return null;
  return view.path.split("/").length === 5 ? view.path : null;
}

/** A Learn lesson's cleaned address (/learn/lesson/<chapter>/<concept>), or null for any other page. */
export function learnLessonPath(pathname: string): string | null {
  const view = readingViewFor(pathname);
  if (view?.surface !== "learn") return null;
  const segments = view.path.split("/").slice(1);
  return segments.length === 4 && segments[1] === "lesson" ? view.path : null;
}

export function viewDedupeKey(userId: string, surface: Surface, now: Date): string {
  return `view:${surface}:${userId}:${istDayKey(now)}`;
}

export function surfaceViewedEvent(
  userId: string,
  surface: Surface,
  now: Date,
  refId?: string
): ActivityEvent {
  const event: ActivityEvent = {
    kind: "surface_viewed",
    metadata: { surface },
    dedupeKey: viewDedupeKey(userId, surface, now),
  };
  if (refId) {
    event.refId = refId;
    event.refKind = surface;
  }
  return event;
}

/**
 * A signed-in student took a book's free sample (2026-10-20): the step between
 * opening a book and buying it. Written by the sample route, which knows who
 * is asking; one row per book per student per IST day.
 */
export function ebookSampleEvent(userId: string, slug: string, now: Date): ActivityEvent {
  const path = `/store/${slug}`;
  return {
    kind: "surface_viewed",
    metadata: { surface: "ebook_sample", path },
    dedupeKey: `view:ebook_sample:${path}:${userId}:${istDayKey(now)}`,
  };
}

/**
 * A student opened /welcome (2026-12-22): "confirm" = the one-tap "Preparing
 * for NDA?" screen, "cold" = the class-then-exam question. Once a day, like
 * every view. Whether they finished is student_profiles.onboarded_at.
 */
export function welcomeViewedEvent(userId: string, view: "confirm" | "cold", now: Date): ActivityEvent {
  return {
    kind: "surface_viewed",
    metadata: { surface: "welcome", view },
    dedupeKey: viewDedupeKey(userId, "welcome", now),
  };
}
