/**
 * The answer-key email: a one-off send of a sitting's answer key (a PDF) to the
 * students preparing for that exam. First used 2026-11-28 for the Homi Bhabha
 * 2026-27 Std IX paper, on the day of the exam. Runner:
 * scripts/email/send-answer-key.ts. Pure.
 *
 * One email per student per paper EVER: the dedupe key carries the paper and the
 * user, and email_sends.dedupe_key is UNIQUE, so a re-run (for instance after
 * MSTA's own key arrives) cannot mail anyone the same paper twice.
 */
import type { StudentLite } from "./recommend";

/** email_sends.kind (migration 0297 adds it to the CHECK). */
export const ANSWER_KEY_KIND = "answer_key";

export const answerKeyDedupeKey = (paper: string, userId: string) => `answer_key:${paper}:${userId}`;

export type AnswerKeyPick = { userId: string; email: string; name: string; dedupeKey: string };
export type AnswerKeySkip = { userId: string; reason: "opted out" | "no email" | "already sent" };

/**
 * `audience`: the user ids the caller chose (for Homi Bhabha: chose the exam, or
 * sat one of its mocks). Students outside it are not mentioned at all; inside it,
 * every one is either picked or skipped with a reason.
 */
export function selectAnswerKeyRecipients(input: {
  students: StudentLite[];
  audience: Set<string>;
  sentKeys: Set<string>;
  paper: string;
}): { picks: AnswerKeyPick[]; skipped: AnswerKeySkip[] } {
  const picks: AnswerKeyPick[] = [];
  const skipped: AnswerKeySkip[] = [];
  for (const s of input.students) {
    if (!input.audience.has(s.userId)) continue;
    const dedupeKey = answerKeyDedupeKey(input.paper, s.userId);
    if (s.emailOptOut) skipped.push({ userId: s.userId, reason: "opted out" });
    else if (!s.email) skipped.push({ userId: s.userId, reason: "no email" });
    else if (input.sentKeys.has(dedupeKey)) skipped.push({ userId: s.userId, reason: "already sent" });
    else picks.push({ userId: s.userId, email: s.email, name: s.name, dedupeKey });
  }
  return { picks, skipped };
}
