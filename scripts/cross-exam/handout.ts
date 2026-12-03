/**
 * Student handout (Word): "<chapter>: the book questions NDA has asked".
 *
 *   npm run twins:handout -- --chapter=<board chapter uuid> --chapter-no=3 --out=<file.docx> [--topic=trigonometry]
 *
 * One board chapter, every book question with a settled exam twin (migration
 * 0220, `exam_twins`), and the entrance papers that asked it, one table per
 * topic in book order. The FORMAT is the owner's edit of 2026-12-03 (README
 * section G): the overview and the tables only, no NDA questions in full and
 * no answers. Read-only; reads PUBLIC rows with the service role.
 *
 * The order, labels and counts are the pure model in
 * src/lib/crossExam/handout.ts (tests/cross-exam-handout.test.ts); this file
 * only reads and lays out. Maths goes through the Word export's own OMML path
 * (`mathRuns` + `finalize`), so formulas are real Word equations.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import {
  AlignmentType, BorderStyle, Document, Footer, PageNumber, Paragraph, ShadingType,
  Table, TableCell, TableRow, TextRun, WidthType, type ParagraphChild,
} from "docx";
import { finalize, mathRuns, type Builder } from "../../src/lib/export/docxBuilder";
import {
  boardLabel, buildHandoutModel, topicWord,
  type HandoutBoardQuestion, type HandoutTarget, type HandoutTwin,
} from "../../src/lib/crossExam/handout";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const CHAPTER = arg("chapter");
const CHAPTER_NO = arg("chapter-no");
const OUT = arg("out");
if (!CHAPTER || !CHAPTER_NO || !OUT) {
  console.error("usage: npm run twins:handout -- --chapter=<uuid> --chapter-no=<n> --out=<file.docx> [--topic=<word>]");
  process.exit(2);
}

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
  auth: { persistSession: false },
});
const CHUNK = 100; // ids per .in(): the filter rides in the URL

type ChapterRow = { name: string; subjects: { name: string; exams: { name: string } } };

async function load() {
  const { data: chapter, error: e0 } = await db
    .from("chapters").select("name, subjects(name, exams(name))").eq("id", CHAPTER!).single();
  if (e0) throw e0;

  const { data: rows, error: e1 } = await db
    .from("questions")
    .select("id, question_number, context, text, section_seq, subtopics(name)")
    .eq("chapter_id", CHAPTER!).eq("visibility", "PUBLIC");
  if (e1) throw e1;
  if ((rows ?? []).length >= 1000) throw new Error("chapter has 1000+ rows: page this read");
  const board: HandoutBoardQuestion[] = (rows as unknown as (Omit<HandoutBoardQuestion, "subtopic"> & { subtopics: { name: string } | null })[])
    .map(({ subtopics, ...q }) => ({ ...q, subtopic: subtopics?.name ?? "Other" }));

  const twins: HandoutTwin[] = [];
  const ids = board.map((b) => b.id);
  for (let i = 0; i < ids.length; i += CHUNK) {
    const { data, error } = await db
      .from("exam_twins").select("source_question_id, target_question_id, kind")
      .in("source_question_id", ids.slice(i, i + CHUNK));
    if (error) throw error;
    for (const t of data ?? []) twins.push({ source: t.source_question_id, target: t.target_question_id, kind: t.kind });
  }

  const targets: HandoutTarget[] = [];
  const tids = [...new Set(twins.map((t) => t.target))];
  for (let i = 0; i < tids.length; i += CHUNK) {
    const { data, error } = await db
      .from("questions").select("id, pyq_year, pyq_note, question_number, exams(name), subjects(name)")
      .in("id", tids.slice(i, i + CHUNK));
    if (error) throw error;
    for (const t of data as unknown as (Omit<HandoutTarget, "exam" | "subject"> & { exams: { name: string }; subjects: { name: string } })[]) {
      targets.push({ id: t.id, pyq_year: t.pyq_year, pyq_note: t.pyq_note, question_number: t.question_number, exam: t.exams.name, subject: t.subjects.name });
    }
  }
  return { chapter: chapter as unknown as ChapterRow, board, twins, targets };
}

// ---------- layout (owner's format, 2026-12-03)
const A4 = { width: 11906, height: 16838 };
const MARGIN = 720; // 0.5"
const NAVY = "0F1D4A";
const BLUE = "1D4ED8";
const GREY = "44506B";
const BORDER = { style: BorderStyle.SINGLE, size: 4, color: "B0B8C8" } as const;
const BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };
const WIDTHS = { book: 22, question: 46, papers: 32 };

const para = (children: ParagraphChild[], extra: Record<string, unknown> = {}) =>
  new Paragraph({ children, spacing: { after: 80 }, ...extra });
const text = (t: string, opts: { bold?: boolean } = {}) => new TextRun({ text: t, bold: opts.bold });

function cell(children: Paragraph[], pct: number, header = false): TableCell {
  return new TableCell({
    width: { size: pct, type: WidthType.PERCENTAGE },
    borders: BORDERS,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    shading: header ? { type: ShadingType.CLEAR, color: "auto", fill: "E8EEFB" } : undefined,
    children,
  });
}

async function main() {
  const { chapter, board, twins, targets } = await load();
  const m = buildHandoutModel({ board, twins, targets, chapterNo: CHAPTER_NO! });
  const exam = m.exam;
  const topic = arg("topic") ?? topicWord(chapter.name);
  const builder: Builder = { ommlByIndex: [] };
  const children: (Paragraph | Table)[] = [];

  children.push(new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { after: 80 },
    children: [new TextRun({ text: `${chapter.name}: the book questions ${exam} has asked`, bold: true, size: 36, color: NAVY })],
  }));
  children.push(new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { after: 240 },
    children: [new TextRun({
      text: `${boardLabel(chapter.subjects.exams.name)} ${chapter.subjects.name}, Chapter ${CHAPTER_NO}  ·  ${exam} ${m.subjects.join(" and ")} papers ${m.years.first} to ${m.years.last}`,
      size: 22, color: GREY,
    })],
  }));
  children.push(para([
    text(`This chapter has ${m.counts.total} questions. `),
    text(`${m.counts.matched} of them match a question from an ${exam} paper. `, { bold: true }),
    text(`In ${m.counts.strong} of these, ${exam} asked the same question, or the same question with new numbers. So a large part of ${exam} ${topic} is already in your textbook.`),
  ]));
  children.push(para([text("How to read the labels:", { bold: true })], { spacing: { before: 120, after: 60 } }));
  for (const [k, d] of [
    ["Exact", `${exam} asked the same question.`],
    ["New numbers", "the same question, with different numbers or angles."],
    ["Same method", "a different question that you solve the same way."],
  ] as const) {
    children.push(new Paragraph({ bullet: { level: 0 }, spacing: { after: 40 }, children: [text(`${k}: `, { bold: true }), text(d)] }));
  }
  children.push(para([text(`How to use this sheet: solve the book question first. Then try the ${exam} question.`)], { spacing: { before: 120, after: 80 } }));

  children.push(new Paragraph({
    spacing: { before: 360, after: 160 },
    children: [new TextRun({ text: `Book questions and the ${exam} questions they match`, bold: true, size: 30, color: NAVY })],
  }));
  for (const s of m.sections) {
    children.push(new Paragraph({
      spacing: { before: 240, after: 100 }, keepNext: true,
      children: [new TextRun({ text: `${s.subtopic} (${s.rows.length} of ${s.total} book questions)`, bold: true, size: 24, color: BLUE })],
    }));
    const header = new TableRow({
      tableHeader: true,
      children: ([["Book question", WIDTHS.book], ["Question", WIDTHS.question], [`Asked in ${exam}`, WIDTHS.papers]] as const)
        .map(([t, w]) => cell([para([text(t, { bold: true })])], w, true)),
    });
    const rows = s.rows.map((r) => new TableRow({
      cantSplit: true,
      children: [
        cell([para([text(r.label, { bold: true })])], WIDTHS.book),
        cell([para(mathRuns(r.statement, builder))], WIDTHS.question),
        cell(r.papers.map((pp) => para([text(`${pp.label}: `, { bold: pp.strong }), text(pp.paper)], { spacing: { after: 20 } })), WIDTHS.papers),
      ],
    }));
    children.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: [header, ...rows] }));
  }

  const doc = new Document({
    creator: "PYQ Vault",
    title: `${chapter.name}: the book questions ${exam} has asked`,
    styles: { default: { document: { run: { font: "Cambria", size: 21 } } } },
    sections: [{
      properties: { page: { size: A4, margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } } },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: "PYQ Vault  ·  www.pyqvault.com  ·  Page ", size: 16, color: "6B7488" }),
              new TextRun({ children: [PageNumber.CURRENT], size: 16, color: "6B7488" }),
            ],
          })],
        }),
      },
      children,
    }],
  });
  writeFileSync(OUT!, await finalize(doc, builder));
  console.log(JSON.stringify({ chapter: chapter.name, exam, ...m.counts, sections: m.sections.length, maths: builder.ommlByIndex.length, out: OUT }));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
