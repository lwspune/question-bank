// Pure core for the HINDI print of the UPSC NDA booklets (2026-12-22).
// Unit-tested in tests/nda-hindi.test.ts. No IO here.
//
// UPSC prints Paper I (Mathematics, Q1-120) and Part B of Paper II (General
// Ability Test, Q51-150) in Hindi and English on facing pages: a Hindi page,
// then the same questions in English. GAT Part A (English, Q1-50) is English
// only. The English is already in the bank; the Hindi is READ from UPSC's own
// print, never written from the English, and stored as a translation
// (migrations 0118 + 0171) of the canonical English row, so the hash, key,
// stats and mocks are untouched. The Hindi SOLUTION is ours (UPSC publishes
// none): written from the checked English solution, ending "सही विकल्प: X।".
//
// The checks are the Marathi lane's checkMarathiPaper (scripts/mh-ssc-10/
// marathi.ts) with keyLine "hi"; the draft format is the SSC CGL Hindi lane's
// (scripts/ssc-cgl/hindi.ts). Both are reused, not copied.
import type { PaperQuestion } from "../mh-ssc-10/lib";

export type PaperKind = "maths" | "gat";

/** The printed question numbers each paper carries in Hindi. */
export const HINDI_PAPERS: Record<PaperKind, { first: number; last: number }> = {
  maths: { first: 1, last: 120 },
  gat: { first: 51, last: 150 },
};

export type Sitting = {
  id: string;
  year: number;
  /** questions.pyq_note of the sitting's rows. */
  note: "NDA 1" | "NDA 2";
  papers: Record<PaperKind, { pdf: string; hindiPages: number[] }>;
};

const odd = (from: number, to: number) => Array.from({ length: (to - from) / 2 + 1 }, (_, i) => from + 2 * i);

const LWS = "C:/Vilas/LWS_Pune/NDA_Subjects_Content/PYQPs";
const BIL = "C:/Vilas/PYQVault/PYQs/NDA/Bilingual";

/**
 * Booklets and their Hindi pages (0-based), read off the page images. The
 * Series A booklet's numbering matches the bank's rows (checked on Q1, Q2 and
 * Q17 of 2025-1 Maths); the number check in checkMarathiPaper re-proves it on
 * every question.
 */
export const SITTINGS: Sitting[] = [
  {
    id: "2017-1",
    year: 2017,
    note: "NDA 1",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2017_NDA1.pdf`, hindiPages: odd(1, 41) },
      gat: { pdf: `${LWS}/GAT/GAT_2017_NDA1.pdf`, hindiPages: odd(9, 41) },
    },
  },
  {
    id: "2017-2",
    year: 2017,
    note: "NDA 2",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2017_NDA2.pdf`, hindiPages: odd(1, 41) },
      gat: { pdf: `${LWS}/GAT/GAT_2017_NDA2.pdf`, hindiPages: odd(10, 38) },
    },
  },
  {
    id: "2018-1",
    year: 2018,
    note: "NDA 1",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2018_NDA1.pdf`, hindiPages: odd(2, 42) },
      gat: { pdf: `${LWS}/GAT/GAT_2018_NDA1.pdf`, hindiPages: odd(9, 41) },
    },
  },
  {
    id: "2018-2",
    year: 2018,
    note: "NDA 2",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2018_NDA2.pdf`, hindiPages: odd(1, 41) },
      gat: { pdf: `${LWS}/GAT/GAT_2018_NDA2.pdf`, hindiPages: odd(11, 41) },
    },
  },
  {
    id: "2019-1",
    year: 2019,
    note: "NDA 1",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2019_NDA1.pdf`, hindiPages: odd(1, 33) },
      gat: { pdf: `${LWS}/GAT/GAT_2019_NDA1.pdf`, hindiPages: odd(9, 39) },
    },
  },
  {
    id: "2019-2",
    year: 2019,
    note: "NDA 2",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2019_NDA2.pdf`, hindiPages: odd(1, 39) },
      gat: { pdf: `${LWS}/GAT/GAT_2019_NDA2.pdf`, hindiPages: odd(9, 33) },
    },
  },
  {
    id: "2020-1",
    year: 2020,
    note: "NDA 1",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2020_NDA1.pdf`, hindiPages: odd(1, 37) },
      gat: { pdf: `${LWS}/GAT/GAT_2020_NDA1.pdf`, hindiPages: odd(9, 39) },
    },
  },
  {
    id: "2021-1",
    year: 2021,
    note: "NDA 1",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2021_NDA1.pdf`, hindiPages: odd(1, 41) },
      gat: { pdf: `${LWS}/GAT/GAT_2021_NDA1.pdf`, hindiPages: odd(7, 33) },
    },
  },
  {
    id: "2021-2",
    year: 2021,
    note: "NDA 2",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2021_NDA2.pdf`, hindiPages: odd(1, 41) },
      gat: { pdf: `${LWS}/GAT/GAT_2021_NDA2.pdf`, hindiPages: odd(9, 33) },
    },
  },
  {
    id: "2022-1",
    year: 2022,
    note: "NDA 1",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2022_NDA1.pdf`, hindiPages: odd(1, 39) },
      gat: { pdf: `${LWS}/GAT/GAT_2022_NDA1.pdf`, hindiPages: odd(9, 41) },
    },
  },
  {
    id: "2022-2",
    year: 2022,
    note: "NDA 2",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2022_NDA2.pdf`, hindiPages: odd(1, 39) },
      gat: { pdf: `${LWS}/GAT/GAT_2022_NDA2.pdf`, hindiPages: odd(9, 41) },
    },
  },
  {
    id: "2023-1",
    year: 2023,
    note: "NDA 1",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2023_NDA1.pdf`, hindiPages: odd(1, 39) },
      gat: { pdf: `${LWS}/GAT/GAT_2023_NDA1.pdf`, hindiPages: odd(9, 37) },
    },
  },
  {
    id: "2023-2",
    year: 2023,
    note: "NDA 2",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2023_NDA2.pdf`, hindiPages: odd(1, 37) },
      gat: { pdf: `${LWS}/GAT/GAT_2023_NDA2.pdf`, hindiPages: odd(9, 41) },
    },
  },
  {
    id: "2024-1",
    year: 2024,
    note: "NDA 1",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2024_NDA1.pdf`, hindiPages: odd(1, 41) },
      gat: { pdf: `${LWS}/GAT/GAT_2024_NDA1.pdf`, hindiPages: odd(9, 45) },
    },
  },
  {
    id: "2024-2",
    year: 2024,
    note: "NDA 2",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2024_NDA2.pdf`, hindiPages: odd(1, 41) },
      gat: { pdf: `${LWS}/GAT/GAT_2024_NDA2.pdf`, hindiPages: odd(9, 41) },
    },
  },
  {
    id: "2025-1",
    year: 2025,
    note: "NDA 1",
    papers: {
      maths: { pdf: `${LWS}/Maths/Maths_2025_NDA1.pdf`, hindiPages: odd(1, 33) },
      gat: { pdf: `${LWS}/GAT/GAT_2025_NDA1.pdf`, hindiPages: odd(11, 41) },
    },
  },
  {
    id: "2025-2",
    year: 2025,
    note: "NDA 2",
    papers: {
      maths: { pdf: `${BIL}/Maths_2025_NDA2.pdf`, hindiPages: odd(1, 41) },
      gat: { pdf: `${BIL}/GAT_2025_NDA2.pdf`, hindiPages: odd(11, 47) },
    },
  },
  {
    id: "2026-1",
    year: 2026,
    note: "NDA 1",
    papers: {
      maths: { pdf: `${BIL}/Maths_2026_NDA1.pdf`, hindiPages: odd(1, 41) },
      gat: { pdf: `${BIL}/GAT_2026_NDA1.pdf`, hindiPages: odd(7, 41) },
    },
  },
  {
    id: "2026-2",
    year: 2026,
    note: "NDA 2",
    papers: {
      maths: { pdf: `${BIL}/Maths_2026_NDA2.pdf`, hindiPages: odd(1, 41) },
      gat: { pdf: `${BIL}/GAT_2026_NDA2.pdf`, hindiPages: odd(7, 45) },
    },
  },
];

export function requireSitting(id: string | undefined): Sitting {
  const s = SITTINGS.find((x) => x.id === id);
  if (!s) throw new Error(`unknown sitting "${id}" (known: ${SITTINGS.map((x) => x.id).join(", ")})`);
  return s;
}

export function requirePaper(kind: string | undefined): PaperKind {
  if (kind === "maths" || kind === "gat") return kind;
  throw new Error(`paper must be maths or gat, got "${kind}"`);
}

const BLOCK = /^Q\s+(\d+)\s*$/;
const FIELD = /^solution:\s?(.*)$/;

/**
 * The solutions file: the same block format as the Hindi reading, one field.
 *
 *   Q 17
 *   solution: \(\frac{n(n-3)}{2} = 20\) से \(n = 8\)।
 *
 *   सही विकल्प: C।
 *
 * Every line after "solution:" up to the next "Q n" belongs to it (blank lines
 * kept inside, trimmed at the ends). `#` lines are comments.
 */
export function parseSolutionDraft(text: string): { ref: string; solution: string }[] {
  const out: { ref: string; solution: string }[] = [];
  const seen = new Set<string>();
  let ref: string | null = null;
  let lines: string[] | null = null;
  const flush = () => {
    if (ref === null) return;
    const solution = lines?.join("\n").trim();
    if (!solution) throw new Error(`Q ${ref}: no solution`);
    out.push({ ref, solution });
  };
  for (const line of text.replace(/\r\n/g, "\n").split("\n")) {
    if (line.startsWith("#")) continue;
    const block = line.match(BLOCK);
    if (block) {
      flush();
      ref = block[1];
      if (seen.has(ref)) throw new Error(`Q ${ref} given twice`);
      seen.add(ref);
      lines = null;
      continue;
    }
    const field = line.match(FIELD);
    if (field && lines === null) {
      if (ref === null) throw new Error(`"${line.slice(0, 40)}" comes before the first "Q n" line`);
      lines = [field[1]];
      continue;
    }
    if (lines === null) {
      if (line.trim()) throw new Error(`"${line.slice(0, 40)}" comes before the first "Q n" line or its "solution:"`);
      continue;
    }
    lines.push(line);
  }
  flush();
  return out;
}

/** One English row as the question table returns it. */
export type RawRow = {
  id: string;
  question_number: string | null;
  text: string;
  context: string | null;
  solution: string | null;
  options: { id: string; label: string; text: string; is_correct: boolean }[];
};

export type EnglishRow = {
  questionId: string;
  optionIds: Record<string, string>;
  paper: PaperQuestion;
};

/** A paper's English rows in printed order, refusing a missing or repeated number. */
export function toEnglishPaper(rows: RawRow[]): EnglishRow[] {
  const byNumber = new Map<number, RawRow>();
  for (const r of rows) {
    const n = Number(r.question_number);
    if (!r.question_number || !Number.isInteger(n)) throw new Error(`row ${r.id} has no question number`);
    if (byNumber.has(n)) throw new Error(`number ${n} twice (${byNumber.get(n)!.id}, ${r.id})`);
    byNumber.set(n, r);
  }
  return [...byNumber.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([n, r]) => {
      const options = [...r.options].sort((a, b) => a.label.localeCompare(b.label));
      return {
        questionId: r.id,
        optionIds: Object.fromEntries(options.map((o) => [o.label, o.id])),
        paper: {
          ref: String(n),
          format: "mcq",
          chapter: "",
          subtopic: "",
          difficulty: "",
          stem: r.text,
          ...(r.context ? { context: r.context } : {}),
          options: options.map((o) => ({ label: o.label, text: o.text })),
          answer: options.find((o) => o.is_correct)?.label,
          ...(r.solution ? { solution: r.solution } : {}),
        },
      };
    });
}
