/**
 * How often a chapter came, for an exam with many papers a year (MHT-CET: 26 in
 * 2026), where one bar a paper would be 68 bars. Pure. Spec: tests/lesson-yearly-history.test.ts.
 */
import { place } from "./chapterHistory";
import { figure, line, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Row = { chapter: string; counts: number[] };
export type YearlyHistory = {
  chapter: string;
  total: number;
  papers: number;
  average: number;
  rank: number;
  of: number;
  /** Papers that did not ask it. */
  none: number;
  /** The most in one paper. */
  most: number;
  /** Questions a paper, each year. */
  years: { year: number; papers: number; each: number }[];
};

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
const tenth = (n: number) => Math.round(n * 10) / 10;

/** `papers` in the order of the counts. */
export function yearlyHistory(rows: readonly Row[], papers: readonly { year: number }[], chapter: string): YearlyHistory {
  const row = rows.find((r) => r.chapter === chapter);
  if (!row) throw new Error(`No past papers for "${chapter}"`);
  const { counts } = row;
  return {
    chapter,
    total: sum(counts),
    papers: counts.length,
    average: tenth(sum(counts) / counts.length),
    rank: 1 + rows.filter((r) => sum(r.counts) > sum(counts)).length,
    of: rows.length,
    none: counts.filter((n) => n === 0).length,
    most: Math.max(...counts),
    years: [...new Set(papers.map((p) => p.year))].map((year) => {
      const own = counts.filter((_, i) => papers[i].year === year);
      return { year, papers: own.length, each: sum(own) / own.length };
    }),
  };
}

/** What happened, never what will. */
export function yearlyPoints(h: YearlyHistory, size: number): string[] {
  const asked = h.papers - h.none;
  return [
    h.average < 1
      ? `${h.total} ${h.total === 1 ? "question" : "questions"} in ${h.papers} papers. Each paper has ${size}.`
      : `${h.total} questions in ${h.papers} papers, about ${h.average} of the ${size} in a paper.`,
    h.rank === 1 ? `The most asked of ${h.of} chapters.` : `${place(h.rank)} of ${h.of} chapters by number of questions.`,
    `${h.none ? `${asked} of the ${h.papers} papers asked it.` : "Every paper asked it."} The most in one paper was ${h.most}.`,
  ];
}

/** One bar a year: questions in an average paper of that year. */
export function yearlyChart(h: YearlyHistory): FigurePicture {
  const [left, right, ground, room] = [10, 550, 214, 160];
  const slot = (right - left) / h.years.length;
  const top = Math.max(...h.years.map((y) => y.each));
  const shapes = h.years.flatMap(({ year, each }, i): Shape[] => {
    const [x, middle, high] = [left + slot * (i + 0.18), left + slot * (i + 0.5), ground - (each / top) * room];
    const wide = slot * 0.64;
    return [
      { type: "poly", at: [[x, high], [x + wide, high], [x + wide, ground], [x, ground]], fill: 0, step: i + 1, grow: true },
      words(middle, high - 16, `${tenth(each)}`, { bold: true, step: i + 1 }),
      words(middle, ground + 20, `${year}`),
    ];
  });
  return figure(
    `Questions from this chapter in an average paper of each year: ${h.years.map((y) => `${tenth(y.each)} in ${y.year} (${y.papers} ${y.papers === 1 ? "paper" : "papers"})`).join(", ")}.`,
    250,
    shapes,
    line([left, ground], [right, ground])
  );
}
