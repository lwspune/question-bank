"use client";

/**
 * Client sender for POST /api/activity/event. BEST EFFORT, like the practice
 * beacon: a lost ping must never surface to a student or break the
 * interaction it observes. `keepalive` lets a "checkout dismissed" survive the
 * navigation that usually follows it.
 *
 * The server dedupes views and impressions per day; this only avoids sending
 * the same one twice from one page instance.
 */
import type { Surface } from "./views";
import type { CardHintAction, CardHintFrom, DownloadBox, NotesDrillLink, PaywallGate, RepeatLineFrom, VIEW_BROWSERS } from "./clientEvents";
import type { DeclineReason } from "@/lib/billing/declineReasons";
import type { FailureKind } from "@/lib/billing/paymentFailure";
import type { ChapterFixFrom } from "@/lib/drill/from";
import type { StartNextFrom } from "@/lib/me/startNext";
import type { TeachChapterFrom } from "@/lib/chat/teachChapter";
import type { VisitReport } from "@/lib/learn/visit";
import type { FeatureId } from "@/lib/featurePreview/catalog";

const ENDPOINT = "/api/activity/event";
const sent = new Set<string>();

export type ClientEvent =
  | {
      kind: "surface_viewed";
      surface: Surface;
      browser?: (typeof VIEW_BROWSERS)[number];
      /** "subjectRoute/chapterSlug", handout surfaces only. */
      chapter?: string;
      /** The page address, reading surfaces only (lib/activity/views readingViewFor). */
      path?: string;
    }
  | {
      /** The chapter pages' Fix line seen (lib/drill/chapterFix). */
      kind: "surface_viewed";
      surface: "chapter_fix";
      chapterId: string;
      from: ChapterFixFrom;
    }
  | {
      /** Start next seen on its page (lib/me/startNext). */
      kind: "surface_viewed";
      surface: "start_next";
      from: StartNextFrom;
    }
  | {
      /** Home's Study time card seen, or This week opened (lib/studyTime/report). */
      kind: "surface_viewed";
      surface: "study_time";
      action: "seen" | "week";
    }
  | {
      /** The Study time card's suggestion shown or tapped, with its chapter. */
      kind: "surface_viewed";
      surface: "study_time";
      action: "next_shown" | "next_tap";
      chapterId: string;
    }
  | {
      /** The Visuals gallery (2026-11-23): a subject's page, or a visual opened, practised or read in
       *  notes (the panel, 2026-11-25), or the panel's full notes page followed (full_notes). */
      kind: "surface_viewed";
      surface: "visuals";
      action: "page" | "open" | "practise" | "notes" | "full_notes";
      subject: string;
      slug?: string;
    }
  | {
      /** The card's Hint button (2026-12-23, migration 0370): opened, then what came next. */
      kind: "surface_viewed";
      surface: "card_hint";
      action: CardHintAction;
      from: CardHintFrom;
      questionId: string;
    }
  | {
      /** "Try it first" before an Ask V explanation (lib/chat/tryFirst, 2026-12-15). */
      kind: "surface_viewed";
      surface: "v_try_first";
      action: "shown" | "hint" | "try" | "explain" | "hint_try" | "hint_explain";
      questionId: string;
    }
  | {
      /** "How did you get it?" after a wrong pick (lib/chat/askFirst, 2026-12-15). */
      kind: "surface_viewed";
      surface: "v_ask_first";
      action: "shown" | "typed" | "guessed" | "explain";
      questionId: string;
    }
  | {
      /** V's basics check (lib/basics/check, 2026-12-30). */
      kind: "surface_viewed";
      surface: "v_basics";
      action: "shown" | "yes" | "no" | "stop" | "done" | "learn";
      questionId: string;
    }
  | {
      /** V knows what is on the screen (lib/chat/onScreen, 2026-12-31). */
      kind: "surface_viewed";
      surface: "v_screen";
      action: "shown" | "tap" | "typed" | "ask" | "yes" | "different" | "other" | "not_this" | "picked" | "none";
      questionId: string;
    }
  | {
      /** V remembers the slip: the reminder after a wrong pick (lib/chat/rememberSlip, 2026-12-15). */
      kind: "surface_viewed";
      surface: "v_slip";
      action: "shown" | "same" | "other" | "explain" | "forget";
      questionId: string;
    }
  | {
      /** "What V noticed about you" on Home: the card seen (lib/me/noticed, 2026-12-22). */
      kind: "surface_viewed";
      surface: "v_noticed";
      action: "shown";
    }
  | {
      /** A tap on one of its lines: ref is the question (slip, fixed) or chapter (better). */
      kind: "surface_viewed";
      surface: "v_noticed";
      action: "why" | "try" | "forget" | "undo";
      line: "slip" | "fixed" | "better";
      ref?: string;
    }
  | {
      /** A "Teach me" button seen or tapped (lib/chat/teachChapter, 2026-11-21). */
      kind: "surface_viewed";
      surface: "teach_chapter";
      action: "shown" | "tap";
      from: TeachChapterFrom;
      chapterId?: string;
      /** A Learn lesson map's course (2026-11-27). */
      course?: string;
    }
  | {
      /** The PYQs tab tapped (lib/pyqs/tabSplit, experiment pyqs-tab); the server adds the half. */
      kind: "surface_viewed";
      surface: "pyqs_tab";
      to: "browse" | "exam" | "chapter" | "index";
    }
  | {
      /** The Download Pass offer after a no at a download box, seen or tapped (lib/billing/downloadPass). */
      kind: "surface_viewed";
      surface: "download_pass";
      action: "shown" | "tap";
      box: DownloadBox;
    }
  | {
      /** The stuck offer seen, or one of its buttons tapped (lib/questions/stuckOffer). */
      kind: "surface_viewed";
      surface: "stuck_offer";
      questionId: string;
      action: "shown" | "teach" | "easier" | "keep" | "returned" | "try_after" | "teach_close" | "full_notes" | "learn_open" | "learn_close" | "easier_close";
    }
  | {
      /** A notes drill link's panel opened, paged, closed or left for /browse (lib/notes/drillPanel). */
      kind: "surface_viewed";
      surface: "notes_drill";
      action: "open" | "more" | "close" | "full_page";
      link: NotesDrillLink;
      subtopic: string;
    }
  | {
      /** V's check-in (lib/chat/checkIn): asked, each tap, a chapter picked, Another chapter, a button followed. */
      kind: "surface_viewed";
      surface: "v_checkin";
      action: "shown" | "well" | "stuck" | "short" | "chapter" | "other" | "go";
    }
  | {
      /** V's gift (lib/chat/gift): its badge seen, the box shown and opened, the gift's button tapped. */
      kind: "surface_viewed";
      surface: "v_gift";
      gift: "trial" | "points";
      action: "badge" | "shown" | "open" | "activate" | "pricing";
    }
  | {
      /** A teaching moment under a bank answer seen (lib/questions/teachingMoment). */
      kind: "surface_viewed";
      surface: "teaching_moment";
      moment: "same_mistake";
      questionId: string;
      action: "shown";
    }
  | {
      /** "How did you get it?" box on the card (2026-12-26, lib/questions/askBox): each step. */
      kind: "surface_viewed";
      surface: "ask_box";
      questionId: string;
      action: "shown" | "sent" | "calc" | "guessed" | "unknown" | "solution" | "more" | "relink";
    }
  | {
      /** A feature preview popup (2026-12-26, lib/featurePreview): seen, Got it, or closed. */
      kind: "surface_viewed";
      surface: "feature_preview";
      feature: FeatureId;
      action: "shown" | "got_it" | "closed";
    }
  | {
      /** The Review traps panel seen, opened (Show more) or its playbook link tapped. */
      kind: "surface_viewed";
      surface: "review_traps";
      chapterId: string;
      action: "shown" | "expand" | "playbook";
    }
  | {
      /** The repeat line seen, or its See all tapped (lib/questions/repeatLine). */
      kind: "surface_viewed";
      surface: "repeat_line";
      questionId: string;
      action: "shown" | "see_all" | "close" | "full_page";
      from: RepeatLineFrom;
    }
  | {
      /** A Start next chapter's Start tapped. */
      kind: "surface_viewed";
      surface: "start_next_tap";
      chapterId: string;
      from: StartNextFrom;
    }
  | {
      kind: "paywall_event";
      step: "shown" | "checkout_dismissed" | "dismissed";
      gate: PaywallGate;
      planId?: string;
      box?: DownloadBox;
    }
  | {
      /** A payment that failed inside Razorpay's checkout (2026-11-26): its kind, never the reason or UPI ID. */
      kind: "paywall_event";
      step: "payment_failed";
      gate: PaywallGate;
      failKind: FailureKind;
      planId?: string;
      box?: DownloadBox;
    }
  | {
      kind: "paywall_event";
      step: "declined";
      gate: PaywallGate;
      reason: DeclineReason;
      afterCheckout: boolean;
      /** Answered in the toast after the offer closed. */
      onClose?: boolean;
      planId?: string;
      box?: DownloadBox;
    }
  | {
      /** A finished /play round (lib/play, migration 0267). */
      kind: "play_round";
      level: number;
      correct: number;
      wrong: number;
      points: number;
      cleared: boolean;
    }
  | { kind: "play_round"; game: "number_rain"; start: number; world: number; score: number; blasts: number; missed: number }
  | { kind: "play_round"; game: "word_groups"; puzzle: number; won: boolean; mistakes: number }
  | { kind: "play_round"; game: "launch"; level: number; hit: boolean; shots: number }
  | { kind: "play_round"; game: "element_hunt"; world: number; score: number; right: number; wrong: number }
  | { kind: "play_round"; game: "pin_it"; pack: string; score: number }
  | ({
      /** One visit to a Learn lesson (lib/learn/visit, migration 0288). */
      kind: "learn_visit";
      path: string;
      visit: string;
      place: "page" | "v";
    } & VisitReport);

export function sendActivity(event: ClientEvent): void {
  try {
    void fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
      keepalive: true,
    }).catch(() => {
      /* not worth surfacing */
    });
  } catch {
    /* hostile environment — drop silently */
  }
}

/** Send once per page instance (a re-render must not repeat an impression). */
export function sendActivityOnce(key: string, event: ClientEvent): void {
  if (sent.has(key)) return;
  sent.add(key);
  sendActivity(event);
}
