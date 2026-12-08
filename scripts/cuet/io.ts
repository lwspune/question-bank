/** File and key loading shared by the CUET scripts (not pure: reads disk). */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { KEYS, OMR_KEY_2024, SOURCE_ROOT, dataDir, keyPath, omrOf, type Paper, type Year } from "./config";
import { parseCuetKey, parseOmrKey, sittingOf, type CuetKey, type CuetPaper, type Sitting } from "./lib";

export const readJson = <T>(p: string): T | undefined => (existsSync(p) ? (JSON.parse(readFileSync(p, "utf8")) as T) : undefined);

const keys = new Map<Year, { key: CuetKey; text: string }>();
export function loadKey(year: Year): { key: CuetKey; text: string } {
  if (!keys.has(year)) {
    const text = readFileSync(keyPath(year), "utf8");
    keys.set(year, { key: parseCuetKey(text, KEYS[year].layout), text });
  }
  return keys.get(year)!;
}

/**
 * A paper's key and the sitting a row belongs to. A CBT paper reads the year's key by
 * question id; a 2024 OMR booklet (omrOf) reads the offline key table by booklet
 * question number, and its sitting is the booklet's page: date, no shift (0).
 */
/** keyByNumber: the key answers by option NUMBER (2024, 2025), so a paper may print no option ids. */
export function paperKey(p: Paper): { key: CuetKey; sitting: (qid: string) => Sitting | undefined; omr: boolean; keyByNumber: boolean } {
  const omr = omrOf(p);
  if (!omr) {
    const { key, text } = loadKey(p.year);
    return { key, sitting: (qid) => sittingOf(text, qid), omr: false, keyByNumber: KEYS[p.year].layout.answers === "option-number" };
  }
  const o = parseOmrKey(readFileSync(join(SOURCE_ROOT, "keys", OMR_KEY_2024), "utf8"), omr);
  return { key: o.key, sitting: () => ({ date: o.date, shift: 0, subject: o.subject }), omr: true, keyByNumber: false };
}

export const paperFile = (p: Paper, part: "questions" | "derived" | "adjudication") => join(dataDir(), `${p.id}.${part}.json`);
export const loadPaper = (p: Paper) => readJson<CuetPaper>(paperFile(p, "questions"));
