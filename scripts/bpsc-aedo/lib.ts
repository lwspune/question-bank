// Pure core for the BPSC AEDO lane. The bilingual checks are the RAS lane's
// (imported, not copied): a General Studies or General Aptitude booklet prints
// every item in English and Hindi, English canonical, Hindi a translation.
//
// What is new here is that one paper is NOT bilingual. General Language prints
// Part I (General English, Q1-30) in English only and Part II (General Hindi,
// Q31-100) in Hindi only. A Part II row is a Hindi row in the main fields with
// no translation, so the gate depends on the item's printed language:
//
//   both  the RAS structure gate (a Hindi version, 4 options, real Devanagari)
//   en    no `hi`, and an English stem
//   hi    no `hi` (its Hindi IS the row), and a Devanagari stem
import { hindiParityIssues, hindiStructureIssues, type RasQuestion } from "../ras/lib";
import type { ItemLanguage } from "./config";

export {
  hindiBandDisagreements,
  printNoteSolution,
  solverVoice,
  type HindiVersion,
} from "../ras/lib";

export type AedoQuestion = RasQuestion;

const DEVANAGARI = /[ऀ-ॿ]/;
/** Text outside `\( ... \)` maths, so a LaTeX command never counts as a word. */
const prose = (s: string) => s.replace(/\\\([\s\S]*?\\\)/g, " ");

export function languageIssues(q: AedoQuestion, lang: ItemLanguage): string[] {
  const id = `Q${q.number}`;
  if (lang === "both") return hindiStructureIssues(q);
  if (lang === "en") {
    const out: string[] = [];
    if (q.hi) out.push(`${id}: an English-only item carries a Hindi version (hi)`);
    if (DEVANAGARI.test(prose(q.stem))) out.push(`${id}: an English-only item's stem is in Devanagari`);
    return out;
  }
  const out: string[] = [];
  if (q.hi) out.push(`${id}: a Hindi-only item carries a translation (hi); its Hindi goes in the main fields`);
  if (!DEVANAGARI.test(prose(q.stem) + " " + (q.context ?? ""))) out.push(`${id}: a Hindi-only item's stem carries no Devanagari`);
  return out;
}

/** Hindi/English number parity: only where both languages are printed. */
export function parityIssuesFor(q: AedoQuestion, lang: ItemLanguage): string[] {
  return lang === "both" ? hindiParityIssues(q) : [];
}

/**
 * A booklet can print the same option twice (2026-ga-1 Q43 prints "CIVIC :
 * MOTOR" as both (A) and (C)). The item is still answerable, so a written
 * waiver in data/<id>.waivers.json clears that one structure error for that
 * one item. Every other structure error stands, waiver or not.
 */
export function waivedStructureErrors(errs: string[], waivers: Record<string, string>): string[] {
  return errs.filter((e) => {
    const m = /^Q(\d+): duplicate option text /.exec(e);
    return !(m && waivers[m[1]]?.trim());
  });
}
