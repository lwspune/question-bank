/**
 * The design ratchet (DESIGN_SPEC.md Part 4): counts, per source file, the
 * three things the rules retire, so tests/design-ratchet.test.ts can fail any
 * file that GAINS one while existing uses come down page by page.
 *
 *   smallText      text-[9px]..text-[11px] or a rem size under 0.75rem (Rule 4)
 *   rawPalette     a raw Tailwind palette colour (text-slate-500)    (Rule 3)
 *   retiredButton  a navy-filled, grey-filled or old-style Button    (Rule 2)
 *
 * Counting is by regex over source text, so it is a ratchet, not a linter: a
 * class built at run time (`text-${tone}-700`) or a variant passed in a
 * variable is invisible to it, by design (it never guesses).
 */
import fs from "node:fs";
import path from "node:path";

export type DesignDebt = { smallText: number; rawPalette: number; retiredButton: number };
export type DesignBaseline = Record<string, DesignDebt>;

const SMALL_TEXT = /(?<![\w-])text-\[(?:(?:9|10|11)px|(0?\.\d+)rem)\]/g;

// Amber is left out on purpose: Rule 3 keeps it as the one "important / look
// here" colour and it has no token yet.
const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const RAW_PALETTE = new RegExp(
  `(?<![\\w-])(?:text|bg|border|ring|fill|stroke|from|via|to|outline|decoration|divide|shadow|accent|caret|placeholder)-(?:${PALETTE})-\\d{2,3}(?![\\w-])`,
  "g",
);

/** /notes and /guide teaching colours and V's indigo are off-limits to Rule 3. */
const PALETTE_EXEMPT = ["src/app/notes/", "src/lib/notes/", "src/app/guide/", "src/lib/guide/", "src/components/chat/"];
export const isExemptFromPalette = (rel: string) => PALETTE_EXEMPT.some((p) => rel.replace(/\\/g, "/").startsWith(p));

const RETIRED_VARIANTS = new Set(["default", "secondary", "link", "brandOutline"]);

/** The opening tag `<Button ...>` from `start`, skipping `>` inside braces and quotes. */
function openingTag(src: string, start: number): string {
  let depth = 0;
  let quote: string | null = null;
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === quote && src[i - 1] !== "\\") quote = null;
    } else if (c === '"' || c === "'" || c === "`") quote = c;
    else if (c === "{") depth++;
    else if (c === "}") depth--;
    else if (c === ">" && depth === 0) return src.slice(start, i);
  }
  return src.slice(start);
}

function retiredButtons(src: string): number {
  let n = 0;
  // No variant = the navy default. A literal retired variant counts; a variant
  // passed in a variable cannot be read, so it does not.
  for (const m of src.matchAll(/<Button(?![\w.])/g)) {
    const tag = openingTag(src, m.index!);
    if (!/\svariant=/.test(tag)) n++;
    else {
      const lit = tag.match(/\svariant=(?:"([^"]*)"|\{\s*["'`]([^"'`]*)["'`]\s*\})/);
      if (lit && RETIRED_VARIANTS.has(lit[1] ?? lit[2])) n++;
    }
  }
  for (const m of src.matchAll(/\bbuttonVariants\(([^)]*)\)/g)) {
    const arg = m[1];
    if (!/\bvariant\b/.test(arg)) n++;
    else {
      const lit = arg.match(/\bvariant\s*:\s*["'`]([^"'`]*)["'`]/);
      if (lit && RETIRED_VARIANTS.has(lit[1])) n++;
    }
  }
  return n;
}

// An SVG label's font size is in viewBox units and scales with the drawing
// (the notes diagrams draw a 320-wide box at ~350 px), so it is not page text.
const SVG_TEXT_TAGS = new Set(["text", "tspan", "g", "svg", "textPath"]);

function smallText(src: string): number {
  let n = 0;
  for (const m of src.matchAll(SMALL_TEXT)) {
    const tag = src.slice(src.lastIndexOf("<", m.index!) + 1).match(/^[A-Za-z]+/)?.[0] ?? "";
    const rem = m[1] ? Number(m[1]) : null;
    if (rem !== null && rem * 16 >= 12) continue;
    if (!SVG_TEXT_TAGS.has(tag)) n++;
  }
  return n;
}

export function countDesignDebt(rel: string, src: string): DesignDebt {
  const file = rel.replace(/\\/g, "/");
  return {
    smallText: smallText(src),
    rawPalette: isExemptFromPalette(file) ? 0 : (src.match(RAW_PALETTE)?.length ?? 0),
    retiredButton: file === "src/components/ui/button.tsx" ? 0 : retiredButtons(src),
  };
}

const isTotal = (d: DesignDebt) => d.smallText + d.rawPalette + d.retiredButton;

/** Every .ts/.tsx under src/ except generated files (a regenerate must never trip the gate). */
export function scanDesign(root: string): DesignBaseline {
  const out: DesignBaseline = {};
  const walk = (dir: string) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (/\.tsx?$/.test(e.name) && !/\.generated\.ts$/.test(e.name)) {
        const rel = path.relative(root, full).replace(/\\/g, "/");
        const d = countDesignDebt(rel, fs.readFileSync(full, "utf8"));
        if (isTotal(d)) out[rel] = d;
      }
    }
  };
  walk(path.join(root, "src"));
  return out;
}

export type DesignChange = { file: string; kind: keyof DesignDebt; was: number; now: number };

export function compareDesign(now: DesignBaseline, baseline: DesignBaseline) {
  const increased: DesignChange[] = [];
  const decreased: DesignChange[] = [];
  const zero: DesignDebt = { smallText: 0, rawPalette: 0, retiredButton: 0 };
  for (const file of new Set([...Object.keys(now), ...Object.keys(baseline)])) {
    const a = baseline[file] ?? zero;
    const b = now[file] ?? zero;
    for (const kind of Object.keys(zero) as (keyof DesignDebt)[]) {
      if (b[kind] > a[kind]) increased.push({ file, kind, was: a[kind], now: b[kind] });
      if (b[kind] < a[kind]) decreased.push({ file, kind, was: a[kind], now: b[kind] });
    }
  }
  return { increased, decreased };
}
