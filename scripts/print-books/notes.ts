/**
 * The print notes book (README): every /notes chapter of an exam, subject by
 * subject (each on a new page), as HTML that pandoc turns into Word with real
 * Word equations. Mirrors the Notes Book (lib/ebooks/bookHtml): per concept
 * the idea, the definition, the formula with its symbols, the worked example
 * or reference table, a Try it and the traps; Try it answers at the end of
 * each chapter. Needs pandoc on PATH.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import JSZip from "jszip";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { AuthoredExample, ChapterNote, ConceptUnit, ReferenceTable, SubtopicNote, TrapCallout } from "../../src/app/notes/_types";
import { NOTES_CHAPTER_LOADERS } from "../../src/lib/notes/chapterLoaders.generated";
import { NOTES_NAV_INDEX } from "../../src/lib/notes/notesNavIndex.generated";
import { INDEX_MARK, indexMarkParagraph, rewriteDocx, setA4Page, type PrintExam } from "./common";
import { aboutPageXml, bookTableRows, insertAbout, printName, richBlock, richInline, type AboutPage, type InThisBook } from "./lib";

export type ExamNotesChapter = {
  key: string;
  subject: string;
  /** Position in the notes registry (its teaching order); the bank book orders by it too. */
  pos: number;
  chapter: ChapterNote;
  notes: Record<string, SubtopicNote>;
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Every notes chapter of the exam, each with the bank subject its chapter name lives under. */
export async function loadExamNotes(client: SupabaseClient, exam: PrintExam): Promise<ExamNotesChapter[]> {
  const entries = NOTES_NAV_INDEX.filter((e) => e.examName === exam.examName);
  const { data: subjects, error } = await client.from("subjects").select("id, name").eq("exam_id", exam.id);
  if (error) throw error;
  const subjectName = new Map(subjects!.map((s) => [s.id as string, s.name as string]));
  const chapterSubjects = new Map<string, Set<string>>();
  for (let i = 0; i < subjects!.length; i += 100) {
    const { data, error: e } = await client.from("chapters").select("name, subject_id").in("subject_id", subjects!.slice(i, i + 100).map((s) => s.id));
    if (e) throw e;
    for (const c of data!) {
      const set = chapterSubjects.get(c.name as string) ?? new Set<string>();
      set.add(subjectName.get(c.subject_id as string)!);
      chapterSubjects.set(c.name as string, set);
    }
  }

  const loaded: (ExamNotesChapter & { route: string; display: string })[] = [];
  for (const [pos, e] of entries.entries()) {
    const key = `${e.subjectRoute}/${e.chapterSlug}`;
    const load = NOTES_CHAPTER_LOADERS[key];
    if (!load) throw new Error(`no chapter loader for ${key} (run npm run notes:chapter-loaders)`);
    const { chapter, notes } = await load();
    const hits = chapterSubjects.get(chapter.chapterName);
    loaded.push({ key, pos, chapter, notes, route: e.subjectRoute, display: e.subjectDisplay, subject: hits?.size === 1 ? [...hits][0] : "" });
  }
  // a chapter whose name is not in the bank takes its route's subject
  for (const l of loaded) {
    if (l.subject) continue;
    const votes = new Map<string, number>();
    for (const o of loaded) if (o.route === l.route && o.subject) votes.set(o.subject, (votes.get(o.subject) ?? 0) + 1);
    l.subject = [...votes].sort((a, b) => b[1] - a[1])[0]?.[0] ?? l.display.replace(new RegExp(`^${exam.examName}\\s+`), "");
  }
  return loaded.map(({ route: _r, display: _d, ...rest }) => rest);
}

function options(opts?: string[]): string {
  return (opts ?? []).map((o, i) => `<p>(${String.fromCharCode(97 + i)}) ${richInline(o)}</p>`).join("");
}

function example(ex: AuthoredExample, withAnswer: boolean): string {
  let h = richBlock(ex.prompt) + options(ex.options);
  if (withAnswer) {
    h += `<ol>${ex.steps.map((s) => `<li>${richInline(s.replace(/\n+/g, " "))}</li>`).join("")}</ol>`;
    h += `<p><strong>Answer:</strong> ${richInline(ex.answer.replace(/\n+/g, " "))}</p>`;
  }
  return h;
}

function table(t: ReferenceTable): string {
  const head = `<thead><tr>${t.columns.map((c) => `<th>${richInline(c)}</th>`).join("")}</tr></thead>`;
  const body = t.rows
    .map((r) => {
      const row = `<tr>${r.cells.map((c) => `<td>${richInline(c)}</td>`).join("")}</tr>`;
      const note = r.noteAmber ? `<tr><td colspan="${t.columns.length}"><em>Note: ${richInline(r.noteAmber)}</em></td></tr>` : "";
      return row + note;
    })
    .join("");
  return `<table>${head}<tbody>${body}</tbody></table>` + (t.caption ? `<p><em>${richInline(t.caption)}</em></p>` : "");
}

function traps(ts: TrapCallout[]): string {
  return ts.map((t) => `<p><strong>Trap: ${richInline(t.title)}.</strong> ${richInline(t.body.replace(/\n+/g, " "))}</p>`).join("");
}

function concept(c: ConceptUnit, tryNo: number | null): string {
  let h = `<h4>${esc(c.name)}</h4>` + richBlock(c.intuition);
  if (c.definition.trim()) h += richBlock(c.definition);
  if (c.kind === "formula") {
    if (c.formula) {
      h += `<p><strong>${richInline(c.formula.label)}</strong></p><p>\\[${esc(c.formula.latex)}\\]</p>`;
      if (c.formula.symbols?.length) h += `<ul>${c.formula.symbols.map((s) => `<li>${richInline(s.symbol)}: ${richInline(s.meaning)}</li>`).join("")}</ul>`;
    }
    h += `<p><strong>Worked example</strong></p>` + example(c.authoredExample, true);
  } else {
    h += table(c.table);
  }
  if (tryNo !== null && c.selfCheckExample) {
    h += `<p><strong>Try it ${tryNo}</strong></p>` + example(c.selfCheckExample, false) + `<p><em>Answer at the end of the chapter.</em></p>`;
  }
  return h + traps(c.traps ?? []);
}

/** The book as HTML: subjects (h1), chapters numbered through the book (h2), subtopics (h3), concepts (h4). */
export function notesHtml(title: string, chapters: readonly ExamNotesChapter[], subjectOrder: readonly string[]): { html: string; chapters: number; concepts: number } {
  const parts: string[] = [];
  let concepts = 0;
  let chapterNo = 0;
  for (const subject of subjectOrder) {
    const chs = chapters.filter((c) => c.subject === subject);
    if (!chs.length) continue;
    parts.push(`<h1>${esc(subject)}</h1>`);
    for (const { chapter: meta, notes } of chs) {
      chapterNo++;
      parts.push(`<h2>${chapterNo}. ${esc(printName(meta.chapterName))}</h2>`);
      const answers: string[] = [];
      let n = 0;
      for (const slug of meta.subtopicOrder) {
        const note = notes[slug];
        if (!note) throw new Error(`${meta.chapterName}: no note for ${slug}`);
        parts.push(`<h3>${esc(printName(note.title))}</h3>`);
        if (note.oneLineDefinition) parts.push(`<p><em>${esc(note.oneLineDefinition)}</em></p>`);
        for (const c of note.concepts) {
          concepts++;
          const num = c.selfCheckExample ? ++n : null;
          if (num !== null) answers.push(`<p><strong>Try it ${num}</strong></p>` + example(c.selfCheckExample!, true));
          parts.push(concept(c, num));
        }
      }
      if (answers.length) parts.push(`<h3>Answers to Try it: ${esc(printName(meta.chapterName))}</h3>` + answers.join(""));
    }
  }
  const missing = chapters.filter((c) => !subjectOrder.includes(c.subject));
  if (missing.length) throw new Error(`notes chapters with no subject in the order: ${missing.map((c) => c.key).join(", ")}`);
  return {
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title></head><body>${parts.join("\n")}</body></html>`,
    chapters: chapterNo,
    concepts,
  };
}

// ── the Word styles: the question paper's look ──────────────────────────────

const FONT = `<w:rFonts w:ascii="Cambria" w:hAnsi="Cambria" w:eastAsia="Cambria" w:cs="Nirmala UI"/>`;
const KEEP = "<w:keepNext/><w:keepLines/>";

function style(s: string, id: string, ppr: string, rpr = ""): string {
  const re = new RegExp(`(<w:style [^>]*w:styleId="${id}"[\\s\\S]*?)</w:style>`);
  const m = re.exec(s);
  if (!m) throw new Error(`reference doc has no style ${id}`);
  const body = m[1].replace(/<w:pPr>[\s\S]*?<\/w:pPr>|<w:pPr\s*\/>/g, "").replace(/<w:rPr>[\s\S]*?<\/w:rPr>|<w:rPr\s*\/>/g, "");
  return s.slice(0, m.index) + body + (ppr ? `<w:pPr>${ppr}</w:pPr>` : "") + (rpr ? `<w:rPr>${rpr}</w:rPr>` : "") + "</w:style>" + s.slice(m.index + m[0].length);
}

export function referenceStyles(xml: string): string {
  let s = xml.replace(/<w:rFonts [^>]*\/>/g, FONT).replace(/<w:color [^>]*\/>/g, "");
  s = s.replace(/(<w:rPrDefault>[\s\S]*?)<w:sz w:val="24"\s*\/>\s*<w:szCs w:val="24"\s*\/>/, `$1<w:sz w:val="20"/><w:szCs w:val="20"/>`);
  s = s.replace(/(<w:pPrDefault>[\s\S]*?)<w:spacing w:after="200"\s*\/>/, `$1<w:spacing w:after="60"/>`);
  const size = (hp: number) => `<w:sz w:val="${hp}"/><w:szCs w:val="${hp}"/>`;
  s = style(s, "Title", `${KEEP}<w:spacing w:before="0" w:after="240"/><w:jc w:val="center"/>`, `${FONT}<w:b/><w:bCs/>${size(36)}`);
  s = style(s, "BodyText", `<w:spacing w:before="0" w:after="60"/>`);
  s = style(s, "Compact", `<w:spacing w:before="0" w:after="20"/>`);
  s = style(s, "Heading1", `${KEEP}<w:spacing w:before="0" w:after="160"/><w:jc w:val="center"/><w:outlineLvl w:val="0"/>`, `${FONT}<w:b/><w:bCs/>${size(32)}`);
  s = style(
    s,
    "Heading2",
    `${KEEP}<w:pBdr><w:bottom w:val="single" w:sz="8" w:space="1" w:color="000000"/></w:pBdr><w:spacing w:before="240" w:after="80"/><w:outlineLvl w:val="1"/>`,
    `${FONT}<w:b/><w:bCs/>${size(28)}`
  );
  s = style(
    s,
    "Heading3",
    `${KEEP}<w:pBdr><w:bottom w:val="single" w:sz="4" w:space="1" w:color="999999"/></w:pBdr><w:spacing w:before="160" w:after="40"/><w:outlineLvl w:val="2"/>`,
    `${FONT}<w:b/><w:bCs/>${size(24)}`
  );
  return style(s, "Heading4", `${KEEP}<w:spacing w:before="120" w:after="20"/><w:outlineLvl w:val="3"/>`, `${FONT}<w:b/><w:bCs/>${size(21)}`);
}

const BORDERS =
  "<w:tblBorders>" +
  ["top", "left", "bottom", "right", "insideH", "insideV"].map((e) => `<w:${e} w:val="single" w:sz="4" w:space="0" w:color="808080"/>`).join("") +
  "</w:tblBorders>";

/** pandoc's document -> A4, two columns, each subject on a new page, the index mark before the first, gridlines. */
export function finishNotesXml(xml: string): string {
  let x = setA4Page(xml);
  x = x.replace(/<w:pStyle w:val="Heading1"\s*\/>/g, (m) => m + "<w:pageBreakBefore/>");
  const h1 = x.indexOf(`w:val="Heading1"`);
  if (h1 < 0) throw new Error("no subject headings");
  const p = x.lastIndexOf("<w:p>", h1);
  x = x.slice(0, p) + indexMarkParagraph + x.slice(p);
  x = x.replace(/<w:tblBorders>[\s\S]*?<\/w:tblBorders>/g, "");
  x = x.replace(/(<w:tblPr>[\s\S]*?)(<w:tblLook\b|<\/w:tblPr>)/g, (_m, a: string, b: string) => a + BORDERS + b);
  if (!x.includes(INDEX_MARK)) throw new Error("index mark lost");
  return x;
}

export async function buildNotes(
  exam: PrintExam,
  chapters: readonly ExamNotesChapter[],
  subjectOrder: readonly string[],
  about?: AboutPage
): Promise<{ docx: Buffer; summary: string }> {
  const title = `${exam.displayName} Notes: All Subjects`;
  const { html, chapters: n, concepts } = notesHtml(title, chapters, subjectOrder);
  const dir = mkdtempSync(join(tmpdir(), "print-notes-"));
  try {
    const ref = join(dir, "ref.docx");
    writeFileSync(ref, execFileSync("pandoc", ["--print-default-data-file", "reference.docx"], { maxBuffer: 1 << 26 }));
    writeFileSync(ref, await rewriteDocx(readFileSync(ref), "word/styles.xml", referenceStyles));
    const src = join(dir, "notes.html");
    const out = join(dir, "notes.docx");
    writeFileSync(src, html);
    execFileSync("pandoc", ["-f", "html+tex_math_single_backslash", "-t", "docx", "--reference-doc", ref, "-o", out, src], { maxBuffer: 1 << 26 });
    const book: InThisBook = {
      title: "In this book",
      header: ["Subject", "Chapters", "Concepts"],
      rows: bookTableRows(
        chapters.map((c) => ({
          subject: c.subject,
          chapter: c.chapter.chapterName,
          n: c.chapter.subtopicOrder.reduce((a, slug) => a + (c.notes[slug]?.concepts.length ?? 0), 0),
        })),
        subjectOrder
      ),
      lines: [
        "Each chapter teaches its concepts with formulas, tables and worked examples, with Try it questions and common traps along the way. Answers to the Try it questions are at the end of each chapter.",
      ],
    };
    const docx = await rewriteDocx(readFileSync(out), "word/document.xml", (x) => {
      const done = finishNotesXml(x);
      return about ? insertAbout(done, aboutPageXml(about, book)) : done;
    });
    const xml = await (await JSZip.loadAsync(docx)).file("word/document.xml")!.async("string");
    const rawMath = (xml.match(/\\\(|\\\[/g) ?? []).length;
    if (rawMath) throw new Error(`${rawMath} maths zones left as text`);
    return {
      docx,
      summary: `${n} chapters · ${concepts} concepts · ${(xml.match(/<m:oMath>/g) ?? []).length} equations · ${(xml.match(/<w:tbl>/g) ?? []).length} tables`,
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
