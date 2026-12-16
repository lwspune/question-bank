/**
 * MPSC Group B & C sittings for the mock builder — DERIVED from
 * scripts/mpsc/config.ts, the registry the ingestion stamps into
 * `questions.source_file`, so the two cannot drift.
 *
 * source_file-keyed, not year+month: `pyq_month` is NULL on every MPSC row, and
 * one pyq_year carries both a Group B and a Group C paper.
 *
 * Grace comes from each paper's official final key (`data/<id>.key.json`,
 * `cancelled`), plus any question whose key the owner judged doubtful
 * (config.ts `notices`: the key is kept, a notice heads the solution, and the
 * mock awards the question to everyone; owner 2026-11-02). A cancelled question has no correct option; the Commission
 * awarded it to every candidate, so the mock does the same — the question stays
 * printed in its place, exactly as a candidate sat it. The same numbers drive
 * the `cancelled_note` on the rows (scripts/mpsc/commit.ts), so a mismatch
 * between the two would mean one of them was edited by hand.
 *
 * Pure apart from the default key loader. Unit-tested in
 * tests/mock-mpsc-sittings.test.ts.
 */

import { existsSync, readFileSync } from "node:fs";
import type { OptionLabel } from "../../src/lib/mocks/answers";
import type { MockPaperBlueprint } from "../../src/lib/mocks/blueprints";
import { dataPath, EXAMS, MAINS_PAPERS, PAPERS, QUESTIONS_PER_PAPER, SSP_CSAT_PAPERS, type Paper } from "../mpsc/config";

export type MpscSitting = {
  /** The config paper id ("2019-b") — the `--only` key. */
  key: string;
  sourceFile: string;
  year: number;
  slug: string;
  title: string;
  /** Question numbers the official key cancelled — awarded to all. */
  graceNumbers: number[];
  /** Question number -> marks per option, from the final key's graded grid (CSAT Decision Making). */
  optionMarks?: Record<number, Record<OptionLabel, number>>;
  /** Question numbers the paper printed no penalty for (config.ts `noPenalty`). */
  noPenaltyNumbers?: number[];
  /** Why this paper cannot be a whole mock (a question held PRIVATE): it is not shipped. */
  hold?: string;
};

type PaperLike = {
  id: string;
  pyqYear: number;
  pyqNote: string;
  sourceFile: string;
  /** Questions in the paper when not 100 (Agriculture 2011 and 2012 have 200). */
  questions?: number;
  /** Owner-settled doubtful keys: the key is kept, the question is graced (2026-11-02). */
  notices?: Record<number, unknown>;
  noPenalty?: number[];
  /** Questions held PRIVATE (config.ts `holdPrivate`): the mock is held, never shipped short. */
  holdPrivate?: Record<number, string>;
};

/**
 * The CSAT sittings that have mocks: every configured booklet but 2022, which the
 * owner dropped (2026-09-30) and which is not in the bank.
 */
export const CSAT_MOCK_PAPERS = SSP_CSAT_PAPERS.filter((p) => p.pyqYear !== 2022);

/**
 * Group B & C papers split by blueprint: the single-stage Group C papers of
 * 2015-2016 (200 questions) build on MPSC_GBC_200_PAPER; the 2017 Group C
 * booklets carry a Marathi and an English section (their chapter list names
 * them) and build on MPSC_GBC_LANG_PAPER; every other paper builds on
 * MPSC_GBC_PAPER.
 */
export const GBC_200_PAPERS = PAPERS.filter((p) => p.questions === 200);
export const GBC_LANGUAGE_PAPERS = PAPERS.filter((p) => p.questions !== 200 && p.chapters?.Marathi);
export const GBC_GS_PAPERS = PAPERS.filter((p) => p.questions !== 200 && !p.chapters?.Marathi);

/** "2019-b" → "mpsc-2019-b". The paper id is unique per sitting. */
export function mpscMockSlug(id: string): string {
  return `mpsc-${id}`;
}

/**
 * "MPSC Group B Prelims 2019 (24 Mar 2019)". The date is kept because MPSC's
 * year label and the sitting date can differ (the 2020 paper was sat in 2021).
 * Brackets, not a dash: visible text carries no em dash (owner, 2026-12-08).
 */
export function mpscMockTitle(pyqYear: number, pyqNote: string): string {
  const [group, date] = pyqNote.split(" · ");
  return `MPSC ${group} Prelims ${pyqYear}${date ? ` (${date})` : ""}`;
}

/**
 * "MPSC Group C (Tax Assistant) Exam 2015 (7 Jun 2015)": the 200-question papers
 * were the whole selection exam, not a prelims.
 */
export function gbcExamMockTitle(pyqYear: number, pyqNote: string): string {
  const [group, date] = pyqNote.split(" · ");
  return `MPSC ${group} Exam ${pyqYear}${date ? ` (${date})` : ""}`;
}

/**
 * "MPSC State Services Prelims 2020, GS Paper I (21 Mar 2021)", the same shape
 * as the CSAT titles. The pyqNote is "<paper> · <date>" for these papers, not
 * "<group> · <date>".
 */
export function sspMockTitle(pyqYear: number, pyqNote: string): string {
  const [paper, date] = pyqNote.split(" · ");
  return `MPSC State Services Prelims ${pyqYear}, ${paper}${date ? ` (${date})` : ""}`;
}

/**
 * "MPSC Forest Service Prelims 2014 (27 Apr 2014)". The pyqNote is
 * "<exam> · <date>" for the Forest and Agriculture papers; the date sits in
 * brackets because visible text carries no em dash (owner, 2026-10-05).
 */
export function serviceMockTitle(pyqYear: number, pyqNote: string): string {
  const [exam, date] = pyqNote.split(" · ");
  return `MPSC ${exam} ${pyqYear}${date ? ` (${date})` : ""}`;
}

/**
 * "MPSC State Services Prelims 2021, CSAT Paper II (23 Jan 2022)". No dash in
 * visible text (owner, 2026-10-05); the date sits in brackets.
 */
export function sspCsatMockTitle(pyqYear: number, pyqNote: string): string {
  const [paper, date] = pyqNote.split(" · ");
  return `MPSC State Services Prelims ${pyqYear}, ${paper}${date ? ` (${date})` : ""}`;
}

const LABELS: OptionLabel[] = ["A", "B", "C", "D"];

/** The final key's per-option grid (keys.ts `graded`, Set A order); {} when it has none. */
function readGraded(id: string): Record<string, number[]> {
  const file = dataPath(id, "key");
  if (!existsSync(file)) return {};
  return (JSON.parse(readFileSync(file, "utf8")) as { graded?: Record<string, number[]> }).graded ?? {};
}

function readCancelled(id: string): number[] {
  const key = JSON.parse(readFileSync(dataPath(id, "key"), "utf8")) as { cancelled?: number[] };
  return key.cancelled ?? [];
}

function heldNote(p: PaperLike, last: number): string | undefined {
  const held = Object.keys(p.holdPrivate ?? {}).map(Number).sort((a, b) => a - b);
  if (!held.length) return undefined;
  return `${last - held.length}/${last}: ${held.map((n) => `Q${n}`).join(", ")} held PRIVATE (config.ts holdPrivate)`;
}

export function deriveMpscSittings(
  papers: readonly PaperLike[],
  cancelledFor: (id: string) => number[] = readCancelled,
  titleFor: (pyqYear: number, pyqNote: string) => string = mpscMockTitle,
  gradedFor: (id: string) => Record<string, number[]> = readGraded
): MpscSitting[] {
  return papers.map((p) => {
    const noticed = Object.keys(p.notices ?? {}).map(Number);
    const graceNumbers = [...new Set([...cancelledFor(p.id), ...noticed])].sort((a, b) => a - b);
    const last = p.questions ?? QUESTIONS_PER_PAPER;
    const bad = graceNumbers.filter((n) => !Number.isInteger(n) || n < 1 || n > last);
    if (bad.length) {
      throw new Error(`MPSC ${p.id}: grace question number(s) ${bad.join(", ")} outside 1-${last}`);
    }
    const graded = Object.entries(gradedFor(p.id));
    for (const [n, marks] of graded) {
      if (marks.length !== LABELS.length) throw new Error(`MPSC ${p.id} Q${n}: graded grid has ${marks.length} marks, not 4`);
    }
    const optionMarks = Object.fromEntries(
      graded.map(([n, marks]) => [Number(n), Object.fromEntries(LABELS.map((l, i) => [l, marks[i]]))])
    ) as Record<number, Record<OptionLabel, number>>;
    return {
      key: p.id,
      sourceFile: p.sourceFile,
      year: p.pyqYear,
      slug: mpscMockSlug(p.id),
      title: titleFor(p.pyqYear, p.pyqNote),
      graceNumbers,
      ...(graded.length ? { optionMarks } : {}),
      ...(p.noPenalty?.length ? { noPenaltyNumbers: [...p.noPenalty].sort((a, b) => a - b) } : {}),
      ...(heldNote(p, last) ? { hold: heldNote(p, last) } : {}),
    };
  });
}

/**
 * The Group B Mains papers of 2019-2023 (scripts/mpsc lane, owner 2026-12-16):
 * the common Paper 1 on the Group B Combined row, each post's Paper 2 on its own
 * row. The older language booklets build from scripts/mocks/mpscMainsSittings.ts.
 */
export const MAINS_MOCK_PAPERS = MAINS_PAPERS;

const MAINS_ROW_SLUG: Record<string, string> = {
  gbm: "mpsc-group-b-combined-mains",
  psim: "mpsc-psi-mains",
  stim: "mpsc-sti-mains",
  asom: "mpsc-aso-mains",
  gcm: "mpsc-group-c-combined-mains",
};

/** "PSI Mains 2020 · Paper 2 · 25 Sep 2022" → "MPSC PSI Mains 2020, Paper 2 (25 Sep 2022)". */
export function mpscMainsMockTitle(_pyqYear: number, pyqNote: string): string {
  const [group, paper, date] = pyqNote.split(" · ");
  return `MPSC ${group}, ${paper}${date ? ` (${date})` : ""}`;
}

/**
 * One blueprint per paper, read off the booklet covers (README "Group B Mains
 * 2019-2023"): 100 questions in 1 hour with a quarter of a question's marks off
 * a wrong answer; papers up to 2019 carry 100 marks, the later ones 200. One
 * section: the booklet prints no subject headings.
 */
export function mpscMainsBlueprint(paper: Paper): MockPaperBlueprint {
  const no = /· Paper (\d) ·/.exec(paper.pyqNote)?.[1];
  const slug = MAINS_ROW_SLUG[paper.exam];
  const name = EXAMS[paper.exam].name;
  if (!no || !slug || !paper.chapters) throw new Error(`MPSC Mains ${paper.id}: not a Group B Mains paper`);
  const correct = paper.marksPerQuestion ?? (paper.pyqYear <= 2019 ? 1 : 2);
  return {
    code: `paper-${no}`,
    examName: name,
    examSlug: slug,
    paperLabel: `Paper ${no}`,
    durationSecs: 60 * 60,
    marking: { correct, wrong: -correct / 4 },
    sections: [{ key: "paper", label: `Paper ${no}`, subjects: Object.keys(paper.chapters), count: QUESTIONS_PER_PAPER }],
  };
}
