/** How often a chapter came in the past papers, for its opener. Pure. Spec: tests/lesson-openers.test.ts. */
import { figure, line, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Row = { chapter: string; counts: number[] };
type Paper = { year: number; title: string };

export type ChapterHistory = {
  chapter: string;
  counts: number[];
  years: number[];
  papers: number;
  total: number;
  average: number;
  /** Two a paper or fewer: rounded averages would say nothing, so it counts in all. */
  rare: boolean;
  rank: number;
  of: number;
  /** Without the two lowest and the two highest papers. */
  usual: [number, number];
  fewest: number;
  most: number;
  /** Average of the first five papers, and of the last five; in all, for a rare chapter. */
  first: number;
  last: number;
};

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
const mean = (list: number[]) => Math.round(sum(list) / list.length);

/** `papers` run oldest first, one for each count. */
export function chapterHistory(rows: readonly Row[], papers: readonly Paper[], chapter: string): ChapterHistory {
  const row = rows.find((r) => r.chapter === chapter);
  if (!row) throw new Error(`No past papers for "${chapter}"`);
  const { counts } = row;
  const rare = sum(counts) <= 2 * counts.length;
  const five = rare ? sum : mean;
  const sorted = [...counts].sort((a, b) => a - b);
  return {
    chapter,
    counts,
    years: papers.map((p) => p.year),
    papers: papers.length,
    total: sum(counts),
    average: rare ? Math.round((sum(counts) / counts.length) * 10) / 10 : mean(counts),
    rare,
    rank: 1 + rows.filter((r) => sum(r.counts) > sum(counts)).length,
    of: rows.length,
    usual: [sorted[2], sorted[sorted.length - 3]],
    fewest: sorted[0],
    most: sorted[sorted.length - 1],
    first: five(counts.slice(0, 5)),
    last: five(counts.slice(-5)),
  };
}

export const place = (n: number) => {
  const tail = n % 100 > 10 && n % 100 < 14 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th");
  return `${n}${tail}`;
};

/** What happened, never what will: the counts jump too much from paper to paper to promise the next one. */
export function historyPoints(h: ChapterHistory, size = 100): string[] {
  const [low, high] = h.usual;
  return [
    h.rare ? `${h.total} questions in ${h.papers} papers. Each paper has ${size}.` : `About ${h.average} of the ${size} questions in a paper.`,
    h.rank === 1 ? `The most asked of ${h.of} chapters.` : `${place(h.rank)} of ${h.of} chapters by number of questions.`,
    h.fewest === h.most
      ? `${h.most} questions in every paper.`
      : `Usually ${low === high ? low : `${low} to ${high}`} questions. The fewest was ${h.fewest}, the most ${h.most}.`,
    h.rare
      ? `First 5 of these papers: ${h.first} in all. Last 5: ${h.last} in all.`
      : `First 5 of these ${h.papers} papers: about ${h.first} each. Last 5: about ${h.last} each.`,
  ];
}

/** One bar a paper, oldest on the left, with the average across. */
export function historyChart(h: ChapterHistory): FigurePicture {
  const [left, right, ground, room] = [4, 438, 226, 180];
  const slot = (right - left) / h.counts.length;
  const up = (n: number) => (n / h.most) * room;
  const bars = h.counts.map((n, i): Shape => {
    const [x, top] = [left + slot * i + slot * 0.14, ground - up(n)];
    const wide = slot * 0.72;
    return { type: "poly", at: [[x, top], [x + wide, top], [x + wide, ground], [x, ground]], fill: 0, step: i + 1, grow: true };
  });
  const middle = (i: number) => left + slot * (i + 0.5);
  // Every second year, so they do not touch; not the first, which can have one bar only.
  const years = [...new Set(h.years)].filter((_, i) => i % 2 === 1).map((y) => {
    const at = h.years.flatMap((v, i) => (v === y ? [middle(i)] : []));
    return words(sum(at) / at.length, ground + 20, `${y}`);
  });
  const [most, end] = [h.counts.indexOf(h.most), h.counts.length + 1];
  const level = ground - up(sum(h.counts) / h.counts.length);
  return figure(
    `Questions from this chapter in each of ${h.papers} papers, ${h.years[0]} to ${h.years[h.years.length - 1]}: ${h.counts.join(", ")}. The average is about ${h.average}.`,
    260,
    bars,
    line([left, ground], [right, ground]),
    years,
    words(middle(most), ground - room - 18, `${h.most}`, { bold: true, step: most + 1 }),
    line([left, level], [right + 8, level], { dashed: true, step: end }),
    words(right + 14, level - 12, "average", { side: "start", step: end }),
    words(right + 14, level + 14, `${h.average}`, { side: "start", bold: true, step: end }),
  );
}
