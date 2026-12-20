/** Shared by the print-book builders: the exam, its subject order, the A4 page. */
import JSZip from "jszip";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getExamBySlug } from "../../src/lib/exam/examContext";
import { blueprintsForExam } from "../../src/lib/mocks/blueprints";
import { A4_MARGINS, A4_PAGE, orderSubjects } from "./lib";
import { SUBJECT_ORDER } from "./orders";

export type PrintExam = { slug: string; id: string; examName: string; displayName: string };

export async function resolveExam(client: SupabaseClient, slug: string): Promise<PrintExam> {
  const entry = getExamBySlug(slug);
  if (!entry) throw new Error(`no exam "${slug}" in EXAM_REGISTRY`);
  const { data, error } = await client.from("exams").select("id").eq("name", entry.examName).single();
  if (error || !data) throw new Error(`no exams row named "${entry.examName}": ${error?.message}`);
  return { slug, id: data.id as string, examName: entry.examName, displayName: entry.displayName };
}

/** Subjects as the exam's paper prints them (its first mock blueprint), then the rest by size. */
export function subjectOrderFor(slug: string, bankSubjectsBySize: readonly string[]): string[] {
  const paper =
    SUBJECT_ORDER[slug] ??
    blueprintsForExam(slug)[0]?.sections.flatMap((s) => s.subjects) ??
    [];
  return orderSubjects(bankSubjectsBySize, paper);
}

const A4 = A4_PAGE;
const MARGINS = A4_MARGINS;
const COLS = `<w:cols w:num="2" w:space="720"/>`;

/**
 * The question paper's page on A4: 0.5" margins (a little more at the foot,
 * for the page number) and two columns. Handles both a sectPr that already
 * has a page (the paper builder: US Letter) and pandoc's bare one.
 */
export function setA4Page(xml: string): string {
  let x = xml;
  if (/<w:pgSz\b/.test(x)) {
    x = x.replace(/<w:pgSz\b[^>]*\/>/g, A4).replace(/<w:pgMar\b[^>]*\/>/g, MARGINS);
  } else {
    let n = 0;
    x = x.replace(/(<w:sectPr>\s*(?:<w:footnotePr>[\s\S]*?<\/w:footnotePr>)?)/, (m) => {
      n++;
      return m + A4 + MARGINS;
    });
    if (!n) throw new Error("no sectPr to put the A4 page in");
  }
  if (/<w:cols\b/.test(x)) x = x.replace(/<w:cols\b[^>]*?(\/>|>[\s\S]*?<\/w:cols>)/g, COLS);
  else x = x.replace(/(<w:pgMar\b[^>]*\/>)/g, `$1${COLS}`);
  return x;
}

/** Rewrite one part of a .docx. */
export async function rewriteDocx(buf: Buffer | Uint8Array, part: string, fn: (xml: string) => string): Promise<Buffer> {
  const zip = await JSZip.loadAsync(buf);
  const f = zip.file(part);
  if (!f) throw new Error(`no ${part}`);
  zip.file(part, fn(await f.async("string")));
  return zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
}

/** Where Word puts the index: a paragraph holding only this text. */
export const INDEX_MARK = "[[INDEX]]";
export const indexMarkParagraph = `<w:p><w:r><w:t>${INDEX_MARK}</w:t></w:r></w:p>`;

const xmlEsc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** A subject's heading: new page, centred, 16 pt bold, index level 1. */
export function subjectHeadingParagraph(name: string): string {
  return (
    `<w:p><w:pPr><w:pageBreakBefore/><w:keepNext/><w:spacing w:before="0" w:after="160"/><w:jc w:val="center"/><w:outlineLvl w:val="0"/></w:pPr>` +
    `<w:r><w:rPr><w:b/><w:bCs/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr><w:t xml:space="preserve">${xmlEsc(name)}</w:t></w:r></w:p>`
  );
}
