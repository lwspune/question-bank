/**
 * MHT-CET Biology lane, pure core: a shift's sitting, the authored file, and the plan that
 * merges the extracted draft with what was authored. Unit-tested in tests/mhtcet-bio-lib.test.ts.
 */
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { CHAPTERS, SHIFTS } from "./config";

type Letter = "A" | "B" | "C" | "D";

/** One question as extract.py read it off the text layer. */
export type Draft = { n: number; text: string; options: string[]; figure: boolean; math: boolean };

/** One authored question: a classified, solved row, or a hold. */
export type Authored =
  | {
      n: number;
      chapter: string;
      subtopic: string;
      difficulty: "EASY" | "MODERATE" | "HARD";
      answer: Letter;
      solution: string;
      text?: string;
      options: Partial<Record<Letter, string>>;
      /** `>sub: old => new`: literal replacements in the draft stem, in order. */
      subs?: [string, string][];
      checked?: true;
    }
  | { n: number; hold: string };

export type BioRow = {
  n: number;
  text: string;
  options: { label: Letter; text: string }[];
  answer: Letter;
  chapter: string;
  subtopic: string;
  difficulty: "EASY" | "MODERATE" | "HARD";
  solution: string;
};

export type BioPlan = {
  rows: BioRow[];
  held: { n: number; reason: string }[];
  /** Our answer where it differs from the PDF's (a third party's) key: ours stands. */
  differs: { n: number; ours: Letter; pdf: string | null }[];
  issues: string[];
};

const MONTH: Record<string, string> = { apr: "April", may: "May" };
const ROMAN: Record<string, string> = { s1: "I", s2: "II" };

export function bioSitting(id: string) {
  if (!(SHIFTS as readonly string[]).includes(id)) throw new Error(`unknown MHT-CET Biology shift "${id}"`);
  const [year, mon, day, s] = id.split("-");
  const month = MONTH[mon];
  const pyqNote = `${Number(day)} ${month} Shift ${ROMAN[s]}`;
  return {
    id,
    year: Number(year),
    month,
    sourceFile: `MHT_CET_PCB_${year}_${mon[0].toUpperCase()}${mon.slice(1)}_${day}_${s.toUpperCase()}.pdf`,
    pyqNote,
    mockSlug: `mht-cet-biology-${id}`,
    mockTitle: `MHT-CET ${year} Biology, ${pyqNote}`,
  };
}

const LEVEL: Record<string, "EASY" | "MODERATE" | "HARD"> = { E: "EASY", M: "MODERATE", H: "HARD" };

/**
 * The authored file: per question a header `=== n | chapter code | subtopic | E/M/H | answer`
 * (or `=== n | hold | reason`), then the solution; `>text: ...` and `>A: ...` lines replace the
 * draft's stem or an option, `>checked` marks a flagged question read from its crop and found whole.
 */
export function parseAuthored(src: string): Map<number, Authored> {
  const out = new Map<number, Authored>();
  // A Windows checkout reads these files as CRLF; a "\r" kept here would ride into a solution.
  for (const chunk of src.replace(/\r\n/g, "\n").split(/^=== /m).slice(1)) {
    const [head, ...body] = chunk.split("\n");
    const cells = head.split("|").map((c) => c.trim());
    const n = Number(cells[0]);
    if (cells[1] === "hold") {
      out.set(n, { n, hold: cells.slice(2).join(" | ") });
      continue;
    }
    const options: Partial<Record<Letter, string>> = {};
    let text: string | undefined;
    let checked = false;
    const subs: [string, string][] = [];
    const sol: string[] = [];
    for (const line of body) {
      const m = line.replace(/¶/g, "\n").match(/^>(text|[A-D]):\s?([\s\S]*)$/);
      if (m) {
        if (m[1] === "text") text = m[2].trim();
        else options[m[1] as Letter] = m[2].trim();
      } else if (line.startsWith(">sub:")) {
        const [from, ...to] = line.slice(5).replace(/¶/g, "\n").split(" => ");
        subs.push([from.trim(), to.join(" => ").trim()]);
      } else if (line.trim() === ">checked") checked = true;
      else sol.push(line);
    }
    out.set(n, {
      n,
      chapter: cells[1],
      subtopic: cells[2],
      difficulty: LEVEL[cells[3]],
      answer: cells[4] as Letter,
      solution: sol.join("\n").trim(),
      text,
      options,
      ...(subs.length ? { subs } : {}),
      ...(checked ? { checked: true as const } : {}),
    });
  }
  return out;
}

/** Delimiters balanced, no literal backslash-n: what the renderer and commitStaged need. */
function textIssue(v: string): string | null {
  if (normalizeNewlines(v) !== v) return "holds a literal backslash-n";
  const open = (v.match(/\\\(/g) ?? []).length;
  const close = (v.match(/\\\)/g) ?? []).length;
  if (open !== close) return "has unbalanced \\( \\)";
  return null;
}

export function planBioShift(
  drafts: Draft[],
  authored: Map<number, Authored>,
  pdfKey: Record<string, string | null>,
  opts: { complete: boolean }
): BioPlan {
  const plan: BioPlan = { rows: [], held: [], differs: [], issues: [] };
  const missing = drafts.filter((d) => !authored.has(d.n)).length + (opts.complete ? Math.max(0, 100 - drafts.length) : 0);
  if (opts.complete && missing) plan.issues.push(`${missing} question(s) not authored`);
  for (const d of drafts) {
    const a = authored.get(d.n);
    if (!a) continue;
    if ("hold" in a) {
      plan.held.push({ n: d.n, reason: a.hold });
      continue;
    }
    const q = `Q${d.n}`;
    const ch = CHAPTERS[a.chapter];
    if (!ch) {
      plan.issues.push(`${q}: unknown chapter code ${a.chapter}`);
      continue;
    }
    const hits = ch.subtopics.includes(a.subtopic)
      ? [a.subtopic]
      : ch.subtopics.filter((s) => s.toLowerCase().startsWith(a.subtopic.toLowerCase()));
    if (hits.length === 0) plan.issues.push(`${q}: "${a.subtopic}" is not a subtopic of ${ch.name}`);
    else if (hits.length > 1) plan.issues.push(`${q}: "${a.subtopic}" matches ${hits.length} subtopics of ${ch.name}`);
    const subtopic = hits.length === 1 ? hits[0] : a.subtopic;
    if (!a.difficulty) plan.issues.push(`${q}: difficulty must be E, M or H`);
    if (!/^[A-D]$/.test(a.answer)) plan.issues.push(`${q}: answer must be A-D`);
    if (!a.solution) plan.issues.push(`${q}: no solution`);
    const fixed = a.text !== undefined || Object.keys(a.options).length > 0 || (a.subs?.length ?? 0) > 0;
    if ((d.math || d.figure) && !fixed && !a.checked) {
      plan.issues.push(`${q}: flagged (${d.figure ? "figure" : "drawn maths"}) but no >text or option fix, and not >checked`);
    }
    let text = a.text ?? d.text;
    for (const [from, to] of a.subs ?? []) {
      if (!text.includes(from)) plan.issues.push(`${q}: >sub: "${from}" not found in the stem`);
      else text = text.replace(from, to);
    }
    const options = (["A", "B", "C", "D"] as Letter[]).map((label, i) => ({ label, text: a.options[label] ?? d.options[i] ?? "" }));
    for (const [field, v] of [["text", text], ["solution", a.solution], ...options.map((o) => [`option ${o.label}`, o.text])]) {
      if (!v) plan.issues.push(`${q}: ${field} is empty`);
      const t = v ? textIssue(v) : null;
      if (t) plan.issues.push(`${q}: ${field} ${t}`);
    }
    const pdf = pdfKey[String(d.n)] ?? null;
    if (pdf !== a.answer) plan.differs.push({ n: d.n, ours: a.answer, pdf });
    plan.rows.push({ n: d.n, text, options, answer: a.answer, chapter: ch.name, subtopic, difficulty: a.difficulty, solution: a.solution });
  }
  return plan;
}
