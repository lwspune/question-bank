import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// CLAT 2027 was ingested from phone photos of the printed booklet. OCR reads the words
// well but not the LAYOUT (it split option labels from their text on curled pages), so
// the questions and options were typed from the photos and only the PASSAGES come from
// OCR: each is cut out of the page text between the first and last words a person
// recorded for it. photo_assemble.find_span does the cutting, tolerant of OCR noise;
// word_diffs lists where two readings of the same text disagree, for a person to look.

const SCRIPTS = join(__dirname, "..", "scripts", "clat");
const HAS_PY = spawnSync("python", ["-E", "-P", "-c", "import difflib"], { encoding: "utf8" }).status === 0;

function py(call: string, input: unknown) {
  const code = `
import sys, json
sys.path.insert(0, ${JSON.stringify(SCRIPTS)})
from photo_assemble import find_span, word_diffs, span_text, smart_quotes
a = json.loads(sys.stdin.read())
print(json.dumps(${call}))
`;
  const r = spawnSync("python", ["-E", "-P", "-c", code], { encoding: "utf8", input: JSON.stringify(input) });
  if (r.status !== 0) throw new Error(r.stderr);
  return JSON.parse(r.stdout);
}

const rows = [
  "(D) Pakistan and Qatar",
  "IV. In 2026, the Strait of Hormuz became the focus of a major",
  "maritime and energy crisis as hostilities in the Middle East disrup-",
  "ted commercial shipping. [Adapted from International Energy",
  "Agency (February 2026).]",
  "17. The Strait of Hormuz lies between which of the following?",
];

describe.skipIf(!HAS_PY)("photo_assemble.find_span", () => {
  it("cuts a passage out from its first words to its last, dropping the numeral and what is around it", () => {
    const span = py("find_span(a['rows'], a['first'], a['last'])", {
      rows,
      first: "In 2026, the Strait of Hormuz became",
      last: "Energy Agency (February 2026).]",
    });
    expect(py("span_text(a['rows'], a['span'])", { rows, span })).toBe(
      "In 2026, the Strait of Hormuz became the focus of a major maritime and energy crisis as hostilities in the Middle East disrupted commercial shipping. [Adapted from International Energy Agency (February 2026).]",
    );
  });

  it("finds the words through an OCR misread", () => {
    const noisy = [...rows];
    noisy[1] = "IV. In 2026, the Stralt of Horrnuz became the focus of a major";
    const span = py("find_span(a['rows'], a['first'], a['last'])", {
      rows: noisy,
      first: "In 2026, the Strait of Hormuz became",
      last: "Energy Agency (February 2026).]",
    });
    expect(span[0]).toEqual([1, 1]);
  });

  it("refuses when the first or last words are not there", () => {
    expect(py("find_span(a['rows'], a['first'], a['last'])", { rows, first: "Sarnath was inscribed on the list", last: "2026).]" })).toBeNull();
  });
});

describe.skipIf(!HAS_PY)("photo_assemble.smart_quotes", () => {
  // OCR returns straight quotes; the booklet (and every typed question) prints curly ones.
  it("opens a quote after a space or bracket and closes it elsewhere; an apostrophe closes", () => {
    expect(py("smart_quotes(a)", `are not "bound by timelines", it said ('a question of law') and Here's why`)).toBe(
      "are not “bound by timelines”, it said (‘a question of law’) and Here’s why",
    );
  });

  it("opens a quote at the very start of the text", () => {
    expect(py("smart_quotes(a)", `"Yes," she said.`)).toBe("“Yes,” she said.");
  });
});

describe.skipIf(!HAS_PY)("photo_assemble.word_diffs", () => {
  it("lists the words two readings disagree on, ignoring quote style and case", () => {
    expect(py("word_diffs(a['x'], a['y'])", { x: "He said ‘yes’ to the plan", y: "he sald 'yes' to the plan" })).toEqual([["said", "sald"]]);
  });

  it("reports a word one reading lost", () => {
    expect(py("word_diffs(a['x'], a['y'])", { x: "enters into a contract with company B", y: "enters into a contract company B" })).toEqual([["with", ""]]);
  });
});
