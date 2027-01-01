import { yearlyChart, yearlyHistory, yearlyPoints } from "../yearlyHistory";
import type { LessonSession, Slide } from "../types";
import { idea, type Asked } from "../write";

/** An MHT-CET paper has 50 questions in each subject. */
const PAPER = 50;
type Table = { rows: readonly { chapter: string; counts: number[] }[]; papers: readonly { year: number }[] };

/** The two "why it matters" slides of a CET chapter opener. A chapter with no repeated type has one. */
export function cetMatters({ rows, papers }: Table, sessions: readonly LessonSession[], asked: readonly Asked[] = []): Slide[] {
  const h = yearlyHistory(rows, papers, sessions[0].chapter);
  const keeps = asked.map((a) => `${a.says}: in ${a.papers} papers.${sessions.length > 1 ? ` Session ${a.session}.` : ""}`);
  return [idea("Why this chapter matters", undefined, yearlyPoints(h, PAPER), yearlyChart(h)), ...(keeps.length ? [idea("What it keeps asking", undefined, keeps)] : [])];
}
