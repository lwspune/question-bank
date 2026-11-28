/**
 * CTET merge gates: combine a booklet's band files and refuse what is wrong.
 * Pure; tested in tests/ctet-merge.test.ts.
 */
import { joinLines, type Section } from "./lib";

export type Catalog = Record<string, Record<string, string[]>>;

/** One question as an agent writes it (TRANSCRIPTION_BRIEF.md section 3). */
export type BandQuestion = {
  section: Section;
  number: number;
  stem?: string;
  options?: string[];
  context?: string;
  hi?: { stem: string; options: string[]; context?: string };
  subject: string;
  chapter: string;
  subtopic?: string;
  difficulty?: string;
  flags?: string[];
  figure?: { page: number; region: number[]; note?: string };
  printNote?: string;
  notes?: string;
  /** With context "@draft": keep the printed line breaks (a poem). */
  contextPoem?: boolean;
};

/** The PDF's own text for a question (draft.ts): its English stem and any passage, line by line. */
export type DraftText = { stem: string; contextLines?: string[] };

export const keyOf = (q: { section: string; number: number }) => `${q.section}:${q.number}`;

/** Hindi words that end in a visarga, as the bands met them written with a colon. */
const VISARGA_WORD =
  /(?<![ऀ-ॿ])(क्रमश|सामान्यत|मुख्यत|प्राय|पुन|प्रात|अन्त|अंत|स्वत|परिणामत|अत|स्पष्टत|छ|अधिकांशत|संभवत|सम्भवत|वस्तुत|यथार्थत|प्रायश|मूलत|विशेषत|पूर्णत|अंशत|सर्वत|स्वभावत|उभयत|नि):(?![ऀ-ॿ])/g;

const fourFilled =(o: unknown) => Array.isArray(o) && o.length === 4 && o.every((x) => typeof x === "string" && x.trim().length > 0);

function balanced(s: string): boolean {
  return (s.match(/\\\(/g) ?? []).length === (s.match(/\\\)/g) ?? []).length;
}

/** A line that looks like a table row must sit under a header row followed by |---|. */
function tableWithoutSeparator(s: string): boolean {
  const lines = s.split("\n");
  const rows = lines.map((l) => /^\s*\|.*\|\s*$/.test(l));
  if (!rows.some(Boolean)) return false;
  return !lines.some((l) => /^\s*\|\s*:?-{3,}/.test(l));
}

/** Word-overlap similarity (Dice on lowercase words): how far the English moved from the draft. */
function similarity(a: string, b: string): number {
  const words = (s: string) => s.toLowerCase().match(/[a-z]{2,}/g) ?? [];
  const A = words(a);
  const B = new Map<string, number>();
  for (const w of words(b)) B.set(w, (B.get(w) ?? 0) + 1);
  let common = 0;
  for (const w of A) {
    const c = B.get(w) ?? 0;
    if (c > 0) {
      common++;
      B.set(w, c - 1);
    }
  }
  const total = A.length + words(b).length;
  return total === 0 ? 1 : (2 * common) / total;
}

const allText = (q: BandQuestion) =>
  [q.stem, ...(q.options ?? []), q.context, q.hi?.stem, ...(q.hi?.options ?? []), q.hi?.context].filter(Boolean).join("\n");

export function mergeBands(
  bands: BandQuestion[][],
  catalog: Catalog,
  expected: Record<string, [number, number]>,
  drafts?: Map<string, DraftText>
): { questions: BandQuestion[]; errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];
  const byKey = new Map<string, BandQuestion>();
  for (const band of bands) {
    for (const q of band) {
      const k = keyOf(q);
      const prev = byKey.get(k);
      if (!prev) byKey.set(k, q);
      else if (JSON.stringify({ ...prev, difficulty: 0, subtopic: 0 }) !== JSON.stringify({ ...q, difficulty: 0, subtopic: 0 })) {
        errors.push(`${k} transcribed differently in two bands: settle it in one band file`);
      }
    }
  }

  for (const [section, [lo, hi]] of Object.entries(expected)) {
    for (let n = lo; n <= hi; n++) if (!byKey.has(`${section}:${n}`)) errors.push(`${section}:${n} missing`);
  }

  // The print sets a thin space before the danda; some bands kept it and some
  // did not. Standard Hindi writing has none, so every band reads the same.
  const danda = (s?: string) => (s === undefined ? s : s.replace(/[    ]+।/g, "।"));
  // Some bands typed the visarga as a colon. Inside a word (अन्त:क्रिया) a colon
  // is always a visarga; at a word's end only for the visarga words, since
  // "होती है:" and "चुनें:" are real colons.
  const visarga = (s?: string) =>
    s === undefined
      ? s
      : s.replace(/([ऀ-ॿ]):(?=[ऀ-ॿ])/g, "$1ः").replace(VISARGA_WORD, (_, w) => `${w}ः`);
  const hindi = (s?: string) => visarga(danda(s));
  for (const [k, q] of byKey) {
    if (!q.hi) continue;
    byKey.set(k, { ...q, hi: { ...q.hi, stem: hindi(q.hi.stem)!, options: q.hi.options.map((o) => hindi(o)!), context: hindi(q.hi.context) } });
  }

  // A passage the agent did not retype: take it from the PDF's own lines.
  for (const [k, q] of byKey) {
    if (q.context !== "@draft") continue;
    const lines = drafts?.get(k)?.contextLines;
    const { contextPoem, ...rest } = q;
    if (!lines?.length) {
      errors.push(`${k} context is @draft but the PDF text has no passage for it`);
      byKey.set(k, { ...rest, context: undefined });
    } else byKey.set(k, { ...rest, context: contextPoem ? lines.join("\n") : joinLines(lines) });
  }

  // A Hindi passage typed once: "@prev" takes the nearest earlier one in the section.
  const inOrder = [...byKey.values()].sort((a, b) => a.number - b.number);
  for (const q of inOrder) {
    if (q.hi?.context !== "@prev") continue;
    const k = keyOf(q);
    const prev = inOrder
      .filter((p) => p.section === q.section && p.number < q.number && p.hi?.context && p.hi.context !== "@prev")
      .pop();
    if (!prev) {
      errors.push(`${k} hi.context is @prev but no earlier question carries a passage`);
      byKey.set(k, { ...q, hi: { ...q.hi, context: undefined } });
    } else {
      q.hi.context = prev.hi!.context;
      byKey.set(k, q);
    }
  }

  // Decimals take a plain point (the middle dot is only how some booklets set
  // it, in print and in their text layer); applied after @draft passages are filled.
  // The 1 March 2026 PDFs also set hyphens as U+2011 (non-breaking hyphen).
  const point = (s?: string) => (s === undefined ? s : s.replace(/(\d)·(\d)/g, "$1.$2").replace(/‑/g, "-"));
  for (const [k, q] of byKey) {
    byKey.set(k, {
      ...q,
      stem: point(q.stem),
      options: q.options?.map((o) => point(o)!),
      context: point(q.context),
      ...(q.hi ? { hi: { ...q.hi, stem: point(q.hi.stem)!, options: q.hi.options.map((o) => point(o)!), context: point(q.hi.context) } } : {}),
    });
  }

  for (const [k, q] of byKey) {
    const englishOnly = q.section.startsWith("english");
    const hindiOnly = q.section.startsWith("hindi");
    if (hindiOnly) {
      if (q.stem || q.options) errors.push(`${k} is Hindi only: no stem/options, Hindi goes in hi`);
    } else if (!q.stem?.trim()) errors.push(`${k} has no English stem`);
    else if (!fourFilled(q.options)) errors.push(`${k} needs 4 non-blank options`);
    if (englishOnly) {
      if (q.hi) errors.push(`${k} is English only: no hi`);
    } else if (!q.hi) errors.push(`${k} needs its Hindi`);
    else {
      if (!q.hi.stem?.trim()) errors.push(`${k} has no Hindi stem`);
      if (!fourFilled(q.hi.options)) errors.push(`${k} needs 4 non-blank Hindi options`);
    }

    const chapters = catalog[q.subject];
    if (!chapters) errors.push(`${k} subject "${q.subject}" is not in the catalog`);
    else if (!chapters[q.chapter]) errors.push(`${k} chapter "${q.chapter}" is not under "${q.subject}"`);

    const text = allText(q);
    if (!balanced(text)) errors.push(`${k} unbalanced \\( \\)`);
    for (const field of [q.stem, q.context, q.hi?.stem, q.hi?.context]) {
      if (field && tableWithoutSeparator(field)) {
        errors.push(`${k} pipe table without its |---| separator row`);
        break;
      }
    }
    if ((q.flags ?? []).includes("FIGURE") && !q.figure) errors.push(`${k} FIGURE flag without a figure`);
    if (q.figure && !(q.flags ?? []).includes("FIGURE")) errors.push(`${k} figure without the FIGURE flag`);

    const draft = drafts?.get(k)?.stem;
    if (draft && q.stem && similarity(draft, q.stem) < 0.75) {
      warnings.push(`${k} English differs from the PDF text: check against the page`);
    }
  }

  const order = (q: BandQuestion) => {
    const s = ["cdp", "maths", "math-sci", "evs", "social", "english-l1", "hindi-l1", "english-l2", "hindi-l2"].indexOf(q.section);
    return s * 1000 + q.number;
  };
  return { questions: [...byKey.values()].sort((a, b) => order(a) - order(b)), errors, warnings };
}
