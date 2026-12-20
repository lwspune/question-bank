/**
 * Pure core of the print books (scripts/print-books/README.md): the question
 * bank's order and answer keys, and the notes' text-to-HTML step. Pinned by
 * tests/print-books.test.ts.
 */

/** The fields of a bank question the print book's order and key read. */
export type PrintQuestion = {
  id: string;
  context: string | null;
  setId: string | null;
  questionNumber: string | null;
  pyqYear: number | null;
  pyqNote: string | null;
  subtopic: { id: string; name: string } | null;
  questionFormat?: "mcq" | "msq" | "subjective" | "numeric";
  numericAnswer?: number | null;
  numericAnswerMax?: number | null;
  options: { label: string; isCorrect: boolean }[];
};

/** A printed heading: the taxonomy's em dashes become colons (no em dashes on the page). */
export function printName(s: string): string {
  return s.replace(/\s*—\s*/g, ": ");
}

/**
 * Many past papers' passages are stored on every question that reads them,
 * with no set. Link those (same passage, two or more questions, no set yet)
 * under one made-up set id, so the Word builder prints the passage once as
 * "Common context for questions X-Y". Call it per chapter. Returns copies.
 */
export function linkSharedContexts<T extends PrintQuestion>(qs: readonly T[]): T[] {
  const key = (c: string | null) => (c ?? "").replace(/\s+/g, " ").trim();
  const counts = new Map<string, number>();
  for (const r of qs) if (!r.setId && key(r.context)) counts.set(key(r.context), (counts.get(key(r.context)) ?? 0) + 1);
  const ids = new Map<string, string>();
  return qs.map((r) => {
    const k = key(r.context);
    if (r.setId || !k || (counts.get(k) ?? 0) < 2) return { ...r };
    if (!ids.has(k)) ids.set(k, `ctx:${ids.size + 1}:${r.id}`);
    return { ...r, setId: ids.get(k)! };
  });
}

const qNum = (r: PrintQuestion) => parseInt(r.questionNumber ?? "", 10) || 9999;

/**
 * One chapter's questions in print order: subtopic order, past-year (newest
 * first) before practice, and a set (or linked passage) kept together under
 * its lowest-numbered question.
 */
export function sortChapterQuestions<T extends PrintQuestion>(qs: readonly T[], subtopicOrder: ReadonlyMap<string, number>): T[] {
  const lead = new Map<string, T>();
  for (const r of qs) {
    if (!r.setId) continue;
    const cur = lead.get(r.setId);
    if (!cur || qNum(r) < qNum(cur)) lead.set(r.setId, r);
  }
  const sortKey = (r: T): (string | number)[] => {
    const l = r.setId ? lead.get(r.setId)! : r;
    return [
      subtopicOrder.get(l.subtopic?.id ?? "") ?? 999,
      l.subtopic?.name ?? "",
      l.pyqYear ? 0 : 1,
      -(l.pyqYear ?? 0),
      l.pyqNote ?? "",
      qNum(l),
      l.setId ?? l.id,
      qNum(r),
      r.id,
    ];
  };
  return [...qs].sort((a, b) => {
    const ka = sortKey(a);
    const kb = sortKey(b);
    for (let i = 0; i < ka.length; i++) {
      if (ka[i] < kb[i]) return -1;
      if (ka[i] > kb[i]) return 1;
    }
    return 0;
  });
}

/** One key entry's answer: the letters, a numeric answer, or a dash. */
function answerOf(r: PrintQuestion): string {
  if (r.questionFormat === "subjective") return "written";
  if (r.questionFormat === "numeric") {
    if (r.numericAnswer === null || r.numericAnswer === undefined) return "–";
    return r.numericAnswerMax !== null && r.numericAnswerMax !== undefined && r.numericAnswerMax !== r.numericAnswer
      ? `${r.numericAnswer} to ${r.numericAnswerMax}`
      : String(r.numericAnswer);
  }
  const right = r.options.filter((o) => o.isCorrect).map((o) => o.label.toLowerCase());
  return right.length ? right.join(",\u00a0") : "–";
}

/**
 * A chapter's answer key as one paragraph: "**1** (b)  **2** (d) ...",
 * numbered from 1 in the order given. A non-breaking space ties each number
 * to its answer, so a line never breaks between them.
 */
export function answerKeyText(qs: readonly PrintQuestion[]): string {
  return qs.map((r, i) => `**${i + 1}**\u00a0(${answerOf(r)})`).join("\u2003 ");
}

/** The bank's subjects in the paper's order; any the paper does not name follow in the order given. */
export function orderSubjects(bankSubjects: readonly string[], paperOrder: readonly string[]): string[] {
  const out = paperOrder.filter((s, i) => bankSubjects.includes(s) && paperOrder.indexOf(s) === i);
  for (const s of bankSubjects) if (!out.includes(s)) out.push(s);
  return out;
}

export type ChapterForOrder = { subject: string; name: string; orderIndex: number; notesPos: number | null };

/**
 * Chapters in print order: subjects as given; within a subject the exam's
 * override list when it has one (and every chapter must be on it), else the
 * notes order, then the bank's order_index, then the name.
 */
export function orderChapters<T extends ChapterForOrder>(
  chapters: readonly T[],
  subjectOrder: readonly string[],
  override?: Readonly<Record<string, readonly string[]>>
): T[] {
  const missing = chapters.filter((c) => override?.[c.subject] && !override[c.subject].includes(c.name));
  if (missing.length) {
    throw new Error(`print order override does not name: ${missing.map((c) => `${c.subject} / ${c.name}`).join(", ")}`);
  }
  const subj = (c: T) => {
    const i = subjectOrder.indexOf(c.subject);
    return i < 0 ? subjectOrder.length : i;
  };
  return [...chapters].sort((a, b) => {
    if (subj(a) !== subj(b)) return subj(a) - subj(b);
    const list = override?.[a.subject];
    if (list) return list.indexOf(a.name) - list.indexOf(b.name);
    const na = a.notesPos ?? Number.MAX_SAFE_INTEGER;
    const nb = b.notesPos ?? Number.MAX_SAFE_INTEGER;
    return na - nb || a.orderIndex - b.orderIndex || a.name.localeCompare(b.name);
  });
}

// ── notes text -> HTML (pandoc reads it with +tex_math_single_backslash) ────

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function prose(s: string): string {
  return esc(s)
    .replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^\w*])\*([^\s*][^*]*?[^\s*]|[^\s*])\*(?=[^\w*]|$)/g, "$1<em>$2</em>");
}

/**
 * One line of notes text: \(..\) and \[..\] maths kept for pandoc, **bold**
 * and *italic* as HTML. Maths is masked first, so bold may wrap maths and a
 * star inside maths is left alone.
 */
export function richInline(s: string): string {
  const math: string[] = [];
  const masked = s.replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g, (_m, a: string | undefined, b: string | undefined) => {
    math.push(a !== undefined ? `\\(${esc(a)}\\)` : `\\[${esc(b!)}\\]`);
    return `\uE000${math.length - 1}\uE001`;
  });
  return prose(masked).replace(/\uE000(\d+)\uE001/g, (_m, i: string) => math[Number(i)]);
}

/** Multi-line notes text: blank lines split paragraphs, `- ` lines make a list. */
export function richBlock(s: string, cls?: string): string {
  const out: string[] = [];
  let para: string[] = [];
  let list: string[] = [];
  const flushPara = () => {
    if (para.length) out.push(`<p${cls ? ` class="${cls}"` : ""}>${para.map(richInline).join("<br/>")}</p>`);
    para = [];
  };
  const flushList = () => {
    if (list.length) out.push(`<ul>${list.map((l) => `<li>${richInline(l)}</li>`).join("")}</ul>`);
    list = [];
  };
  for (const raw of s.split("\n")) {
    const line = raw.trimEnd();
    const bullet = /^\s*[-•]\s+(.*)$/.exec(line);
    if (bullet) {
      flushPara();
      list.push(bullet[1]);
    } else if (!line.trim()) {
      flushPara();
      flushList();
    } else {
      flushList();
      para.push(line.trim());
    }
  }
  flushPara();
  flushList();
  return out.join("");
}

// ── the about page: one page on the exam, before the index (about.ts) ───────

export type AboutBlock =
  | { kind: "para"; text: string }
  | { kind: "subhead"; text: string }
  | { kind: "bullets"; items: readonly string[] }
  | { kind: "table"; header: readonly string[]; rows: readonly (readonly string[])[]; widths?: readonly number[] };

export type AboutPage = { heading: string; blocks: readonly AboutBlock[] };

/** What the book holds, filled in by each builder. */
export type InThisBook = { title: string; header: readonly string[]; rows: readonly (readonly string[])[]; lines: readonly string[] };

/** Subject | chapters | items (questions or concepts), in the book's subject order, then a total. */
export function bookTableRows(entries: readonly { subject: string; chapter: string; n: number }[], subjectOrder: readonly string[]): string[][] {
  const missing = [...new Set(entries.map((e) => e.subject))].filter((s) => !subjectOrder.includes(s));
  if (missing.length) throw new Error(`subjects not in the order: ${missing.join(", ")}`);
  const rows: string[][] = [];
  let chapters = 0;
  let total = 0;
  for (const s of subjectOrder) {
    const mine = entries.filter((e) => e.subject === s);
    if (!mine.length) continue;
    const ch = new Set(mine.map((e) => e.chapter)).size;
    const n = mine.reduce((a, e) => a + e.n, 0);
    chapters += ch;
    total += n;
    rows.push([s, String(ch), String(n)]);
  }
  rows.push(["Total", String(chapters), String(total)]);
  return rows;
}

export const A4_PAGE = `<w:pgSz w:w="11906" w:h="16838" w:orient="portrait"/>`;
export const A4_MARGINS = `<w:pgMar w:top="720" w:right="720" w:bottom="864" w:left="720" w:header="360" w:footer="360" w:gutter="0"/>`;
const TEXT_WIDTH = 11906 - 2 * 720;

const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Runs for one line of text: **bold** is the only markup. */
function runs(text: string, size: number, bold = false): string {
  const sz = `<w:sz w:val="${size}"/><w:szCs w:val="${size}"/>`;
  return text
    .split(/(\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((part) => {
      const b = bold || /^\*\*[^*]+\*\*$/.test(part);
      const t = part.replace(/^\*\*|\*\*$/g, "");
      return `<w:r><w:rPr>${b ? "<w:b/><w:bCs/>" : ""}${sz}</w:rPr><w:t xml:space="preserve">${x(t)}</w:t></w:r>`;
    })
    .join("");
}

function para(text: string, o: { size?: number; bold?: boolean; center?: boolean; before?: number; after?: number; indent?: boolean } = {}): string {
  const ppr =
    `<w:pPr>${o.bold ? "<w:keepNext/>" : ""}<w:spacing w:before="${o.before ?? 0}" w:after="${o.after ?? 60}"/>` +
    (o.indent ? `<w:ind w:left="284" w:hanging="200"/>` : "") +
    (o.center ? `<w:jc w:val="center"/>` : "") +
    `</w:pPr>`;
  return `<w:p>${ppr}${runs(text, o.size ?? 20, o.bold)}</w:p>`;
}

function table(header: readonly string[], rows: readonly (readonly string[])[], widths?: readonly number[]): string {
  const w = widths ?? header.map(() => 1);
  const sum = w.reduce((a, b) => a + b, 0);
  const cols = w.map((v) => Math.round((TEXT_WIDTH * v) / sum));
  const border = ["top", "left", "bottom", "right", "insideH", "insideV"].map((e) => `<w:${e} w:val="single" w:sz="4" w:space="0" w:color="808080"/>`).join("");
  const cell = (t: string, i: number, head: boolean, last: boolean) =>
    `<w:tc><w:tcPr><w:tcW w:w="${cols[i]}" w:type="dxa"/>${head ? `<w:shd w:val="clear" w:color="auto" w:fill="E7E9EE"/>` : ""}</w:tcPr>` +
    `<w:p><w:pPr><w:spacing w:before="20" w:after="20"/></w:pPr>${runs(t, 19, head || last)}</w:p></w:tc>`;
  const tr = (r: readonly string[], head: boolean, last: boolean) => `<w:tr>${r.map((t, i) => cell(t, i, head, last)).join("")}</w:tr>`;
  return (
    `<w:tbl><w:tblPr><w:tblW w:w="${TEXT_WIDTH}" w:type="dxa"/><w:tblBorders>${border}</w:tblBorders>` +
    `<w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr>` +
    `<w:tblGrid>${cols.map((c) => `<w:gridCol w:w="${c}"/>`).join("")}</w:tblGrid>` +
    tr(header, true, false) +
    rows.map((r, i) => tr(r, false, i === rows.length - 1 && r[0] === "Total")).join("") +
    `</w:tbl>`
  );
}

/**
 * The about page as Word XML: the exam's facts, then what this book holds, on
 * one page in one column. Direct formatting only, so nothing reaches the index.
 * It ends its own section, so the index starts on a new page in two columns.
 */
export function aboutPageXml(page: AboutPage, book: InThisBook): string {
  const out: string[] = [para(page.heading, { size: 28, bold: true, center: true, before: 360, after: 160 })];
  for (const b of page.blocks) {
    if (b.kind === "para") out.push(para(b.text));
    else if (b.kind === "subhead") out.push(para(b.text, { size: 22, bold: true, before: 140, after: 60 }));
    else if (b.kind === "bullets") out.push(...b.items.map((t) => para(`•  ${t}`, { indent: true, after: 30 })));
    else out.push(table(b.header, b.rows, b.widths));
  }
  out.push(para(book.title, { size: 22, bold: true, before: 140, after: 60 }));
  out.push(table(book.header, book.rows, [3, 1, 1]));
  out.push(...book.lines.map((t, i) => para(t, { before: i ? 0 : 80 })));
  out.push(`<w:p><w:pPr><w:sectPr>${A4_PAGE}${A4_MARGINS}<w:cols w:num="1" w:space="720"/></w:sectPr></w:pPr></w:p>`);
  return out.join("");
}

/** The about page goes just before the index mark. */
export function insertAbout(documentXml: string, aboutXml: string): string {
  const mark = `<w:p><w:r><w:t>[[INDEX]]</w:t></w:r></w:p>`;
  const at = documentXml.indexOf(mark);
  if (at < 0) throw new Error("no index mark to put the about page before");
  return documentXml.slice(0, at) + aboutXml + documentXml.slice(at);
}
