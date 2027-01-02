import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { assertNoWatermark, LOOKED_FLAG } from "../scripts/lib/figures/upload";

/**
 * Every script that uploads question pictures runs the watermark check.
 * 26 figures went live with a publisher's name on them (found 2027-01-02)
 * through a lane that never ran it.
 */
const SCRIPTS = join(__dirname, "..", "scripts");

/** Uploads that are not question pictures, or one-off repairs already run. */
const EXEMPT: Record<string, string> = {
  "ebooks/build.ts": "ebook PDFs",
  "grading/commit.ts": "a student's marked answer sheet",
  "learn/import.ts": "Learn's own drawings, its own bucket",
  "ppt/motion-in-a-plane/upload-figures.ts": "one-off slide figures, already run",
  "reviews/apply-owner-settle.ts": "one-off repair, already run",
  "scoreCalc/booklet-map.ts": "answer-key booklets",
  "tracker-qp/pull.ts": "teachers' own question papers",
  "video-computers/work.ts": "lesson videos",
};

const files = readdirSync(SCRIPTS, { recursive: true, encoding: "utf8" })
  .map((f) => f.replace(/\\/g, "/"))
  .filter((f) => f.endsWith(".ts") && !f.startsWith("lib/figures/"));

describe("scripts that upload question pictures", () => {
  it("all run the watermark check", () => {
    const open = files.filter((f) => {
      const src = readFileSync(join(SCRIPTS, f), "utf8");
      if (!/uploadImage\(|\.upload\(/.test(src)) return false;
      return !/figureWatermarkIssue|watermarkGate|assertNoWatermark|lib\/figures\/upload"/.test(src) && !(f in EXEMPT);
    });
    expect(open).toEqual([]);
  });
});

describe("replaced pictures are kept (owner, 2027-01-02)", () => {
  it("no script and no edit deletes one", () => {
    const edit = readFileSync(join(__dirname, "..", "src/lib/questions/applyEdit.ts"), "utf8");
    expect(files.filter((f) => /deleteImage\(/.test(readFileSync(join(SCRIPTS, f), "utf8")))).toEqual([]);
    expect(edit).not.toMatch(/deleteImage/);
  });
});

describe("assertNoWatermark", () => {
  const picture = (mark: string) =>
    sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="300" height="200" fill="white"/><path d="M20 100H280" stroke="black" stroke-width="2"/>${mark}</svg>`)).png().toBuffer();
  const MARK = `<rect x="60" y="30" width="40" height="140" fill="#e6e6e6"/>`;

  it("passes clean line art", async () => {
    await expect(assertNoWatermark(await picture(""), "Q1", [])).resolves.toBeUndefined();
  });
  it("refuses a pale grey mark", async () => {
    await expect(assertNoWatermark(await picture(MARK), "Q1", [])).rejects.toThrow(/Q1.*watermark/);
  });
  it("lets it through once someone says they looked", async () => {
    await expect(assertNoWatermark(await picture(MARK), "Q1", [LOOKED_FLAG])).resolves.toBeUndefined();
  });
});
