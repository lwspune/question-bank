/**
 * The CUET UG lane's key core. Spec: tests/cuet-lib.test.ts.
 *
 * NTA's CUET final keys print no question text. Two kinds exist:
 *   option-id      2023 and 2026: question id -> the correct OPTION ID
 *   option-number  2024 (CBT) and 2025: question id -> the correct option NUMBER (1-4)
 * Both mark a dropped question "Drop"/"DROP" and two accepted answers with a comma.
 * (2024's OMR subjects are keyed by booklet set + question number: a separate parser.)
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
import type { KeyValue } from "../ugc-net/lib";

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
  type Open = { qid: string; open: boolean };
  let cols: number[] = [];
  let state = new Map<number, Open | undefined>();
  const record = (qid: string, answers: string[]) => {
    const prev = key.optionAnswers.get(qid);
    if (prev && prev.join() !== answers.join()) key.conflicts.set(qid, `two entries (${prev.join("+")} and ${answers.join("+")})`);
    else key.optionAnswers.set(qid, answers);
  };

  for (const line of text.split(LINE_BREAK)) {
    if (HEADER_TEST.test(line)) {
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
        key.optionAnswers.set(carry.qid, [...(key.optionAnswers.get(carry.qid) ?? []), list[0].id]);
        carry.open = list[0].comma;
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
          last = { qid, open: false };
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
        record(qid, answers);
        last = { qid, open };
      }
      state.set(col, last);
    }
  }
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
    throw new Error(`question ${row.qid}: the key lists ${listed.join(", ") || "nothing"}, none of its option ids ${row.optionIds.join(", ")}: re-read the option ids`);
  if (hits.length !== listed.length)
    throw new Error(`question ${row.qid}: the key lists ${listed.join(", ") || "nothing"}, not all among its option ids ${row.optionIds.join(", ")}: re-read the option ids`);
  return hits.length === 1 ? { kind: "single", option: hits[0] } : { kind: "multi", options: hits };
}
