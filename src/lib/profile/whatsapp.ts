/**
 * Pure WhatsApp opt-in helpers. Capture-only: nothing is SENT on WhatsApp yet
 * (the sending side is a later piece of work). No I/O; unit-tested in
 * tests/profile-whatsapp.test.ts.
 *
 * 2026-12-08 (owner): ask every student once, not only after a mock. The ask
 * follows a saved number in the mobile box, sits on the mock result page as
 * before, and appears once on /me (one tap with a mobile on file, the number
 * and the yes together without one). Where each answer was given is recorded
 * (whatsapp_source, migration 0338).
 */

/** The row shape the prompt gate cares about. */
export type WhatsappState = { whatsappPromptedAt: string | null } | null | undefined;

/**
 * Should we show the WhatsApp ask? True until the student has decided either
 * way (opted in OR declined): both stamp `whatsapp_prompted_at`, so we ask
 * exactly once, mirroring the onboarding + mobile gates.
 */
export function needsWhatsappPrompt(state: WhatsappState): boolean {
  return !state?.whatsappPromptedAt;
}

/** Every place the ask is made: the DB CHECK on whatsapp_source (0338) lists the same. */
export const WHATSAPP_SOURCES = ["mock_result", "mobile_sheet", "me", "account"] as const;
export type WhatsappSource = (typeof WHATSAPP_SOURCES)[number];

export function isWhatsappSource(value: unknown): value is WhatsappSource {
  return typeof value === "string" && (WHATSAPP_SOURCES as readonly string[]).includes(value);
}

/** What /me asks: nothing once decided, one tap with a mobile on file, else the number too. */
export type MeWhatsappAsk = "none" | "one_tap" | "with_number";

export function meWhatsappAsk(state: { hasMobile: boolean; whatsappPromptedAt: string | null }): MeWhatsappAsk {
  if (state.whatsappPromptedAt) return "none";
  return state.hasMobile ? "one_tap" : "with_number";
}

/**
 * The one ask row on /me. WhatsApp comes first (80% said yes when asked, while
 * push got 4 taps in 14 days); the push reminder waits until WhatsApp is
 * decided, so Home never carries two asks. `pushDue` is homeReminderAsk's answer.
 */
export function homeRowAsk(whatsapp: MeWhatsappAsk, pushDue: boolean): "whatsapp" | "push" | null {
  if (whatsapp !== "none") return "whatsapp";
  return pushDue ? "push" : null;
}

/** The student_profiles columns a WhatsApp decision writes: the answer, when, and where. */
export function whatsappDecisionFields(
  optIn: boolean,
  source: WhatsappSource,
  now: Date = new Date()
): { whatsapp_opt_in: boolean; whatsapp_prompted_at: string; whatsapp_source: WhatsappSource } {
  return { whatsapp_opt_in: optIn, whatsapp_prompted_at: now.toISOString(), whatsapp_source: source };
}

/**
 * V's sentence about it (lib/chat/facts NAV_FACTS): V is told about everything
 * a student can see. While nothing is sent, V must not say reminders arrive.
 */
export const WHATSAPP_V_FACT =
  "WhatsApp reminders: a signed-in student can say yes to reminders on WhatsApp (once on /me, after saving a mobile number, after a mock) and turn it on or off any time in Account (/account). Nothing is sent on WhatsApp yet: if asked, say the reminders are coming and their yes is saved.";

/**
 * The words of the ask, shared by every place it appears. Nothing is sent
 * yet, so they promise only what the sender will do: the old card promised a
 * "weekly weak-area report" that never came.
 */
export const WHATSAPP_ASK = {
  title: "Get reminders on WhatsApp",
  body: "When your mistakes are waiting to fix, and as your exam gets close. At most one a day. Turn it off any time in Account.",
  consent: "By tapping Yes, you agree to be contacted by PYQ Vault on WhatsApp, as set out in our privacy policy.",
  yes: "Yes, send on WhatsApp",
  no: "No thanks",
  saved: "Done. We'll send your reminders on WhatsApp.",
} as const;
