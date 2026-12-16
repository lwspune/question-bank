/**
 * Method notes: a bracketed line on HOW an answer was got, never on the
 * question. PURE. Spec: tests/method-notes.test.ts.
 *
 * RULE (owner, 2026-11-19 and 2026-11-22): no such note reaches a student on
 * any surface. "[Answer worked out by PYQ Vault: ... Two independent solutions
 * agreed.]" tells a student nothing they can act on, reads as a disclaimer, and
 * in a printed book only adds pages. The fact is recorded in question_reviews
 * (which no student page reads); the solution carries the working alone.
 *
 * The kinds below are every phrasing the ingestion lanes ever wrote. Migration
 * 0280's CHECK refuses the same openings, so the database and this file agree.
 * A textbook-key note ("[Textbook answer-key error: ...]") is NOT a method note:
 * it tells a student why their own book shows a different answer.
 */

/** The opening of every method note, after the "[". Migration 0280's CHECK lists the same. */
export const METHOD_NOTE_OPENINGS = [
  "Answer worked out by PYQ Vault",
  "One sample answer written by PYQ Vault",
  "उत्तर PYQ Vault",
  "Derived answer",
  "Answer derived from the printed",
  // The keyed variant: still only says where the answer came from.
  "Answer from the official",
];

/**
 * The same kind of note written as an italic line, "*" + opening + ... + "*":
 * the UP Board lane ended 5,137 solutions with one (cut 2026-12-16). Migration
 * 0358's CHECK lists the same. Matched case-sensitively, like the CHECK.
 */
export const ITALIC_NOTE_OPENINGS = ["Solution by PYQ Vault", "हल PYQ Vault द्वारा"];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * A whole method note: "[" + an opening + anything but a closing bracket + "]",
 * or "*" + an italic opening + anything but "*" or a line break + "*".
 */
const NOTE_RE = new RegExp(
  `\\[(?:${METHOD_NOTE_OPENINGS.map(escape).join("|")})[^\\]]*\\]` +
    `|\\*(?:${ITALIC_NOTE_OPENINGS.map(escape).join("|")})[^*\\n]*\\*`,
  "g"
);

export function hasMethodNote(solution: string | null | undefined): boolean {
  return !!solution && new RegExp(NOTE_RE.source).test(solution);
}

/**
 * The solution with every method note cut out, and the notes (without their
 * brackets), so a caller can record them internally. Blank lines and spaces the
 * cut leaves behind are tidied; a solution that was only a note becomes null.
 */
export function splitMethodNotes(solution: string | null | undefined): { solution: string | null; notes: string[] } {
  if (solution == null) return { solution: null, notes: [] };
  const notes: string[] = [];
  const CUT = "\u0000";
  // Each note becomes one marker, taking the spaces on either side with it.
  const marked = solution.replace(new RegExp(`[ \\t]*(?:${NOTE_RE.source})[ \\t]*`, "g"), (m) => {
    notes.push(m.trim().slice(1, -1));
    return CUT;
  });
  if (notes.length === 0) return { solution, notes };
  const tidy = marked
    // Between lines: keep the larger line break around it (a paragraph stays a paragraph), at most one blank line.
    .replace(/(\n*)\u0000(\n*)/g, (_m, a: string, b: string) => {
      const n = Math.min(2, Math.max(a.length, b.length));
      return n ? "\n".repeat(n) : CUT;
    })
    // Inside a line: one space if text sits on both sides, else nothing.
    .replace(/(\S?)\u0000(\S?)/g, (_m, a: string, b: string) => (a && b ? `${a} ${b}` : a + b))
    .trim();
  return { solution: tidy.length ? tidy : null, notes };
}

/**
 * Chapter voice (owner, 2026-12-03): a solution that talks ABOUT the textbook
 * instead of answering. A page citation ("(p13)"), "the chapter does not
 * mention X", "a short note cannot be written from this lesson" all tell a
 * student how the answer was sourced, which is a method note in prose. A note on
 * a misprint or on a textbook key that differs is NOT this: it changes what the
 * student does with the question.
 */
const CHAPTER_VOICE_RES = [
  // Lowercase only: "(P680)" is a photosystem and "(P1)" a labelled person.
  /\((?:printed )?pp?\.? ?\d+(?:\s?[-–,]\s?p?\d+)*\)/,
  /\bprinted pp?\.? ?\d+/,
  /\bon pp?\.? ?\d+\b/,
  /\b(?:the|this) (?:chapter|lesson|textbook|book)(?:'s)? (?:does not|doesn't|never|nowhere) (?:mention|state|name|describe|use|print|give|define|say|explain|cover|list|discuss)/i,
  /cannot be written from (?:this|the) (?:lesson|chapter|textbook|book)/i,
];

/** The chapter-voice phrases in a solution (empty when it answers in its own voice). */
export function chapterVoiceHits(solution: string | null | undefined): string[] {
  if (!solution) return [];
  const hits: string[] = [];
  for (const re of CHAPTER_VOICE_RES) {
    const m = solution.match(re);
    if (m) hits.push(m[0]);
  }
  return hits;
}
