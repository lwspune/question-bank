import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// CLAT 2027's only copy of the printed booklet before the Consortium posts its own is a
// set of PHONE PHOTOS: each page tilts a degree or three, and perspective pulls the left
// margin sideways down the page. extract.py groups word boxes into rows by baseline and
// opens a question only at the question column (years.json `qx`), so a tilted page
// splits every line and misses every question. photo_words.normalise_page turns one
// photo's OCR lines into word boxes laid out like the typeset page.

const python = (code: string) => spawnSync("python", ["-E", "-P", "-c", code], { encoding: "utf8" });
const HAS_LIBS = python("import json").status === 0;
const SCRIPTS = join(__dirname, "..", "scripts", "clat");

type Box = [number, number, number, number, string];

function normalise(lines: Box[][], imgH: number): Box[] {
  const code = `
import sys, json
sys.path.insert(0, ${JSON.stringify(SCRIPTS)})
from photo_words import normalise_page
print(json.dumps(normalise_page(json.loads(sys.stdin.read()), ${imgH})))
`;
  const r = spawnSync("python", ["-E", "-P", "-c", code], { encoding: "utf8", input: JSON.stringify(lines) });
  if (r.status !== 0) throw new Error(r.stderr);
  return JSON.parse(r.stdout);
}

// A typeset page in points (qx 56.7, stem 28.4 pt right of the number), then photographed:
// 3 px per point, tilted 2 degrees, with the margin drifting 0.05 pt right per pt down.
const QX = 56.7;
const STEM = 28.4;
// Lines of a passage sit 13.5 pt apart in the typeset booklet: that pitch sets the scale.
const PITCH = 13.5;
const page: { y: number; words: [number, string][] }[] = [
  { y: 30, words: [[520, "UG"]] },
  { y: 100, words: [[QX, "IV."], [QX + STEM, "The"], [QX + 60, "strait"], [QX + 110, "is"], [QX + 130, "narrow."]] },
  { y: 140, words: [[QX, "17."], [QX + STEM, "The"], [QX + 60, "Strait"], [QX + 110, "lies"], [QX + 150, "between:"]] },
  { y: 140 + PITCH, words: [[QX + STEM, "1."], [QX + STEM + 20, "Iran"], [QX + 120, "and"], [QX + 160, "Oman"]] },
  { y: 140 + 2 * PITCH, words: [[QX + 30, "(A)"], [QX + 60, "Iran"], [QX + 100, "and"], [QX + 140, "Oman"]] },
  { y: 220, words: [[QX, "18."], [QX + STEM, "According"], [QX + 90, "to"], [QX + 110, "the"], [QX + 150, "passage"]] },
  { y: 260, words: [[10, "O"]] },
  { y: 300, words: [[QX, "19."], [QX + STEM, "Which"], [QX + 80, "of"], [QX + 100, "the"], [QX + 140, "following"]] },
  { y: 300 + PITCH, words: [[QX + 30, "(B)"], [QX + 60, "30%"]] },
  // OCR sometimes reads a question number as a line of its own, a little above its stem
  { y: 376, words: [[QX, "20."]] },
  { y: 380, words: [[QX + STEM, "Consider"], [QX + 90, "the"], [QX + 120, "following"]] },
  { y: 820, words: [[300, "24"]] },
];
const PX = 3;
const TILT = (2 * Math.PI) / 180;
const DRIFT = 0.05;

function photograph(): Box[][] {
  return page.map((l) =>
    l.words.map(([x, t]) => {
      const w = 7 * t.length;
      const xs = x + DRIFT * l.y;
      // rotate the photo 2 degrees: text rises to the right
      const cx = (xs + w / 2) * PX;
      const cy = l.y * PX;
      const rx = cx * Math.cos(TILT) + cy * Math.sin(TILT);
      const ry = -cx * Math.sin(TILT) + cy * Math.cos(TILT) + 200;
      const hw = (w * PX) / 2;
      const hh = 5 * PX;
      return [rx - hw, ry - hh, rx + hw, ry + hh, t] as Box;
    }),
  );
}

describe.skipIf(!HAS_LIBS)("photo_words.normalise_page", () => {
  const out = normalise(photograph(), 900 * PX);
  const byText = (t: string) => out.filter((w) => w[4] === t);
  const yc = (w: Box) => (w[1] + w[3]) / 2;

  it("drops the header and the page number: wordless lines above or below the text", () => {
    expect(byText("UG")).toHaveLength(0);
    expect(byText("24")).toHaveLength(0);
  });

  it("drops the set mark printed in the side margin, but keeps a wordless option inside the text", () => {
    expect(byText("O")).toHaveLength(0);
    expect(byText("30%")).toHaveLength(1);
  });

  it("keeps every word of a printed line on one baseline", () => {
    for (const line of page.slice(1, -3).filter((l) => l.words.length > 1)) {
      const ys = line.words.map(([, t]) => yc(out.find((w) => w[4] === t && Math.abs(yc(w) - yc(byText(line.words[0][1])[0])) < 4)!));
      expect(Math.max(...ys) - Math.min(...ys)).toBeLessThan(0.5);
    }
  });

  it("puts question numbers and passage numerals at the question column", () => {
    for (const t of ["IV.", "17.", "18.", "19."]) expect(byText(t)[0][0]).toBeCloseTo(QX, 0);
  });

  it("keeps indented lines indented: a numbered statement and an option are not at the question column", () => {
    const statement = out.find((w) => w[4] === "1.")!;
    expect(statement[0]).toBeGreaterThan(QX + 20);
    expect(byText("(A)")[0][0]).toBeCloseTo(QX + 30, 0);
  });

  it("scales the page to points by line pitch: consecutive lines 13.5 pt apart", () => {
    expect(yc(byText("1.")[0]) - yc(byText("17.")[0])).toBeCloseTo(PITCH, 0);
    expect(byText("According")[0][0] - byText("18.")[0][0]).toBeCloseTo(STEM, 0);
  });

  it("puts a question number OCR read as its own line on its stem's baseline", () => {
    expect(yc(byText("20.")[0])).toBeCloseTo(yc(byText("Consider")[0]), 1);
  });

  it("keeps reading order: rows top to bottom, words left to right", () => {
    const rows = ["IV.", "17.", "1.", "(A)", "18.", "19."].map((t) => yc(out.find((w) => w[4] === t)!));
    expect([...rows].sort((a, b) => a - b)).toEqual(rows);
    const q = out.filter((w) => Math.abs(yc(w) - yc(byText("19.")[0])) < 1).map((w) => w[0]);
    expect([...q].sort((a, b) => a - b)).toEqual(q);
  });
});
