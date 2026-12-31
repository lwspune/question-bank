/**
 * CBSE Classes 6 to 9 (2026-12-31): the new NCERT books, one outline file per
 * chapter in data/middle/<id>.json. An outline is written beside the chapter's
 * draft, so 167 chapters never have to be typed into config.ts by hand.
 *
 * Pure except for `middleChapters` / `middleSections`, which read that folder.
 * Spec: tests/ncert-middle.test.ts. Runbook: CLASS_6_9.md.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Chapter } from "./config";
import type { SBQuestion, SectionSpec } from "./lib";

export const MIDDLE_SOURCE = "C:\\Vilas\\PYQVault\\PYQs\\CBSE\\NCERT_6_9";

type Cls = 6 | 7 | 8 | 9;
type Book = { cls: Cls; subject: "Mathematics" | "Science" | "Social Science"; title: string; chapters: number; offset: number; tag: string };

/** NCERT book code -> book. `offset` = chapters in the earlier part, for books that restart at 1. */
export const BOOKS: Record<string, Book> = {
  iemh1: { cls: 9, subject: "Mathematics", title: "Ganita Manjari, Part I", chapters: 8, offset: 0, tag: "Ma" },
  iemh2: { cls: 9, subject: "Mathematics", title: "Ganita Manjari, Part II", chapters: 6, offset: 8, tag: "Mb" },
  iesc1: { cls: 9, subject: "Science", title: "Exploration", chapters: 13, offset: 0, tag: "Sc" },
  iest1: { cls: 9, subject: "Social Science", title: "Understanding Society: India and Beyond, Part I", chapters: 9, offset: 0, tag: "Sa" },
  iest2: { cls: 9, subject: "Social Science", title: "Understanding Society: India and Beyond, Part II", chapters: 6, offset: 9, tag: "Sb" },
  fegp1: { cls: 6, subject: "Mathematics", title: "Ganita Prakash", chapters: 10, offset: 0, tag: "Ma" },
  fecu1: { cls: 6, subject: "Science", title: "Curiosity", chapters: 12, offset: 0, tag: "Sc" },
  fees1: { cls: 6, subject: "Social Science", title: "Exploring Society: India and Beyond", chapters: 14, offset: 0, tag: "Sa" },
  gegp1: { cls: 7, subject: "Mathematics", title: "Ganita Prakash, Part I", chapters: 8, offset: 0, tag: "Ma" },
  gegp2: { cls: 7, subject: "Mathematics", title: "Ganita Prakash, Part II", chapters: 7, offset: 8, tag: "Mb" },
  gecu1: { cls: 7, subject: "Science", title: "Curiosity", chapters: 12, offset: 0, tag: "Sc" },
  gees1: { cls: 7, subject: "Social Science", title: "Exploring Society: India and Beyond, Part I", chapters: 12, offset: 0, tag: "Sa" },
  gees2: { cls: 7, subject: "Social Science", title: "Exploring Society: India and Beyond, Part II", chapters: 8, offset: 12, tag: "Sb" },
  hegp1: { cls: 8, subject: "Mathematics", title: "Ganita Prakash, Part I", chapters: 7, offset: 0, tag: "Ma" },
  hegp2: { cls: 8, subject: "Mathematics", title: "Ganita Prakash, Part II", chapters: 7, offset: 7, tag: "Mb" },
  hecu1: { cls: 8, subject: "Science", title: "Curiosity", chapters: 13, offset: 0, tag: "Sc" },
  hees1: { cls: 8, subject: "Social Science", title: "Exploring Society: India and Beyond, Part I", chapters: 7, offset: 0, tag: "Sa" },
  hees2: { cls: 8, subject: "Social Science", title: "Exploring Society: India and Beyond, Part II", chapters: 8, offset: 7, tag: "Sb" },
};

/** "iemh1" + file 2 -> "c9Ma02". No id is a prefix of another followed by ".". */
export function middleId(book: string, fileNo: number): string {
  const b = BOOKS[book];
  if (!b) throw new Error(`unknown book ${book}`);
  if (fileNo < 1 || fileNo > b.chapters) throw new Error(`${book} has ${b.chapters} chapters, not ${fileNo}`);
  return `c${b.cls}${b.tag}${String(fileNo).padStart(2, "0")}`;
}

export type Outline = {
  book: string;
  /** The chapter's file in the book, 1 onwards. */
  fileNo: number;
  /** The chapter number as printed; figures and tables carry it. */
  chapterNo: number;
  chapterName: string;
  subtopics: string[];
  sections: SectionSpec[];
  /** Questions left out, and why. Never shown to a student. */
  skipped?: { ref: string; why: string }[];
};

export function toChapter(o: Outline, examIds: Record<Cls, string>): Chapter {
  const b = BOOKS[o.book];
  const id = middleId(o.book, o.fileNo);
  return {
    id,
    examId: examIds[b.cls],
    chapterName: o.chapterName,
    subjectName: b.subject,
    sourceFile: `NCERT_${o.book}_Ch${String(o.fileNo).padStart(2, "0")}.pdf`,
    pdf: join(MIDDLE_SOURCE, o.book, `${o.book}${String(o.fileNo).padStart(2, "0")}.pdf`),
    chapterNo: o.chapterNo,
    orderNo: b.offset + o.fileNo,
    note: `NCERT (CBSE Class ${b.cls}) ${b.title}, Chapter ${o.chapterNo}: ${o.chapterName}`,
    subtopics: o.subtopics,
  };
}

function outlines(dataDir: string): Outline[] {
  const dir = join(dataDir, "middle");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => {
      const o = JSON.parse(readFileSync(join(dir, f), "utf8")) as Outline;
      if (`${middleId(o.book, o.fileNo)}.json` !== f) throw new Error(`data/middle/${f}: names ${o.book} file ${o.fileNo}`);
      return o;
    });
}

export function middleChapters(dataDir: string, examIds: Record<Cls, string>): Record<string, Chapter> {
  return Object.fromEntries(outlines(dataDir).map((o) => [middleId(o.book, o.fileNo), toChapter(o, examIds)]));
}

export function middleSections(dataDir: string): Record<string, SectionSpec[]> {
  return Object.fromEntries(outlines(dataDir).map((o) => [middleId(o.book, o.fileNo), o.sections]));
}

export type Figure = { ref: string; file: string };

const FIGURE_WORDS = /(?<!significant )(?<!great )\bfig(?:ures?|s)?\b(?!\s+(?:it\s+)?out)\.?|\bshown (?:below|above|alongside|here)\b|\b(?:given|following|adjoining|adjacent) (?:figure|diagram|picture|map|graph)\b/i;

/** Everything a draft can get wrong that no later step would catch. Empty = clean. */
export function draftProblems(q: SBQuestion[], figures: Figure[]): string[] {
  const out: string[] = [];
  const refs = new Set(q.map((r) => r.ref));
  const withFigure = new Set(figures.map((f) => f.ref));
  // A row holds one image: two drawings for one question must be one SVG.
  if (withFigure.size !== figures.length)
    for (const ref of withFigure) if (figures.filter((f) => f.ref === ref).length > 1) out.push(`${ref}: two figures for one question; join them in one SVG`);
  for (const f of figures) if (!refs.has(f.ref)) out.push(`${f.ref}: a figure for a question that is not in the draft`);
  for (const r of q) {
    if (!r.solution?.trim()) out.push(`${r.ref}: no solution`);
    if (r.format !== "subjective" && !r.answer?.trim()) out.push(`${r.ref}: no answer letter`);
    const asked = `${r.context ?? ""}\n${r.stem}`;
    if (FIGURE_WORDS.test(asked) && !withFigure.has(r.ref)) out.push(`${r.ref}: names a figure but has none`);
    if (/\[(?:figure|image|picture|diagram)\b/i.test(`${asked}\n${r.solution ?? ""}`)) out.push(`${r.ref}: a bracketed figure note would show to students`);
    if (/[—–]/.test(r.solution ?? "") || / -- /.test(r.solution ?? "")) out.push(`${r.ref}: a dash in the solution (use a full stop, comma, colon or \\(-\\))`);
    if (/\b(?:NCERT|the textbook|this chapter|the chapter)\b/i.test(r.solution ?? "")) out.push(`${r.ref}: the solution talks about the book`);
  }
  return out;
}
