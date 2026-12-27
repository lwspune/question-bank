/**
 * The Top 10 important questions card on a PYQs chapter page (2026-12-07,
 * IMPORTANT_QUESTIONS_SPEC.md). Students search "<chapter> important
 * questions", Google and ChatGPT send them to the /questions chapter page, and
 * the chapter's Top 10 lived elsewhere. The card puts that list (the same
 * homework plan rows /board, /notes and /homework show) on the page that ranks:
 * questions only, how often the board asked each, and its marks. Answers stay
 * one tap away on the /top page.
 *
 * Pure. Spec: tests/important-card.test.ts.
 */

/**
 * Exams whose chapter pages show the card (and its title, and lose the Top 10
 * button). MH HSC 12 alone from 2026-12-07; its readout (2026-12-20: Google
 * "important" searches 24 -> 260 impressions, 0 -> 7 clicks, no ChatGPT loss
 * against CBSE 12) widened it to three more board exams. A subject with no
 * published Top 10 plan shows no card. Undo = remove the slug. Each listed
 * exam adds two reads per chapter page.
 */
export const IMPORTANT_CARD_EXAMS: readonly string[] = ["mh-hsc-12", "cbse-12", "cbse-10", "mh-ssc-10"];

export function showsImportantCard(examSlug: string): boolean {
  return IMPORTANT_CARD_EXAMS.includes(examSlug);
}

export type ImportantRow = {
  n: number;
  /** The stem, images removed; may carry maths and tables (render with BlockText). */
  stem: string;
  /** "Asked 3 times · Feb 2024, Feb 2026, Jun 2026", or null. */
  asked: string | null;
  /** "3 marks", or null where no printed paper gives one. */
  marks: string | null;
  /** The question has a figure the card leaves out; the answers page shows it. */
  figure: boolean;
  /**
   * An MCQ's options (owner, 2026-12-07: a "which of the following" row read
   * as unfinished without them). Label and text ONLY: which one is right never
   * reaches the page. Empty for a written question.
   */
  options: { label: string; text: string }[];
  /**
   * The shared passage the question belongs to (a case study, "study the
   * circuit..."), images removed, or null. Shown above the stem (2026-12-20):
   * without it a row reads "the above two resistors" with nothing above.
   */
  context: string | null;
};

type CardQuestion = {
  id: string;
  text: string;
  context?: string | null;
  imageUrl?: string | null;
  format?: "mcq" | "subjective" | "msq";
  /** Board options as loaded; `isCorrect` is read in, never copied out. */
  options?: readonly { label: string; text: string; isCorrect?: boolean; imageUrl?: string | null }[];
};

const MAX_ROWS = 10;

/**
 * The card's one line from the plan builder's note. Shorter than the /top
 * page's group heading (lib/homework/chapters.ts groupHeading), which stays.
 */
export function importantAskedLine(note: string): string | null {
  const once = /^Asked once:\s*(.+?)\s*\(same type asked (\d+) times\)$/.exec(note);
  if (once) return `This type asked ${once[2]} times · this one ${once[1]}`;
  const alone = /^Asked once:\s*(.+)$/.exec(note);
  if (alone) return `Asked once · ${alone[1].trim()}`;
  const group = /^(This type asked \d+ times|Asked \d+ times):\s*(.+?)(?:\.\s*This one:.*)?$/.exec(note);
  if (group) return `${group[1]} · ${group[2].trim()}`;
  return null;
}

const STEM_IMAGE = /!\[[^\]]*\]\([^)]*\)/g;

/** The stem without its images: the card shows none. */
export function cardStem(text: string): string {
  return text.replace(STEM_IMAGE, "").trim();
}

export function importantCardRows(
  /** `passage`: where homeworkDayView puts a slot's passage (it clears the question's own). */
  slots: readonly { note: string; passage?: string | null; questions: readonly CardQuestion[] }[],
  marks: Readonly<Record<string, string | undefined>>
): ImportantRow[] {
  const rows: ImportantRow[] = [];
  for (const s of slots) {
    const first = s.questions[0];
    if (!first) continue;
    const passage = s.passage ?? first.context ?? "";
    const context = cardStem(passage);
    rows.push({
      n: rows.length + 1,
      stem: cardStem(first.text),
      asked: importantAskedLine(s.note),
      marks: marks[first.id] ?? null,
      figure:
        Boolean(first.imageUrl) ||
        new RegExp(STEM_IMAGE.source).test(first.text) ||
        new RegExp(STEM_IMAGE.source).test(passage) ||
        (first.options ?? []).some((o) => Boolean(o.imageUrl)),
      options:
        first.format === "mcq" ? (first.options ?? []).map((o) => ({ label: o.label, text: cardStem(o.text) })) : [],
      context: context === "" ? null : context,
    });
    if (rows.length === MAX_ROWS) break;
  }
  return rows;
}

export function importantCardHeading(count: number): string {
  return `Top ${count} important questions`;
}
