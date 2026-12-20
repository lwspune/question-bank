/**
 * The print question bank (README): every PUBLIC question of an exam, subject
 * by subject (each on a new page), chapter by chapter, numbered from 1 in each
 * chapter, a passage printed once above the questions that share it, and a
 * short answer key (correct option only) after every chapter. Built by
 * buildQuestionPaper (the /browse Word download), then set to A4 with the
 * index marker and heading levels finish.ps1 reads. Read-only against the DB.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { buildQuestionPaper } from "../../src/lib/export/docxBuilder";
import type { PrintedLabel } from "../../src/lib/export/printedLabel";
import { queryQuestionsByIds, type QuestionRow } from "../../src/lib/questions/query";
import { downloadImage } from "../../src/lib/storage/images";
import { indexMarkParagraph, rewriteDocx, setA4Page, subjectHeadingParagraph, subjectOrderFor, type PrintExam } from "./common";
import {
  aboutPageXml,
  answerKeyText,
  bookTableRows,
  insertAbout,
  linkSharedContexts,
  orderChapters,
  printName,
  sortChapterQuestions,
  type AboutPage,
  type InThisBook,
} from "./lib";
import type { ExamNotesChapter } from "./notes";
import { CHAPTER_ORDER } from "./orders";

const KEY_MARK = "KEYMARKZZ";
const CH_MARK = "@@CH@@";

async function loadRows(client: SupabaseClient, examId: string): Promise<QuestionRow[]> {
  const ids: string[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await client
      .from("questions").select("id").eq("exam_id", examId).eq("visibility", "PUBLIC")
      .order("id").range(from, from + 999);
    if (error) throw error;
    ids.push(...data.map((r) => r.id as string));
    if (data.length < 1000) break;
  }
  const rows: QuestionRow[] = [];
  for (let i = 0; i < ids.length; i += 200) rows.push(...(await queryQuestionsByIds(client, ids.slice(i, i + 200))));
  if (rows.length !== ids.length) throw new Error(`loaded ${rows.length} of ${ids.length} questions`);
  return rows;
}

async function orderIndexes(client: SupabaseClient, table: "chapters" | "subtopics", ids: string[]): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await client.from(table).select("id, order_index").in("id", ids.slice(i, i + 200));
    if (error) throw error;
    for (const r of data!) out.set(r.id as string, (r.order_index as number) ?? 0);
  }
  return out;
}

/** Storage path -> bytes, six at a time with retries (79 at once dropped some). */
async function fetchImages(client: SupabaseClient, rows: QuestionRow[]): Promise<{ bytes: Map<string, Buffer>; failed: string[] }> {
  const queue = [...new Set(rows.flatMap((q) => [q.imageUrl, ...q.options.map((o) => o.imageUrl)]).filter(Boolean) as string[])];
  const bytes = new Map<string, Buffer>();
  const failed: string[] = [];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let p = queue.shift(); p; p = queue.shift()) {
        let ok = false;
        for (let attempt = 0; attempt < 3 && !ok; attempt++) {
          try {
            bytes.set(p, await downloadImage(client, p));
            ok = true;
          } catch {
            await new Promise((r) => setTimeout(r, 1000));
          }
        }
        if (!ok) failed.push(p);
      }
    })
  );
  return { bytes, failed };
}

/** Index levels for finish.ps1: a subject heading per subject, chapter headings at level 2. */
export function markHeadings(xml: string, title: string): string {
  let x = xml.split(`${KEY_MARK}. `).join("");
  // the index goes right after the title paragraph
  const t = x.indexOf(title.replace(/&/g, "&amp;"));
  if (t < 0) throw new Error("title not found");
  const end = x.indexOf("</w:p>", t) + "</w:p>".length;
  x = x.slice(0, end) + indexMarkParagraph + x.slice(end);
  let subject: string | null = null;
  let chapters = 0;
  x = x.replace(/<w:p>[\s\S]*?<\/w:p>/g, (p) => {
    const m = new RegExp(`${CH_MARK}([^@<]*)@@`).exec(p);
    if (!m) return p;
    chapters++;
    let out = p.replace(m[0], "");
    out = out.includes("<w:rPr>") && out.indexOf("<w:rPr>") < out.indexOf("</w:pPr>")
      ? out.replace(/(<w:pPr>[\s\S]*?)(<w:rPr>)/, `$1<w:outlineLvl w:val="1"/>$2`)
      : out.replace("</w:pPr>", `<w:outlineLvl w:val="1"/></w:pPr>`);
    const name = m[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    const head = name !== subject ? subjectHeadingParagraph(name) : "";
    subject = name;
    return head + out;
  });
  if (!chapters) throw new Error("no chapter headings found");
  return setA4Page(x);
}

export async function buildQbank(
  client: SupabaseClient,
  exam: PrintExam,
  notes: readonly ExamNotesChapter[],
  about?: AboutPage
): Promise<{ docx: Buffer; summary: string }> {
  const rows = await loadRows(client, exam.id);
  const chOrder = await orderIndexes(client, "chapters", [...new Set(rows.map((q) => q.chapter.id))]);
  const subOrder = await orderIndexes(client, "subtopics", [...new Set(rows.map((q) => q.subtopic?.id).filter(Boolean) as string[])]);

  const bySize = new Map<string, number>();
  for (const q of rows) bySize.set(q.subject.name, (bySize.get(q.subject.name) ?? 0) + 1);
  const subjects = subjectOrderFor(exam.slug, [...bySize].sort((a, b) => b[1] - a[1]).map(([s]) => s));

  const byChapter = new Map<string, { subject: string; name: string; orderIndex: number; notesPos: number | null; qs: QuestionRow[] }>();
  for (const q of rows) {
    const c = byChapter.get(q.chapter.id) ?? {
      subject: q.subject.name,
      name: q.chapter.name,
      orderIndex: chOrder.get(q.chapter.id) ?? 0,
      notesPos: notes.find((n) => n.subject === q.subject.name && n.chapter.chapterName === q.chapter.name)?.pos ?? null,
      qs: [],
    };
    c.qs.push(q);
    byChapter.set(q.chapter.id, c);
  }
  const chapters = orderChapters([...byChapter.values()], subjects, CHAPTER_ORDER[exam.slug]);

  const ordered: QuestionRow[] = [];
  const sectionOf = new Map<string, string>();
  const printedOf = new Map<string, PrintedLabel>();
  let linked = 0;
  chapters.forEach((ch, ci) => {
    const qs = sortChapterQuestions(linkSharedContexts(ch.qs), subOrder);
    linked += qs.filter((q) => q.setId?.startsWith("ctx:")).length;
    const label = `${CH_MARK}${ch.subject}@@${ci + 1}. ${printName(ch.name)}`;
    qs.forEach((q, i) => {
      ordered.push(q);
      sectionOf.set(q.id, label);
      printedOf.set(q.id, { number: String(i + 1), marks: null, orBefore: false });
    });
    const keyRow: QuestionRow = {
      id: `key-${ci}`,
      text: answerKeyText(qs),
      context: null,
      difficulty: qs[0].difficulty,
      solution: null,
      imageUrl: null,
      setId: null,
      questionFormat: "subjective",
      questionNumber: null,
      pyqYear: null,
      pyqMonth: null,
      pyqNote: null,
      exam: qs[0].exam,
      subject: qs[0].subject,
      chapter: qs[0].chapter,
      subtopic: null,
      options: [],
    };
    ordered.push(keyRow);
    sectionOf.set(keyRow.id, `Answer key: ${printName(ch.name)}`);
    printedOf.set(keyRow.id, { number: KEY_MARK, marks: null, orBefore: false });
  });

  const { bytes, failed } = await fetchImages(client, rows);
  if (failed.length) throw new Error(`pictures that would not download: ${failed.join(", ")}`);
  const title = `${exam.displayName} Question Bank: Chapter-wise Questions with Answer Keys`;
  const raw = await buildQuestionPaper({
    title,
    questions: ordered,
    imageBytes: bytes,
    sectionOf,
    printedOf,
    includeSourceTag: true,
    branded: false,
  } as Parameters<typeof buildQuestionPaper>[0]);
  const pyq = rows.filter((q) => q.pyqYear != null);
  const years = [...new Set(pyq.map((q) => q.pyqYear as number))].sort((a, b) => a - b);
  const book: InThisBook = {
    title: "In this book",
    header: ["Subject", "Chapters", "Questions"],
    rows: bookTableRows(
      chapters.map((c) => ({ subject: c.subject, chapter: c.name, n: c.qs.length })),
      subjects
    ),
    lines: [
      "Questions are grouped by subject and chapter. The answer key is at the end of each chapter.",
      ...(pyq.length
        ? [`${pyq.length} questions are from past ${exam.displayName} papers (${years.join(" and ")}) and carry their year, for example [${exam.displayName} ${years[0]}]. The other ${rows.length - pyq.length} are practice questions.`]
        : []),
    ],
  };
  const docx = await rewriteDocx(raw, "word/document.xml", (x) => {
    const marked = markHeadings(x, title);
    return about ? insertAbout(marked, aboutPageXml(about, book)) : marked;
  });
  const noKey = rows.filter((q) => (q.questionFormat ?? "mcq") === "mcq" && !q.options.some((o) => o.isCorrect)).length;
  return {
    docx,
    summary: `${rows.length} questions · ${subjects.length} subjects · ${chapters.length} chapters · ${linked} questions under a shared passage · ${bytes.size} pictures · ${noKey} MCQs with no key`,
  };
}
