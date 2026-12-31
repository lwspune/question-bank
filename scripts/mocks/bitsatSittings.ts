/**
 * BITSAT sittings for the mock builder: one 130-question mock a year (scripts/inst/ commits one
 * source file a year), on BITSAT_PAPER (src/lib/mocks/blueprints.ts). A question with a notice
 * rides as grace (src/lib/mocks/flawed.json), never shortening the paper.
 *
 * Unit-tested in tests/bitsat-mocks.test.ts.
 */
import { BITSAT_PAPERS } from "../inst/config";
import type { CusatRepeat } from "./cusatSittings";

export type BitsatMockSitting = { key: string; year: number; sourceFile: string; slug: string; title: string; repeats: CusatRepeat[] };

/** The years committed to the bank, newest first. */
export const BITSAT_MOCK_YEARS: readonly number[] = [2026, 2025, 2024, 2023, 2022];

/**
 * Per year, the questions another year also asked: the bank holds the question once ("deduped
 * into a row outside this paper" on commit), and this paper's mock serves it at its own number.
 */
export const BITSAT_REPEATS: Readonly<Record<number, CusatRepeat[]>> = {
  2024: [
    { number: 23, questionId: "99f94d1a-3cb6-4523-b4dd-a9c6459f6835", subjectName: "Chemistry", answer: "B" },
    { number: 24, questionId: "86fb26d5-84ee-477b-b642-6f8950b0140d", subjectName: "Chemistry", answer: "D" },
    { number: 28, questionId: "686655de-7f04-4751-a3a6-3b5c00a59ff6", subjectName: "Chemistry", answer: "D" },
    { number: 29, questionId: "4d175e53-ee43-4d59-9729-1084707a606c", subjectName: "Chemistry", answer: "A" },
    { number: 30, questionId: "8501ab7a-9a48-4cb8-a7c6-19348721af0d", subjectName: "Chemistry", answer: "B" },
    { number: 104, questionId: "55e0f31c-5512-4dbc-95be-48fa93283741", subjectName: "Physics", answer: "C" },
  ],
};

export function bitsatSittings(): BitsatMockSitting[] {
  return BITSAT_MOCK_YEARS.map((year) => {
    const p = BITSAT_PAPERS.find((x) => x.year === year);
    if (!p) throw new Error(`unknown BITSAT year: ${year}`);
    return { key: p.paper, year, sourceFile: p.sourceFile, slug: `bitsat-${year}`, title: `BITSAT ${year}`, repeats: BITSAT_REPEATS[year] ?? [] };
  });
}
