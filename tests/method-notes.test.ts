/**
 * No method note reaches a student (owner, 2026-11-19, and again 2026-11-22):
 * a line on HOW an answer was got ("[Answer worked out by PYQ Vault: ... Two
 * independent solutions agreed.]", "[Derived answer — ... Verify before
 * relying on it.]") tells a student nothing about the question, and in a book it
 * only adds pages. The fact belongs in question_reviews, never in `solution`.
 *
 * Two guards: the pure splitter the one-off cleanup uses (and the DB CHECK
 * mirrors), and a scan of the ingestion scripts so a lane copied from an old one
 * cannot start writing the note again.
 */
import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { ITALIC_NOTE_OPENINGS, METHOD_NOTE_OPENINGS, chapterVoiceHits, hasMethodNote, splitMethodNotes } from "@/lib/questions/methodNotes";

const NOTES = [
  "[Answer worked out by PYQ Vault: MSTA has not published a key for this paper. Two independent solutions agreed.]",
  "[Answer worked out by PYQ Vault: the Rashtriya Military Schools have not published a key for this paper. Two independent solutions disagreed; the answer was settled by hand.]",
  "[उत्तर PYQ Vault ने निकाला है: इस प्रश्नपत्र की उत्तर-कुंजी प्रकाशित नहीं हुई है। दो स्वतंत्र हलों का उत्तर एक आया।]",
  "[One sample answer written by PYQ Vault: this writing task has no single right answer.]",
  "[Derived answer — this booklet carries no official key. Two independent blind derivations agreed; confidence: MED. Verify before relying on it.]",
  "[Derived answer. This booklet carries no official key.]",
  "[Answer derived from the printed UPSC paper, which carries no answer key; the answer stored here before was wrong.]",
  "[Answer from the official UPSC provisional answer key for this sitting. The explanation was written blind before the key was opened and checked against it.]",
  // The italic form the UP Board lane wrote (5,137 rows, cut 2026-12-16).
  "*Solution by PYQ Vault: UP Board does not publish an answer key.*",
  "*हल PYQ Vault द्वारा: यूपी बोर्ड उत्तर कुंजी प्रकाशित नहीं करता।*",
];

describe("splitMethodNotes", () => {
  it.each(NOTES.map((n) => [n.slice(0, 40), n]))("cuts %s… from the end of a solution and keeps the working", (_label, note) => {
    const working = "Frequency = \\(\\frac{1}{T}\\) = 500 Hz.";
    expect(splitMethodNotes(`${working} ${note}`)).toEqual({ solution: working, notes: [note.slice(1, -1)] });
    expect(splitMethodNotes(`${working}\n\n${note}`).solution).toBe(working);
  });

  it("cuts a note in the middle and keeps the text on both sides", () => {
    const out = splitMethodNotes(`**Note:** misprint.\n\n${NOTES[4]}\n\nAnswer: (b) because 2 + 2 = 4.`);
    expect(out.solution).toBe("**Note:** misprint.\n\nAnswer: (b) because 2 + 2 = 4.");
    expect(out.notes).toHaveLength(1);
  });

  it("leaves a solution with no method note untouched, display maths and textbook notes included", () => {
    const keep = [
      "Use \\[ v = f\\lambda \\] so f = 660 Hz.",
      "[Textbook answer-key error: the printed key gives r = 45.] The ratio reduces to 56.",
      "Answer: (c). [Figure: a convex lens]",
    ];
    for (const s of keep) expect(splitMethodNotes(s)).toEqual({ solution: s, notes: [] });
    // Italics that are not a method note stay.
    const italic = "*Note:* the printed option (c) reads 2.5; *PYQ Vault* is the site.";
    expect(splitMethodNotes(italic)).toEqual({ solution: italic, notes: [] });
  });

  it("returns null for a solution that was only a method note, and passes null through", () => {
    expect(splitMethodNotes(NOTES[0]).solution).toBeNull();
    expect(splitMethodNotes(null)).toEqual({ solution: null, notes: [] });
  });

  it("hasMethodNote agrees with the splitter", () => {
    for (const n of NOTES) expect(hasMethodNote(`x ${n}`)).toBe(true);
    expect(hasMethodNote("[Textbook answer-key error: r = 45.]")).toBe(false);
    expect(hasMethodNote(null)).toBe(false);
  });
});

describe("migration 0358 refuses the italic notes", () => {
  it("lists exactly ITALIC_NOTE_OPENINGS, on questions and on translations", () => {
    const sql = readFileSync("supabase/migrations/0358_no_italic_method_notes.sql", "utf8");
    const lists = [...sql.matchAll(/!~ '\\\*\(([^)]*)\)'/g)].map((m) => m[1].split("|"));
    expect(lists).toHaveLength(2);
    for (const l of lists) expect(l).toEqual([...ITALIC_NOTE_OPENINGS]);
  });
});

describe("migration 0280 refuses the same notes", () => {
  it("lists exactly METHOD_NOTE_OPENINGS, on questions and on translations", () => {
    const sql = readFileSync("supabase/migrations/0280_no_method_notes.sql", "utf8");
    const lists = [...sql.matchAll(/!~\* '\\\[\(([^)]*)\)'/g)].map((m) => m[1].split("|"));
    expect(lists).toHaveLength(2);
    for (const l of lists) expect(l).toEqual([...METHOD_NOTE_OPENINGS]);
  });
});

/** Every .ts file under a folder. */
function tsFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === "node_modules" ? [] : tsFiles(p);
    return p.endsWith(".ts") || p.endsWith(".tsx") ? [p] : [];
  });
}

describe("no script writes a method note into a solution", () => {
  // The note's opening after an UNESCAPED bracket, on a line that is not a comment:
  // a string or template being built. A regex literal escapes the bracket (\[).
  const WRITE = /(?<!\\)\[(?:Answer worked out by PYQ Vault|One sample answer written by PYQ Vault|उत्तर PYQ Vault|Derived answer|Answer derived from the printed|Answer from the official)|(?<!\\)\*(?:Solution by PYQ Vault|हल PYQ Vault द्वारा)/;
  const ALLOWED = new Set([join("src", "lib", "questions", "methodNotes.ts")]);

  it("finds none in scripts/ or src/", () => {
    const hits = [...tsFiles("scripts"), ...tsFiles("src")]
      .filter((f) => !ALLOWED.has(f))
      .flatMap((f) =>
        readFileSync(f, "utf8")
          .split("\n")
          .map((line, i) => ({ f, i: i + 1, line: line.trim() }))
          .filter(({ line }) => !line.startsWith("*") && !line.startsWith("//") && WRITE.test(line))
          .map(({ f, i }) => `${f}:${i}`)
      );
    expect(hits).toEqual([]);
  }, 180_000);
});

/**
 * Chapter voice (owner, 2026-12-03): a solution that talks ABOUT the textbook
 * instead of answering ("(p13)", "the chapter does not mention X", "a short note
 * cannot be written from this lesson") tells a student how the answer was
 * sourced, not the answer. ~260 MH textbook rows shipped like this.
 */
const VOICE_FLAGGED: [string, string][] = [
  ["a page citation", 'glucose is oxidized in three steps" (p13). Those three steps'],
  ["a page range", "the chart (pp. 42-43) lists them"],
  ["a list of pages", "the main cause of harm (p39, p42)."],
  ["a printed page in prose", "a box on printed p41, which says"],
  ["a bare page in prose", "The consequence is given on p20: crossing over occurs"],
  ["the chapter does not mention", "[Note: the chapter does not mention *Riccia*; it is matched by elimination.]"],
  ["the textbook never states", "The textbook never states the reason directly."],
  ["this lesson does not describe", "This chapter does not describe the Chipko Movement."],
  ["cannot be written from this lesson", "so a short note on it cannot be written from this lesson."],
  ["the book doesn't", "The book doesn't say why the reading falls."],
];

const VOICE_LEFT_ALONE: [string, string][] = [
  ["a textbook-key note", "[Textbook note: the book prints the answer as 2.25 m/s squared; it should read 2.25 m/s.]"],
  ["a misprint note", "[Note: the question asks for the change in capacitance, but all four options give the new value.]"],
  ["maths with p and a number", "Put \(p(2) = 0\), so \(p = 2\) (p is a prime)."],
  ["a plain answer", "**Metaphase.** All chromosomes lie on the equatorial plane."],
  ["a photosystem name", "Light excites the reaction centre (P680) of photosystem II."],
  ["a labelled person", "Seat the persons (P1) to (P6) in a row."],
];

describe("chapterVoiceHits", () => {
  it.each(VOICE_FLAGGED)("flags %s", (_label, text) => {
    expect(chapterVoiceHits(text).length).toBeGreaterThan(0);
  });

  it.each(VOICE_LEFT_ALONE)("leaves %s alone", (_label, text) => {
    expect(chapterVoiceHits(text)).toEqual([]);
  });

  it("returns nothing for an empty solution", () => {
    expect(chapterVoiceHits(null)).toEqual([]);
  });
});

/**
 * Migration 0308 is the same rule in the database. Its patterns are read out of
 * the SQL and turned into JS regexes (Postgres word edges \m \M -> \b, the
 * POSIX class [[:space:]] -> \s, a doubled quote -> one; `~*` adds the i flag),
 * so the CHECK and chapterVoiceHits must agree on every example above.
 */
describe("migration 0308 refuses the same chapter voice", () => {
  const sql = readFileSync("supabase/migrations/0308_no_chapter_voice.sql", "utf8");
  const checks = [...sql.matchAll(/CHECK \(([\s\S]*?)\n  \);/g)].map((m) =>
    [...m[1].matchAll(/solution (!~\*?) '((?:[^']|'')*)'/g)].map((p) => ({ op: p[1], src: p[2] }))
  );
  const toJs = ({ op, src }: { op: string; src: string }) =>
    new RegExp(
      src.replace(/''/g, "'").replace(/\\[mM]/g, "\\b").replace(/\[\[:space:\]\]/g, "\\s"),
      op === "!~*" ? "i" : ""
    );

  it("puts the same five patterns on questions and on translations", () => {
    expect(checks).toHaveLength(2);
    expect(checks[0]).toHaveLength(5);
    expect(checks[1]).toEqual(checks[0]);
    expect(sql).toMatch(/ALTER TABLE public\.questions\s+ADD CONSTRAINT questions_solution_no_chapter_voice/);
    expect(sql).toMatch(/ALTER TABLE public\.question_translations\s+ADD CONSTRAINT question_translations_solution_no_chapter_voice/);
  });

  it.each(VOICE_FLAGGED)("refuses %s", (_label, text) => {
    expect(checks[0].map(toJs).some((re) => re.test(text))).toBe(true);
  });

  it.each(VOICE_LEFT_ALONE)("lets %s through", (_label, text) => {
    expect(checks[0].map(toJs).some((re) => re.test(text))).toBe(false);
  });
});
