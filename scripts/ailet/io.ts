/** File access for the AILET lane: the extracted paper with its fixes applied, the key, derivations. */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { dataDir, keyPath } from "./config";
import { applyFixes, type Adjudication, type AiletKey, type AiletPaper, type DerivedEntry, type Fix } from "./lib";

const read = <T>(p: string): T | undefined => (existsSync(p) ? (JSON.parse(readFileSync(p, "utf8")) as T) : undefined);

/** data/<year>.questions.json (extract.py output) with data/<year>.fixes.json applied. */
export function loadPaper(year: number): AiletPaper {
  const paper = read<AiletPaper>(join(dataDir(), `${year}.questions.json`));
  if (!paper) throw new Error(`AILET ${year}: no extraction; run python -P scripts/ailet/extract.py ${year}`);
  const fixes = read<{ fixes: Fix[] }>(join(dataDir(), `${year}.fixes.json`))?.fixes ?? [];
  return applyFixes(paper, fixes);
}

/** NLU's key, typed from its key page into SOURCE_ROOT/keys (outside the repo, so solving stays apart from it). */
export function loadKey(year: number): AiletKey {
  const k = read<{ answers: AiletKey }>(keyPath(year));
  if (!k) throw new Error(`AILET ${year}: no key at ${keyPath(year)}`);
  return k.answers;
}

export function loadDerived(year: number): DerivedEntry[] {
  return read<{ answers: DerivedEntry[] }>(join(dataDir(), `${year}.derived.json`))?.answers ?? [];
}

export function loadAdjudications(year: number): Adjudication[] {
  return read<{ adjudications: Adjudication[] }>(join(dataDir(), `${year}.adjudication.json`))?.adjudications ?? [];
}
