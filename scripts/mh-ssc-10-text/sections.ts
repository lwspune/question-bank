// Book-faithful section OUTLINES for the Class-10 textbook chapters.
//
// Same shape as scripts/mh-sb-9/sections.ts: one ordered list per chapter in
// physical reading order, consumed by `assignSections` (../stateboard/lib) and
// written to the migration-0043 columns by backfill-sections.ts.
//
// The HISTORY/POLSCI book (10th_Hist_SB.pdf), like the Class-9 humanities one,
// has NO solved-example block — each chapter simply closes with a single
// "Exercise". So each of those outlines is one `exercise` block holding the
// chapter's questions in printed order, with every ref prefixed "Ex ".
//
// That is a fact about THAT BOOK, not about this pipeline. The Maths book
// (10th_Maths_Part2_SB.pdf) is structured like every other Balbharati maths
// text: interleaved Solved-Example runs, numbered Practice sets, and a closing
// Problem set — so its outlines are multi-block and span all three
// `section_kind` values. Read the chapter's own entry; do not generalise from
// the humanities ones above it.
//
// These rows are assigned section_* even though mh-ssc-10 is not currently a
// `boardExam` (see config.ts): the data is then ready if the /board reader is
// ever switched on for Class-10 textbook content, and costs nothing meanwhile.
import type { SectionSpec } from "./lib";

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CHAPTERS, DATA, HINDI_LESSONS, HINDI_PASSAGE_TASKS, HINDI_UNSEEN } from "./config";

export const SECTIONS: Record<string, SectionSpec[]> = {
  "historiography-west-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "historiography-indian-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "applied-history-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "working-of-constitution-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "electoral-process-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],

  // The remaining nine humanities chapters — History 4-9 and PolSci 3-5. Every
  // one of them closes with a single "Exercise" block, exactly like the five
  // above, so each outline is one block. Verified per chapter against the
  // rendered exercise page, not assumed from the pattern.
  "indian-arts-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "mass-media-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "entertainment-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sports-history-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "tourism-history-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "heritage-management-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "political-parties-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "social-political-movements-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "challenges-democracy-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],

  // GEOGRAPHY — one "Exercise" block per chapter, like the humanities book. This
  // is measured rather than assumed: an Exercise-heading scan of all 82 pages of
  // 10th_Geog_SB.pdf returns exactly nine hits, one per chapter, and no chapter
  // carries a solved-example or miscellaneous block.
  "geog-field-visit-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "geog-location-extent-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "geog-physiography-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "geog-climate-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "geog-vegetation-wildlife-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "geog-population-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "geog-settlements-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "geog-economy-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "geog-tourism-transport-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],

  // Geometry Ch.2 — the first MULTI-BLOCK outline in this file, in the book's
  // physical reading order (printed pp.36-46).
  //
  // The `group` strings are the book's own headings VERBATIM, and they carry no
  // section numbers because THE CHAPTER PRINTS NONE. Two agents established that
  // independently: every topic heading here is an unnumbered rounded box, and the
  // only "2.x" numbers in the chapter are figure numbers. So a "2.4 SolvedEx.1"
  // style ref would be a fabricated handle — hence the refs are scoped by heading
  // text instead.
  //
  // That matters because the chapter has TWO separate "Solved Examples" banners
  // (printed p.36 and again p.41). Bare "Ex. (1)" appears under both plus inside
  // two theory sections, so an unscoped ref would collide four ways. Longest
  // matching prefix wins, so the heading-scoped prefixes below take precedence
  // over the bare "Solved Ex." of the first run.
  "pythagoras-10": [
    { group: "Solved Examples", label: "Solved Examples", kind: "solved_example", refPrefixes: ["Solved Ex."] },
    { group: "Practice set 2.1", label: "Practice set 2.1", kind: "exercise", refPrefixes: ["Ex 2.1 "] },
    {
      group: "Application of Pythagoras theorem",
      label: "Solved Examples",
      kind: "solved_example",
      refPrefixes: ["Application of Pythagoras theorem SolvedEx."],
    },
    {
      group: "Apollonius theorem",
      label: "Solved Examples",
      kind: "solved_example",
      refPrefixes: ["Apollonius theorem SolvedEx."],
    },
    { group: "Practice set 2.2", label: "Practice set 2.2", kind: "exercise", refPrefixes: ["Ex 2.2 "] },
    { group: "Problem set 2", label: "Problem set 2", kind: "miscellaneous", refPrefixes: ["PS2 "] },
  ],

  // ══ Science and Technology, both volumes ══
  // One Exercise block per chapter, exactly as with the humanities chapters. These books
  // DO carry worked "Solved Examples" inside the body, unlike the humanities ones - they are
  // deliberately OUT of scope for this pipeline, whose unit is the end-of-chapter Exercise.
  // Ingesting them would be a real addition (they are fully worked), but it is a scope
  // decision of its own and is reversible: add a `solved` block here and a `solved` bucket
  // to the chapter's questions file.
  "sci-gravitation-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-periodic-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-chem-reactions-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-electric-current-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-heat-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-refraction-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-lenses-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-metallurgy-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-carbon-compounds-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-space-missions-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-heredity-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-life-processes-1-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-life-processes-2-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-environment-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-green-energy-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-animal-classification-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-microbiology-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-cell-biotech-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-social-health-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
  "sci-disaster-10": [
    { group: "Exercise", label: "Exercise", kind: "exercise", refPrefixes: ["Ex "] },
  ],
};

/**
 * A chapter's outline may also live in `data/<id>.sections.json`, same shape as the
 * entries above. That exists so a per-chapter ingestion agent owns its own file:
 * a dozen agents editing this one module in parallel is a merge conflict at best
 * and a silently dropped outline at worst. The in-module table wins where both
 * exist, so nothing already shipped can be overridden from disk.
 */
// A Sanskrit lesson (both books) closes with one "भाषाभ्यासः" block of
// numbered tasks, refs "Ex Q1(अ)". The full book's revision pages and practice
// sheets file each task under the chapter it practises (owner, 2026-12-19), so
// a chapter may carry those blocks too, refs "PR …" and "AP1 …" to "AP4 …".
// Blocks are ordered by where they sit in the book (PDF index), so the reader
// follows the print. A block is listed only where a task lands in it: an empty
// one leaves a gap in section_seq, which board:lint fails once rows go public.
const SAN_SHEET_BLOCKS = {
  PR: { group: "पुनःस्मरणम् तथा अभ्यासः", prefix: "PR " },
  AP1: { group: "अभ्यासपत्रम्-1", prefix: "AP1 " },
  AP2: { group: "अभ्यासपत्रम्-2", prefix: "AP2 " },
  AP3: { group: "अभ्यासपत्रम्-3", prefix: "AP3 " },
  AP4: { group: "अभ्यासपत्रम्-4", prefix: "AP4 " },
} as const;
type SanSheet = keyof typeof SAN_SHEET_BLOCKS;
/** Where each book prints its revision pages and sheets (PDF index). */
const SAN_SHEET_PAGE: Record<"amod" | "anand", Partial<Record<SanSheet, number>>> = {
  amod: { PR: 15, AP1: 26, AP2: 42, AP3: 78, AP4: 100 },
  anand: { AP1: 23, AP2: 34, AP3: 57, AP4: 72 },
};
/** The heading of a grammar chapter's own exercises: the book unit's name. */
const SAN_UNIT_NAME: Record<string, string> = {
  forms: "व्यञ्जनान्ताः",
  verbs: "लकारजगत्",
  compounds: "समासाः",
  participles: "धातुसाधित-विशेषणानि",
  causative: "णिजन्ताः",
  numbers: "सङ्ख्याविश्वम्",
};
/** Where the two books name a unit differently, by chapter id. */
const SAN_UNIT_NAME_BY_ID: Record<string, string> = {
  "san-amod-writing": "लेखनकौशलम्",
  "san-amod-vocab": "व्यञ्जनान्ताः",
  "san-anand-easy": "सुगमसंस्कृतम्",
  "san-anand-writing": "वाक्यरचना",
  "san-anand-vocab": "अमरकोषः",
};
/** Revision or sheet blocks a chapter carries, besides its own exercises. */
const SAN_SHEETS: Record<string, SanSheet[]> = {
  "san-amod-easy": ["PR"],
  "san-amod-01": ["AP1"],
  "san-amod-02": ["AP1"],
  "san-amod-03": ["AP1"],
  "san-amod-04": ["AP2"],
  "san-amod-05": ["AP2"],
  "san-amod-09": ["AP3"],
  "san-amod-12": ["AP3"],
  "san-amod-14": ["AP4"],
  "san-amod-forms": ["PR", "AP2", "AP3", "AP4"],
  "san-amod-verbs": ["PR", "AP4"],
  "san-amod-compounds": ["AP1", "AP2", "AP3", "AP4"],
  "san-amod-participles": ["PR", "AP4"],
  "san-amod-vocab": ["AP4"],
  "san-anand-01": ["AP1"],
  "san-anand-02": ["AP1"],
  "san-anand-04": ["AP2"],
  "san-anand-09": ["AP3"],
  "san-anand-verbs": ["AP1", "AP2", "AP3", "AP4"],
  "san-anand-compounds": ["AP1", "AP2", "AP3", "AP4"],
  "san-anand-participles": ["AP4"],
  "san-anand-vocab": ["AP4"],
};
/**
 * A task printed on another unit's pages but filed on this chapter for its topic,
 * under that unit's heading: आनन्दः prints a synonym match on its व्यञ्जनान्ताः
 * pages (PDF index 29), and synonyms are the vocab chapter's.
 */
const SAN_EXTRA: Record<string, { group: string; prefix: string; pdfIndex: number }[]> = {
  "san-anand-vocab": [{ group: "व्यञ्जनान्ताः", prefix: "VY ", pdfIndex: 29 }],
  // and a page of grammar choices (voice, भवान्/त्वम्, adjective agreement) right after its अमरकोषः.
  "san-anand-verbs": [{ group: "योग्यः पर्यायः", prefix: "YP ", pdfIndex: 82 }],
};
/** Chapters with no exercises of their own (only revision or sheet tasks). */
const SAN_NO_OWN = new Set(["san-amod-easy"]);

function sanskritOutline(id: string): SectionSpec[] | null {
  const c = CHAPTERS[id];
  if (!c || !/^san-(amod|anand)-/.test(id)) return null;
  const blocks: { pdfIndex: number; spec: SectionSpec }[] = [];
  if (!SAN_NO_OWN.has(id)) {
    const unit = id.replace(/^san-(amod|anand)-/, "");
    const group = SAN_UNIT_NAME_BY_ID[id] ?? SAN_UNIT_NAME[unit] ?? "भाषाभ्यासः";
    blocks.push({ pdfIndex: c.pages?.[0] ?? 0, spec: { group, label: group, kind: "exercise", refPrefixes: ["Ex "] } });
  }
  for (const k of SAN_SHEETS[id] ?? []) {
    const b = SAN_SHEET_BLOCKS[k];
    const pdfIndex = SAN_SHEET_PAGE[id.startsWith("san-anand-") ? "anand" : "amod"][k];
    if (pdfIndex === undefined) throw new Error(`${id}: its book prints no ${k}`);
    blocks.push({ pdfIndex, spec: { group: b.group, label: b.group, kind: "exercise", refPrefixes: [b.prefix] } });
  }
  for (const e of SAN_EXTRA[id] ?? []) {
    blocks.push({ pdfIndex: e.pdfIndex, spec: { group: e.group, label: e.group, kind: "exercise", refPrefixes: [e.prefix] } });
  }
  return blocks.sort((a, b) => a.pdfIndex - b.pdfIndex).map((b) => b.spec);
}

// A Hindi lesson (both books) closes with स्वाध्याय, refs "Ex Q1(1)"; some print
// a passage task inside the lesson first, refs "PK Q1" (config HINDI_PASSAGE_TASKS). Its भाषा
// बिंदु and उपयोजित लेखन are filed on the book's grammar and writing chapters
// (config.ts), one block per lesson that prints them, named after the lesson and
// in book order, refs "BB02 Q1(1)" and "UL02 Q1". The full book's unseen poems and
// passages go to its unseen-passage chapter the same way, refs "AP06 Q1".
function hindiOutline(id: string): SectionSpec[] | null {
  const m = id.match(/^hin-(lb|lv)-(\w+)$/);
  if (!m || !CHAPTERS[id]) return null;
  const [, book, part] = m;
  if (part === "unseen") {
    return HINDI_LESSONS.filter((l) => l[0] === book && HINDI_UNSEEN[`hin-${book}-${l[1]}`]).map(([, n, name]) => {
      const group = `अपठित ${HINDI_UNSEEN[`hin-${book}-${n}`][1]}: ${name.replace(/ \(.*\)$/, "")}`;
      return { group, label: group, kind: "exercise" as const, refPrefixes: [`AP${n} `] };
    });
  }
  if (part !== "grammar" && part !== "writing") {
    const own: SectionSpec = { group: "स्वाध्याय", label: "स्वाध्याय", kind: "exercise", refPrefixes: ["Ex "] };
    if (!HINDI_PASSAGE_TASKS.has(id)) return [own];
    const pk = "परिच्छेद पर आधारित कृतियाँ";
    return [{ group: pk, label: pk, kind: "exercise", refPrefixes: ["PK "] }, own];
  }
  const [word, prefix, k] = part === "grammar" ? (["भाषा बिंदु", "BB", 5] as const) : (["उपयोजित लेखन", "UL", 6] as const);
  return HINDI_LESSONS.filter((l) => l[0] === book && l[k] !== null).map(([, n, name]) => {
    const group = `${word}: ${name.replace(/ \(.*\)$/, "")}`;
    return { group, label: group, kind: "exercise" as const, refPrefixes: [`${prefix}${n} `] };
  });
}

export function sectionsFor(id: string): SectionSpec[] {
  const s = SECTIONS[id];
  if (s) return s;
  const san = sanskritOutline(id) ?? hindiOutline(id);
  if (san) return san;
  const fromDisk = join(DATA, `${id}.sections.json`);
  if (existsSync(fromDisk)) {
    const parsed = JSON.parse(readFileSync(fromDisk, "utf8")) as SectionSpec[];
    if (!Array.isArray(parsed) || parsed.length === 0)
      throw new Error(`${id}.sections.json is empty — an outline must list at least one block`);
    for (const b of parsed) {
      if (!b.group || !b.label || !b.kind || !Array.isArray(b.refPrefixes) || b.refPrefixes.length === 0)
        throw new Error(`${id}.sections.json: every block needs group, label, kind and a non-empty refPrefixes`);
    }
    return parsed;
  }
  throw new Error(
    `no section outline for chapter "${id}" — author one in scripts/mh-ssc-10-text/sections.ts ` +
      `or in scripts/mh-ssc-10-text/data/${id}.sections.json`,
  );
}
