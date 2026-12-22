/**
 * "What V noticed about you" (owner 2026-12-22): the card on Home (/me) that
 * says, in plain lines, what V has kept about a student and what they have
 * fixed, each line with its proof behind Why?. Pure core, no I/O.
 *
 * WHY. A good tutor remembers you and says so. V already keeps the step a
 * student's working went wrong at (public.v_slips, 0355), but the student only
 * met it again on their next wrong pick in that topic. And the drill already
 * knows which past mistakes they have since answered right, but nothing said
 * "you are getting better here". This card shows both, from data we keep, with
 * no AI call (owner: no new AI spend).
 *
 * THE LINES (at most NOTICED_MAX_LINES):
 *   - "fixed": a kept slip they have since answered right in its topic, for
 *     NOTICED_FIXED_DAYS after that answer. First, because it is a win.
 *   - "slip": a kept slip, not fixed, under 30 days old (V's reminder uses the
 *     same 30 days and the same fix rule: public.v_my_slips copies v_live_slip's).
 *   - "better": NOTICED_MIN_FIXES+ past mistakes in one chapter answered right
 *     in the last NOTICED_BETTER_DAYS, by the drill's own fold (questionState),
 *     so the count can never disagree with what the drill retired.
 * "Fix first" is NOT here: Weak spots, right below the card, already says it.
 *
 * Spec: tests/me-noticed.test.ts.
 */
import { questionState, type DrillEvent } from "@/lib/drill/select";
import { goPracticeHref } from "@/lib/performance/links";

export const NOTICED_MAX_LINES = 3;
/** A Fixed line stays this many days after the right answer, then leaves. */
export const NOTICED_FIXED_DAYS = 7;
/** A slip is shown this long after V kept it: the same 30 days as V's reminder (0355). */
export const NOTICED_SLIP_DAYS = 30;
/** Getting better looks back this far... */
export const NOTICED_BETTER_DAYS = 14;
/** ...and needs this many fixed questions in one chapter: one is luck, two is a direction. */
export const NOTICED_MIN_FIXES = 2;
/** The proof under Why? lists at most this many fixes. */
export const NOTICED_PROOF_ITEMS = 5;

const DAY_MS = 24 * 60 * 60 * 1000;

/** One row of public.v_my_slips (0367), renamed. */
export type NoticedSlipRow = {
  subtopicId: string;
  subtopic: string;
  chapterId: string | null;
  chapter: string | null;
  subject: string | null;
  exam: string | null;
  questionId: string;
  /** The question's text; null when it is no longer PUBLIC. */
  questionText: string | null;
  slip: string;
  /** The student's own working V read; null on a slip kept before 0367 with no match. */
  working: string | null;
  savedAt: string;
  /** The first right answer in the topic since the slip was kept, else null. */
  fixedAt: string | null;
};

/** A past mistake answered right, with where it sits. */
export type NoticedFix = {
  questionId: string;
  at: string;
  chapterId: string | null;
  chapter: string;
  subtopic: string;
  subject?: string;
  exam?: string;
};

type SlipBase = {
  key: string;
  subtopic: string;
  chapter: string | null;
  subject: string | null;
  exam: string | null;
  questionId: string;
  questionText: string | null;
  slip: string;
  working: string | null;
  savedAt: string;
};

export type NoticedLine =
  | (SlipBase & { kind: "slip"; practiseHref: string | null })
  | (SlipBase & { kind: "fixed"; fixedAt: string })
  | {
      kind: "better";
      key: string;
      chapter: string;
      chapterId: string | null;
      subject: string | null;
      exam: string | null;
      count: number;
      /** The earliest fix in the window. */
      since: string;
      /** The proof: newest first, at most NOTICED_PROOF_ITEMS. */
      items: { subtopic: string; at: string }[];
    };

/**
 * The questions fixed within the window: missed at some point, answered right
 * since the last miss (the drill's `retired`), dated at the FIRST right answer
 * after that miss, which is the answer that fixed it.
 */
export function recentFixes(events: readonly DrillEvent[], now: Date, days: number = NOTICED_BETTER_DAYS): { questionId: string; at: string }[] {
  const byQuestion = new Map<string, DrillEvent[]>();
  for (const e of events) {
    const list = byQuestion.get(e.questionId);
    if (list) list.push(e);
    else byQuestion.set(e.questionId, [e]);
  }
  const from = now.getTime() - days * DAY_MS;
  const out: { questionId: string; at: string }[] = [];
  for (const [questionId, list] of byQuestion) {
    if (questionState(list, now) !== "retired") continue;
    const sorted = [...list].sort((a, b) => a.at.localeCompare(b.at));
    let fixAt: string | null = null;
    for (const e of sorted) {
      if (!e.correct) fixAt = null;
      else if (fixAt === null) fixAt = e.at;
    }
    if (fixAt && Date.parse(fixAt) >= from) out.push({ questionId, at: fixAt });
  }
  return out.sort((a, b) => b.at.localeCompare(a.at) || a.questionId.localeCompare(b.questionId));
}

function slipBase(r: NoticedSlipRow): SlipBase {
  return {
    key: `slip:${r.subtopicId}`,
    subtopic: r.subtopic,
    chapter: r.chapter,
    subject: r.subject,
    exam: r.exam,
    questionId: r.questionId,
    questionText: r.questionText,
    slip: r.slip,
    working: r.working,
    savedAt: r.savedAt,
  };
}

export function buildNoticed(input: {
  slips: readonly NoticedSlipRow[];
  fixes: readonly NoticedFix[];
  now: Date;
  /** The exam in focus by name (lib/me/focus), or null for every exam. */
  focusExam: string | null;
}): NoticedLine[] {
  const now = input.now.getTime();
  const inFocus = (exam: string | null | undefined) => input.focusExam === null || exam === input.focusExam;

  const fixed: NoticedLine[] = [];
  const live: NoticedLine[] = [];
  for (const r of input.slips) {
    if (!inFocus(r.exam)) continue;
    if (r.fixedAt) {
      if (now - Date.parse(r.fixedAt) <= NOTICED_FIXED_DAYS * DAY_MS) fixed.push({ ...slipBase(r), kind: "fixed", fixedAt: r.fixedAt });
      continue;
    }
    if (now - Date.parse(r.savedAt) > NOTICED_SLIP_DAYS * DAY_MS) continue;
    const practiseHref = r.exam && r.subject && r.chapter ? goPracticeHref(r.exam, r.subject, r.chapter, r.subtopic) : null;
    live.push({ ...slipBase(r), kind: "slip", practiseHref });
  }
  const newest = (a: NoticedLine, b: NoticedLine, at: (l: NoticedLine) => string) => at(b).localeCompare(at(a));
  fixed.sort((a, b) => newest(a, b, (l) => (l.kind === "fixed" ? l.fixedAt : "")));
  live.sort((a, b) => newest(a, b, (l) => (l.kind === "slip" ? l.savedAt : "")));

  // Getting better: distinct questions per chapter, a chapter being its id (or, without one, its name in its exam).
  const groups = new Map<string, { first: NoticedFix; byQuestion: Map<string, NoticedFix> }>();
  for (const f of input.fixes) {
    if (!inFocus(f.exam)) continue;
    const key = f.chapterId ?? `${f.exam ?? ""}|${f.chapter}`;
    const g = groups.get(key) ?? { first: f, byQuestion: new Map<string, NoticedFix>() };
    const seen = g.byQuestion.get(f.questionId);
    // A question counts once, at its earliest fix in the window.
    if (!seen || f.at < seen.at) g.byQuestion.set(f.questionId, f);
    groups.set(key, g);
  }
  const better: NoticedLine[] = [];
  for (const [key, g] of groups) {
    const list = [...g.byQuestion.values()].sort((a, b) => b.at.localeCompare(a.at));
    if (list.length < NOTICED_MIN_FIXES) continue;
    better.push({
      kind: "better",
      key: `better:${key}`,
      chapter: g.first.chapter,
      chapterId: g.first.chapterId,
      subject: g.first.subject ?? null,
      exam: g.first.exam ?? null,
      count: list.length,
      since: list[list.length - 1].at,
      items: list.slice(0, NOTICED_PROOF_ITEMS).map((f) => ({ subtopic: f.subtopic, at: f.at })),
    });
  }
  better.sort((a, b) => {
    const ca = a.kind === "better" ? a.count : 0;
    const cb = b.kind === "better" ? b.count : 0;
    return cb - ca || newest(a, b, (l) => (l.kind === "better" ? l.items[0].at : ""));
  });

  return [...fixed, ...live, ...better].slice(0, NOTICED_MAX_LINES);
}

const DAY_FORMAT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });

/** "15 Dec": the student's day in India. */
export function noticedDay(iso: string): string {
  return DAY_FORMAT.format(new Date(iso));
}

/** What V is told about the card (CLAUDE.md: V is told about everything a student can see). */
export const NOTICED_V_FACT = `Home (/me) can show a card called What V noticed about you, built from the student's own answers with no guessing: a slip you named in their working that they have not fixed yet (for 30 days), the same slip marked Fixed for ${NOTICED_FIXED_DAYS} days once they answer a question in that topic right, and Getting better when they have answered ${NOTICED_MIN_FIXES} or more of their past mistakes in one chapter right in the last ${NOTICED_BETTER_DAYS} days. Each line has Why?, which shows the proof (the question, their working, what you saw, or the fixed questions with dates), and a slip line has Try one now and Forget this, which deletes the note for good. The card shows only lines it can prove; with nothing to say it is not shown.`;
