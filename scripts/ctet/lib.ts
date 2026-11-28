/**
 * CTET pure core: CBSE's final answer keys and the English text of a booklet.
 * Tested in tests/ctet-lib.test.ts. No I/O here.
 */

// ---------------------------------------------------------------------------
// Answer keys
// ---------------------------------------------------------------------------

/** One key entry. CBSE's legend: A=1,2 B=1,3 C=1,4 D=2,3 E=2,4 F=3,4 Z=ALL; DROP (Dec 2022). */
export type KeyAnswer =
  | { kind: "one"; option: 1 | 2 | 3 | 4 }
  | { kind: "any"; options: number[] }
  | { kind: "all" }
  | { kind: "drop" };

/**
 * The parts of a key we use. Paper I's main part covers 1-90 (CDP, Maths, EVS);
 * Paper II prints two main parts, both 1-90 (CDP + Maths & Science, CDP + Social
 * Studies). The language parts cover 91-150. Other-language supplements are
 * out of scope (owner, 2026-11-28).
 */
export type KeyPart = "main" | "math-sci" | "social" | "english" | "hindi";

export function keyPartOf(label: string): KeyPart | null {
  const l = label.toUpperCase();
  if (/\b0?1-E(NGLISH)?\b/.test(l)) return "english";
  if (/\b0?2-HI(NDI)?\b/.test(l)) return "hindi";
  if (/\b\d{2}-[A-Z]/.test(l)) return null; // any other language supplement
  if (/MAT\.?\s*&\s*SCI|MATH/.test(l)) return "math-sci"; // before MAIN: "(MAIN MATH)"
  if (/SOC|SOS/.test(l)) return "social";
  if (/MAIN/.test(l)) return "main";
  return null;
}

const LEGEND: Record<string, number[]> = { A: [1, 2], B: [1, 3], C: [1, 4], D: [2, 3], E: [2, 4], F: [3, 4] };

function answerOf(token: string): KeyAnswer {
  if (/^[1-4]$/.test(token)) return { kind: "one", option: Number(token) as 1 | 2 | 3 | 4 };
  if (LEGEND[token]) return { kind: "any", options: LEGEND[token] };
  if (token === "Z") return { kind: "all" };
  if (token === "DROP" || token === "*") return { kind: "drop" };
  throw new Error(`unknown answer token "${token}"`);
}

/** set -> part -> question number -> answer, in the order the key prints them. */
export type ParsedKey = Map<string, Map<KeyPart, Map<number, KeyAnswer>>>;

export function parseKey(text: string): ParsedKey {
  const out: ParsedKey = new Map();
  const blocks = text.split(/Set\s*:-?\s*([A-Z]+)\s+(PAPER[^\n|]*)/);
  for (let i = 1; i < blocks.length; i += 3) {
    const set = blocks[i];
    const part = keyPartOf(blocks[i + 1].replace(/\s+/g, " ").trim());
    if (!part) continue;
    const body = blocks[i + 2];
    const bySet = out.get(set) ?? new Map<KeyPart, Map<number, KeyAnswer>>();
    out.set(set, bySet);
    const byPart = bySet.get(part) ?? new Map<number, KeyAnswer>();
    bySet.set(part, byPart);
    for (const m of body.matchAll(/\|\s*(\d{1,3})\s+([0-9A-Z*]+)\s*(?=\|)/g)) {
      byPart.set(Number(m[1]), answerOf(m[2]));
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Booklets
// ---------------------------------------------------------------------------

/** One line of English, in reading order (Hindi spans removed upstream by font). */
export type Line = { p: number; x: number; t: string };

export type Section =
  | "cdp"
  | "maths"
  | "evs"
  | "math-sci"
  | "social"
  | "english-l1"
  | "english-l2"
  | "hindi-l1"
  | "hindi-l2";

/** A question as read from the text layer: a DRAFT the transcription agents check against the page. */
export type Draft = {
  section: Section;
  number: number;
  page: number;
  stem: string;
  options: string[] | null;
  context?: string;
  /** The passage as printed, line by line: a poem's line breaks come from here. */
  contextLines?: string[];
  issues: string[];
};

/** A section header ("PART—I / I", "PART - III"), never the cover's "Part–I : Child Development ...". */
const PART_HEADER = /^PART\s*[-–—]*\s*(I{1,3}|IV|V)\b(?!\s*:)/;
const BACK_COVER = /READ\s*THE\s*FOL\s*LOW\s*ING\s*IN\s*STRUC\s*TIONS/i;
const NOISE: RegExp[] = [
  /^P-I{1,2}\b/, // "P-I H", "P-I/A ( 2 )"
  /![A-Z]+-\d+-I+!/, // "!SED-24-I! 2"
  /[A-Z]{3}[–-]\d{2}[–-]I+\s*\([A-Z]\)\/P\d/, // "CEF–26–I (S)/P1 46"
  /^[A-Z]{3}[–-]\d{2}[–-]I+\b/, // "DET–24–II (L) 71 [ P.T.O.", "ACF-26-II/O ( 49 )", "DET–24–II 80 KC25"
  /^\[?\s*P\.\s*T\.\s*O\.?\s*\]?$/, // "[ P.T.O."
  /^LANGUAGE\s*[-–—]?\s*I{1,2}\s*:/i, // "LANGUAGE – I : ENGLISH"
  /^(IMPORTANT|Directions?)\s*:\s*Candidates should attempt/i,
  /opted for (ENGLISH|HINDI) as LANGUAGE/i,
  /^\(\s*\d+\s*\)$/, // "( 3 )"
  /^SPACE FOR ROUGH WORK/i,
  /^[A-Z]$/, // a set letter alone
  /^[‑‐-]+$/, // a hyphen the 1 March 2026 PDFs set on a row of its own
  /^\d+$/, // a page number alone
];
const GENERIC_DIRECTION = /^Directions?\s*:\s*Answer the following questions/i;
const GENERIC_DIRECTION_TAIL = /^(appropriate options?\.?|selecting the correct.*)$/i;
const NOTICE = /Can\s*di\s*dates\s+have\s+to\s+do|Candidates have to do/i;
/** The notice's own last line: "... Or from Part—III (Social Studies/Social Science)." */
const NOTICE_END = /So\s*cial\s*Sci\s*ence\)?\s*\.?\s*$/i;

/**
 * Characters a legacy Hindi font (Chanakya, Walkman, SHREE-DEV) emits when its
 * glyphs are read as Latin: accented letters and stray symbols. Maths symbols
 * (× ÷ √ π ≤ ≥ ± ° ≈) are NOT in the set.
 */
const LEGACY_HINDI = /[À-ÖØ-öø-ÿ¬¥§¶¸ŒœŸˆˇ˜‘‚„†‡•‰‹›⁄™∆∑∞◊ﬁﬂ]/g;

/** A line that is mostly legacy-font Hindi junk (the font filter upstream missed its font). */
export function looksLikeLegacyHindi(text: string): boolean {
  const solid = text.replace(/\s+/g, "");
  const hits = (text.match(LEGACY_HINDI) ?? []).length;
  return hits >= 2 && hits / Math.max(1, solid.length) >= 0.2;
}
const PASSAGE_DIRECTION =
  /^(?:Directions?\b.*\b(?:passage|poem|extract|stanza|read)\b|(?:Directions?\s*[:\-–]?\s*)?(?:Read|Study)\s+the\s+(?:given\s+|following\s+)?(?:passage|extract|poem|stanza|lines|text)\b)/i;
const QUESTION = /^(\d{1,3})\.\s*(.*)$/;
const DIRECTION_TAIL = /^(?:and\s+)?(?:answer the questions|selecting the correct|(?:the\s+)?correct\/most appropriate|by selecting|that follow)|\(Q\.\s*Nos?\./i;

/** At least three Latin words: an English question, not a Hindi copy's bare number. */
const hasEnglish = (s: string) => (s.match(/[A-Za-z]{2,}/g) ?? []).length >= 3;

function sectionFor(paper: 1 | 2, n: number, run: number): Section {
  if (n <= 30) return "cdp";
  if (n <= 90) {
    if (paper === 2) return run === 0 ? "math-sci" : "social";
    return n <= 60 ? "maths" : "evs";
  }
  if (n <= 120) return run === 0 ? "english-l1" : "hindi-l1";
  return run === 0 ? "english-l2" : "hindi-l2";
}

/**
 * Can question n come after question `last`? The next few numbers can (a line
 * the reader missed must not derail the rest), and so can the starts of the
 * runs a booklet repeats: Social Studies' 31 after Maths & Science's 90, and the
 * Hindi language parts' 91 and 121 after their English twins. Anything else (a
 * passage's numbered paragraph, a list item, a year) is text.
 */
export function plausible(last: number, n: number): boolean {
  if (last === 0) return true;
  if (n > last && n <= last + 3) return true;
  // Language II resyncs after the Hindi Language I run, whose numbers the font
  // filter mostly loses (2023 printed 91 94 98 ... 114). Only there: a wider
  // rule let a "61." inside a maths question jump past 49-60.
  if (n === 121 && last >= 91 && last < 121) return true;
  if (n === 31 && last >= 60 && last <= 90) return true;
  if (n === 91 && last >= 91 && last <= 120) return true;
  if (n === 121 && last >= 121) return true;
  return false;
}

/** Range id for run counting: a number lower than the last one in its range starts a new run. */
const rangeOf = (n: number) => (n <= 30 ? 0 : n <= 90 ? 1 : n <= 120 ? 2 : 3);

/**
 * Split "...(1) a (2) b (3) c (4) d" at the LAST (1) that is followed by (2),
 * (3), (4) in order and whose options carry text. A run of bare markers (the
 * Hindi copy's numerals, its words filtered out) is skipped, and whatever
 * follows the chosen run's (4) beyond it is dropped with it.
 */
function splitOptions(body: string): { stem: string; options: string[] | null } {
  const marks = [...body.matchAll(/\(([1-4])\)/g)].map((m) => ({ n: Number(m[1]), at: m.index!, len: m[0].length }));
  // Every complete run with text is a candidate. The Hindi copy's run keeps the
  // Latin letters of its words ("A R A R"), so the run with the most English
  // words wins; on a tie, the later run (statement lists come before options).
  const words = (s: string) => (s.match(/[A-Za-z]{2,}/g) ?? []).length;
  let best: { stem: string; options: string[]; score: number } | null = null;
  for (let i = 0; i < marks.length; i++) {
    if (marks[i].n !== 1) continue;
    const seq = [marks[i]];
    let j = i + 1;
    for (; j < marks.length && seq.length < 4; j++) if (marks[j].n === seq.length + 1) seq.push(marks[j]);
    if (seq.length < 4) continue;
    // Option 4 ends where the next (1) begins (a trailing bare run), or at the end.
    const end = marks.slice(j).find((m) => m.n === 1)?.at;
    // An option is soft-wrapped text: a hard break inside it starts something
    // else (the Hindi copy's leftover "(A) : (R) :"), so it ends there.
    const options = seq.map((m, k) =>
      body.slice(m.at + m.len, k < 3 ? seq[k + 1].at : end).split("\n")[0].replace(/\s+/g, " ").trim()
    );
    if (options.filter((o) => o.length > 0).length < 3) continue;
    const score = options.reduce((t, o) => t + words(o), 0);
    if (!best || score >= best.score) best = { stem: body.slice(0, seq[0].at).trim(), options, score };
  }
  return best ? { stem: best.stem, options: best.options } : { stem: body.trim(), options: null };
}

/**
 * PDF lines are soft-wrapped, so they join with a space; a real break goes only
 * before a line that opens a list item or a new statement.
 */
const HARD_BREAK = /^(\((?:[ivx]+|[a-eA-E])\)|[A-E]\.\s|\d{1,2}\.\s|Assertion\b|Reason\b|Statement\b|Which of\b|Choose\b|Select\b|Codes?\s*:)/;

export function joinLines(lines: string[]): string {
  let out = "";
  for (const raw of lines) {
    const l = raw.trim();
    if (!l) continue;
    out += out ? (HARD_BREAK.test(l) ? "\n" : " ") + l : l;
  }
  return out;
}

export function splitBooklet(lines: Line[], paper: 1 | 2): Draft[] {
  type Open = { number: number; page: number; lines: string[]; run: number; context?: string; contextLines?: string[] };
  const out: Draft[] = [];
  let lastAccepted = 0;
  const lastInRange = [0, 0, 0, 0];
  const runInRange = [0, 0, 0, 0];
  let started = false;
  let skipNotice = false;
  let afterGenericDirection = false;
  let cur: Open | null = null;
  let passage: { lines: string[]; to: number | null } | null = null;
  let capturing = false;

  const close = () => {
    if (!cur) return;
    const body = joinLines(cur.lines);
    if (!hasEnglish(body)) {
      cur = null;
      return;
    }
    const section = sectionFor(paper, cur.number, cur.run);
    // The Hindi language parts are Hindi only: the agents read them from the page.
    if (section.startsWith("hindi")) {
      cur = null;
      return;
    }
    const { stem, options } = splitOptions(body);
    const issues: string[] = [];
    if (!options) issues.push("no (1)-(4) options");
    if (!stem) issues.push("empty stem");
    out.push({
      section,
      number: cur.number,
      page: cur.page,
      stem: stem.replace(/[ \t]+/g, " ").replace(/\n /g, "\n").trim(),
      options,
      ...(cur.context ? { context: cur.context, contextLines: cur.contextLines } : {}),
      issues,
    });
    cur = null;
  };

  for (const { p, t: raw } of lines) {
    const t = raw.trim();
    if (looksLikeLegacyHindi(t)) continue;
    if (!started) {
      // Most booklets print "PART—I"; the 1 March 2026 ones print no English
      // header and open Part I with the generic direction.
      if (PART_HEADER.test(t)) started = true;
      else if (GENERIC_DIRECTION.test(t)) {
        started = true;
        afterGenericDirection = true;
      }
      continue;
    }
    if (BACK_COVER.test(t)) break;
    if (PART_HEADER.test(t)) {
      skipNotice = false;
      continue;
    }
    if (skipNotice) {
      // Ends at its own last line, or at whatever comes next if that line was missed.
      if (QUESTION.test(t) || GENERIC_DIRECTION.test(t)) skipNotice = false;
      else {
        if (NOTICE_END.test(t)) skipNotice = false;
        continue;
      }
    }
    if (NOTICE.test(t)) {
      close();
      skipNotice = true;
      continue;
    }
    if (NOISE.some((re) => re.test(t))) continue;
    if (GENERIC_DIRECTION.test(t)) {
      afterGenericDirection = true;
      continue;
    }
    if (afterGenericDirection) {
      afterGenericDirection = false;
      if (GENERIC_DIRECTION_TAIL.test(t)) continue;
    }
    if (PASSAGE_DIRECTION.test(t)) {
      close();
      const range = t.match(/(\d{2,3})\s*(?:to|-|–)\s*(\d{2,3})/);
      passage = { lines: [], to: range ? Number(range[2]) : null };
      capturing = true;
      continue;
    }
    const m = t.match(QUESTION);
    const n = m ? Number(m[1]) : 0;
    // The Hindi copy of a question repeats its number with no English: not a new run.
    const echo = m !== null && cur !== null && cur.number === n;
    // After the last English question, a low number is the back cover's instructions.
    if (m && !echo && lastAccepted === 150 && n < 121) break;
    if (m && n >= 1 && n <= 150 && (echo || plausible(lastAccepted, n))) {
      const r = rangeOf(n);
      close();
      if (!echo) lastAccepted = n;
      capturing = false;
      if (!echo && lastInRange[r] && n < lastInRange[r]) runInRange[r]++;
      if (!echo) lastInRange[r] = n;
      const open: { lines: string[]; to: number | null } | null = passage;
      const governs: boolean = !!open && open.lines.length > 0 && (open.to === null || n <= open.to);
      const contextLines: string[] | undefined = governs && open ? [...open.lines] : undefined;
      if (passage && passage.to !== null && n >= passage.to) passage = null;
      cur = {
        number: n,
        page: p,
        lines: m[2] ? [m[2]] : [],
        run: runInRange[r],
        ...(contextLines ? { context: joinLines(contextLines), contextLines } : {}),
      };
      if (echo) cur = { ...cur, lines: [] };
      continue;
    }
    if (capturing && passage) {
      // A direction that wraps: its second line ("answer the questions that
      // follow (Q. Nos. 106 to 111)", "selecting the correct/most appropriate
      // options.") is not passage text, and may carry the range.
      if (!passage.lines.length && DIRECTION_TAIL.test(t)) {
        const range = t.match(/(\d{2,3})\s*(?:to|-|–)\s*(\d{2,3})/);
        if (range && passage.to === null) passage.to = Number(range[2]);
        continue;
      }
      passage.lines.push(t);
      continue;
    }
    if (cur) cur.lines.push(t);
  }
  close();
  return out;
}
