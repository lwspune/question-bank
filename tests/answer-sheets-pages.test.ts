/**
 * scripts/grading/pages.py (answer-sheet grading, migration 0175): the
 * student's files made ready to mark (upright, PDFs split into pages, a grid
 * copy to read positions off), a page turned with its marks, the marks drawn,
 * and the report PDF. Runs the REAL script on made-up pages.
 *
 * Skipped where PyMuPDF and Pillow are not installed (the CI runner): grading
 * runs on the grader's Windows machine, and this test is the check there.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkSheet, reportPayload } from "@/lib/answerSheets/marking";
import type { PaperItemRow } from "@/lib/questionPapers/listing";

const SCRIPT = join(process.cwd(), "scripts", "grading", "pages.py");
const python = (args: string[]) => spawnSync("python", ["-E", "-P", ...args], { encoding: "utf8" });
const HAS_LIBS = python(["-c", "import fitz, PIL"]).status === 0;

// Two scans: a landscape photo and a two-page PDF, made by the libraries themselves.
const MAKE_SCANS = `
import sys, fitz
from PIL import Image
d = sys.argv[1]
Image.new('RGB', (900, 600), 'white').save(d + '/01.jpg')
doc = fitz.open()
for _ in range(2):
    doc.new_page(width=595, height=842)
doc.save(d + '/02.pdf')
`;

const run = (cmd: string, dir: string, ...rest: string[]) => {
  const r = python([SCRIPT, cmd, dir, ...rest]);
  if (r.status !== 0) throw new Error(`pages.py ${cmd}: ${r.stderr}`);
  return JSON.parse(r.stdout);
};

describe.skipIf(!HAS_LIBS)("pages.py", () => {
  let dir = "";

  beforeAll(() => {
    dir = mkdtempSync(join(tmpdir(), "grading-pages-"));
    mkdirSync(join(dir, "scans"));
    const made = python(["-c", MAKE_SCANS, join(dir, "scans")]);
    if (made.status !== 0) throw new Error(made.stderr);
  });

  afterAll(() => {
    if (dir) rmSync(dir, { recursive: true, force: true });
  });

  it("prepares every page: a photo as is, a PDF one image per page, each with a grid copy", () => {
    const pages = run("prepare", dir);
    expect(pages.map((p: { page: number; source: string }) => [p.page, p.source])).toEqual([
      [1, "scans/01.jpg"],
      [2, "scans/02.pdf#1"],
      [3, "scans/02.pdf#2"],
    ]);
    for (const n of ["01", "02", "03"]) {
      expect(existsSync(join(dir, "pages", `${n}.jpg`))).toBe(true);
      expect(existsSync(join(dir, "grid", `${n}.jpg`))).toBe(true);
    }
  });

  it("turns a sideways page and moves its marks with it", () => {
    writeFileSync(join(dir, "grade.json"), JSON.stringify({ marks: [{ page: 1, position: 1, kind: "tick", x: 10, y: 20 }] }));
    const r = run("rotate", dir, "1", "left");
    expect([r.width, r.height, r.marksMoved]).toEqual([600, 900, 1]);
    // Turning left, the right edge becomes the top: (x, y) -> (y, 100 - x).
    const g = JSON.parse(readFileSync(join(dir, "grade.json"), "utf8"));
    expect([g.marks[0].x, g.marks[0].y]).toEqual([20, 90]);
  });

  // A regrade prepares the pages again from the scans: the turns a grader made
  // are recorded (pages.json, then the database at commit) and applied again,
  // so saved marks land on the page they were placed on.
  it("records each page's quarter-turns clockwise, and applies them on a fresh prepare", () => {
    const turns = () => JSON.parse(readFileSync(join(dir, "pages", "pages.json"), "utf8")).map((p: { turns: number }) => p.turns);
    expect(turns()).toEqual([3, 0, 0]); // the left turn above
    run("rotate", dir, "2", "right");
    expect(turns()).toEqual([3, 1, 0]);

    const again = run("prepare", dir, "--turns=3,1,0");
    expect(again.map((p: { width: number; height: number; turns: number }) => [p.width, p.height, p.turns])).toEqual([
      [600, 900, 3],
      [1755, 1240, 1], // a PDF page renders at 150 dpi: 1240 x 1755
      [1240, 1755, 0],
    ]);
  });

  it("refuses turns that do not match the pages", () => {
    expect(python([SCRIPT, "prepare", dir, "--turns=1,0"]).status).not.toBe(0);
    expect(python([SCRIPT, "prepare", dir, "--turns=0,5,0"]).status).not.toBe(0);
    run("prepare", dir); // back to as-scanned for the drawing test
  });

  it("draws the marks and builds the report PDF: the summary, then every marked page", () => {
    const items: PaperItemRow[] = [1, 2].map((position) => ({
      position,
      printedNumber: String(position),
      section: "A",
      marks: 2,
      alternativeTo: null,
      partOf: null,
      caseKey: null,
      questionId: `q-${position}`,
    }));
    const file = {
      submissionId: "s",
      wentWell: "Neat working.",
      nextSteps: "Write the unit.",
      grades: [
        { position: 1, max: 2, outcome: "scored", awarded: 2, earned: "Right.", missing: "", cause: "", topic: "" },
        { position: 2, max: 2, outcome: "scored", awarded: 1, earned: "Method.", missing: "Δu ≠ 0 not stated.", cause: "incomplete", topic: "The condition Δu ≠ 0" },
      ],
      marks: [
        { page: 1, position: 1, kind: "tick", x: 30, y: 30 },
        { page: 1, position: 1, kind: "score", x: 80, y: 30 },
        { page: 3, position: 2, kind: "circle", x: 50, y: 50, w: 20, h: 6 },
        { page: 3, position: 2, kind: "note", x: 60, y: 70, text: "State Δu ≠ 0", to: { x: 50, y: 52 } },
        { page: 3, position: 2, kind: "score", x: 85, y: 50 },
      ],
    };
    const check = checkSheet({ items, totalMarks: 4, file, pageCount: 3 });
    if (!check.ok) throw new Error(check.errors.join("\n"));
    mkdirSync(join(dir, "preview"), { recursive: true });
    writeFileSync(join(dir, "preview", "marks.json"), check.payloadJson);
    expect(run("draw", dir)).toHaveLength(3);
    // The drawn page is not the clean page.
    expect(readFileSync(join(dir, "preview", "03.jpg")).equals(readFileSync(join(dir, "pages", "03.jpg")))).toBe(false);

    const payload = reportPayload({ title: "Test paper", gradedOn: "21 Oct 2026", totalMax: 4, check });
    writeFileSync(join(dir, "preview", "report.json"), JSON.stringify(payload));
    run("report", dir);
    const count = python(["-c", "import fitz,sys; print(fitz.open(sys.argv[1]).page_count)", join(dir, "preview", "report.pdf")]);
    expect(Number(count.stdout.trim())).toBeGreaterThanOrEqual(4); // summary page(s) + 3 marked pages
  });

  // A sheet written in Hindi is marked in Hindi (GRADING.md). Segoe UI has no
  // Devanagari, and Pillow here has no text shaper (raqm), so a Hindi note drawn
  // by Pillow split its joined letters (क्ष printed as क्‌ष). Notes and the
  // report must draw Hindi in Nirmala UI through MuPDF, which shapes it.
  describe("Hindi feedback", () => {
    const HINDI_NOTE = "शुक्राणु क्षेत्र विद्युत";
    const items: PaperItemRow[] = [1, 2].map((position) => ({
      position,
      printedNumber: String(position),
      section: "A",
      marks: 2,
      alternativeTo: null,
      partOf: null,
      caseKey: null,
      questionId: `q-${position}`,
    }));
    const file = {
      submissionId: "s",
      wentWell: "लेंस का प्रश्न पूरी तरह सही है।",
      nextSteps: "हर समीकरण को संतुलित करें।",
      grades: [
        { position: 1, max: 2, outcome: "scored", awarded: 2, earned: "सही।", missing: "", cause: "", topic: "" },
        { position: 2, max: 2, outcome: "scored", awarded: 1, earned: "विधि सही।", missing: "समीकरण संतुलित नहीं है।", cause: "careless", topic: "" },
      ],
      marks: [
        { page: 1, position: 1, kind: "score", x: 80, y: 30 },
        { page: 2, position: 2, kind: "note", x: 10, y: 50, text: HINDI_NOTE },
        { page: 3, position: 2, kind: "score", x: 85, y: 50 },
      ],
    };

    // Ink of the drawn note on page 2 (a blank white page), against the same
    // text set by MuPDF in Nirmala UI at the note's pixel size.
    const MEASURE = `
import sys, fitz
from PIL import Image
page, size = sys.argv[1], int(sys.argv[3])
def box(img):
    px = img.load(); w, h = img.size
    xs = [x for x in range(w) for y in range(0, h, 2) if px[x, y][0] > 150 and px[x, y][1] < 110]
    return max(xs) - min(xs) if xs else 0
drawn = box(Image.open(page).convert('RGB'))
css = '@font-face {font-family: H; src: url(Nirmala.ttc);} body {font-family: H; font-size: %dpt; color: #d32f2f;}' % size
story = fitz.Story(html='<p>' + sys.argv[2] + '</p>', user_css=css, archive=fitz.Archive('C:/Windows/Fonts'))
doc = fitz.open(); w = fitz.DocumentWriter(sys.argv[4]); dev = w.begin_page(fitz.Rect(0, 0, 2000, 200))
story.place(fitz.Rect(0, 0, 2000, 200)); story.draw(dev); w.end_page(); w.close()
pix = fitz.open(sys.argv[4])[0].get_pixmap(dpi=72)
ref = box(Image.frombytes('RGB', (pix.width, pix.height), pix.samples))
print(drawn, ref)
`;

    it("draws a Hindi page note with its letters joined, as Nirmala UI sets them", () => {
      run("prepare", dir);
      const check = checkSheet({ items, totalMarks: 4, file, pageCount: 3 });
      if (!check.ok) throw new Error(check.errors.join("\n"));
      writeFileSync(join(dir, "preview", "marks.json"), check.payloadJson);
      run("draw", dir);
      const size = Math.floor(1240 * 0.024); // the note's font, by page width (page 2 is 1240 px wide)
      const r = python(["-c", MEASURE, join(dir, "preview", "02.jpg"), HINDI_NOTE, String(size), join(dir, "ref.pdf")]);
      if (r.status !== 0) throw new Error(r.stderr);
      const [drawn, ref] = r.stdout.trim().split(" ").map(Number);
      expect(ref).toBeGreaterThan(0);
      expect(Math.abs(drawn - ref) / ref).toBeLessThan(0.08);
    });

    it("sets the report's Hindi in Nirmala UI, readable as text", () => {
      const check = checkSheet({ items, totalMarks: 4, file, pageCount: 3 });
      if (!check.ok) throw new Error(check.errors.join("\n"));
      const payload = reportPayload({ title: "Test paper", gradedOn: "21 Oct 2026", totalMax: 4, check });
      writeFileSync(join(dir, "preview", "report.json"), JSON.stringify(payload));
      run("report", dir);
      const r = python([
        "-c",
        "import fitz,sys,json; d=fitz.open(sys.argv[1]); print(json.dumps({'fonts': [f[3] for f in d.get_page_fonts(0)], 'text': d[0].get_text()}))",
        join(dir, "preview", "report.pdf"),
      ]);
      if (r.status !== 0) throw new Error(r.stderr);
      const out = JSON.parse(r.stdout);
      expect(out.fonts.some((f: string) => f.includes("Nirmala"))).toBe(true);
      // MuPDF's own fallback (Noto Serif Devanagari) means a run escaped the Hindi face.
      expect(out.fonts.some((f: string) => f.includes("Devanagari"))).toBe(false);
      // Text read back from shaped Hindi loses some joins (करें comes back mangled),
      // so check a word without any.
      expect(out.text).toContain("समीकरण");
    });
  });

  // MuPDF carries a long table over a page break wrongly at some row positions:
  // the next page repeats the previous one's rows after a blank page, for ever.
  // A UP Board Hindi sheet's report hung this way on 2026-12-19 (python past
  // 1 GB). The fixture keeps that report's rows and lengths with filler text;
  // on the old one-table question list it loops.
  it("builds the report summary without looping when the question list crosses a page", () => {
    const fixture = readFileSync(join(process.cwd(), "tests", "fixtures", "grading", "report-table-split.json"), "utf8");
    writeFileSync(join(dir, "preview", "report.json"), fixture);
    const r = spawnSync("python", ["-E", "-P", SCRIPT, "report", dir], { encoding: "utf8", timeout: 60_000 });
    expect(r.error, "pages.py report did not finish in 60 s").toBeUndefined();
    expect(r.status, r.stderr).toBe(0);
    const count = python(["-c", "import fitz,sys; print(fitz.open(sys.argv[1]).page_count)", join(dir, "preview", "report.pdf")]);
    // About 3 summary pages, then the 3 marked pages.
    expect(Number(count.stdout.trim())).toBeLessThanOrEqual(8);
  }, 90_000);
});
