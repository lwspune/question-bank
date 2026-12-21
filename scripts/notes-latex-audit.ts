/**
 * One-shot LaTeX audit of the /notes editorial content. Read-only.
 * Walks every SubtopicNote in NOTES_CHAPTERS and reports five modes (1–3 and 5 fail
 * the gate; 4 is informational):
 *   1. LaTeX markup in PLAIN-TEXT fields (title, oneLineDefinition,
 *      whyItMatters, concept.name, formula.label) — these don't go through
 *      KatexRenderer, so any \(...\) or \command leaks as raw markup + into
 *      SEO metadata.
 *   2. Unbalanced \(...\) or \[...\] delimiters in KaTeX fields — breaks the
 *      segmenter.
 *   3. A bare LaTeX macro in a formula symbol/meaning legend — FormulaBlock
 *      hands those to KatexRenderer RAW (no \[...\] auto-wrap like formula.latex
 *      gets), so a macro outside a \(...\) zone renders as literal markup
 *      (e.g. "\det A"). Delimiter-balance can't see it (zero delimiters).
 *   4. Non-ASCII characters inside KaTeX fields — inventory, so we can spot
 *      unicode math (°, ×, ≤, →, …) that may render inconsistently.
 *   5. Combining marks the notes serif does not ship (all of 0x0300-0x036F but
 *      macron, diaeresis, vertical line below) in ANY field — fails the gate.
 *      The mark is borrowed from another font and lands off its letter (k + combining circumflex drew its hat
 *      beside the k, 2026-10-05). Write \(\hat{k}\) or words instead.
 */
import { NOTES_CHAPTERS } from "../src/lib/notes/chapters";
import { IMAT_NOTES_CHAPTERS } from "../src/lib/sites/imat/notes/registry";

/** `--imat` audits the IMAT site's own registry instead of PYQ Vault's. */
const CHAPTERS = process.argv.includes("--imat") ? IMAT_NOTES_CHAPTERS : NOTES_CHAPTERS;
import { findCombiningMarks } from "./lib/combiningMarks";
import { findUnwrappedMacro } from "./lib/unwrappedMacro";
import { legendSymbolText } from "../src/lib/notes/printDoc";

type Hit = { where: string; detail: string };

const plainLeaks: Hit[] = [];
const delimImbalance: Hit[] = [];
const unwrappedMacro: Hit[] = [];
const unicodeCounts = new Map<string, { count: number; sample: string }>();
const combining: Hit[] = [];

function checkCombining(where: string, s: string | undefined) {
  if (!s) return;
  for (const h of findCombiningMarks(s))
    combining.push({ where, detail: `${h.mark} after "${h.after}" :: ${s.slice(0, 80)}` });
}

// A formula's symbol/meaning legend (FormulaBlock) hands the string to
// KatexRenderer RAW — no auto-wrapping like formula.latex gets — so any LaTeX
// macro must sit inside a \(...\) / \[...\] zone or it renders as literal
// markup (e.g. a bare "\det A" printed verbatim). Delimiter-balance can't catch
// this (a bare macro has zero delimiters = "balanced"), so check it directly.
function checkUnwrapped(where: string, s: string | undefined) {
  const macro = findUnwrappedMacro(s);
  if (macro && s)
    unwrappedMacro.push({
      where,
      detail: `${macro} not wrapped in \\(...\\) :: ${s.slice(0, 80)}`,
    });
}

const hasLatexMarkup = (s: string) => /\\\(|\\\)|\\\[|\\\]|\\[a-zA-Z]/.test(s);
// Plain-text fields render raw (no KatexRenderer / RichText), so Markdown
// emphasis leaks literally too: `**bold**` and leading `- ` bullet markers.
const hasMarkdownMarkup = (s: string) => /\*\*/.test(s) || /(^|\n)\s*-\s/.test(s);

function checkPlain(where: string, s: string | undefined) {
  checkCombining(where, s);
  if (s && (hasLatexMarkup(s) || hasMarkdownMarkup(s)))
    plainLeaks.push({ where, detail: s.slice(0, 90) });
}

function checkDelims(where: string, s: string | undefined) {
  if (!s) return;
  // Drop LaTeX line-breaks (\\) first, so the `[` in `\\[4pt]` row-spacing
  // isn't mistaken for a display-math `\[` opener.
  const c = s.replace(/\\\\/g, " ");
  const open = (c.match(/\\\(/g) || []).length;
  const close = (c.match(/\\\)/g) || []).length;
  const bopen = (c.match(/\\\[/g) || []).length;
  const bclose = (c.match(/\\\]/g) || []).length;
  if (open !== close || bopen !== bclose) {
    delimImbalance.push({
      where,
      detail: `\\(=${open} \\)=${close} \\[=${bopen} \\]=${bclose} :: ${s.slice(0, 80)}`,
    });
  }
}

function inventoryUnicode(where: string, s: string | undefined) {
  if (!s) return;
  for (const ch of s) {
    if (ch.charCodeAt(0) > 127) {
      const cur = unicodeCounts.get(ch);
      if (cur) cur.count++;
      else unicodeCounts.set(ch, { count: 1, sample: where });
    }
  }
}

for (const chapter of CHAPTERS) {
  // Chapter-level plain-text fields. `intro` + `title` feed GuideHero,
  // the subject-landing cards, JSON-LD, and <meta description> — none of
  // which interpret Markdown, so `**bold**` / `\(...\)` leak literally.
  checkPlain(
    `${chapter.subjectRoute}/${chapter.chapterSlug} > chapter.title`,
    chapter.chapter.title
  );
  checkPlain(
    `${chapter.subjectRoute}/${chapter.chapterSlug} > chapter.intro`,
    chapter.chapter.intro
  );
  // `cardBlurb` is the same class: it renders on the subject-landing card and
  // feeds <meta description> + JSON-LD, none of which interpret Markdown.
  if (chapter.chapter.cardBlurb)
    checkPlain(
      `${chapter.subjectRoute}/${chapter.chapterSlug} > chapter.cardBlurb`,
      chapter.chapter.cardBlurb
    );

  for (const [slug, note] of Object.entries(chapter.notes)) {
    const base = `${chapter.subjectRoute}/${chapter.chapterSlug}/${slug}`;
    // Plain-text fields
    checkPlain(`${base} > title`, note.title);
    checkPlain(`${base} > oneLineDefinition`, note.oneLineDefinition);
    checkPlain(`${base} > whyItMatters`, note.whyItMatters);

    for (const c of note.concepts) {
      const cb = `${base} > ${c.slug}`;
      checkPlain(`${cb}.name`, c.name);

      // KaTeX fields: delimiter balance + unicode inventory
      const katexFields: Array<[string, string | undefined]> = [
        [`${cb}.intuition`, c.intuition],
        [`${cb}.definition`, c.definition],
      ];

      if (c.kind === "formula") {
        if (c.formula) checkPlain(`${cb}.formula.label`, c.formula.label);
        katexFields.push([`${cb}.formula.latex`, c.formula?.latex]);
        for (const sym of c.formula?.symbols ?? []) {
          katexFields.push([`${cb}.formula.symbol`, sym.symbol]);
          katexFields.push([`${cb}.formula.meaning`, sym.meaning]);
          // A symbol is wrapped by legendSymbolText before rendering (screen and
          // handout alike), so check what is RENDERED; a meaning renders raw.
          checkUnwrapped(`${cb}.formula.symbol`, legendSymbolText(sym.symbol));
          checkUnwrapped(`${cb}.formula.meaning`, sym.meaning);
        }
        const ex = c.authoredExample;
        katexFields.push([`${cb}.authored.prompt`, ex.prompt]);
        ex.steps.forEach((s, i) =>
          katexFields.push([`${cb}.authored.step${i}`, s])
        );
        katexFields.push([`${cb}.authored.answer`, ex.answer]);
      } else {
        // Reference variant — column headers are PLAIN TEXT (audited the
        // same way as formula labels); cells, captions, and per-row notes
        // are KaTeX-aware (audited like authored-example prose).
        c.table.columns.forEach((col, i) =>
          checkPlain(`${cb}.table.columns[${i}]`, col)
        );
        c.table.rows.forEach((row, rIdx) => {
          row.cells.forEach((cell, cIdx) =>
            katexFields.push([`${cb}.table.row${rIdx}.cell${cIdx}`, cell])
          );
          if (row.noteAmber)
            katexFields.push([`${cb}.table.row${rIdx}.noteAmber`, row.noteAmber]);
        });
        if (c.table.caption)
          katexFields.push([`${cb}.table.caption`, c.table.caption]);
      }
      if (c.selfCheckExample) {
        katexFields.push([`${cb}.selfCheck.prompt`, c.selfCheckExample.prompt]);
        c.selfCheckExample.steps.forEach((s, i) =>
          katexFields.push([`${cb}.selfCheck.step${i}`, s])
        );
        katexFields.push([`${cb}.selfCheck.answer`, c.selfCheckExample.answer]);
      }
      for (const p of c.practiceSet ?? []) {
        katexFields.push([`${cb}.practice.prompt`, p.prompt]);
        katexFields.push([`${cb}.practice.answer`, p.answer]);
        if (p.method) katexFields.push([`${cb}.practice.method`, p.method]);
      }
      for (const t of c.tricks ?? []) {
        katexFields.push([`${cb}.trick.title`, t.title]);
        katexFields.push([`${cb}.trick.body`, t.body]);
      }
      for (const t of c.traps ?? []) {
        katexFields.push([`${cb}.trap.title`, t.title]);
        katexFields.push([`${cb}.trap.body`, t.body]);
      }

      for (const [where, val] of katexFields) {
        checkDelims(where, val);
        inventoryUnicode(where, val);
        checkCombining(where, val);
      }
    }
  }
}

console.log(`\n=== 1. LaTeX markup in PLAIN-TEXT fields (${plainLeaks.length}) ===`);
for (const h of plainLeaks) console.log(`  [LEAK] ${h.where}: ${h.detail}`);
if (plainLeaks.length === 0) console.log("  none");

console.log(`\n=== 2. Unbalanced KaTeX delimiters (${delimImbalance.length}) ===`);
for (const h of delimImbalance) console.log(`  [IMBALANCE] ${h.where}: ${h.detail}`);
if (delimImbalance.length === 0) console.log("  none");

console.log(`\n=== 3. Unwrapped LaTeX macros in symbol/meaning legend (${unwrappedMacro.length}) ===`);
for (const h of unwrappedMacro) console.log(`  [UNWRAPPED] ${h.where}: ${h.detail}`);
if (unwrappedMacro.length === 0) console.log("  none");

console.log(`\n=== 4. Non-ASCII chars in KaTeX fields (${unicodeCounts.size} distinct) ===`);
const sorted = [...unicodeCounts.entries()].sort((a, b) => b[1].count - a[1].count);
for (const [ch, { count, sample }] of sorted) {
  const code = "U+" + ch.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0");
  console.log(`  ${JSON.stringify(ch)} (${code})  ×${count}   e.g. ${sample}`);
}
console.log(
  "  (Non-ASCII in prose between math zones is fine — these are informational.)"
);

console.log(`
=== 5. Combining marks, drawn off their letter (${combining.length}) ===`);
for (const h of combining) console.log(`  [COMBINING] ${h.where}: ${h.detail}`);
if (combining.length === 0) console.log("  none");

// Sections 1 + 2 + 3 + 5 are real defects that fail the gate; 4 is informational.
if (plainLeaks.length > 0 || delimImbalance.length > 0 || unwrappedMacro.length > 0 || combining.length > 0) {
  console.error(
    `\nnotes-latex: FAIL — ${plainLeaks.length} plain-text leak(s), ${delimImbalance.length} delimiter imbalance(s), ${unwrappedMacro.length} unwrapped-macro leak(s), ${combining.length} combining mark(s).`
  );
  process.exit(1);
}
console.log("\nnotes-latex: OK — no plain-text leaks, no delimiter imbalances, no stray combining marks.");
