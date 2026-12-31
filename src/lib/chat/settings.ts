/**
 * V's settings (migration 0158), edited at /dashboard/chat: whether typed
 * questions get an AI answer, how many messages one person may send an hour,
 * and how many AI answers the whole site may give a day. Past the daily cap,
 * or with the AI off, V gives the owner's fixed reply (lib/chat/typed.ts).
 *
 * Pure. Spec: tests/chat-settings.test.ts.
 */
import type { StudentBriefMode } from "./studentBrief";
import type { ComeBackMode } from "./comeBack";

export type ChatSettings = {
  aiEnabled: boolean;
  /** "Ask V about this question": V explains a question from its stored solution (migration 0168). */
  explainEnabled: boolean;
  /** V plans the week (chat_settings.plan_enabled, 0170). */
  planEnabled: boolean;
  /** V's "How's my progress" button and card (chat_settings.progress_enabled, 0191). No AI call, so not behind aiEnabled. */
  progressEnabled: boolean;
  /**
   * One free follow-up per explanation per day (chat_settings.followup_free, 0250): the try card after
   * "One more like this" uses none of the day's free answers. Off: it counts like any answer.
   */
  followUpFree: boolean;
  /**
   * "Try it first" (chat_settings.try_first, 0353, 2026-12-15): an Ask V tap on a question not yet answered
   * gets Give me a hint / Let me try first / Just explain before the explanation (lib/chat/tryFirst.ts).
   */
  tryFirst: boolean;
  /**
   * "How did you get it?" (chat_settings.ask_first, 0354, 2026-12-15): an Ask V tap on a question answered
   * wrong asks for the working first, with I guessed / Just explain (lib/chat/askFirst.ts).
   */
  askFirst: boolean;
  /**
   * V remembers the slip (chat_settings.remember_slip, 0355, 2026-12-15): the step a student's working went
   * wrong at is kept for that topic and said back on a later wrong pick there (lib/chat/rememberSlip.ts).
   */
  rememberSlip: boolean;
  /**
   * Photo questions (chat_settings.photo_enabled, 0364, 2026-12-21): a signed-in student sends a photo of a
   * question, V looks for it in the bank and, with no match, explains the concept (lib/chat/photo.ts).
   * Needs the AI and explanations on.
   */
  photoEnabled: boolean;
  /**
   * "What V noticed about you" (chat_settings.noticed_card, 0367, 2026-12-22): the card on Home that shows a
   * student their kept slips and the chapters where they fixed past mistakes, with the proof (lib/me/noticed.ts).
   * No AI call. Off = no card and no read.
   */
  noticedCard: boolean;
  /**
   * "How did you get it?" on the card (chat_settings.ask_how_card, 0371, 2026-12-23): a wrong pick on a bank
   * card shows that line under the answer, and Tell V how opens V's ask-first flow (lib/questions/teachingMoment).
   * Needs the AI, explanations and ask-first on.
   */
  askHowCard: boolean;
  /**
   * Check as it goes (chat_settings.check_as_it_goes, 0373, 2026-12-23): in a signed-in student's step-by-step
   * explanation or hint, V writes one short check question and the window holds the next steps until the
   * student picks (lib/chat/checkLine.ts). A wrong pick goes on the Review list. Needs the AI and explanations on.
   */
  checkAsItGoes: boolean;
  /**
   * Step by step on the question card (chat_settings.step_by_step, 0374, 2026-12-23): where a question has stored
   * steps (lib/steps), its solution opens on them, each check holding the next step. Signed out too. No AI call.
   */
  stepByStep: boolean;
  /**
   * The five later feature previews (chat_settings.feature_previews, 0383, 2026-12-26): Hint, Step by step,
   * Fix your mistakes, Photo question and Learn each show a short moving preview the first time a signed-in
   * student meets them (lib/featurePreview). No AI call. The box's preview rides askHowCard instead.
   */
  featurePreviews: boolean;
  /**
   * V knows the student (chat_settings.student_brief, 0381, 2026-12-26): a signed-in student's brief
   * (lib/chat/studentBrief.ts) goes to V with every message. off · split (half of accounts, experiment
   * v-student-brief) · on. No extra AI call; a few hundred tokens a message.
   */
  studentBrief: StudentBriefMode;
  /**
   * V comes back (chat_settings.come_back, 0385, 2026-12-26): a signed-in student who asked V about a question
   * on an earlier day gets one offer a day to try one like it, as a bubble above V's button and in V's window
   * (lib/chat/comeBack.ts). off · split (half of accounts, experiment v-comes-back) · on. No AI call.
   */
  comeBack: ComeBackMode;
  /**
   * "Can I check your basics?" (chat_settings.basics_check, 0398, 2026-12-30): after "How did you get it?" V offers
   * three quick questions on the ideas behind the question, and Home lists the missed ones under Back to basics
   * (lib/basics/check.ts, back.ts). Needs the AI, explanations, ask-first and Step by step on. No extra AI call.
   */
  basicsCheck: boolean;
  /**
   * V knows what is on the screen (chat_settings.knows_screen, 0400, 2026-12-31): the question just answered is
   * offered when V opens and read into "why did I get it wrong?", and on a notes page V is told the topic it
   * shows (lib/chat/onScreen.ts). Needs the AI and explanations on. No extra AI call.
   */
  knowsScreen: boolean;
  /**
   * Study with V (chat_settings.study_lesson, 0401, 2026-12-31): a guided lesson on a weak chapter at /study, offered
   * on Home and in V (lib/study). Needs Step by step on. No AI call.
   */
  studyLesson: boolean;
  /** Messages one person may type per hour (signed in: per account; signed out: per connection). */
  perPersonPerHour: number;
  /**
   * Messages a Premium Pass holder may type per hour (0226, owner 2026-11-07):
   * the hourly limit lifted for Premium, kept as a guard. Never below perPersonPerHour.
   */
  premiumPerPersonPerHour: number;
  /** AI answers per IST day for the whole site. */
  aiAnswersPerDay: number;
};

/** Mirrors the table's defaults: nothing that calls the AI changes until the owner switches it on. */
export const DEFAULT_CHAT_SETTINGS: ChatSettings = { aiEnabled: false, explainEnabled: false, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: false, rememberSlip: false, photoEnabled: false, noticedCard: false, askHowCard: false, checkAsItGoes: false, stepByStep: false, featurePreviews: false, studentBrief: "off", comeBack: "off", basicsCheck: false, knowsScreen: false, studyLesson: false, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 };

export const PER_HOUR_RANGE = { min: 1, max: 200 } as const;
export const PREMIUM_PER_HOUR_RANGE = { min: 1, max: 500 } as const;
export const PER_DAY_RANGE = { min: 0, max: 5000 } as const;

function wholeIn(v: unknown, range: { min: number; max: number }): v is number {
  return typeof v === "number" && Number.isInteger(v) && v >= range.min && v <= range.max;
}

export function parseChatSettingsInput(
  body: unknown
): { ok: true; settings: ChatSettings } | { ok: false; message: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  if (typeof b.aiEnabled !== "boolean") return { ok: false, message: "Missing the AI switch" };
  if (typeof b.explainEnabled !== "boolean") return { ok: false, message: "Missing the explanations switch" };
  if (typeof b.planEnabled !== "boolean") return { ok: false, message: "Missing the week-plan switch" };
  if (typeof b.progressEnabled !== "boolean") return { ok: false, message: "Missing the progress-card switch" };
  if (typeof b.followUpFree !== "boolean") return { ok: false, message: "Missing the free follow-up switch" };
  if (typeof b.tryFirst !== "boolean") return { ok: false, message: "Missing the try-first switch" };
  if (typeof b.askFirst !== "boolean") return { ok: false, message: "Missing the ask-first switch" };
  if (typeof b.rememberSlip !== "boolean") return { ok: false, message: "Missing the remember-slip switch" };
  if (typeof b.photoEnabled !== "boolean") return { ok: false, message: "Missing the photo questions switch" };
  if (typeof b.noticedCard !== "boolean") return { ok: false, message: "Missing the noticed-card switch" };
  if (typeof b.askHowCard !== "boolean") return { ok: false, message: "Missing the ask-how card switch" };
  if (typeof b.checkAsItGoes !== "boolean") return { ok: false, message: "Missing the check-as-it-goes switch" };
  if (typeof b.stepByStep !== "boolean") return { ok: false, message: "Missing the step-by-step switch" };
  if (typeof b.featurePreviews !== "boolean") return { ok: false, message: "Missing the feature previews switch" };
  if (b.studentBrief !== "off" && b.studentBrief !== "split" && b.studentBrief !== "on") {
    return { ok: false, message: "The student brief must be off, split or on" };
  }
  if (b.comeBack !== "off" && b.comeBack !== "split" && b.comeBack !== "on") {
    return { ok: false, message: "V comes back must be off, split or on" };
  }
  if (typeof b.basicsCheck !== "boolean") return { ok: false, message: "Missing the check-basics switch" };
  if (typeof b.knowsScreen !== "boolean") return { ok: false, message: "Missing the knows-the-screen switch" };
  if (typeof b.studyLesson !== "boolean") return { ok: false, message: "Missing the Study with V switch" };
  if (!wholeIn(b.perPersonPerHour, PER_HOUR_RANGE)) {
    return { ok: false, message: `Messages per hour must be a whole number from ${PER_HOUR_RANGE.min} to ${PER_HOUR_RANGE.max}` };
  }
  if (!wholeIn(b.premiumPerPersonPerHour, PREMIUM_PER_HOUR_RANGE)) {
    return {
      ok: false,
      message: `Premium messages per hour must be a whole number from ${PREMIUM_PER_HOUR_RANGE.min} to ${PREMIUM_PER_HOUR_RANGE.max}`,
    };
  }
  if (b.premiumPerPersonPerHour < b.perPersonPerHour) {
    return { ok: false, message: "Premium messages per hour can't be below the free limit" };
  }
  if (!wholeIn(b.aiAnswersPerDay, PER_DAY_RANGE)) {
    return { ok: false, message: `AI answers per day must be a whole number from ${PER_DAY_RANGE.min} to ${PER_DAY_RANGE.max}` };
  }
  return {
    ok: true,
    settings: {
      aiEnabled: b.aiEnabled,
      explainEnabled: b.explainEnabled,
      planEnabled: b.planEnabled,
      progressEnabled: b.progressEnabled,
      followUpFree: b.followUpFree,
      tryFirst: b.tryFirst,
      askFirst: b.askFirst,
      rememberSlip: b.rememberSlip,
      photoEnabled: b.photoEnabled,
      noticedCard: b.noticedCard,
      askHowCard: b.askHowCard,
      checkAsItGoes: b.checkAsItGoes,
      stepByStep: b.stepByStep,
      featurePreviews: b.featurePreviews,
      studentBrief: b.studentBrief,
      comeBack: b.comeBack,
      basicsCheck: b.basicsCheck,
      knowsScreen: b.knowsScreen,
      studyLesson: b.studyLesson,
      perPersonPerHour: b.perPersonPerHour,
      premiumPerPersonPerHour: b.premiumPerPersonPerHour,
      aiAnswersPerDay: b.aiAnswersPerDay,
    },
  };
}

/** The rate-limit bucket for one person. A class on one Wi-Fi is many people once signed in. */
export function personBucket(who: { userId: string | null; ip: string }): string {
  return who.userId ? `chat-typed:user:${who.userId}` : `chat-typed:anon:${who.ip}`;
}

const IST_OFFSET_MS = 330 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Midnight in India for the day containing `now`. */
export function istDayStart(now: Date): Date {
  const istMs = now.getTime() + IST_OFFSET_MS;
  return new Date(Math.floor(istMs / DAY_MS) * DAY_MS - IST_OFFSET_MS);
}
