/**
 * What the BROWSER may write to user_activity, through POST /api/activity/event.
 *
 * A closed list. A client may say "I saw this surface" or "the paywall was
 * shown / I closed the checkout" — never a graded act (mock_submitted,
 * answer_correct, drill_completed) and never a server fact (email_clicked,
 * checkout_opened, verify_failed), because those carry meaning only the server
 * can vouch for. Impressions are deduped per student per gate per IST day at
 * parse time, so a page that re-renders cannot count twice.
 */
import { pyqsTabArm, type PyqsTabMode } from "@/lib/pyqs/tabSplit";
import { istDayKey } from "@/lib/email/dueNudge";
import { AFTER_CHECKOUT_ONLY, isDeclineReason, type DeclineReason } from "@/lib/billing/declineReasons";
import { isFailureKind } from "@/lib/billing/paymentFailure";
import { CHAPTER_FIX_FROM } from "@/lib/drill/from";
import { START_NEXT_FROM } from "@/lib/me/startNext";
import { TEACH_CHAPTER_FROM } from "@/lib/chat/teachChapter";
import { levelById } from "@/lib/play/levels";
import { PUZZLES } from "@/lib/play/data/wordGroups";
import { LAUNCH_LEVELS, MAX_REPORTED_SHOTS } from "@/lib/play/launch";
import { PLACE_PACKS } from "@/lib/play/data/places";
import { PLACES_PER_ROUND } from "@/lib/play/pin";
import { MAX_SLIDES, MAX_VISIT_SECONDS, MIN_VISIT_SECONDS, videoTenths } from "@/lib/learn/visit";
import { isFeatureId } from "@/lib/featurePreview/catalog";
import type { ActivityEvent } from "./events";
import { boardChapterPath, isReadingSurface, isSurface, learnLessonPath, readingViewFor, viewDedupeKey } from "./views";

/**
 * Which kind of browser recorded a view. Only the handout sends it: in-app
 * browsers (WhatsApp, Instagram…) cannot save its PDF, so how many readers
 * open it there is what decides whether that path is worth more work.
 */
export const VIEW_BROWSERS = ["standard", "inapp"] as const;
const BROWSER_SET: ReadonlySet<string> = new Set(VIEW_BROWSERS);

/**
 * The notes chapter a handout tap or open names, as "subjectRoute/chapterSlug"
 * (2026-10-16). A budget phone froze on the maths-heavy handouts and nothing
 * recorded which chapter failed: per chapter, taps minus opens now says.
 */
const CHAPTER_SURFACES: ReadonlySet<string> = new Set(["handout", "handout_request"]);
const CHAPTER_RE = /^[a-z0-9-]{1,60}\/[a-z0-9-]{1,100}$/;

/** The chapter line's page tags (lib/drill/from CHAPTER_FIX_FROM). */
const CHAPTER_FIX_FROM_SET: ReadonlySet<string> = new Set<string>(Object.values(CHAPTER_FIX_FROM));
/** Start next's pages (lib/me/startNext START_NEXT_FROM). */
const START_NEXT_FROM_SET: ReadonlySet<string> = new Set<string>(START_NEXT_FROM);
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** The stuck offer's steps (lib/questions/stuckOffer): seen, its three buttons, and after Teach
 *  me the idea (2026-11-11): back on the question (returned), then Try one tapped (try_after). */
/** The Download Pass offer's steps (lib/billing/downloadPass): seen, and its button tapped. */
const DOWNLOAD_PASS_ACTIONS: ReadonlySet<string> = new Set(["shown", "tap"]);
/** The Review traps panel's steps (src/app/review/ChapterTraps). */
export const REVIEW_TRAPS_ACTIONS: ReadonlySet<string> = new Set(["shown", "expand", "playbook"]);
/** The Visuals gallery's steps (src/app/visuals), and the shape of a subject route or visual slug.
 *  notes = the notes panel opened (2026-11-25; before, it left for the notes page); full_notes = left from the panel. */
export const GALLERY_ACTIONS: ReadonlySet<string> = new Set(["page", "open", "practise", "notes", "full_notes"]);
const GALLERY_SLUG_RE = /^[a-z0-9-]{1,80}$/;
/** V's basics check (lib/basics/check). */
const V_BASICS_ACTIONS: ReadonlySet<string> = new Set(["shown", "yes", "no", "stop", "done", "learn"]);
/** V knows what is on the screen (lib/chat/onScreen). */
const V_SCREEN_ACTIONS: ReadonlySet<string> = new Set(["shown", "tap", "typed", "ask", "yes", "different", "other", "not_this", "picked", "none"]);
/** The "Teach me" buttons' steps and places (lib/chat/teachChapter). */
const TEACH_CHAPTER_ACTIONS: ReadonlySet<string> = new Set(["shown", "tap"]);
const TEACH_CHAPTER_FROM_SET: ReadonlySet<string> = new Set<string>(TEACH_CHAPTER_FROM);
/** V's gift (2026-11-21, lib/chat/gift): which gift, and the step from the badge to the gift's button. */
export const V_GIFT_KINDS: ReadonlySet<string> = new Set(["trial", "points"]);
export const V_GIFT_ACTIONS: ReadonlySet<string> = new Set(["badge", "shown", "open", "activate", "pricing"]);
/** V's check-in (2026-11-21, lib/chat/checkIn): asked, each tap, a chapter picked, Another chapter, a button followed. */
/** "Try it first" before an Ask V explanation (2026-12-15, lib/chat/tryFirst.ts, experiment v-try-first). */
export const V_TRY_FIRST_ACTIONS: ReadonlySet<string> = new Set(["shown", "hint", "try", "explain", "hint_try", "hint_explain"]);
/** The card's Hint button (2026-12-23, migration 0370, experiment card-hint): opened, then right, wrong or the solution instead. */
export const CARD_HINT_ACTIONS = ["open", "right", "wrong", "solution"] as const;
export type CardHintAction = (typeof CARD_HINT_ACTIONS)[number];
/** Where the hint was opened: the bank card (/browse, chapter pages), notes practice or a question's own page (2026-12-24). */
export const CARD_HINT_FROM = ["card", "notes", "question_page"] as const;
export type CardHintFrom = (typeof CARD_HINT_FROM)[number];
const CARD_HINT_ACTION_SET: ReadonlySet<string> = new Set<string>(CARD_HINT_ACTIONS);
const CARD_HINT_FROM_SET: ReadonlySet<string> = new Set<string>(CARD_HINT_FROM);
/** "How did you get it?" after a wrong pick (2026-12-15, lib/chat/askFirst.ts, experiment v-ask-first). */
export const V_ASK_FIRST_ACTIONS: ReadonlySet<string> = new Set(["shown", "typed", "guessed", "explain"]);
/** V remembers the slip (2026-12-15, lib/chat/rememberSlip.ts, experiment v-remember-slip). */
export const V_SLIP_ACTIONS: ReadonlySet<string> = new Set(["shown", "same", "other", "explain", "forget"]);
/** "What V noticed about you" on Home (2026-12-22): taps on a line, and the line kinds (lib/me/noticed). */
export const V_NOTICED_ACTIONS: ReadonlySet<string> = new Set(["why", "try", "forget", "undo"]);
export const V_NOTICED_LINES: ReadonlySet<string> = new Set(["slip", "fixed", "better"]);
export const V_CHECKIN_ACTIONS: ReadonlySet<string> = new Set(["shown", "well", "stuck", "short", "chapter", "other", "go"]);
/** The stuck offer's steps. teach_close and full_notes (2026-11-15): Teach opens a panel on the page,
 *  closed (back on the question) or left for the full notes page. learn_open and learn_close
 *  (2026-11-22): Teach opens a Learn lesson full screen instead, where Learn teaches the topic.
 *  easier_close (2026-12-24): the question to try opens in a panel, and the student closed it. */
export const STUCK_OFFER_ACTIONS: ReadonlySet<string> = new Set([
  "shown",
  "teach",
  "easier",
  "keep",
  "returned",
  "try_after",
  "teach_close",
  "full_notes",
  "learn_open",
  "learn_close",
  "easier_close",
]);
/** The one line under a bank answer (2026-11-14, lib/questions/teachingMoment): moments with their own
 *  event here, and their steps. The stuck offer keeps its own surface (its experiment predates this). */
export const TEACHING_MOMENTS: ReadonlySet<string> = new Set(["same_mistake"]);
/** Each moment's steps. The ask_how line (2026-12-23) gave way to the card's own box on 2026-12-26 (ask_box below). */
const TEACHING_MOMENT_STEPS: Readonly<Record<string, ReadonlySet<string>>> = {
  same_mistake: new Set(["shown"]),
};
/** "How did you get it?" box on the card (2026-12-26, lib/questions/askBox): seen, each reason, Send to V,
 *  Show solution, Ask V more, and the link back to the box after the solution. */
export const ASK_BOX_ACTIONS: ReadonlySet<string> = new Set(["shown", "sent", "calc", "guessed", "unknown", "solution", "more", "relink"]);
/** A feature preview popup (2026-12-26, lib/featurePreview): seen, Got it, or closed. */
export const FEATURE_PREVIEW_ACTIONS: ReadonlySet<string> = new Set(["shown", "got_it", "closed"]);
/** The repeat line (2026-11-12, lib/questions/repeatLine): seen, or See all tapped; on which screen.
 *  close and full_page (2026-11-15): See all opens a panel on the page, closed or left for the full page. */
export const REPEAT_LINE_ACTIONS: ReadonlySet<string> = new Set(["shown", "see_all", "close", "full_page"]);
/** homework, board_top, notes_top (2026-11-16): the homework list's "See all N of this type", which opens the
 *  same panel. Not the repeat line, so the repeat-line readout counts only card, drill and mock_review. */
/** `room` (2026-11-30): under an answered circle question (lib/rooms/server). Not in the repeat-line experiment's count. */
export const REPEAT_LINE_FROM = ["card", "drill", "mock_review", "homework", "board_top", "notes_top", "room"] as const;
export type RepeatLineFrom = (typeof REPEAT_LINE_FROM)[number];
const REPEAT_LINE_FROM_SET: ReadonlySet<string> = new Set(REPEAT_LINE_FROM);
/** The notes drill panel (2026-11-15, lib/notes/drillPanel): opened, Show more, closed (back on
 *  the notes) or left for /browse; from a concept card or the topic's Drill all. */
export const NOTES_DRILL_ACTIONS: ReadonlySet<string> = new Set(["open", "more", "close", "full_page"]);
/** Where a PYQs tab tap went (lib/pyqs/tabSplit pyqsTabDestination). */
export const PYQS_TAB_DESTINATIONS: ReadonlySet<string> = new Set(["browse", "exam", "chapter", "index"]);
export const NOTES_DRILL_LINKS = ["concept", "topic"] as const;
export type NotesDrillLink = (typeof NOTES_DRILL_LINKS)[number];
const NOTES_DRILL_LINK_SET: ReadonlySet<string> = new Set(NOTES_DRILL_LINKS);
const NOTES_SLUG_RE = /^[a-z0-9][a-z0-9-]{0,99}$/;

/** Where a paywall met the student. Five are the 0134 limits (2026-10-05):
 *  chapter tests, the drill, daily answers, saves, the projected score.
 *  "store" is the ebook store, where only book orders are recorded. */
export const PAYWALL_GATES = [
  "mock_limit",
  "teacher",
  "pricing",
  "chapter_test",
  "drill",
  "reveals",
  "saves",
  "projection",
  "store",
  /** V's hourly limit (0226, 2026-11-07): a pass offered in the chat window (Practice on www since 2026-12-22, Premium before). */
  "v_hourly",
  /** A parent's payment page, /pay/<code> (0244, 2026-11-09). */
  "parent",
  /** "Your checkout didn't complete" on a later day (2026-11-12, lib/billing/leftCheckout). */
  "return",
] as const;
export type PaywallGate = (typeof PAYWALL_GATES)[number];

/** checkout_opened is a PASS order; a book order is book_checkout_opened
 *  (2026-10-28), so the pass funnel's counts never include a book. "declined"
 *  is the student's one-tap reason for not buying (2026-11-05,
 *  lib/billing/declineReasons). */
export const PAYWALL_STEPS = [
  "shown",
  "checkout_opened",
  "book_checkout_opened",
  "checkout_dismissed",
  "verify_failed",
  "declined",
  /** "Ask a parent to pay" (0244, 2026-11-09), all written by the server under
   *  the STUDENT's id: the link made, the parent's page opened, the parent's
   *  checkout started. A parent's payment is the entitlement's note. */
  "parent_link_created",
  "parent_link_opened",
  "parent_checkout_opened",
  /** "Not now" on an offer that stops for good once closed (the "return" bar, 2026-11-12). */
  "dismissed",
  /** A payment that failed inside Razorpay's checkout (2026-11-26), with its kind only
   *  (lib/billing/paymentFailure): before it, closing after a decline read as "dismissed". */
  "payment_failed",
] as const;
export type PaywallStep = (typeof PAYWALL_STEPS)[number];

/**
 * Which download box met the student (2026-10-14). The "teacher" gate is one
 * gate on several boxes, so without this the offer's pages could not be told
 * apart (the free paper's `set_key` was the only clue). "pyqs" = a PYQs
 * chapter page's Download (2026-12-04): the same box as /browse's, told apart
 * so the two can be read together or alone.
 */
export const DOWNLOAD_BOXES = ["browse", "pyqs", "cart", "mock", "board_paper", "homework", "top_pyqs", "formula", "revision"] as const;
export type DownloadBox = (typeof DOWNLOAD_BOXES)[number];
const BOX_SET: ReadonlySet<string> = new Set(DOWNLOAD_BOXES);

/** The box an order request names, or undefined for anything unknown. */
export function checkoutBox(v: unknown): DownloadBox | undefined {
  return typeof v === "string" && BOX_SET.has(v) ? (v as DownloadBox) : undefined;
}

/** Steps a client may report. The others are written by the billing routes. */
const CLIENT_STEPS: ReadonlySet<string> = new Set<PaywallStep>(["shown", "checkout_dismissed", "declined", "dismissed", "payment_failed"]);
const GATE_SET: ReadonlySet<string> = new Set(PAYWALL_GATES);
const MAX_PLAN_ID = 64;

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/**
 * Build a paywall_event. `shown` is an impression and is deduped per day when
 * the caller passes who/when; the other steps are real occurrences and repeat.
 */
/**
 * The gate a checkout started from, as the client names it in the order
 * request. The download box ("teacher", the gate's name since 2026-07) and,
 * since 2026-10-25, the reveal wall ("reveals") buy outside /pricing; anything
 * else is "pricing", the old assumption.
 */
export function checkoutGate(v: unknown): PaywallGate {
  return v === "teacher" || v === "reveals" || v === "v_hourly" || v === "return" ? v : "pricing";
}

export function paywallEvent(
  step: PaywallStep,
  gate: PaywallGate,
  planId?: string,
  dedupe?: { userId: string; now: Date },
  box?: DownloadBox
): ActivityEvent {
  const event: ActivityEvent = { kind: "paywall_event", metadata: box ? { step, gate, box } : { step, gate } };
  if (planId) {
    event.refId = planId;
    event.refKind = "plan";
  }
  if ((step === "shown" || step === "dismissed") && dedupe) {
    // One impression per box per day when the box is named, so a student who
    // met the gate on /browse first is still counted on a past paper. A Not
    // now is one a day too: the first one is what stops the offer.
    event.dedupeKey = `paywall:${step}:${gate}:${box ? `${box}:` : ""}${dedupe.userId}:${istDayKey(dedupe.now)}`;
  }
  return event;
}

/**
 * A student's reason for not buying (2026-11-05). One answer per student per
 * offer (gate, and box when named) per IST day: the first tap stands.
 */
export function paywallDeclinedEvent(
  gate: PaywallGate,
  reason: DeclineReason,
  afterCheckout: boolean,
  dedupe: { userId: string; now: Date },
  planId?: string,
  box?: DownloadBox,
  onClose = false
): ActivityEvent {
  const metadata: Record<string, unknown> = box
    ? { step: "declined", gate, box, reason, afterCheckout }
    : { step: "declined", gate, reason, afterCheckout };
  // Asked in the toast after the offer closed (2026-11-06); absent = in the box.
  if (onClose) metadata.onClose = true;
  const event: ActivityEvent = {
    kind: "paywall_event",
    metadata,
    dedupeKey: `paywall:declined:${gate}:${box ? `${box}:` : ""}${dedupe.userId}:${istDayKey(dedupe.now)}`,
  };
  if (planId) {
    event.refId = planId;
    event.refKind = "plan";
  }
  return event;
}

/** The order route's record of a book order created on Razorpay, for /dashboard/sales (0199). */
export function bookCheckoutEvent(ebookSlug: string): ActivityEvent {
  return {
    kind: "paywall_event",
    refId: ebookSlug,
    refKind: "ebook",
    metadata: { step: "book_checkout_opened", gate: "store" },
  };
}

export type ParseClientEventResult =
  | { ok: true; value: ActivityEvent }
  | { ok: false; error: string };

/** A PYQs tab tap, the one event the switch's position is stamped on. */
export function isPyqsTabTap(event: ActivityEvent): boolean {
  return event.kind === "surface_viewed" && event.metadata?.surface === "pyqs_tab";
}

/**
 * The switch's position on a tab tap (migration 0341, 2026-12-10), stamped by
 * the route, never taken from the browser. `arm` stays the half by account id,
 * which the readout recomputes; `mode` says whether that half still meant a
 * different tab (split) or everyone had one tab (new / old).
 */
export function withPyqsTabMode(event: ActivityEvent, mode: PyqsTabMode): ActivityEvent {
  if (!isPyqsTabTap(event)) return event;
  return { ...event, metadata: { ...event.metadata, mode } };
}

export function parseClientEvent(raw: unknown, userId: string, now: Date): ParseClientEventResult {
  if (!isPlainObject(raw)) return { ok: false, error: "Invalid event." };

  if (raw.kind === "surface_viewed") {
    if (!isSurface(raw.surface)) return { ok: false, error: "Unknown surface." };
    if (raw.browser !== undefined && (typeof raw.browser !== "string" || !BROWSER_SET.has(raw.browser))) {
      return { ok: false, error: "Unknown browser." };
    }
    const chapter = raw.chapter;
    if (chapter !== undefined) {
      if (!CHAPTER_SURFACES.has(raw.surface)) return { ok: false, error: "No chapter on this surface." };
      if (typeof chapter !== "string" || !CHAPTER_RE.test(chapter)) return { ok: false, error: "Invalid chapter." };
    }
    // A reading page carries its address, checked against the surface it claims (2026-10-19).
    let path: string | undefined;
    if (isReadingSurface(raw.surface)) {
      const view = typeof raw.path === "string" ? readingViewFor(raw.path) : null;
      if (!view || view.surface !== raw.surface) return { ok: false, error: "Invalid page address." };
      path = view.path;
    } else if (raw.surface === "learn_start") {
      // A lesson begun names its lesson (2026-10-28); no other page will do.
      const lesson = typeof raw.path === "string" ? learnLessonPath(raw.path) : null;
      if (!lesson) return { ok: false, error: "Invalid lesson address." };
      path = lesson;
    } else if (raw.surface === "board_revision") {
      // A revision sheet opened names its /board chapter (2026-11-03).
      const chapterPath = typeof raw.path === "string" ? boardChapterPath(raw.path) : null;
      if (!chapterPath) return { ok: false, error: "Invalid chapter address." };
      path = chapterPath;
    } else if (raw.surface === "exam_twin") {
      // An exam twin opened names its page: a /board chapter or a homework page (2026-11-06).
      const address = typeof raw.path === "string" ? raw.path : "";
      const view = readingViewFor(address);
      const twinPath = boardChapterPath(address) ?? (view?.surface === "homework" ? view.path : null);
      if (!twinPath) return { ok: false, error: "Invalid page address." };
      path = twinPath;
    } else if (raw.path !== undefined) {
      return { ok: false, error: "No page address on this surface." };
    }
    // The chapter line seen (2026-11-07) names its chapter and its page's
    // drill tag, and is counted once per chapter per day, the same grain as
    // the experiment's baseline (chapter-days). Nothing else carries either.
    if (raw.surface === "chapter_fix") {
      if (typeof raw.chapterId !== "string" || !UUID_RE.test(raw.chapterId)) {
        return { ok: false, error: "Invalid chapter id." };
      }
      if (typeof raw.from !== "string" || !CHAPTER_FIX_FROM_SET.has(raw.from)) {
        return { ok: false, error: "Unknown page." };
      }
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "chapter_fix", chapterId: raw.chapterId, from: raw.from },
          // V's line has its own key (2026-11-10), so it never uses up a chapter page's view that day.
          dedupeKey:
            raw.from === CHAPTER_FIX_FROM.v
              ? `view:chapter_fix:v:${raw.chapterId}:${userId}:${istDayKey(now)}`
              : `view:chapter_fix:${raw.chapterId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // Start next seen (once per page per day) and a chapter's Start tapped
    // (once per chapter per day), each naming its page (2026-11-09).
    if (raw.surface === "start_next" || raw.surface === "start_next_tap") {
      if (typeof raw.from !== "string" || !START_NEXT_FROM_SET.has(raw.from)) {
        return { ok: false, error: "Unknown page." };
      }
      if (raw.surface === "start_next") {
        if (raw.chapterId !== undefined) return { ok: false, error: "No chapter id on this surface." };
        return {
          ok: true,
          value: {
            kind: "surface_viewed",
            metadata: { surface: "start_next", from: raw.from },
            dedupeKey: `view:start_next:${raw.from}:${userId}:${istDayKey(now)}`,
          },
        };
      }
      if (typeof raw.chapterId !== "string" || !UUID_RE.test(raw.chapterId)) {
        return { ok: false, error: "Invalid chapter id." };
      }
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "start_next_tap", chapterId: raw.chapterId, from: raw.from },
          dedupeKey: `view:start_next_tap:${raw.chapterId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // Home's Study time card (2026-11-21): seen and This week opened once a
    // day; the suggestion shown and tapped once per chapter per day.
    if (raw.surface === "study_time") {
      const action = typeof raw.action === "string" ? raw.action : "";
      const withChapter = action === "next_shown" || action === "next_tap";
      if (!withChapter && action !== "seen" && action !== "week") return { ok: false, error: "Unknown step." };
      if (!withChapter) {
        if (raw.chapterId !== undefined) return { ok: false, error: "No chapter id on this step." };
        return {
          ok: true,
          value: {
            kind: "surface_viewed",
            metadata: { surface: "study_time", action },
            dedupeKey: `view:study_time:${action}:${userId}:${istDayKey(now)}`,
          },
        };
      }
      if (typeof raw.chapterId !== "string" || !UUID_RE.test(raw.chapterId)) return { ok: false, error: "Invalid chapter id." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "study_time", action, chapterId: raw.chapterId },
          dedupeKey: `view:study_time:${action}:${raw.chapterId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // V's check-in (2026-11-21): each step, once a day.
    if (raw.surface === "v_checkin") {
      if (typeof raw.action !== "string" || !V_CHECKIN_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "v_checkin", action: raw.action },
          dedupeKey: `view:v_checkin:${raw.action}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // V's gift (2026-11-21): each step, per gift and day.
    if (raw.surface === "v_gift") {
      if (typeof raw.gift !== "string" || !V_GIFT_KINDS.has(raw.gift)) return { ok: false, error: "Unknown gift." };
      if (typeof raw.action !== "string" || !V_GIFT_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "v_gift", gift: raw.gift, action: raw.action },
          dedupeKey: `view:v_gift:${raw.action}:${raw.gift}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // "Try it first" (2026-12-15): the offer seen, each button, and after a hint which way they went; per question and day.
    if (raw.surface === "v_try_first") {
      if (typeof raw.action !== "string" || !V_TRY_FIRST_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.questionId !== "string" || !UUID_RE.test(raw.questionId)) return { ok: false, error: "Invalid question id." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "v_try_first", action: raw.action, questionId: raw.questionId },
          dedupeKey: `view:v_try_first:${raw.action}:${raw.questionId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // The card's Hint button (2026-12-23): the hint opened, then what came next; per question and day.
    if (raw.surface === "card_hint") {
      if (typeof raw.action !== "string" || !CARD_HINT_ACTION_SET.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.from !== "string" || !CARD_HINT_FROM_SET.has(raw.from)) return { ok: false, error: "Unknown place." };
      if (typeof raw.questionId !== "string" || !UUID_RE.test(raw.questionId)) return { ok: false, error: "Invalid question id." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "card_hint", action: raw.action, from: raw.from, questionId: raw.questionId },
          dedupeKey: `view:card_hint:${raw.action}:${raw.questionId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // "How did you get it?" (2026-12-15): the question seen, the working typed, I guessed, Just explain; per question and day.
    if (raw.surface === "v_ask_first") {
      if (typeof raw.action !== "string" || !V_ASK_FIRST_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.questionId !== "string" || !UUID_RE.test(raw.questionId)) return { ok: false, error: "Invalid question id." };
      // From the card's "How did you get it?" line (2026-12-23 to 2026-12-26); a tab opened before then may still send it.
      if (raw.from !== undefined && raw.from !== "card_line") return { ok: false, error: "Unknown place." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "v_ask_first", action: raw.action, questionId: raw.questionId, ...(raw.from ? { from: raw.from } : {}) },
          dedupeKey: `view:v_ask_first:${raw.action}:${raw.questionId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // V's basics check (2026-12-30, lib/basics/check): the offer seen, answered, stopped, finished, Learn it now; per question and day.
    if (raw.surface === "v_basics") {
      if (typeof raw.action !== "string" || !V_BASICS_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.questionId !== "string" || !UUID_RE.test(raw.questionId)) return { ok: false, error: "Invalid question id." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "v_basics", action: raw.action, questionId: raw.questionId },
          dedupeKey: `view:v_basics:${raw.action}:${raw.questionId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // V knows what is on the screen (2026-12-31, lib/chat/onScreen): the offer, the check and each answer; per question and day.
    if (raw.surface === "v_screen") {
      if (typeof raw.action !== "string" || !V_SCREEN_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.questionId !== "string" || !UUID_RE.test(raw.questionId)) return { ok: false, error: "Invalid question id." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "v_screen", action: raw.action, questionId: raw.questionId },
          dedupeKey: `view:v_screen:${raw.action}:${raw.questionId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // V remembers the slip (2026-12-15): the reminder seen, Yes same, No something else, Just explain, Forget this.
    if (raw.surface === "v_slip") {
      if (typeof raw.action !== "string" || !V_SLIP_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.questionId !== "string" || !UUID_RE.test(raw.questionId)) return { ok: false, error: "Invalid question id." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "v_slip", action: raw.action, questionId: raw.questionId },
          dedupeKey: `view:v_slip:${raw.action}:${raw.questionId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // "What V noticed about you" (2026-12-22): the card seen once a day; a tap on a line per line kind, ref and day.
    // ref is the line's question (slip, fixed: required) or chapter (better: absent when the chapter has no id).
    if (raw.surface === "v_noticed") {
      if (raw.action === "shown") {
        return {
          ok: true,
          value: { kind: "surface_viewed", metadata: { surface: "v_noticed", action: "shown" }, dedupeKey: `view:v_noticed:shown:${userId}:${istDayKey(now)}` },
        };
      }
      if (typeof raw.action !== "string" || !V_NOTICED_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.line !== "string" || !V_NOTICED_LINES.has(raw.line)) return { ok: false, error: "Unknown line." };
      if (raw.ref !== undefined && (typeof raw.ref !== "string" || !UUID_RE.test(raw.ref))) return { ok: false, error: "Invalid id." };
      const ref = typeof raw.ref === "string" ? raw.ref : null;
      if (ref === null && raw.line !== "better") return { ok: false, error: "Invalid question id." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "v_noticed", action: raw.action, line: raw.line, ref },
          dedupeKey: `view:v_noticed:${raw.action}:${raw.line}:${ref ?? "-"}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // The "Teach me" buttons (2026-11-21): seen and tapped, per place (and chapter, where it has one) and day.
    if (raw.surface === "teach_chapter") {
      if (typeof raw.action !== "string" || !TEACH_CHAPTER_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.from !== "string" || !TEACH_CHAPTER_FROM_SET.has(raw.from)) return { ok: false, error: "Unknown page." };
      if (raw.chapterId !== undefined && (typeof raw.chapterId !== "string" || !UUID_RE.test(raw.chapterId))) {
        return { ok: false, error: "Invalid chapter id." };
      }
      // The Learn course of a lesson map (2026-11-27), so v-learn-first reads its first three Maths courses apart from the rest.
      if (raw.course !== undefined && (typeof raw.course !== "string" || !GALLERY_SLUG_RE.test(raw.course))) return { ok: false, error: "Invalid course." };
      const chapterId = typeof raw.chapterId === "string" ? raw.chapterId : null;
      const course = typeof raw.course === "string" ? raw.course : null;
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "teach_chapter", action: raw.action, from: raw.from, ...(chapterId ? { chapterId } : {}), ...(course ? { course } : {}) },
          dedupeKey: `view:teach_chapter:${raw.action}:${raw.from}:${chapterId ?? "-"}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // The Visuals gallery (2026-11-23): the page per subject; open, practise and notes per visual; per day.
    if (raw.surface === "visuals") {
      if (typeof raw.action !== "string" || !GALLERY_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.subject !== "string" || !GALLERY_SLUG_RE.test(raw.subject)) return { ok: false, error: "Invalid subject." };
      const page = raw.action === "page";
      if (!page && (typeof raw.slug !== "string" || !GALLERY_SLUG_RE.test(raw.slug))) return { ok: false, error: "Invalid visual." };
      const slug = page ? null : (raw.slug as string);
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "visuals", action: raw.action, subject: raw.subject, ...(slug ? { slug } : {}) },
          dedupeKey: `view:visuals:${raw.action}:${raw.subject}:${slug ?? "-"}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // The Review traps panel (2026-11-11): seen, Show more and the playbook link, per chapter and day.
    if (raw.surface === "review_traps") {
      if (typeof raw.chapterId !== "string" || !UUID_RE.test(raw.chapterId)) return { ok: false, error: "Invalid chapter id." };
      if (typeof raw.action !== "string" || !REVIEW_TRAPS_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "review_traps", chapterId: raw.chapterId, action: raw.action },
          dedupeKey: `view:review_traps:${raw.action}:${raw.chapterId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // The repeat line (2026-11-12, lib/questions/repeatLine): seen and See all, per question, screen and day.
    if (raw.surface === "repeat_line") {
      if (typeof raw.questionId !== "string" || !UUID_RE.test(raw.questionId)) return { ok: false, error: "Invalid question id." };
      if (typeof raw.action !== "string" || !REPEAT_LINE_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.from !== "string" || !REPEAT_LINE_FROM_SET.has(raw.from)) return { ok: false, error: "Unknown page." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "repeat_line", questionId: raw.questionId, action: raw.action, from: raw.from },
          dedupeKey: `view:repeat_line:${raw.action}:${raw.from}:${raw.questionId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // The PYQs tab tapped (2026-12-04, experiment pyqs-tab): where it went, per
    // destination and day. The half is worked out here from the id, never taken
    // from the browser, so the readout cannot be fed a wrong one.
    if (raw.surface === "pyqs_tab") {
      if (typeof raw.to !== "string" || !PYQS_TAB_DESTINATIONS.has(raw.to)) return { ok: false, error: "Unknown destination." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "pyqs_tab", to: raw.to, arm: pyqsTabArm(userId) },
          dedupeKey: `view:pyqs_tab:${raw.to}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // The notes drill panel (2026-11-15): each step, per link, notes topic and day.
    if (raw.surface === "notes_drill") {
      if (typeof raw.action !== "string" || !NOTES_DRILL_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      if (typeof raw.link !== "string" || !NOTES_DRILL_LINK_SET.has(raw.link)) return { ok: false, error: "Unknown link." };
      if (typeof raw.subtopic !== "string" || !NOTES_SLUG_RE.test(raw.subtopic)) return { ok: false, error: "Invalid topic." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "notes_drill", action: raw.action, link: raw.link, subtopic: raw.subtopic },
          dedupeKey: `view:notes_drill:${raw.action}:${raw.link}:${raw.subtopic}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // The stuck offer (2026-11-10, lib/questions/stuckOffer): seen and each button, per question and day.
    // A teaching moment (2026-11-14, lib/questions/teachingMoment): which one was seen, per question and day.
    if (raw.surface === "teaching_moment") {
      if (typeof raw.questionId !== "string" || !UUID_RE.test(raw.questionId)) return { ok: false, error: "Invalid question id." };
      if (typeof raw.moment !== "string" || !TEACHING_MOMENTS.has(raw.moment)) return { ok: false, error: "Unknown moment." };
      if (typeof raw.action !== "string" || !TEACHING_MOMENT_STEPS[raw.moment]?.has(raw.action)) return { ok: false, error: "Unknown step." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "teaching_moment", moment: raw.moment, questionId: raw.questionId, action: raw.action },
          dedupeKey: `view:teaching_moment:${raw.moment}:${raw.action}:${raw.questionId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // "How did you get it?" box on the card (2026-12-26, lib/questions/askBox): each step, per question and day.
    if (raw.surface === "ask_box") {
      if (typeof raw.questionId !== "string" || !UUID_RE.test(raw.questionId)) return { ok: false, error: "Invalid question id." };
      if (typeof raw.action !== "string" || !ASK_BOX_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "ask_box", questionId: raw.questionId, action: raw.action },
          dedupeKey: `view:ask_box:${raw.action}:${raw.questionId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    // A feature preview popup (2026-12-26, lib/featurePreview): each step once ever per feature and student.
    if (raw.surface === "feature_preview") {
      if (!isFeatureId(raw.feature)) return { ok: false, error: "Unknown feature." };
      if (typeof raw.action !== "string" || !FEATURE_PREVIEW_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "feature_preview", feature: raw.feature, action: raw.action },
          dedupeKey: `view:feature_preview:${raw.feature}:${raw.action}:${userId}`,
        },
      };
    }
    // The Download Pass offer after a no at a download box (2026-11-30): seen and tapped, per box and day.
    if (raw.surface === "download_pass") {
      if (typeof raw.action !== "string" || !DOWNLOAD_PASS_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      const box = checkoutBox(raw.box);
      if (!box) return { ok: false, error: "Unknown box." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "download_pass", action: raw.action, box },
          dedupeKey: `view:download_pass:${raw.action}:${box}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    if (raw.surface === "stuck_offer") {
      if (typeof raw.questionId !== "string" || !UUID_RE.test(raw.questionId)) return { ok: false, error: "Invalid question id." };
      if (typeof raw.action !== "string" || !STUCK_OFFER_ACTIONS.has(raw.action)) return { ok: false, error: "Unknown step." };
      return {
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "stuck_offer", questionId: raw.questionId, action: raw.action },
          dedupeKey: `view:stuck_offer:${raw.action}:${raw.questionId}:${userId}:${istDayKey(now)}`,
        },
      };
    }
    if (raw.questionId !== undefined || raw.action !== undefined) {
      return { ok: false, error: "No question id on this surface." };
    }
    if (raw.chapterId !== undefined || raw.from !== undefined) {
      return { ok: false, error: "No chapter id on this surface." };
    }
    const metadata: Record<string, string> = { surface: raw.surface };
    if (raw.browser) metadata.browser = raw.browser;
    if (chapter) metadata.chapter = chapter;
    if (path) metadata.path = path;
    const dedupeKey = chapter
      ? `view:${raw.surface}:${chapter}:${userId}:${istDayKey(now)}`
      : path
        ? `view:${raw.surface}:${path}:${userId}:${istDayKey(now)}`
        : viewDedupeKey(userId, raw.surface, now);
    return { ok: true, value: { kind: "surface_viewed", metadata, dedupeKey } };
  }

  if (raw.kind === "paywall_event") {
    if (typeof raw.step !== "string" || !CLIENT_STEPS.has(raw.step)) {
      return { ok: false, error: "Unknown paywall step." };
    }
    if (typeof raw.gate !== "string" || !GATE_SET.has(raw.gate)) {
      return { ok: false, error: "Unknown paywall gate." };
    }
    let planId: string | undefined;
    if (raw.planId !== undefined) {
      if (typeof raw.planId !== "string" || raw.planId.length === 0 || raw.planId.length > MAX_PLAN_ID) {
        return { ok: false, error: "Invalid planId." };
      }
      planId = raw.planId;
    }
    const box = checkoutBox(raw.box);
    if (raw.box !== undefined && !box) return { ok: false, error: "Unknown download box." };
    if (raw.step === "declined") {
      if (!isDeclineReason(raw.reason)) return { ok: false, error: "Unknown reason." };
      if (raw.afterCheckout !== undefined && typeof raw.afterCheckout !== "boolean") {
        return { ok: false, error: "Invalid afterCheckout." };
      }
      const afterCheckout = raw.afterCheckout === true;
      if (AFTER_CHECKOUT_ONLY.has(raw.reason) && !afterCheckout) {
        return { ok: false, error: "That reason needs a checkout first." };
      }
      if (raw.onClose !== undefined && typeof raw.onClose !== "boolean") {
        return { ok: false, error: "Invalid onClose." };
      }
      return {
        ok: true,
        value: paywallDeclinedEvent(
          raw.gate as PaywallGate,
          raw.reason,
          afterCheckout,
          { userId, now },
          planId,
          box,
          raw.onClose === true
        ),
      };
    }
    if (raw.reason !== undefined || raw.afterCheckout !== undefined || raw.onClose !== undefined) {
      return { ok: false, error: "A reason belongs to a declined offer only." };
    }
    if (raw.step === "payment_failed") {
      if (!isFailureKind(raw.failKind)) return { ok: false, error: "Unknown failure kind." };
      const event = paywallEvent("payment_failed", raw.gate as PaywallGate, planId, undefined, box);
      event.metadata = { ...event.metadata, failKind: raw.failKind };
      return { ok: true, value: event };
    }
    if (raw.failKind !== undefined) return { ok: false, error: "A failure kind belongs to a failed payment only." };
    return {
      ok: true,
      value: paywallEvent(raw.step as PaywallStep, raw.gate as PaywallGate, planId, { userId, now }, box),
    };
  }

  if (raw.kind === "play_round") return parsePlayRound(raw);

  if (raw.kind === "learn_visit") return parseLearnVisit(raw, userId);

  return { ok: false, error: "That kind cannot be written by a client." };
}

const LEARN_VISIT_KEYS = new Set(["kind", "path", "visit", "place", "slides", "start", "furthest", "left", "leftSeconds", "seconds", "questions", "videoLength", "videoPlayed"]);
const VISIT_ID_RE = /^[a-z0-9]{16,40}$/i;

/**
 * One visit to a Learn lesson (2026-11-25, lib/learn/visit, migration 0288):
 * how far through the slides, the slide left from and the time on it. Keyed
 * by visit, furthest slide and slide left from, so a second send from the same
 * place writes nothing and a visit writes at most a few rows; the readout
 * takes each visit's last row. A visit that played the lesson's video (0409)
 * adds its length and the seconds played, and the tenth reached to the key.
 */
function parseLearnVisit(raw: Record<string, unknown>, userId: string): ParseClientEventResult {
  if (Object.keys(raw).some((k) => !LEARN_VISIT_KEYS.has(k))) return { ok: false, error: "Unknown field on a lesson visit." };
  const path = typeof raw.path === "string" ? learnLessonPath(raw.path) : null;
  if (!path) return { ok: false, error: "Invalid lesson address." };
  if (typeof raw.visit !== "string" || !VISIT_ID_RE.test(raw.visit)) return { ok: false, error: "Invalid visit." };
  if (raw.place !== "page" && raw.place !== "v") return { ok: false, error: "Unknown place." };
  const int = (v: unknown, min: number, max: number): v is number =>
    typeof v === "number" && Number.isInteger(v) && v >= min && v <= max;
  const { slides, start, furthest, left, leftSeconds, seconds, questions } = raw;
  if (!int(slides, 1, MAX_SLIDES)) return { ok: false, error: "Invalid slide count." };
  if (!int(start, 1, slides) || !int(furthest, start, slides) || !int(left, 1, furthest)) {
    return { ok: false, error: "Invalid slide." };
  }
  if (!int(seconds, MIN_VISIT_SECONDS, MAX_VISIT_SECONDS) || !int(leftSeconds, 0, seconds)) {
    return { ok: false, error: "Invalid time." };
  }
  if (typeof questions !== "boolean") return { ok: false, error: "Invalid questions." };
  const { videoLength, videoPlayed } = raw;
  let video: { videoLength: number; videoPlayed: number } | null = null;
  if (videoLength !== undefined || videoPlayed !== undefined) {
    if (!int(videoLength, 1, 3600) || !int(videoPlayed, 0, videoLength)) return { ok: false, error: "Invalid video." };
    video = { videoLength, videoPlayed };
  }
  return {
    ok: true,
    value: {
      kind: "learn_visit",
      metadata: { path, visit: raw.visit, place: raw.place, slides, start, furthest, left, leftSeconds, seconds, questions, ...video },
      dedupeKey: `learn_visit:${userId}:${raw.visit}:${furthest}:${left}${video ? `:${videoTenths(video.videoLength, video.videoPlayed)}` : ""}`,
    },
  };
}

/** Ceilings a 60-second /play round cannot reach honestly (4 points a right answer x 10 x 200). */
const PLAY_MAX_ANSWERS = 200;
const PLAY_MAX_POINTS = 20_000;
const PLAY_KEYS = new Set(["kind", "level", "correct", "wrong", "points", "cleared"]);

/** A Word Builder round asks 10 words; first-try right + wrong cannot pass that. */
const WORD_ROUND_MAX = 10;
const WORD_KEYS = new Set(["kind", "game", "correct", "wrong", "mastered"]);

/**
 * The English games (2026-11-17) carry a `game` field; a maths round never
 * does, so rows from before and after the /play hub read the same.
 */
function parseWordGame(raw: Record<string, unknown>): ParseClientEventResult {
  const count = (v: unknown, max: number): v is number =>
    typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;
  if (raw.game === "word_builder") {
    if (Object.keys(raw).some((k) => !WORD_KEYS.has(k))) return { ok: false, error: "Unknown field on a play round." };
    const { correct, wrong, mastered } = raw;
    if (!count(correct, WORD_ROUND_MAX) || !count(wrong, WORD_ROUND_MAX) || correct + wrong > WORD_ROUND_MAX) {
      return { ok: false, error: "Invalid counts." };
    }
    if (!count(mastered, WORD_ROUND_MAX)) return { ok: false, error: "Invalid mastered." };
    return { ok: true, value: { kind: "play_round", metadata: { game: "word_builder", correct, wrong, mastered } } };
  }
  return parseArcadeGame(raw);
}

const isCount = (v: unknown, max: number): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;
const PLACE_PACK_IDS = new Set(PLACE_PACKS.map((p) => p.id));

/**
 * The arcade games (2026-11-18). Each field is checked against what a real
 * game can produce; anything else, or an extra field, is refused. Ceilings
 * are generous (a game has no clock limit) but finite.
 */
const ARCADE: Record<string, { keys: string[]; optional?: string[]; check: (r: Record<string, unknown>) => boolean }> = {
  number_rain: {
    // 2026-12-03: `start` = the world the round began in (the rain carries on
    // into the world it opens); 5 lives in world 1, hearts and a second chance
    // let a round miss more than 3 sums.
    keys: ["world", "score", "blasts", "missed"],
    optional: ["start"],
    check: (r) =>
      levelById(r.world) !== undefined &&
      (r.start === undefined || (levelById(r.start) !== undefined && (r.start as number) <= (r.world as number))) &&
      isCount(r.score, 100_000) &&
      isCount(r.blasts, 5000) &&
      isCount(r.missed, 99),
  },
  word_groups: {
    keys: ["puzzle", "won", "mistakes"],
    check: (r) => isCount(r.puzzle, PUZZLES.length) && (r.puzzle as number) >= 1 && typeof r.won === "boolean" && isCount(r.mistakes, 4),
  },
  launch: {
    keys: ["level", "hit", "shots"],
    check: (r) =>
      isCount(r.level, LAUNCH_LEVELS.length) && (r.level as number) >= 1 && typeof r.hit === "boolean" && isCount(r.shots, MAX_REPORTED_SHOTS) && (r.shots as number) >= 1,
  },
  element_hunt: {
    keys: ["world", "score", "right", "wrong"],
    check: (r) => [1, 2, 3].includes(r.world as number) && isCount(r.score, 20_000) && isCount(r.right, 500) && isCount(r.wrong, 200),
  },
  pin_it: {
    keys: ["pack", "score"],
    check: (r) => typeof r.pack === "string" && PLACE_PACK_IDS.has(r.pack) && isCount(r.score, PLACES_PER_ROUND * 1000),
  },
};

function parseArcadeGame(raw: Record<string, unknown>): ParseClientEventResult {
  const spec = typeof raw.game === "string" ? ARCADE[raw.game] : undefined;
  if (!spec) return { ok: false, error: "Unknown game." };
  const allowed = new Set(["kind", "game", ...spec.keys, ...(spec.optional ?? [])]);
  if (Object.keys(raw).some((k) => !allowed.has(k))) return { ok: false, error: "Unknown field on a play round." };
  if (!spec.check(raw)) return { ok: false, error: "Invalid play round." };
  const metadata: Record<string, unknown> = { game: raw.game };
  for (const k of spec.optional ?? []) if (raw[k] !== undefined) metadata[k] = raw[k];
  for (const k of spec.keys) metadata[k] = raw[k];
  return { ok: true, value: { kind: "play_round", metadata } };
}

function parsePlayRound(raw: Record<string, unknown>): ParseClientEventResult {
  if ("game" in raw) return parseWordGame(raw);
  if (Object.keys(raw).some((k) => !PLAY_KEYS.has(k))) return { ok: false, error: "Unknown field on a play round." };
  const level = levelById(raw.level);
  if (!level) return { ok: false, error: "Unknown level." };
  const count = (v: unknown, max: number): v is number =>
    typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;
  if (!count(raw.correct, PLAY_MAX_ANSWERS) || !count(raw.wrong, PLAY_MAX_ANSWERS)) {
    return { ok: false, error: "Invalid counts." };
  }
  if (!count(raw.points, PLAY_MAX_POINTS)) return { ok: false, error: "Invalid points." };
  if (typeof raw.cleared !== "boolean") return { ok: false, error: "Invalid cleared." };
  return {
    ok: true,
    value: {
      kind: "play_round",
      metadata: { level: level.id, correct: raw.correct, wrong: raw.wrong, points: raw.points, cleared: raw.cleared },
    },
  };
}
