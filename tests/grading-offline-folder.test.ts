import { describe, expect, it } from "vitest";
import { discoverTest, reportFileName, type Tree } from "../scripts/grading/offline/folder";

const dir = (name: string, files: string[] = [], dirs: Tree[] = []): Tree => ({ name, files, dirs });

describe("discoverTest", () => {
  it("finds each class, its question paper and its students", () => {
    const root = dir("Unit test 2", ["UT2 marks.xlsx"], [
      dir("9th", ["9th Science Question Paper.pdf"], [
        dir("Aarav Mane", ["Aarav Mane.pdf"]),
        dir("Soham Bochare", ["Soham.pdf"]),
      ]),
      dir("10th", ["10th paper.pdf"], [dir("Sami Tamboli", ["Sami_sci 2.pdf"])]),
    ]);
    const { classes, warnings } = discoverTest(root);
    expect(warnings).toEqual([]);
    expect(classes.map((c) => c.name)).toEqual(["9th", "10th"]);
    const ninth = classes[0];
    expect(ninth.path).toEqual(["9th"]);
    expect(ninth.paper).toBe("9th Science Question Paper.pdf");
    expect(ninth.students).toEqual([
      { name: "Aarav Mane", path: ["9th", "Aarav Mane"], scans: ["Aarav Mane.pdf"] },
      { name: "Soham Bochare", path: ["9th", "Soham Bochare"], scans: ["Soham.pdf"] },
    ]);
  });

  it("treats the folder itself as the class when the paper sits at its top", () => {
    const root = dir("Class 9 UT2", ["paper.pdf"], [dir("Veer", ["veer.pdf"])]);
    const { classes } = discoverTest(root);
    expect(classes).toHaveLength(1);
    expect(classes[0]).toMatchObject({ name: "Class 9 UT2", path: [], paper: "paper.pdf" });
  });

  it("ignores the reports and workbook it wrote itself on a re-run", () => {
    const root = dir("UT", ["paper.pdf", "UT - marks.xlsx"], [
      dir("Veer", ["veer.pdf", reportFileName("Veer")]),
    ]);
    const { classes } = discoverTest(root);
    expect(classes[0].students[0].scans).toEqual(["veer.pdf"]);
  });

  it("takes photos as well as PDFs, several files in name order", () => {
    const root = dir("UT", ["paper.pdf"], [dir("Veer", ["p2.JPG", "p1.jpg", "notes.txt", "p3.png"])]);
    expect(discoverTest(root).classes[0].students[0].scans).toEqual(["p1.jpg", "p2.JPG", "p3.png"]);
  });

  it("warns, and skips, where it cannot tell which PDF is the paper", () => {
    const root = dir("UT", [], [dir("9th", ["a.pdf", "b.pdf"], [dir("Veer", ["v.pdf"])])]);
    const { classes, warnings } = discoverTest(root);
    expect(classes).toEqual([]);
    expect(warnings).toEqual(['9th: 2 PDFs at its top (a.pdf, b.pdf); keep only the question paper there.']);
  });

  it("warns about a student folder with no sheet in it", () => {
    const root = dir("UT", ["paper.pdf"], [dir("Veer", ["v.pdf"]), dir("Absent", [])]);
    const { classes, warnings } = discoverTest(root);
    expect(classes[0].students.map((s) => s.name)).toEqual(["Veer"]);
    expect(warnings).toEqual(["UT/Absent: no answer sheet (PDF or photo) in it; skipped."]);
  });

  it("finds nothing in a folder with no paper anywhere", () => {
    expect(discoverTest(dir("Empty", [], [dir("x", ["notes.txt"])])).classes).toEqual([]);
  });
});
