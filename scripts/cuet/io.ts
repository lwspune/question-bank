/** File and key loading shared by the CUET scripts (not pure: reads disk). */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { KEYS, dataDir, keyPath, type Paper, type Year } from "./config";
import { parseCuetKey, type CuetKey, type CuetPaper } from "./lib";

export const readJson = <T>(p: string): T | undefined => (existsSync(p) ? (JSON.parse(readFileSync(p, "utf8")) as T) : undefined);

const keys = new Map<Year, { key: CuetKey; text: string }>();
export function loadKey(year: Year): { key: CuetKey; text: string } {
  if (!keys.has(year)) {
    const text = readFileSync(keyPath(year), "utf8");
    keys.set(year, { key: parseCuetKey(text, KEYS[year].layout), text });
  }
  return keys.get(year)!;
}

export const paperFile = (p: Paper, part: "questions" | "derived" | "adjudication") => join(dataDir(), `${p.id}.${part}.json`);
export const loadPaper = (p: Paper) => readJson<CuetPaper>(paperFile(p, "questions"));
