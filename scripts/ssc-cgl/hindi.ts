// Pure core for the HINDI print of the SSC CGL response sheets (2026-10-20).
// Unit-tested in tests/ssc-cgl-hindi.test.ts. No IO here.
//
// SSC prints every non-English question twice in one cell, English then Hindi.
// The Hindi is READ from SSC's own image, never written from the English, and
// stored as a translation (migrations 0118 + 0171) of the canonical English
// row, so the hash, key, stats and mocks are untouched. The checks that matter
// (structure, script share, numbers matching between the two prints, KaTeX)
// are the Marathi lane's `checkMarathiPaper` (scripts/mh-ssc-10/marathi.ts):
// they say nothing Marathi-specific, so they are reused, not copied.
import { maskMathZones } from "../../src/components/math/parseLatex";
import type { Finding, MarathiQuestion } from "../mh-ssc-10/marathi";

/** Fewer Devanagari letters than this in a stem means no Hindi was read at all. */
const MIN_HINDI_LETTERS = 3;

/**
 * The Marathi lane refuses a stem under 50% Devanagari. SSC's Reasoning items
 * print a short Hindi instruction over English words (18 Sep S1 Q4: हल करें :
 * then LEAF : ? :: TIME : EMIT), so here that is a WARNING to read against
 * the sheet. A stem with no Devanagari at all stays an error: that is an
 * English stem copied, the failure the rule exists for.
 */
export function relaxScriptFindings(findings: Finding[], hindi: Pick<MarathiQuestion, "ref" | "stem">[]): Finding[] {
  const stems = new Map(hindi.map((q) => [q.ref, q.stem]));
  return findings.map((f) => {
    if (f.level !== "error" || !f.reason.startsWith("stem is mostly Latin letters")) return f;
    const letters = stems.get(f.ref)?.match(/[ऀ-ॣ॰-ॿ]/g)?.length ?? 0;
    return letters >= MIN_HINDI_LETTERS ? { ...f, level: "warn" } : f;
  });
}

/**
 * Questions whose Hindi half SSC printed in English (no Hindi at all). They get
 * no Hindi row: storing the English as "Hindi" is the failure the script check
 * exists to stop, and the language switch already shows English where a row has
 * no translation (as for the English section, PART-D). 19 Sep S3 Q74 (2026-12-28).
 */
export const ENGLISH_ONLY_PRINT: Readonly<Record<string, readonly string[]>> = {
  "t1-2025-09-19-s3": ["74"],
};

/** The English rows a shift's Hindi reading must cover: all but those SSC printed in English only. */
export function withoutEnglishOnly<T extends { ref: string }>(shiftId: string, english: T[]): T[] {
  const skip = new Set(ENGLISH_ONLY_PRINT[shiftId] ?? []);
  return english.filter((q) => !skip.has(q.ref));
}

/** The renderer's `$...$` zone (src/components/math/parseLatex.ts), after `\$` is removed. */
const DOLLAR_ZONE = /\$(?:[^$\n\\]|\\[^$\n])+?\$/;

/**
 * SSC's symbol-operation items print a bare dollar sign (यदि 7 $ 3 = 58 और
 * 6 $ 2 = 40). Two of them on one line are read by the renderer as a maths
 * zone, so the stem shows garbled; the English rows write `\$`. Two such rows
 * reached the bank on 2026-12-28 (12 Sep S2 Q20, S3 Q16) before this check.
 */
export function bareDollarFindings(hindi: MarathiQuestion[]): Finding[] {
  const out: Finding[] = [];
  for (const q of hindi) {
    const fields: [string, string | undefined][] = [
      ["stem", q.stem],
      ["context", q.context],
      ...(q.options ?? []).map((o): [string, string] => [`option ${o.label}`, o.text]),
    ];
    for (const [name, text] of fields) {
      if (text && DOLLAR_ZONE.test(text.split("\\$").join(""))) {
        out.push({ ref: q.ref, level: "error", reason: `${name}: two bare $ on one line read as maths; write \\$` });
      }
    }
  }
  return out;
}

/**
 * The skeleton a reader gets carries NO English wording (the Marathi lane's
 * lesson: a reader holding the English drifts into translating it). It does
 * carry the English row's maths, so both prints write a formula the same way.
 */
export function mathZones(text: string): string[] {
  return text.match(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g) ?? [];
}

/** True when an option has no letters outside maths (a number, a ratio, a sum
 *  of money, a formula), so its English text is the Hindi text too. */
export function isLanguageNeutral(text: string): boolean {
  return !/[A-Za-zऀ-ॿ]/.test(maskMathZones(text).masked);
}

const FIELD = /^(stem|context|A|B|C|D|note):\s?(.*)$/;
const BLOCK = /^Q\s+(\d+)\s*$/;

type Field = "stem" | "context" | "A" | "B" | "C" | "D" | "note";

/**
 * A draft is plain text, one block per question, because agents writing JSON
 * with Devanagari and LaTeX lose backslashes:
 *
 *   Q 3
 *   stem: A, B की पत्नी है। ...
 *   A: पोती
 *   B: पुत्री
 *   C: बहन
 *   D: भतीजी
 *
 * A line that starts no field continues the one above (blank lines kept
 * inside, trimmed at the ends). `#` lines are comments.
 */
export function parseHindiDraft(text: string): MarathiQuestion[] {
  const out: MarathiQuestion[] = [];
  let ref: string | null = null;
  let fields = new Map<Field, string[]>();
  let current: Field | null = null;

  const flush = () => {
    if (ref === null) return;
    const get = (f: Field) => fields.get(f)?.join("\n").trim();
    const stem = get("stem");
    if (!stem) throw new Error(`Q ${ref}: no stem`);
    const options = (["A", "B", "C", "D"] as const)
      .filter((l) => fields.has(l))
      .map((label) => ({ label, text: get(label) ?? "" }));
    const q: MarathiQuestion = { ref, stem, ...(options.length ? { options } : {}) };
    const context = get("context");
    if (context) q.context = context;
    const note = get("note");
    if (note) q.note = note;
    out.push(q);
  };

  for (const line of text.replace(/\r\n/g, "\n").split("\n")) {
    if (line.startsWith("#")) continue;
    const block = line.match(BLOCK);
    if (block) {
      flush();
      ref = block[1];
      fields = new Map();
      current = null;
      continue;
    }
    const field = line.match(FIELD);
    if (field) {
      if (ref === null) throw new Error(`"${line.slice(0, 40)}" comes before the first "Q n" line`);
      const f = field[1] as Field;
      if (fields.has(f)) throw new Error(`Q ${ref}: ${f} given twice`);
      fields.set(f, [field[2]]);
      current = f;
      continue;
    }
    if (!line.trim() && current === null) continue;
    if (ref === null || current === null) {
      if (line.trim()) throw new Error(`"${line.slice(0, 40)}" comes before the first "Q n" line`);
      continue;
    }
    fields.get(current)!.push(line);
  }
  flush();
  return out;
}
