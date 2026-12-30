/** Pure core of the CBSE 10 language lane. Spec: tests/cbse-10-lang.test.ts. */
import { mhManifest, parseRef, type PatternBlock } from "../../src/lib/questionPapers/mhPattern";
import type { ManifestResult, SourceQuestion } from "../../src/lib/questionPapers/manifest";
import type { PaperQuestion } from "../mh-ssc-10/lib";
import { devanagariShare } from "../mh-ssc-10/marathi";
import { literalNewlineFields } from "../../src/lib/upload/textGuard";
import { parseId, specFor, type Catalog, type SpecBlock } from "./config";

export type LangRow = PaperQuestion & {
  /** As printed beside this part; on a choice task, the marks of one attempt. */
  marks: number;
  /** Set when the question cannot be answered without a printed picture. */
  _figure?: string;
  _flag?: string;
  /** No option is right and CBSE gave everyone the mark: no `answer`, a notice instead. */
  _noCorrectOption?: true;
};
/** A question printed word for word as in an earlier set of the same series. */
export type CopyRow = { ref: string; copyOf: string; marks?: number };
export type LangPaperFile = { paper: string; year: number; _transcription?: unknown; questions: (LangRow | CopyRow)[] };
export type LangPaper = Omit<LangPaperFile, "questions"> & { questions: LangRow[] };

export const isCopy = (q: LangRow | CopyRow): q is CopyRow => "copyOf" in q;

/** Fill every `copyOf` row from the paper it names, keeping this paper's number. */
export function resolveCopies(file: LangPaperFile, read: (id: string) => LangPaperFile): LangPaper {
  const questions = file.questions.map((q): LangRow => {
    if (!isCopy(q)) return q;
    const extra = Object.keys(q).filter((k) => !["ref", "copyOf", "marks"].includes(k));
    if (extra.length) throw new Error(`${q.ref}: a copy may set only ref, marks (has ${extra.join(", ")}); transcribe it fresh instead`);
    const [id, ref] = q.copyOf.split("#");
    const lead = resolveCopies(read(id), read).questions.find((x) => x.ref === ref);
    if (!lead) throw new Error(`${q.ref}: ${id} has no ${ref}`);
    return { ...lead, ref: q.ref, marks: q.marks ?? lead.marks };
  });
  return { ...file, questions: oneLabelPerPassage(questions) };
}

/** A fresh question on a passage the leader also prints joins the leader's set (the lowest label is the earliest paper). */
function oneLabelPerPassage(questions: LangRow[]): LangRow[] {
  const first = new Map<string, string>();
  for (const { context, setLabel } of questions) {
    if (!context || !setLabel) continue;
    const seen = first.get(context);
    if (!seen || setLabel < seen) first.set(context, setLabel);
  }
  return questions.map((q) => (q.context && q.setLabel ? { ...q, setLabel: first.get(q.context)! } : q));
}

/** The paper as printed, for /question-papers: refused unless it adds up to its printed total. */
export function langManifest(paper: LangPaper, title: string, fingerprint: (q: SourceQuestion) => string): ManifestResult {
  const [, series, set] = paper.paper.split("/");
  const id = parseId(`${paper.year}-${paper.paper.replace(/\//g, "-")}`);
  const spec = specFor(id.lang, paper.year);
  const unitMarks = (ref: string): number[] => {
    const prefix = parseRef(ref)!;
    const units = new Map<string, number>();
    for (const q of paper.questions) {
      const t = parseRef(q.ref);
      if (!t || prefix.some((p, i) => p !== t[i])) continue;
      const unit = t.slice(0, prefix.length + 1).join("|");
      units.set(unit, (units.get(unit) ?? 0) + q.marks);
    }
    return [...units.values()];
  };
  const sectionOf = (ref: string) => {
    const main = Number(parseRef(ref)![0]);
    return spec.sections.find((s) => main >= s.from && main <= s.to)?.key;
  };
  const numberOf = (ref: string) => Number(parseRef(ref)![0]);
  const groups = new Map<number, SpecBlock[]>();
  for (const b of spec.blocks) groups.set(numberOf(b.ref), [...(groups.get(numberOf(b.ref)) ?? []), b]);
  const at = (n: number, group: SpecBlock[]): SpecBlock[] => {
    const move = (ref: string) => ref.replace(/^Q\d+/, `Q${n}`);
    return group.map((b) => ({ ...b, ref: move(b.ref), ...(b.orOf ? { orOf: move(b.orOf) } : {}) }));
  };
  const under = (ref: string, block: string) => parseRef(block)!.every((p, i) => p === parseRef(ref)?.[i]);
  /** Does this pattern describe what the paper prints at number n? "Any 2" needs more than two printed. */
  const fits = (n: number, group: SpecBlock[]) =>
    paper.questions.filter((q) => parseRef(q.ref) && numberOf(q.ref) === n).every((q) => group.some((b) => under(q.ref, b.ref))) &&
    group.every((b) => {
      const units = unitMarks(b.ref);
      return units.length > (b.attempt ?? 0) && units.every((m) => m === b.each);
    });
  // Hindi sets 2 and 3 print a section's questions in another order, so a number takes the pattern
  // of the same section that fits what it prints: halves before a whole, "any 2 of 3" before "or",
  // its usual pattern before another's.
  const worse = (n: number, group: SpecBlock[]) => (group.length > 1 ? 0 : 2) + (group[0].or && unitMarks(`Q${n}`).length > 2 ? 1 : 0);
  const pick = (n: number, from: [number, SpecBlock[]][]) =>
    from.filter(([k, g]) => sectionOf(`Q${k}`) === sectionOf(`Q${n}`) && g.every((b) => b.each) && fits(n, at(n, g)))
      .sort(([a, g], [b, h]) => worse(n, at(n, g)) - worse(n, at(n, h)) || Number(b === n) - Number(a === n))[0];
  const taken = new Map<number, number>();
  const all = [...groups];
  for (const [n, own] of all) if (!own.every((b) => b.each) || (pick(n, all)?.[0] ?? n) === n) taken.set(n, n);
  for (const [n] of all) {
    if (taken.has(n)) continue;
    const used = new Set(taken.values());
    taken.set(n, (pick(n, all.filter(([k]) => !used.has(k))) ?? pick(n, all)!)[0]);
  }
  const blocks: PatternBlock[] = all.flatMap(([n]) => at(n, groups.get(taken.get(n)!)!)).map(({ fromRows, ...b }) => {
    // Named here, because an OR side would otherwise head a section of its own.
    const section = sectionOf(b.ref);
    return { ...b, ...(section ? { section } : {}), ...(fromRows ? { marks: unitMarks(b.ref) } : {}) };
  });
  const r = mhManifest(
    {
      slug: id.id,
      groupSlug: `${paper.year}-${paper.paper.split("/")[0]}-${series}`,
      title: `${title} ${paper.year} (${paper.paper})`,
      year: paper.year,
      sitting: null,
      paperCode: paper.paper,
      questions: paper.questions.map((q) => Object.assign(q, { setId: q.setLabel ?? null })) as unknown as SourceQuestion[],
    },
    { maxMarks: spec.maxMarks, minutes: spec.minutes, sections: spec.sections, blocks },
    fingerprint
  );
  return r.ok ? { ok: true, manifest: { ...r.manifest, setNumber: Number(set) } } : r;
}

const DASH = /—|\s–\s|\s--\s|\s-\s/;
const METHOD = /marking scheme|value point|CBSE|examiner|any other (relevant|suitable)|as per the (text ?book|scheme)|award (the |a |one |full )?marks?|marks? (is|are|to be) awarded/i;

/** Everything wrong with a transcription, one line each; empty means clean. */
export function checkPaper(paper: LangPaper, catalog: Catalog, opts: { hindi?: boolean } = {}): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const contexts = new Map<string, string>();
  for (const q of paper.questions) {
    const err = (m: string) => out.push(`${q.ref}: ${m}`);
    if (!parseRef(q.ref)) err("unreadable ref (use Q3(iv), Q6(a)(ii))");
    if (seen.has(q.ref)) err("duplicate ref");
    seen.add(q.ref);
    if (!(q.marks > 0)) err("no marks");
    const subs = catalog.chapters[q.chapter];
    if (!subs) err(`unknown chapter "${q.chapter}"`);
    else if (!subs.includes(q.subtopic)) err(`unknown subtopic "${q.subtopic}" (${subs.join(" | ")})`);
    if (!["EASY", "MODERATE", "HARD"].includes(q.difficulty)) err(`difficulty "${q.difficulty}"`);
    if (!q.stem?.trim()) err("empty stem");
    const lit = literalNewlineFields({ text: q.stem, context: q.context, solution: q.solution } as never);
    if (lit.length) err(`literal \\n in ${lit.join(", ")}`);
    for (const [f, v] of [["stem", q.stem], ["context", q.context ?? ""], ["solution", q.solution ?? ""]] as const) {
      // eslint-disable-next-line no-control-regex
      if (/[\x00-\x08\x0b-\x1f]|\uFFFD/.test(v)) err(`control or broken character in ${f}`);
    }
    if (q.setLabel) {
      if (!q.context) err("setLabel without a context");
      const prior = contexts.get(q.setLabel);
      if (prior !== undefined && prior !== q.context) err(`context differs from its siblings in ${q.setLabel}`);
      contexts.set(q.setLabel, q.context ?? "");
    }
    const sol = q.solution?.trim() ?? "";
    if (!sol) err("no solution");
    if (DASH.test(sol)) err("solution has a dash used as punctuation");
    const m = METHOD.exec(sol);
    if (m) err(`solution mentions "${m[0]}"`);
    if (q.format === "mcq") {
      if ((q.options ?? []).map((o) => o.label).join("") !== "ABCD") err("an MCQ needs options A, B, C, D; with fewer, write it as subjective with the choices in the stem");
      else if (q._noCorrectOption) {
        if (q.answer) err("a question with no right option must have no answer");
        if (/This is option|सही विकल्प \(/.test(sol)) err("the solution names an option as right");
      } else if (!q.answer || !"ABCD".includes(q.answer)) err("MCQ has no answer");
      else {
        const text = q.options!.find((o) => o.label === q.answer)!.text.replace(/\.$/, "");
        const end = opts.hindi ? `सही विकल्प (${q.answer})` : `This is option (${q.answer})`;
        if (!sol.split("\n").pop()!.startsWith(`${end} ${text}`)) err(`the last line must read "${end} ${text}."`);
      }
    } else if (q.options?.length) err("a written question must not carry options");
    if (opts.hindi) {
      for (const f of ["stem", "context", "solution"] as const) {
        const share = q[f] ? devanagariShare(q[f]!) : null;
        if (share !== null && share < 0.5) err(`${f} is mostly Latin letters`);
      }
    }
  }
  const r = langManifest(paper, "check", (q) => (q as { ref?: string }).ref ?? "");
  if (!r.ok) out.push(`PAPER: ${r.reason}`);
  return out;
}
