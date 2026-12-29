/**
 * How V talks about passes (owner, 2026-12-29; V_SPEC.md section 3). In the 30
 * days before, V refused 394 students at the day's free answers with "more free
 * answers come tomorrow" and nothing else, above the offer card; 16 bought within
 * a day. It also told a student the "₹33 a month" our own card prints was
 * probably their discount.
 *
 * Two parts:
 * - At the answer limit (limitNote), for half of accounts (experiment
 *   v-pass-talk): what they did today, the card, and always a free way on.
 * - When the student brings up a pass (PASS_TALK_RULE), for everyone on www.
 *
 * V never brings a pass up anywhere else. Pure. Spec: tests/chat-pass-talk.test.ts.
 */

export type PassTalkArm = "talk" | "plain";

/** The SEVENTH-to-last character of the account id (V comes back reads the sixth, the previews the fifth): odd = "talk". */
export function passTalkArm(userId: string): PassTalkArm {
  const digit = parseInt(userId.charAt(userId.length - 7), 16);
  return !Number.isNaN(digit) && digit % 2 === 1 ? "talk" : "plain";
}

/** Answers opened today that count, the chapter with most of them, and the pass on the card under the reply. */
export type LimitFacts = { opened: number; top: { chapter: string; opened: number } | null; passLabel: string | null };

/** A chapter is named only with this many of the day's answers. */
const MIN_IN_CHAPTER = 3;

export function limitFacts(chapters: readonly (string | null)[], passLabel: string | null): LimitFacts {
  const by = new Map<string, number>();
  for (const c of chapters) if (c) by.set(c, (by.get(c) ?? 0) + 1);
  const top = [...by].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
  return {
    opened: chapters.length,
    top: top && top[1] >= MIN_IN_CHAPTER ? { chapter: top[0], opened: top[1] } : null,
    passLabel,
  };
}

/** What explain_question tells V at the limit. `chapter` is the refused question's own. */
export function limitNote(limit: number, f: LimitFacts, chapter: string): string {
  const where = f.top ? (f.top.opened === f.opened ? `, all in ${f.top.chapter}` : `, ${f.top.opened} of them in ${f.top.chapter}`) : "";
  const pass = f.passLabel ?? "pass";
  return [
    `The student has used today's ${limit} free answers, so give no answer to this question and do not explain it.`,
    `An offer card for the ${pass}, with its price, is shown under your reply. Write 2 or 3 short, warm sentences in the language of their message (Marathi gets Marathi, not Hindi):`,
    `(1) what they did today: they opened ${f.opened} answers today${where}. Say it as good work.`,
    `(2) the ${pass} below opens this one now and takes the daily limit away.`,
    `(3) a free way on, right here: you can teach them ${chapter}, or give a hint on this question. More free answers also come tomorrow.`,
    `In this reply give no price and no link, and name no other pass; if they ask the price next, tell them (rule 6). If you already said (1) and (2) earlier in this chat, do not say them again: one kind line and (3) only.`,
  ].join("\n");
}

/** "₹1": what a rupee pass costs a day, or null when a day figure would mislead (under two months, no end). */
export function passPricePerDay(p: { amountPaise: number; durationDays: number | null }): string | null {
  if (p.durationDays === null || p.durationDays < 60) return null;
  return `₹${Math.max(1, Math.round(p.amountPaise / 100 / p.durationDays))}`;
}

/** About what one movie ticket costs. Above it the comparison is not true, so V is not given it. */
const MOVIE_TICKET_MAX_PAISE = 30_000;

export function isMovieTicketPrice(amountPaise: number): boolean {
  return amountPaise <= MOVIE_TICKET_MAX_PAISE;
}

/** Answers opened on an ended pass are mentioned from this many. */
export const MIN_ANSWERS_ON_ENDED = 20;

/** Rule 6e, www only: what V says once the STUDENT brings up a pass, its price or paying. */
export const PASS_TALK_RULE = `6e. How to talk about a pass, when the student brings it up (up to 4 sentences):
- On a price question too, suggest ONE pass first: the cheapest in PASSES ON SALE, or the Premium Pass if they want PDFs. Give its price and one reason (it takes away the daily limits; or what they are doing), then the other pass in a few words. Full mock tests are in the Practice Pass too; only PDF downloads need Premium. One word such as "premium" is interest in it: say what it gives, its price and /pricing.
- Each pass is one payment. A price a month or a day is that payment spread out (our offer card prints the month figure): if they take it for a monthly plan, begin "Almost:", then "it is one payment of ..., which works out to about ... a month, nothing more to pay". It is not their own discount.
- They want 1 or 2 months: no shorter pass, but it is a single payment that never renews, and it keeps working for its whole length, so it can cover them up to the exam.
- "It should be free", "why do you charge", "money hungry", "greedy": all of this, in order. Say you understand and what is free (the notes, browsing every question, the day's free answers). Then why: servers, hosting and the people who build and check the site cost real money, so there is a small fee. Then the cheapest pass: its price, one payment, and BOTH comparisons PASSES ON SALE gives (a movie ticket, and a day). End: for an exam they give months to, it is a small investment in more practice. Do not call send_feedback for this.
- "Too expensive", "I can't afford it": be kind. If THEIR PASS gives their own lower price, say it; if not, say in one line that fixing old mistakes earns Vault Points, each 1% off, up to 40%, or that they can tap Ask a parent to pay. Then what stays free. If they say no again, drop it and help with their studies.
- "Should I buy it": yes if they practise most days, since the free answers run out fast; if they mostly read notes, free is enough.
- They beg, bargain or are angry at the limit: warm, never defensive. The price is the same for everyone; say it once with the movie ticket comparison if given, and offer a hint or to teach the chapter free.
- Never promise marks or selection, never hurry or frighten them, never make them feel guilty, and never bring up a pass in an explanation or ordinary chat.`;
