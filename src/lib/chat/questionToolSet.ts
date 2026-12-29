/**
 * V's question tools (2026-10-19, study-partner Phase 1), over injected data
 * sources so the rules are tested without a database (lib/chat/questionToolsServer.ts
 * wires the real ones):
 *
 * - get_question: a hint. The question and its solution's first step, no key.
 * - explain_question: the key and the whole stored solution, after the
 *   free-answer check. Refused, with nothing given away, past the day's free
 *   answers or to a signed-out visitor.
 * - similar_question: another question from the same subtopic, handed to the
 *   chat window as a card the student answers there. V never sees its answer.
 * - find_question: pasted text matched to the bank. The best match is offered
 *   to the student as a card to confirm. On 2026-10-19 a silent pick would have
 *   explained the WRONG question, so V never explains a match on its own.
 *
 * Spec: tests/chat-question-toolset.test.ts.
 */
import { limitNote, type LimitFacts } from "./passTalk";
import type { VTool } from "./anthropic";
import { isAskVMessage } from "./askVEvent";
import { isHintMessage } from "./tryFirst";
import { isGuessedMessage } from "./askFirst";
import { explainView, hintView, type AskedQuestion, type RevealCheck, type VQuestion } from "./questionTools";
import type { VReportKind } from "@/lib/reports/fileVReport";
import { stepsEligible, storedStepsNote, type StepSet } from "@/lib/steps/core";

export type QuestionMatch = { id: string; snippet: string; where: string };

export type QuestionToolDeps = {
  loadQuestion: (id: string) => Promise<VQuestion | null>;
  /** null: signed out, so no explanation. */
  spendReveal: ((id: string) => Promise<RevealCheck>) | null;
  loadSimilar: (q: VQuestion) => Promise<string | null>;
  /** Matched within the page's chapter when there is one (a paste usually comes from the page it is on). */
  searchQuestions: (text: string, chapterId: string | null) => Promise<QuestionMatch[]>;
  /**
   * On a notes page (2026-11-19): the brief of the page's own question the pasted text is, or null. Asked
   * before the bank, since a paste there usually comes from the page; absent off a notes page.
   */
  findNotesPaste?: (text: string) => Promise<string | null>;
  /** The chapter of the page the student asked from, set by loadVContext. */
  pageChapterId?: string | null;
  /**
   * The question an Ask V TAP was about (2026-11-08), or null for a typed message. On a tap every tool
   * reads this question and its pick, whatever the model passes: 12 of 426 tap explanations in 30 days
   * named the PREVIOUS tapped question. A typed follow-up is left alone, as it may mean an earlier one.
   */
  tapped?: { id: string; chose: string | null; entered: number | null } | null;
  /**
   * An Ask V TAP on a practice question in the notes (2026-11-11): it has no bank id, and its question and
   * solution reach V in the per-message tail. The bank tools then refuse every id: V had explained a
   * trigonometry question from its memory on a tap on a definite-integral notes question.
   */
  notesTapped?: boolean;
  /**
   * The Learn lesson behind a question (lib/chat/learnServer.ts learnLinkForQuestion), or null where Learn
   * does not teach it (2026-11-22, owner: Learn first wherever it is available).
   */
  learnFor?: (q: VQuestion) => Promise<{ href: string; title: string } | null>;
  /** A Learn link V was given, so its reply may show it (set by loadVContext). */
  onLearnLink?: (lesson: { href: string; title: string }) => void;
  /** The route collects these for the chat window. */
  onSimilar: (id: string) => void;
  /** A pasted question's best match, offered as a card to confirm. */
  onMatch: (id: string) => void;
  onExplained: (id: string) => void;
  /**
   * The question's fresh stored steps (lib/steps, 0374), given while V's checks are on (owner 2026-12-23,
   * #3): explain_question lists them, and the route fills in a "stored K" check from them.
   */
  loadSteps?: (id: string) => Promise<StepSet | null>;
  onSteps?: (id: string, set: StepSet) => void;
  /**
   * The day's free answers stopped an explanation (2026-10-28): the window shows the pass offer.
   * Absent where there is no window (V's test runner): V then names /pricing itself.
   */
  onLimit?: (limit: number) => void;
  /** Today's answers and the card's pass, for the warmer limit reply (lib/chat/passTalk.ts); absent = the plain one. */
  loadLimitFacts?: () => Promise<LimitFacts>;
  /**
   * Files a slip V spotted in OUR solution as a question report (2026-10-23), one open per question.
   * Absent where nothing may be filed (V's test runner): report_solution_issue is then not offered.
   */
  reportSolution?: (id: string, issue: string, kind: VReportKind) => Promise<"filed" | "already" | "failed">;
  /**
   * The repeats of the past paper on the student's page (paper_repeats, 2026-11-16), bound to that page
   * by the caller. Absent where there is no page to read: the tool is then not offered.
   */
  loadPaperRepeats?: () => Promise<string>;
};

const ISSUE_MAX = 500;
const SLIP_GUIDANCE =
  "In your reply, explain with the correct working, add at most one short line saying the solution has a small mistake that will be fixed, and never say the answer is wrong.";
const MISMATCH_GUIDANCE =
  "In your reply, explain from the solution, and add one short line saying the question as shown and its solution differ at that point and the team will check it. Never say the answer is wrong, and never say no option fits.";
const NOTED_GUIDANCE =
  "The solution opens with a note, which is the team's record of the question as printed: nothing was filed. Explain from the solution and its note.";

/**
 * A solution that opens with a note on the question as printed ("**Note:** As printed ...",
 * "**Notice:** ...", "[Textbook misprint ...]"): about 1,000 PUBLIC rows on 2026-12-21. Such a
 * question's mismatch is already known, so V files no report on it (JEE's a_18, explained by its
 * note, was asked about three times).
 */
export function opensWithNote(solution: string | null): boolean {
  return !!solution && /^\s*(?:\*\*(?:Note|Notice):\*\*|\[Textbook\b)/i.test(solution);
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NOT_FOUND = "Question not found. Ask the student to tap Ask V on the question again.";
const LETTERS = new Set(["A", "B", "C", "D", "E"]);

function idOf(input: unknown): string | null {
  const id = (input as { question_id?: unknown } | null)?.question_id;
  return typeof id === "string" && UUID_RE.test(id) ? id : null;
}

const ID_SCHEMA = {
  type: "object",
  properties: { question_id: { type: "string", description: "The question's id, as given at the end of the instructions or by find_question." } },
  required: ["question_id"],
};

/**
 * The question a message pins: the window's own Ask V tap message (askVMessage), never other typed text,
 * except the working the window asked for ("How did you get it?", lib/chat/askFirst.ts, 2026-12-15).
 */
export function tappedFrom(asked: AskedQuestion | null, message: string): QuestionToolDeps["tapped"] {
  // "Give me a hint." (try-first) and "I guessed." (ask-first) are about the tapped question too.
  if (!asked) return null;
  // Yes, same (lib/chat/rememberSlip.ts) is about the tapped question too.
  if (!(isAskVMessage(message) || isHintMessage(message) || isGuessedMessage(message) || asked.working || asked.sameSlip)) return null;
  return { id: asked.id, chose: asked.chose, entered: asked.entered };
}

/** A notes tap: only the window's own Ask V message, on a page where a notes question was tapped. */
export function notesTappedFrom(notesQuestion: boolean, message: string): boolean {
  return notesQuestion && isAskVMessage(message);
}

/** What every bank question tool answers on a notes tap. */
const NOTES_TAP =
  "The student tapped a practice question in the notes. It and its solution are given at the end of your instructions: explain that one from them, and look up no other question. Your earlier replies were about other questions: do not mention them.";

/** Said on a tap, in the tool's answer because V weighs a tool's words above its rules (2026-11-08). */
const TAP_NOTE =
  "This is the question the student just tapped. Your earlier replies were about other questions and were right for them: do not mention, correct or take them back.";

export function questionTools(d: QuestionToolDeps): VTool[] {
  /** The Learn lesson behind an explained question, as a line for V (2026-11-22); "" without one. */
  const learnLine = async (q: VQuestion): Promise<string> => {
    if (!d.learnFor) return "";
    const lesson = await d.learnFor(q).catch((err) => {
      console.error("V: Learn lesson for a question unavailable", q.id, err);
      return null;
    });
    if (!lesson) return "";
    d.onLearnLink?.(lesson);
    return `
Learn lesson for this idea: ${lesson.href} (${lesson.title}). If they got it wrong or asked how it works, end with one short line pointing them to it.`;
  };

  const tapped = d.tapped ?? null;
  async function load(input: unknown): Promise<VQuestion | null> {
    const id = tapped ? tapped.id : idOf(input);
    return id ? d.loadQuestion(id) : null;
  }
  const onTap = (out: string) => (tapped ? `${out}\n${TAP_NOTE}` : out);

  return [
    {
      name: "get_question",
      logResult: true,
      description:
        "Read the question for a HINT: its text, options and the first step of its solution, without the answer. Use when the student wants a hint, or to see the question before asking hint or full solution.",
      input_schema: ID_SCHEMA,
      run: async (input) => {
        if (d.notesTapped) return NOTES_TAP;
        const q = await load(input);
        return q ? onTap(hintView(q)) : NOT_FOUND;
      },
    },
    {
      name: "explain_question",
      logResult: true,
      description:
        "Read the question's correct answer and whole solution, to explain it. Uses one of the student's free answers for the day. Use only when the student wants the full solution or the answer.",
      input_schema: {
        type: "object",
        properties: {
          ...ID_SCHEMA.properties,
          chose: { type: "string", description: "The option letter the student picked, if they said or it is given at the end." },
          entered: { type: "number", description: "The number the student entered on a numeric question, if they said or it is given at the end." },
        },
        required: ["question_id"],
      },
      run: async (input) => {
        if (d.notesTapped) return NOTES_TAP;
        const q = await load(input);
        if (!q) return NOT_FOUND;
        if (!d.spendReveal) return "The student is signed out: tell them to sign in (free) to get explanations, and give no answer.";
        const check = await d.spendReveal(q.id);
        if (check.kind === "limit") {
          if (d.onLimit) {
            d.onLimit(check.limit);
            const facts = d.loadLimitFacts
              ? await d.loadLimitFacts().catch((err) => {
                  console.error("V: limit facts unavailable", err);
                  return null;
                })
              : null;
            if (facts) return limitNote(check.limit, facts, q.chapter);
            return `The student has used today's ${check.limit} free answers. Tell them kindly in one short sentence and give no answer or hint. A pass offer with its price is shown to them under your reply, so do not name the pass and give no link and no price; you may say more free answers come tomorrow.`;
          }
          return `The student has used today's ${check.limit} free answers. Tell them kindly, give no answer or hint, and say a pass at /pricing gives unlimited answers.`;
        }
        d.onExplained(q.id);
        // Only the exams and subjects that have sets (lib/steps STEP_BY_STEP_SUBJECTS): no read for the rest.
        const set = d.loadSteps && stepsEligible(q.exam, q.subject) ? await d.loadSteps(q.id).catch(() => null) : null;
        if (set) d.onSteps?.(q.id, set);
        const learn = (await learnLine(q)) + (set ? storedStepsNote(set) : "");
        if (tapped) return onTap(explainView(q, tapped.chose, tapped.entered)) + learn;
        const raw = (input as { chose?: unknown }).chose;
        const chose = typeof raw === "string" && LETTERS.has(raw.toUpperCase()) ? raw.toUpperCase() : null;
        const typed = (input as { entered?: unknown }).entered;
        const entered = typeof typed === "number" && Number.isFinite(typed) ? typed : null;
        return explainView(q, chose, entered) + learn;
      },
    },
    {
      name: "similar_question",
      description:
        "Give the student another question from the same subtopic to try, when they ask for one. It is shown to them as a card, which they answer there.",
      input_schema: ID_SCHEMA,
      run: async (input) => {
        if (d.notesTapped) return NOTES_TAP;
        const q = await load(input);
        if (!q) return NOT_FOUND;
        const id = await d.loadSimilar(q);
        if (!id) return "There is no other question to try from this subtopic right now. Suggest the chapter's questions page instead.";
        d.onSimilar(id);
        return `A similar question from ${q.subtopic ?? q.chapter} is shown to the student as a card. Do not describe it: a few words such as "Here is one to try." are enough. You do not know its answer, so give none.`;
      },
    },
    {
      name: "find_question",
      logResult: true,
      description:
        "Find a question in the bank, or on the notes page the student is on, from text the student pasted or typed out. A bank match is shown to the student as a card to confirm.",
      input_schema: {
        type: "object",
        properties: { text: { type: "string", description: "The question text as the student wrote it." } },
        required: ["text"],
      },
      run: async (input) => {
        const text = (input as { text?: unknown } | null)?.text;
        const fromNotes = typeof text === "string" && text.trim() && d.findNotesPaste ? await d.findNotesPaste(text) : null;
        if (fromNotes) return `${fromNotes}\nExplain it now from this; there is no card to confirm.`;
        const matches = typeof text === "string" && text.trim() ? await d.searchQuestions(text, d.pageChapterId ?? null) : [];
        if (matches.length === 0) {
          // 2026-11-08: "open the question on the site" sent away a student who had typed their own question.
          return "No question in the bank matched. Call explain_concept with the question's topic in a few key words, and follow what it returns.";
        }
        d.onMatch(matches[0].id);
        return `The closest match is shown to the student as a card asking whether it is their question; they tap it to have it explained. Do not explain it yet: ask them to check the card. It reads: ${matches[0].snippet} (${matches[0].where})`;
      },
    },
    ...(d.reportSolution ? [reportTool(d.reportSolution, load)] : []),
    ...(d.loadPaperRepeats ? [paperRepeatsTool(d.loadPaperRepeats)] : []),
  ];
}

/**
 * How many questions of the past paper on the student's page were asked in other papers too (owner,
 * 2026-11-16): "how many were repeated from previous years?" got chapter shares. Reads the page's paper
 * (lib/chat/paperRepeatsServer.ts), so it takes no input; "no repeat on record" is never "not repeated".
 */
function paperRepeatsTool(load: NonNullable<QuestionToolDeps["loadPaperRepeats"]>): VTool {
  return {
    name: "paper_repeats",
    logResult: true,
    description:
      "How many questions of the past paper on the student's page (/question-papers/...) were also asked in other papers, as the same question or the same type. Use when they ask how many questions of this paper were repeated or came from earlier years. Takes no input.",
    input_schema: { type: "object", properties: {} },
    run: async () =>
      `${await load()}\nAnswer from this only. Never say a question was not asked before: "no repeat on record" means our analysis has none.`,
  };
}

/**
 * A slip V spotted in our solution (a typo, a wrong step) while the answer is right: the team hears of it,
 * so the solution is fixed for everyone (owner, 2026-10-23: V told one student "-1 is listed twice").
 * Since 2026-12-21 also a question that disagrees with its solution (kind "mismatch"), unless the
 * solution's opening note already explains it.
 */
function reportTool(
  report: NonNullable<QuestionToolDeps["reportSolution"]>,
  load: (input: unknown) => Promise<VQuestion | null>
): VTool {
  return {
    name: "report_solution_issue",
    logResult: true,
    description:
      "Tell the team about a slip in the question's solution (a typo, a wrong step, a value written twice) when its answer is right " +
      '(kind "solution"), or that the question as shown and its solution disagree, or the student\'s printed paper reads differently ' +
      'from the question shown (kind "mismatch"). Never use it to say the answer is wrong.',
    input_schema: {
      type: "object",
      properties: {
        ...ID_SCHEMA.properties,
        issue: {
          type: "string",
          description: "One sentence: what is wrong in the solution and what it should say, or what the question and the solution (or the paper) each read.",
        },
        kind: { type: "string", enum: ["solution", "mismatch"], description: 'Default "solution".' },
      },
      required: ["question_id", "issue"],
    },
    run: async (input) => {
      const i = (input ?? {}) as { issue?: unknown; kind?: unknown };
      const issue = typeof i.issue === "string" ? i.issue.trim() : "";
      const kind: VReportKind = i.kind === "mismatch" ? "mismatch" : "solution";
      if (!issue || issue.length > ISSUE_MAX) return "Say what is wrong in the solution in one sentence, then call this again.";
      const q = await load(input);
      if (!q) return NOT_FOUND;
      if (kind === "mismatch" && opensWithNote(q.solution)) return NOTED_GUIDANCE;
      const filed = await report(q.id, issue, kind);
      const head = filed === "failed" ? "The note could not be saved." : kind === "mismatch" ? "Noted for the team to check." : "Noted for the team to fix.";
      return `${head} ${kind === "mismatch" ? MISMATCH_GUIDANCE : SLIP_GUIDANCE}`;
    },
  };
}
