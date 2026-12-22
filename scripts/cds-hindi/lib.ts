// Pure core for the HINDI print of the UPSC CDS booklets (2026-12-22).
// Unit-tested in tests/cds-hindi.test.ts. No IO here.
//
// UPSC prints CDS Elementary Mathematics (Q1-100) and General Knowledge
// (Q1-120) in Hindi and English on facing pages: a Hindi page, then the same
// questions in English. The English paper is English only. The English rows
// are already in the bank; the Hindi is READ from UPSC's own print (its
// question-paper archive, booklet Series A), never written from the English,
// and stored as a translation (migrations 0118 + 0171) of the canonical English
// row, so the hash, key, stats and mocks are untouched. The Hindi SOLUTION is
// ours, written from the checked English solution, ending "सही विकल्प: X।".
//
// Same method as the NDA Hindi lane (scripts/nda-hindi/): its draft parsers
// and the Marathi lane's checkMarathiPaper are reused, not copied.
export { parseSolutionDraft, toEnglishPaper, type RawRow, type EnglishRow } from "../nda-hindi/lib";

export type PaperKind = "maths" | "gk";

const PAPER_NAME: Record<PaperKind, string> = {
  maths: "Elementary Mathematics",
  gk: "General Knowledge",
};

const LAST: Record<PaperKind, number> = { maths: 100, gk: 120 };

export type Sitting = {
  id: string;
  year: number;
  roman: "I" | "II";
  /** The bilingual booklet per paper; absent where the bank has no such paper. */
  papers: Partial<Record<PaperKind, { pdf: string }>>;
  /** Printed numbers the bank never carried (left out at ingestion). */
  missing?: Partial<Record<PaperKind, number[]>>;
};

const BIL = "C:/Vilas/PYQVault/PYQs/CDS/Bilingual";

function sitting(year: number, n: 1 | 2, extra: Partial<Sitting> = {}): Sitting {
  return {
    id: `${year}-${n}`,
    year,
    roman: n === 1 ? "I" : "II",
    papers: {
      maths: { pdf: `${BIL}/Maths_${year}_CDS${n}.pdf` },
      gk: { pdf: `${BIL}/GK_${year}_CDS${n}.pdf` },
    },
    ...extra,
  };
}

export const SITTINGS: Sitting[] = [
  sitting(2016, 2),
  // CDS GK 2017-I was never ingested (scripts/cds-gs/README.md), so no Hindi.
  { ...sitting(2017, 1), papers: { maths: { pdf: `${BIL}/Maths_2017_CDS1.pdf` } } },
  sitting(2017, 2),
  sitting(2018, 1),
  sitting(2018, 2, { missing: { maths: [39, 42] } }),
  sitting(2019, 1),
  sitting(2019, 2),
  sitting(2020, 1),
  sitting(2020, 2),
  sitting(2021, 1, { missing: { maths: [49] } }),
  sitting(2021, 2, { missing: { maths: [39] } }),
  ...[2022, 2023, 2024, 2025, 2026].flatMap((y) => [sitting(y, 1), sitting(y, 2)]),
];

export function requireSitting(id: string | undefined): Sitting {
  const s = SITTINGS.find((x) => x.id === id);
  if (!s) throw new Error(`unknown sitting "${id}" (known: ${SITTINGS.map((x) => x.id).join(", ")})`);
  return s;
}

export function requirePaper(kind: string | undefined): PaperKind {
  if (kind === "maths" || kind === "gk") return kind;
  throw new Error(`paper must be maths or gk, got "${kind}"`);
}

/** The pyq_note prefix a paper's rows carry: "CDS (II) 2018 — Elementary Mathematics". */
export function noteFor(s: Sitting, paper: PaperKind): string {
  return `CDS (${s.roman}) ${s.year} — ${PAPER_NAME[paper]}`;
}

/** Whether a row's pyq_note belongs to this paper. GK notes carry a bracketed tail. */
export function isPaperRow(note: string | null, s: Sitting, paper: PaperKind): boolean {
  if (!note) return false;
  const prefix = noteFor(s, paper);
  return note === prefix || note.startsWith(`${prefix} `);
}

/** The printed numbers this paper's rows should carry. */
export function expectedNumbers(s: Sitting, paper: PaperKind): number[] {
  if (!s.papers[paper]) throw new Error(`${s.id} has no ${paper} paper in the bank`);
  const skip = new Set(s.missing?.[paper] ?? []);
  return Array.from({ length: LAST[paper] }, (_, i) => i + 1).filter((n) => !skip.has(n));
}

/** Refuse a paper whose rows are not exactly the expected numbers. */
export function checkNumbering(got: number[], expected: number[], label: string): void {
  const seen = new Set<number>();
  const twice = got.filter((n) => (seen.has(n) ? true : (seen.add(n), false)));
  const want = new Set(expected);
  const missing = expected.filter((n) => !seen.has(n));
  const unexpected = [...seen].filter((n) => !want.has(n));
  const problems = [
    twice.length ? `twice ${twice.join(", ")}` : "",
    missing.length ? `missing ${missing.join(", ")}` : "",
    unexpected.length ? `unexpected ${unexpected.join(", ")}` : "",
  ].filter(Boolean);
  if (problems.length) throw new Error(`${label}: ${problems.join("; ")}`);
}
