/**
 * The CUET UG lane's key core. Spec: tests/cuet-lib.test.ts.
 *
 * NTA's CUET final keys print no question text. Two kinds exist:
 *   option-id      2023 and 2026: question id -> the correct OPTION ID
 *   option-number  2024 (CBT) and 2025: question id -> the correct option NUMBER (1-4)
 * Both mark a dropped question "Drop"/"DROP" and two accepted answers with a comma.
 * (2024's OMR subjects are keyed by booklet set + question number: parseOmrKey, below.)
 *
 * Option-id keys are read as columns of "question id  option id" pairs (readOptionIdKey).
 * Ids are never told apart by their length: 2023 has 10-digit option ids beside
 * 10-digit question ids. A row's answer is whichever of its own four printed option
 * ids the key lists for its question id.
 *
 * 2025 adds MEDIUM-TAGGED lines: "226895681939 2,4   (Punjabi)" is an answer NTA
 * accepted for Punjabi-medium candidates only (a translation problem). It is kept
 * apart and never becomes the row's answer. Extraction sometimes loses a tag, which
 * leaves an id with two different untagged answers: that is recorded as a CONFLICT,
 * the parse goes on (the key holds ~17,000 ids, almost none of them ours), and only
 * asking for that id's answer throws, so a person reads that one line in the PDF.
 */
import type { Adjudication, KeySection, KeyValue } from "../ugc-net/lib";
import { textIssues } from "../cisce-pyq/lib";
import { numberBag } from "../mpsc/lib";

export type { KeyValue };

export type CuetKey = {
  answers: "option-id" | "option-number";
  /** Every question id with an untagged entry (answer or drop). */
  qids: Set<string>;
  dropped: Set<string>;
  /** option-number keys: question id -> answer. */
  numbered: Map<string, KeyValue>;
  /** option-id keys: question id -> the option id(s) listed as correct. */
  optionAnswers: Map<string, string[]>;
  /** option-id keys: lone tokens the column reader could not attach (a person reads them). */
  stray: string[];
  /** 2025: an answer accepted only for one medium's candidates. Never the row's answer. */
  mediumVariants: Map<string, { medium: string; value: KeyValue }[]>;
  /** Ids the key cannot answer on its own: two different entries, or only tagged ones. */
  conflicts: Map<string, string>;
};

export type KeyLayout = { answers: "option-id" } | { answers: "option-number"; qidDigits: number };

const DROP_WORD = String.raw`(?:Drop|DROP|drop)\b`;
const same = (a: KeyValue, b: KeyValue) => JSON.stringify(a) === JSON.stringify(b);
const show = (v: KeyValue) => (v.kind === "dropped" ? "Drop" : v.kind === "single" ? String(v.option) : v.options.join(","));

export function parseCuetKey(text: string, layout: KeyLayout): CuetKey {
  const key: CuetKey = {
    answers: layout.answers,
    qids: new Set(),
    dropped: new Set(),
    numbered: new Map(),
    optionAnswers: new Map(),
    stray: [],
    mediumVariants: new Map(),
    conflicts: new Map(),
  };
  if (layout.answers === "option-id") {
    readOptionIdKey(text, key);
    return key;
  }

  const q = layout.qidDigits;
  const addVariant = (qid: string, medium: string, value: KeyValue) => {
    const list = key.mediumVariants.get(qid) ?? [];
    list.push({ medium: medium.trim(), value });
    key.mediumVariants.set(qid, list);
  };

  // Drops, tagged or not.
  const drop = new RegExp(String.raw`(?<!\d)(\d{${q}})\s+${DROP_WORD}(?:\s*\(([A-Za-z ]+)\))?`, "g");
  for (const m of text.matchAll(drop)) {
    if (m[2]) addVariant(m[1], m[2], { kind: "dropped" });
    else {
      key.dropped.add(m[1]);
      key.qids.add(m[1]);
    }
  }

  const pair = new RegExp(String.raw`(?<!\d)(\d{${q}})\s+([1-4](?:\s*,\s*[1-4])*)(?!\d)(?:\s*\(([A-Za-z ]+)\))?`, "g");
  for (const m of text.matchAll(pair)) {
    const options = m[2].split(",").map((x) => Number(x.trim()));
    const value: KeyValue = options.length === 1 ? { kind: "single", option: options[0] } : { kind: "multi", options };
    if (m[3]) {
      addVariant(m[1], m[3], value);
      continue;
    }
    key.qids.add(m[1]);
    const prev = key.numbered.get(m[1]);
    if (prev && !same(prev, value)) key.conflicts.set(m[1], `two untagged answers (${show(prev)} and ${show(value)}); a medium tag may have been lost in extraction`);
    else key.numbered.set(m[1], value);
  }
  for (const [qid, v] of key.mediumVariants) {
    if (!key.qids.has(qid)) key.conflicts.set(qid, `only medium-tagged answers (${v.map((x) => x.medium).join(", ")})`);
  }
  return key;
}

const LINE_BREAK = /\r?\n/;
const HEADER_TEST = /Question I[dD]/;
const TOKEN = new RegExp(String.raw`(\d{7,})(\s*,)?|${DROP_WORD}`, "g");
const DROP_ONLY = new RegExp(DROP_WORD, "g");

/**
 * 2023 and 2026: columns of "question id  option id", read in order. A question's
 * entry is its id, then an answer id (or DROP); a comma after an answer means a second
 * accepted answer follows, on the same line or wrapped onto the next line in the
 * SAME column. Columns are found from each page's "Question ID" header and used only
 * to carry a wrapped answer; within a column the tokens are read as a sequence, so a
 * line whose columns drift together still pairs correctly.
 */
function readOptionIdKey(text: string, key: CuetKey) {
  type Open = { qid: string; open: boolean; answers: string[] };
  let cols: number[] = [];
  let state = new Map<number, Open | undefined>();
  const record = (qid: string, answers: string[]) => {
    const prev = key.optionAnswers.get(qid);
    if (prev && prev.join() !== answers.join()) key.conflicts.set(qid, `two entries (${prev.join("+")} and ${answers.join("+")})`);
    else key.optionAnswers.set(qid, answers);
  };
  // An entry whose answer ends in a comma stays open until its wrapped answer arrives;
  // it is recorded only once complete, so a second listing compares like with like.
  const flush = () => {
    for (const o of state.values()) if (o?.open) record(o.qid, o.answers);
  };

  for (const line of text.split(LINE_BREAK)) {
    if (HEADER_TEST.test(line)) {
      flush();
      cols = [...line.matchAll(/Question I[dD]/g)].map((m) => m.index ?? 0);
      state = new Map();
      continue;
    }
    if (!cols.length || /[A-Za-z]/.test(line.replace(DROP_ONLY, ""))) continue;
    const tokens = [...line.matchAll(TOKEN)].map((m) => ({ at: m.index ?? 0, id: m[1], comma: Boolean(m[2]) }));
    if (!tokens.length) continue;
    const colOf = (at: number) => cols.reduce((c, start, i) => (start <= at + 2 ? i : c), 0);
    const byCol = new Map<number, typeof tokens>();
    for (const t of tokens) byCol.set(colOf(t.at), [...(byCol.get(colOf(t.at)) ?? []), t]);

    for (const [col, list] of byCol) {
      let i = 0;
      const carry = state.get(col);
      let last: Open | undefined;
      if (carry?.open && list[0].id) {
        // a wrapped second answer
        carry.answers.push(list[0].id);
        carry.open = list[0].comma;
        if (!carry.open) record(carry.qid, carry.answers);
        last = carry;
        i = 1;
      }
      while (i < list.length) {
        const qid = list[i].id;
        if (!qid) {
          key.stray.push(`DROP with no question id: ${line.trim()}`);
          i++;
          continue;
        }
        const next = list[i + 1];
        if (!next) {
          key.stray.push(qid);
          break;
        }
        key.qids.add(qid);
        if (!next.id) {
          key.dropped.add(qid);
          last = { qid, open: false, answers: [] };
          i += 2;
          continue;
        }
        const answers = [next.id];
        let open = next.comma;
        i += 2;
        while (open && i < list.length && list[i].id) {
          answers.push(list[i].id as string);
          open = list[i].comma;
          i++;
        }
        if (!open) record(qid, answers);
        last = { qid, open, answers };
      }
      state.set(col, last);
    }
  }
  flush();
}

/**
 * One row's answer. undefined = the key does not hold this question id (a misread
 * id, or the wrong year's key): the caller reports it, never guesses. Throws on a
 * conflict, so a person reads that line in the key PDF.
 */
export function answerFor(key: CuetKey, row: { qid: string; optionIds?: readonly string[] }): KeyValue | undefined {
  const conflict = key.conflicts.get(row.qid);
  if (conflict) throw new Error(`question ${row.qid}: conflicting key entries: ${conflict}. Read the key PDF.`);
  if (key.dropped.has(row.qid)) return { kind: "dropped" };
  if (!key.qids.has(row.qid)) return undefined;
  if (key.answers === "option-number") return key.numbered.get(row.qid);

  if (!row.optionIds || row.optionIds.length !== 4) throw new Error(`question ${row.qid}: the key gives option ids, so the row needs its 4 printed option ids`);
  const listed = key.optionAnswers.get(row.qid) ?? [];
  const hits = row.optionIds.flatMap((id, i) => (listed.includes(id) ? [i + 1] : []));
  if (hits.length === 0)
    throw new Error(`question ${row.qid}: none of its option ids ${row.optionIds.join(", ")}: re-read the option ids`);
  if (hits.length !== listed.length)
    throw new Error(`question ${row.qid}: the key's ids are not all among its option ids ${row.optionIds.join(", ")}: re-read the option ids`);
  return hits.length === 1 ? { kind: "single", option: hits[0] } : { kind: "multi", options: hits };
}

export type Sitting = { date: string; shift: number; subject: string };

const SHIFT_WORD: Record<string, number> = { first: 1, second: 2, third: 3, fourth: 4 };
// The 2024 online key prints no shift on its date line: that sitting is the date alone (shift 0).
const EXAM_DATE = /Exam Date\s*:?\s*(\d{2})[.-](\d{2})[.-](\d{4})(?:\s*(?:\(\s*([A-Za-z]+)\s*\)|Shift\s*:\s*(\d)))?/g;
const SUBJECT = /Subject\s*:\s*(.+?)(?=\s{2,}|$)/g;

/**
 * The sitting (date, shift, NTA subject) a question id is listed under, read from
 * the key's section headers. The id must stand in a QUESTION-id column (within a
 * few characters of a "Question Id" header start), so an option id never passes.
 * 2023 prints one header per column; 2024-2026 one per page.
 */
export function sittingOf(text: string, qid: string): Sitting | undefined {
  const lines = text.split(LINE_BREAK);
  const near = (at: number, starts: number[]) => starts.some((s) => Math.abs(s - at) <= 3);
  const idRe = new RegExp(String.raw`(?<!\d)${qid}(?!\d)`);
  for (let i = 0; i < lines.length; i++) {
    const m = idRe.exec(lines[i]);
    if (!m) continue;
    const at = m.index;
    let header = -1;
    let dateLine = -1;
    for (let j = i - 1; j >= 0 && (header < 0 || dateLine < 0); j--) {
      if (header < 0 && HEADER_TEST.test(lines[j])) header = j;
      if (dateLine < 0 && /Exam Date/.test(lines[j])) dateLine = j;
    }
    if (header < 0 || dateLine < 0) continue;
    // An id followed by a 1-2 digit key (or "Drop") is a question id in an
    // option-NUMBER key (2024-2025), wherever the layout placed its column: an option
    // id is never followed by one.
    const numberKeyed = /^\s+(?:\d{1,2}(?:,\d{1,2})*|Drop)(?:\s|$)/.test(lines[i].slice(at + qid.length));
    if (!numberKeyed && !near(at, [...lines[header].matchAll(/Question I[dD]/g)].map((x) => x.index ?? 0))) continue;
    const dates = [...lines[dateLine].matchAll(EXAM_DATE)];
    if (!dates.length) continue;
    const pick = <T extends RegExpMatchArray>(list: T[]) =>
      list.filter((x) => (x.index ?? 0) <= at + 3).pop() ?? list[0];
    const d = dates.length > 1 ? pick(dates) : dates[0];
    const subjects: RegExpMatchArray[] = [];
    for (let j = Math.min(dateLine, header); j < i; j++) {
      for (const s of lines[j].matchAll(SUBJECT)) subjects.push(s);
    }
    const sub = dates.length > 1 ? pick(subjects.sort((a, b) => (a.index ?? 0) - (b.index ?? 0))) : subjects.pop();
    const shift = d[5] ? Number(d[5]) : d[4] ? SHIFT_WORD[d[4].toLowerCase()] : 0;
    if (shift === undefined || !sub) continue;
    return { date: `${d[3]}-${d[2]}-${d[1]}`, shift, subject: sub[1].trim() };
  }
  return undefined;
}

// ── The transcription ────────────────────────────────────────────────────────

export type CuetHindi = { text: string; options: string[]; context?: string };
export type CuetRow = {
  /** Position in the paper, "1".."50". */
  ref: string;
  /** NTA's printed Question Number (global across a sitting's subjects). */
  nta?: string;
  qid: string;
  /** The four printed option ids, option 1 first. */
  optionIds: string[];
  chapter: string;
  subtopic: string;
  context?: string;
  text: string;
  options: string[];
  figure?: { file: string; page: string; region: [number, number, number, number]; note?: string; watermark?: "none" };
  hi?: CuetHindi;
  /** Where the two printed languages differ: shown to students as a notice. Waives the number check. */
  printNote?: string;
  _flag?: string;
};
export type CuetPaper = { paper: string; _transcription?: string; rows: CuetRow[] };
export type Chapter = { name: string; subtopics: readonly string[] };

const DEVANAGARI = /[\u0900-\u097F]/;
/** The numbers in a text, a leading zero dropped: "April 01" and "1 \u0905\u092A\u094D\u0930\u0948\u0932" print the same day. */
const bagOf = (s: string) => numberBag(s).map((n) => n.replace(/^0+(?=\d)/, ""));
const sameBag = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i]);

/**
 * Everything checkable before a question is solved: shape, taxonomy, id order
 * (question ids run +1 and option ids in fours through a paper), and the Hindi
 * (present where the paper prints it, real Devanagari, four options, the same
 * numbers as the English unless a printNote says why not).
 */
export function cuetPaperIssues(paper: CuetPaper, opts: { taxonomy: readonly Chapter[]; hindi: boolean; count: number; omr?: boolean; keyByNumber?: boolean }): string[] {
  const out: string[] = [];
  if (paper.rows.length !== opts.count) out.push(`${paper.paper}: ${paper.rows.length} rows, expected ${opts.count}`);
  let prev: CuetRow | undefined;
  for (const [i, r] of paper.rows.entries()) {
    const at = `${paper.paper} Q${r.ref}`;
    if (r.ref !== String(i + 1)) out.push(`${at}: ref out of order (row ${i + 1})`);
    const leaked = Object.keys(r).filter((k) => /answer|correct|key|solution/i.test(k));
    if (leaked.length) out.push(`${at}: answer-shaped field (${leaked.join(", ")}) in the questions file`);
    if (opts.omr) {
      // An OMR booklet prints no ids: its question number stands in for one.
      if (r.qid !== r.ref) out.push(`${at}: booklet question number ${r.qid} is not its position ${r.ref}`);
    } else {
      if (!/^\d{9,13}$/.test(r.qid ?? "")) out.push(`${at}: no NTA question id`);
      // A key that answers by option NUMBER (2024, 2025) needs no option ids, and the 2024 master papers print none.
      const ids = (r.optionIds ?? []).map((x) => (/^\d+$/.test(x) ? BigInt(x) : -1n));
      if ((!(opts.keyByNumber && ids.length === 0) && ids.length !== 4) || ids.some((x, k) => x < 0n || x !== ids[0] + BigInt(k))) out.push(`${at}: option ids are not four consecutive numbers`);
    }
    if (!opts.omr && prev && /^\d+$/.test(prev.qid) && /^\d+$/.test(r.qid ?? "") && BigInt(r.qid) <= BigInt(prev.qid)) {
      out.push(`${at}: question id ${r.qid} does not follow Q${prev.ref}'s ${prev.qid}`);
    }
    const ch = opts.taxonomy.find((c) => c.name === r.chapter);
    if (!ch) out.push(`${at}: chapter "${r.chapter}" is not in the taxonomy`);
    else if (!ch.subtopics.includes(r.subtopic)) out.push(`${at}: subtopic "${r.subtopic}" is not one of ${r.chapter}'s`);
    if (r.options?.length !== 4) out.push(`${at}: needs 4 options, has ${r.options?.length ?? 0}`);
    else if (new Set(r.options.map((o) => o.trim())).size !== 4) out.push(`${at}: duplicate option text`);
    if (!r.text?.trim()) out.push(`${at}: empty text`);
    out.push(...textIssues(`${at} text`, r.text), ...textIssues(`${at} context`, r.context));
    for (const [k, o] of (r.options ?? []).entries()) out.push(...textIssues(`${at} option ${k + 1}`, o));
    if (r.figure && !/^q\d{2}\.png$/.test(r.figure.file)) out.push(`${at}: figure file must be qNN.png`);

    if (opts.hindi) {
      const hi = r.hi;
      if (!hi) out.push(`${at}: no Hindi`);
      else {
        if (hi.options?.length !== 4) out.push(`${at}: Hindi has ${hi.options?.length ?? 0} options`);
        if (!DEVANAGARI.test(hi.text ?? "") && /[A-Za-z]{3,}/.test((r.text ?? "").replace(/\\\([\s\S]*?\\\)/g, " "))) {
          out.push(`${at}: Hindi text carries no Devanagari`);
        }
        if (Boolean(hi.context) !== Boolean(r.context)) out.push(`${at}: context in one language only`);
        out.push(...textIssues(`${at} hi text`, hi.text), ...textIssues(`${at} hi context`, hi.context));
        for (const [k, o] of (hi.options ?? []).entries()) out.push(...textIssues(`${at} hi option ${k + 1}`, o));
        if (!r.printNote?.trim()) {
          const pair = (name: string, en?: string, h?: string) => {
            const a = bagOf(en ?? "");
            const b = bagOf(h ?? "");
            if (!sameBag(a, b)) out.push(`${at}: ${name} numbers differ (en ${a.join(" ") || "-"}, hi ${b.join(" ") || "-"}); fix the misread or add a printNote`);
          };
          pair("text", r.text, hi.text);
          pair("context", r.context, hi.context);
          for (let k = 0; k < Math.min(r.options?.length ?? 0, hi.options?.length ?? 0); k++) pair(`option ${k + 1}`, r.options[k], hi.options[k]);
        }
      }
    }
    prev = r;
  }
  return out;
}

/**
 * Every row's answer, resolved through answerFor with the row's own option ids,
 * as one KeySection so the UGC NET lane's crosscheck and assemblePaper can be
 * reused unchanged. A row the key cannot answer becomes an issue, never a guess.
 */
export function keySectionFor(key: CuetKey, rows: readonly Pick<CuetRow, "ref" | "qid" | "optionIds">[]): { section: KeySection; issues: string[] } {
  const answers = new Map<string, KeyValue>();
  const issues: string[] = [];
  for (const r of rows) {
    try {
      const v = answerFor(key, r);
      if (v) answers.set(r.qid, v);
      else issues.push(`Q${r.ref}: question id ${r.qid} is not in the key`);
    } catch (e) {
      issues.push(`Q${r.ref}: ${(e as Error).message}`);
    }
  }
  return { section: { code: 0, subject: "", date: "", shift: 1, answers }, issues };
}

const PRINT_NOTE = "The Hindi and English versions of this question differ.";

/** A printNote joins the row's adjudication notice (or makes one). */
export function withPrintNotes(rows: readonly CuetRow[], adjudications: readonly Adjudication[]): Adjudication[] {
  const out = new Map(adjudications.map((a) => [a.ref, { ...a }]));
  for (const r of rows) {
    if (!r.printNote) continue;
    const note = `${PRINT_NOTE} ${r.printNote}`;
    const a = out.get(r.ref) ?? { ref: r.ref };
    a.notice = a.notice ? `${a.notice} ${note}` : note;
    out.set(r.ref, a);
  }
  return [...out.values()];
}


// ── 2024 offline (OMR) subjects ─────────────────────────────────────────────

export type OmrBooklet = { code: string; medium: string; booklet: string; page?: number };

/**
 * One OMR booklet's key from the table scripts/cuet/omr_key.py writes (page, code,
 * subject, medium, date, booklet, q, key). The booklet's question numbers stand in for
 * question ids ("1".."N"), so answerFor and keySectionFor work unchanged. Refuses a
 * booklet the table lacks, one with a gap, and one printed on two pages (NTA prints
 * two different Chemistry English keys for 15 May) unless the paper pins its page.
 */
export function parseOmrKey(text: string, want: OmrBooklet): { page: number; date: string; subject: string; count: number; key: CuetKey } {
  const hits = text
    .split(LINE_BREAK)
    .slice(1)
    .map((l) => l.split("\t"))
    .filter((c) => c.length === 8 && c[1] === want.code && c[3] === want.medium && c[5] === want.booklet);
  const pages = [...new Set(hits.map((c) => Number(c[0])))];
  const label = `${want.code} ${want.medium} booklet ${want.booklet}`;
  if (!pages.length) throw new Error(`${label}: no booklet in the OMR key table`);
  if (want.page === undefined && pages.length > 1) throw new Error(`${label}: printed on pages ${pages.join(", ")}; pin the paper's page`);
  const page = want.page ?? pages[0];
  const mine = hits.filter((c) => Number(c[0]) === page);
  if (!mine.length) throw new Error(`${label}: not on page ${page}`);
  const key: CuetKey = {
    answers: "option-number", qids: new Set(), dropped: new Set(), numbered: new Map(),
    optionAnswers: new Map(), stray: [], mediumVariants: new Map(), conflicts: new Map(),
  };
  for (const c of mine) {
    const q = String(Number(c[6]));
    if (key.qids.has(q)) throw new Error(`${label}: Q${q} listed twice on page ${page}`);
    key.qids.add(q);
    const v = c[7].trim();
    if (/^drop$/i.test(v)) key.dropped.add(q);
    else if (/^[1-4]$/.test(v)) key.numbered.set(q, { kind: "single", option: Number(v) });
    else if (/^[1-4](,[1-4])+$/.test(v)) key.numbered.set(q, { kind: "multi", options: v.split(",").map(Number) });
    else throw new Error(`${label}: Q${q} has an unreadable key "${v}"`);
  }
  const count = Math.max(...[...key.qids].map(Number));
  for (let q = 1; q <= count; q++) if (!key.qids.has(String(q))) throw new Error(`${label}: Q${q} missing on page ${page}`);
  const [, , name, medium, date] = mine[0];
  return { page, date, subject: `${want.code} - ${name} (${medium})`, count, key };
}
