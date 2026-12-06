/**
 * The RIMC score calculator's marking (pure; client and server), 2026-12-06.
 *
 * RIMC sets three papers, and only GK can be marked exactly:
 *   - GK: 75 one-mark MCQs on an OMR sheet, no negative marking. The student
 *     taps what they marked; the key is the bank's own (rimcServer.ts reads it
 *     live, so a key correction reaches the calculator without a deploy).
 *   - Maths and English are WRITTEN, so we cannot see the answers. The student
 *     checks each row against our final answer: Right = full marks, Partly =
 *     half, Wrong or not checked = 0; a writing task (letter, story, paragraph)
 *     gets a band, Good 8, Average 6, Weak 3 out of 10 (owner, 2026-12-06).
 *     That gives an ESTIMATE, and the page says so.
 *
 * Each answer set travels as one short code string per paper ("A".."D" or "-"
 * for GK; "R" "P" "W" "-" per written row, "G" "A" "W" "-" on a writing task),
 * the form the browser keeps on the phone and the route accepts.
 *
 * GK booklet sets: the cover prints a Test Booklet Code, and we hold only code
 * D, so only D can be marked (RIMC_SITTING.liveCodes). Other codes come in
 * Phase 2, from booklets students upload.
 *
 * REFUSE RATHER THAN GUESS, as in score.ts: a key with a gap, or input that does
 * not fit the paper, is an error, never a partial score.
 */
import { SITE_URL } from "@/lib/brand";
import type { MockPaperBlueprint } from "@/lib/mocks/blueprints";

export const RIMC_SITTING = {
  sitting: "rimc-2026-dec",
  title: "RIMC December 2026",
  examDate: "2026-12-06",
  /** GK booklet codes whose question order we hold. */
  liveCodes: ["D"] as readonly string[],
  allCodes: ["A", "B", "C", "D"] as readonly string[],
} as const;

/** Maxima from the booklets; pass marks from RIMC's June 2025 written result. */
export const RIMC_PAPERS = {
  gk: { key: "gk", label: "General Knowledge", max: 75, pass: 38, questions: 75 },
  maths: { key: "maths", label: "Mathematics", max: 200, pass: 100 },
  english: { key: "english", label: "English", max: 125, pass: 62.5 },
} as const;

/**
 * The calculator list (score.ts) wants a blueprint for every calculator. RIMC's
 * marking is markRimc's, not computeScore's, so this only describes the three
 * papers (time, and how many questions or rows each has); nothing marks with it.
 */
export const RIMC_CALC_PAPER: MockPaperBlueprint = {
  code: "written",
  examName: "RIMC",
  examSlug: "rimc",
  paperLabel: "General Knowledge, Mathematics and English",
  durationSecs: (60 + 90 + 120) * 60,
  marking: { correct: 1, wrong: 0 },
  sections: [
    { key: "gk", label: "General Knowledge", subjects: ["General Knowledge"], count: 75 },
    { key: "maths", label: "Mathematics", subjects: ["Mathematics"], count: 30 },
    { key: "english", label: "English", subjects: ["English"], count: 54 },
  ],
};

export type RimcPaperKey = "gk" | "maths" | "english";
export type GkLabel = "A" | "B" | "C" | "D";
/** Written row check: Right, Partly, Wrong, not checked. */
export type RowCheck = "R" | "P" | "W" | "-";
/** Writing-task band: Good, Average, Weak, not checked. */
export type BandCheck = "G" | "A" | "W" | "-";

export const BAND_SHARE: Record<Exclude<BandCheck, "-">, number> = { G: 0.8, A: 0.6, W: 0.3 };

/** One GK question of the key. `label` null only on a grace question. */
export type RimcGkSlot = { number: number; label: GkLabel | null; grace: boolean };

/** One separately marked row of a written paper. */
export type RimcWrittenRow = {
  /** As printed: "Q.7", "Q.1(a)". */
  label: string;
  marks: number;
  /** A writing task: marked by band. */
  open: boolean;
  /** Our final answer, short ("" on a writing task). */
  finalAnswer: string;
  questionId: string;
};

export type RimcPaperDef = { gkKey: readonly RimcGkSlot[]; maths: readonly RimcWrittenRow[]; english: readonly RimcWrittenRow[] };

export type RimcInput = { code: string; gk: (GkLabel | null)[]; maths: RowCheck[]; english: (RowCheck | BandCheck)[] };

export type RawRimcInput = { code: string; gk: string; maths: string; english: string };

export function parseRimcInput(paper: RimcPaperDef, raw: RawRimcInput): { ok: true; value: RimcInput } | { ok: false; error: string } {
  // Any code the booklet prints; whether its order is known is the route's check.
  if (!RIMC_SITTING.allCodes.includes(raw.code)) {
    return { ok: false, error: `The GK booklet code is one of ${RIMC_SITTING.allCodes.join(", ")}.` };
  }
  if (!new RegExp(`^[ABCD-]{${RIMC_PAPERS.gk.questions}}$`).test(raw.gk)) {
    return { ok: false, error: `Send all ${RIMC_PAPERS.gk.questions} GK answers as A, B, C, D or blank.` };
  }
  const written = (rows: readonly RimcWrittenRow[], codes: string, name: string) => {
    if (codes.length !== rows.length) return `Send a check for each of the ${rows.length} ${name} rows.`;
    for (let i = 0; i < rows.length; i++) {
      const c = codes[i];
      const ok = rows[i].open ? "GAW-".includes(c) : "RPW-".includes(c);
      if (!ok) return `${name} ${rows[i].label}: that check does not fit this question.`;
    }
    return null;
  };
  const mErr = written(paper.maths, raw.maths, "Maths");
  if (mErr) return { ok: false, error: mErr };
  const eErr = written(paper.english, raw.english, "English");
  if (eErr) return { ok: false, error: eErr };
  return {
    ok: true,
    value: {
      code: raw.code,
      gk: [...raw.gk].map((c) => (c === "-" ? null : (c as GkLabel))),
      maths: [...raw.maths] as RowCheck[],
      english: [...raw.english] as (RowCheck | BandCheck)[],
    },
  };
}

export function encodeGk(answers: readonly (GkLabel | null)[]): string {
  return answers.map((a) => a ?? "-").join("");
}

export type RimcPaperResult = {
  key: RimcPaperKey;
  label: string;
  marks: number;
  max: number;
  pass: number;
  passed: boolean;
  /** Rows (or GK questions) the student answered or checked. */
  checked: number;
  rows: number;
  /** True for GK, false for the self-checked estimates. */
  exact: boolean;
};

export type RimcMarked =
  | {
      ok: true;
      total: number;
      max: number;
      papers: RimcPaperResult[];
      allPassed: boolean;
      gkWrong: number[];
      gkBlank: number[];
      gkGrace: number[];
    }
  | { ok: false; error: string };

const half = (x: number) => Math.round(x * 2) / 2;

function markWritten(rows: readonly RimcWrittenRow[], checks: readonly (RowCheck | BandCheck)[]) {
  let marks = 0;
  let checked = 0;
  rows.forEach((r, i) => {
    const c = checks[i];
    if (c === "-") return;
    checked++;
    if (r.open) marks += r.marks * (BAND_SHARE[c as Exclude<BandCheck, "-">] ?? 0);
    else if (c === "R") marks += r.marks;
    else if (c === "P") marks += r.marks / 2;
  });
  return { marks: half(marks), checked };
}

export function markRimc(paper: RimcPaperDef, input: RimcInput): RimcMarked {
  const n = RIMC_PAPERS.gk.questions;
  const byNumber = new Map<number, RimcGkSlot>();
  for (const k of paper.gkKey) {
    if (byNumber.has(k.number)) return { ok: false, error: `The GK key has question ${k.number} twice.` };
    byNumber.set(k.number, k);
  }
  const gkWrong: number[] = [];
  const gkBlank: number[] = [];
  const gkGrace: number[] = [];
  let gkMarks = 0;
  for (let q = 1; q <= n; q++) {
    const k = byNumber.get(q);
    if (!k) return { ok: false, error: `The GK key has no question ${q}.` };
    const given = input.gk[q - 1];
    if (k.grace) {
      gkGrace.push(q);
      gkMarks++;
    } else if (!k.label) {
      return { ok: false, error: `The GK key has no answer for question ${q}.` };
    } else if (given === null) {
      gkBlank.push(q);
    } else if (given === k.label) {
      gkMarks++;
    } else {
      gkWrong.push(q);
    }
  }
  if (byNumber.size !== n) return { ok: false, error: `The GK key has questions outside 1 to ${n}.` };

  const sumMarks = (rows: readonly RimcWrittenRow[]) => rows.reduce((a, r) => a + r.marks, 0);
  if (sumMarks(paper.maths) !== RIMC_PAPERS.maths.max) return { ok: false, error: "The Maths rows do not add up to 200." };
  if (sumMarks(paper.english) !== RIMC_PAPERS.english.max) return { ok: false, error: "The English rows do not add up to 125." };

  const m = markWritten(paper.maths, input.maths);
  const e = markWritten(paper.english, input.english);
  const mk = (key: RimcPaperKey, marks: number, checked: number, rows: number, exact: boolean): RimcPaperResult => {
    const def = RIMC_PAPERS[key];
    return { key, label: def.label, marks, max: def.max, pass: def.pass, passed: marks >= def.pass, checked, rows, exact };
  };
  const papers = [
    mk("gk", gkMarks, n - gkBlank.length, n, true),
    mk("maths", m.marks, m.checked, paper.maths.length, false),
    mk("english", e.marks, e.checked, paper.english.length, false),
  ];
  return {
    ok: true,
    total: half(papers.reduce((a, p) => a + p.marks, 0)),
    max: papers.reduce((a, p) => a + p.max, 0),
    papers,
    allPassed: papers.every((p) => p.passed),
    gkWrong,
    gkBlank,
    gkGrace,
  };
}

/**
 * Booklet codes (Phase 2). Another code's order is stored as `ref`: its
 * question i+1 is code D question ref[i] (score_booklet_orders, 0324). The
 * bank keeps one row per question, so a code is only an order.
 */
export function isBookletOrder(ref: readonly number[], n: number): boolean {
  if (ref.length !== n) return false;
  const seen = new Set<number>();
  for (const r of ref) {
    if (!Number.isInteger(r) || r < 1 || r > n || seen.has(r)) return false;
    seen.add(r);
  }
  return true;
}

/** A code X answer string in code D's order (callers check isBookletOrder first). */
export function toReferenceOrder(answers: string, ref: readonly number[]): string {
  const out = Array.from({ length: ref.length }, () => "-");
  for (let i = 0; i < ref.length; i++) out[ref[i] - 1] = answers[i] ?? "-";
  return out.join("");
}

/** The student's own booklet number of code D question `d` (null ref = code D). */
export function codeNumberOf(d: number, ref: readonly number[] | null): number {
  if (!ref) return d;
  const i = ref.indexOf(d);
  return i === -1 ? d : i + 1;
}

const SUPERSCRIPT: Record<string, string> = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };

/** A final answer as a student reads it: "a^2" shows as "a²". */
export function prettyAnswer(s: string): string {
  return s.replace(/\^(\d+)/g, (_, d: string) => [...d].map((c) => SUPERSCRIPT[c]).join(""));
}

export function rimcShareText(p: { total: number; max: number }): string {
  const url = `${SITE_URL}/score-calculator/rimc?utm_source=share&utm_medium=score&utm_campaign=score-calc`;
  return `My estimated RIMC December 2026 written score is ${p.total}/${p.max}. Check yours: ${url}`;
}
