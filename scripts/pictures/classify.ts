/**
 * Who made a picture, as far as the repo's own records can say. Pure, so the
 * order of the rules is tested (tests/picture-classify.test.ts). A picture no
 * rule knows stays "unknown": a guess here would hide a copied picture from the
 * redraw batches.
 */
export type Origin = "ours" | "copied" | "cleaned";
export type Verdict = { origin: Origin; kind?: string; recipe: string; complicated?: true; drawnWith?: string; differs?: string };
export type PictureUse = { questionId: string; exam: string; slot: "question" | "solution" | "option"; kind: "pyq" | "practice"; source: string; label?: string };
/** What the batch files say about one question's picture (an option's is keyed "id:B"). */
export type BatchRecords = { question: Map<string, Verdict>; solution: Map<string, Verdict> };

const SCHOOL_6_9 = /^CBSE Class [6-9]$/;
/** Lanes that only ever crop: no script in them draws. */
const CROP_ONLY = new Set([
  "JEE Mains", "NEET", "NDA", "CDS", "UPSC CSE (Prelims)", "WBJEE", "NEST", "KCET", "CUSAT CAT", "JEE Advanced", "UCEED", "ENEM",
  "AP EAPCET Engineering", "AP EAPCET Agriculture and Pharmacy", "TS EAPCET Engineering", "TS EAPCET Agriculture and Pharmacy",
  "ICSE Class 10", "ISC Class 12", "JIPMAT", "IPMAT Indore", "IPMAT Rohtak", "Kerala Plus Two", "UP Board Class 10", "UP Board Class 12", "Foundation Course",
]);

export function classifyPicture(use: PictureUse, records: BatchRecords): Verdict | null {
  const said = use.slot === "solution" ? records.solution.get(use.questionId) : records.question.get(use.slot === "option" ? `${use.questionId}:${use.label}` : use.questionId);
  if (said) return said;
  if (use.slot === "solution") return null; // several lanes, drawn and cropped alike
  if (SCHOOL_6_9.test(use.exam)) return { origin: "ours", recipe: "scripts/ncert/data/figs" };
  if (use.exam === "IMAT" && use.kind === "practice") return { origin: "ours", recipe: "scripts/imat/practice/figures" };
  if (CROP_ONLY.has(use.exam)) return { origin: "copied", recipe: "" };
  return null;
}

type FixManifest = { figures: Record<string, unknown>; rows: { id: string; figure?: string; solutionFigure?: string; options?: Record<string, string> }[] };
/** A figures-fix manifest: `file` is one we drew (or cleaned), anything else a crop.
 *  A redraw replaces a crop, so an older crop batch never outranks it. */
export function readFixManifest(name: string, m: FixManifest, into: Map<string, Verdict>, solutions: Map<string, Verdict> = new Map()): void {
  const uses = m.rows.flatMap((r) => [[r.id, r.figure, into] as const, [r.id, r.solutionFigure, solutions] as const, ...Object.entries(r.options ?? {}).map(([l, k]) => [`${r.id}:${l}`, k, into] as const)]);
  for (const [at, key, into] of uses) {
    const f = key ? (m.figures[key] as { file?: string; existing?: string; kind?: string; complicated?: boolean; drawnWith?: string; differs?: string } | undefined) : undefined;
    if (!f || f.existing) continue;
    const cleaned = !!f.file && /wm-(rimc|cuet26)/.test(f.file);
    if (!f.file && into.get(at)?.origin === "ours") continue;
    into.set(at, { origin: cleaned ? "cleaned" : f.file ? "ours" : "copied", recipe: `scripts/figures-fix/manifest/${name}`,
      ...(f.kind ? { kind: f.kind } : {}), ...(f.complicated ? { complicated: true as const } : {}), ...(f.drawnWith ? { drawnWith: f.drawnWith } : {}), ...(f.differs ? { differs: f.differs } : {}) });
  }
}

type SolutionBatch = { figures?: { ids?: string[]; draw?: { kind?: string } }[] };
export function readSolutionBatch(name: string, b: SolutionBatch, into: Map<string, Verdict>): void {
  for (const f of b.figures ?? []) for (const id of f.ids ?? []) {
    if (!f.draw && into.get(id)?.origin === "ours") continue;
    into.set(id, { origin: f.draw ? "ours" : "copied", ...(f.draw?.kind ? { kind: f.draw.kind } : {}), recipe: `scripts/solution-figures/data/${name}` });
  }
}
