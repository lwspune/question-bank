import { describe, it, expect } from "vitest";
import { buildSyllabusBars, chapterStatus } from "@/lib/me/syllabus";

/**
 * Home's syllabus bars (2026-12-08): every chapter of an exam that has a
 * question, split into mastered / practising / not started from the student's
 * own answers. Mastered is the Map's rule (bandOf: 70%+ over 3+ judged), so
 * Home and the Map tab cannot disagree.
 */

type Ch = { examSlug: string; examName: string; subjectName: string; chapterName: string };
const ch = (examSlug: string, examName: string, subjectName: string, chapterName: string): Ch => ({
  examSlug,
  examName,
  subjectName,
  chapterName,
});

const INDEX: Ch[] = [
  ch("nda", "NDA", "Mathematics", "Matrices"),
  ch("nda", "NDA", "Mathematics", "Vectors"),
  ch("nda", "NDA", "Mathematics", "Probability"),
  ch("nda", "NDA", "English", "Synonyms"),
  ch("mht-cet", "MHT-CET", "Physics", "Optics"),
  ch("mht-cet", "MHT-CET", "Physics", "Waves"),
];

const row = (chapter: string, judged: number, weightedScore: number) => ({ chapter, judged, weightedScore });
const lane = (exam: string, subject: string, chapters: ReturnType<typeof row>[]) => ({ exam, subject, chapters });

describe("chapterStatus", () => {
  it("is mastered at 70%+ over 3+ judged answers", () => {
    expect(chapterStatus(row("x", 3, 0.7))).toBe("mastered");
  });
  it("is practising under 70%", () => {
    expect(chapterStatus(row("x", 10, 0.69))).toBe("practising");
  });
  it("is practising with one or two answers, however right", () => {
    expect(chapterStatus(row("x", 2, 1))).toBe("practising");
  });
  it("is not started with no judged answer (a mock chapter left blank)", () => {
    expect(chapterStatus(row("x", 0, 0))).toBe("notStarted");
    expect(chapterStatus(undefined)).toBe("notStarted");
  });
});

describe("buildSyllabusBars", () => {
  const lanes = [
    lane("NDA", "Mathematics", [row("Matrices", 5, 0.9), row("Vectors", 2, 1)]),
    lane("MHT-CET", "Physics", [row("Optics", 4, 0.4)]),
  ];

  it("with All in focus: one row per exam, in the student's order, with display names", () => {
    const bars = buildSyllabusBars({ lanes, chapters: INDEX, exams: ["mht-cet", "nda"], focus: null });
    expect(bars?.scope).toBe("exams");
    expect(bars?.rows.map((r) => r.label)).toEqual(["MHT-CET", "NDA"]);
    expect(bars?.rows[1]).toMatchObject({ mastered: 1, practising: 1, notStarted: 2, total: 4 });
    expect(bars?.rows[0]).toMatchObject({ mastered: 0, practising: 1, notStarted: 1, total: 2 });
  });

  it("with one exam in focus: one row per subject of that exam", () => {
    const bars = buildSyllabusBars({ lanes, chapters: INDEX, exams: ["nda", "mht-cet"], focus: "nda" });
    expect(bars?.scope).toBe("subjects");
    expect(bars?.examLabel).toBe("NDA");
    expect(bars?.rows.map((r) => r.label)).toEqual(["Mathematics", "English"]);
    expect(bars?.rows[0]).toMatchObject({ mastered: 1, practising: 1, notStarted: 1, total: 3 });
    expect(bars?.rows[1]).toMatchObject({ mastered: 0, practising: 0, notStarted: 1, total: 1 });
  });

  it("orders subjects by size, most chapters first, then by name", () => {
    const idx = [
      ch("nda", "NDA", "Biology", "Cells"),
      ch("nda", "NDA", "Mathematics", "Matrices"),
      ch("nda", "NDA", "Mathematics", "Vectors"),
      ch("nda", "NDA", "Chemistry", "Acids"),
    ];
    const bars = buildSyllabusBars({ lanes, chapters: idx, exams: ["nda"], focus: "nda" });
    expect(bars?.rows.map((r) => r.label)).toEqual(["Mathematics", "Biology", "Chemistry"]);
  });

  it("links an exam row to the Map on that exam, a subject row to that subject", () => {
    const all = buildSyllabusBars({ lanes, chapters: INDEX, exams: ["nda"], focus: null });
    expect(all?.rows[0].href).toBe("/me/map?exam=NDA");
    const one = buildSyllabusBars({ lanes, chapters: INDEX, exams: ["mht-cet"], focus: "mht-cet" });
    expect(one?.rows[0].href).toBe("/me/map?exam=MHT-CET&subject=Physics");
  });

  it("leaves out a chapter the student answered that the index does not hold, so counts never pass the total", () => {
    const withGhost = [lane("NDA", "Mathematics", [row("Matrices", 5, 0.9), row("Old Renamed Chapter", 9, 0.9)])];
    const bars = buildSyllabusBars({ lanes: withGhost, chapters: INDEX, exams: ["nda"], focus: null });
    const r = bars!.rows[0];
    expect(r).toMatchObject({ mastered: 1, practising: 0, total: 4 });
    expect(r.mastered + r.practising + r.notStarted).toBe(r.total);
  });

  it("matches a chapter by exam, subject and name together", () => {
    // Same chapter name in another subject must not count.
    const other = [lane("NDA", "English", [row("Matrices", 5, 0.9)])];
    const bars = buildSyllabusBars({ lanes: other, chapters: INDEX, exams: ["nda"], focus: "nda" });
    expect(bars?.rows.find((r) => r.label === "Mathematics")?.mastered).toBe(0);
  });

  it("skips an exam with no chapters in the index", () => {
    const bars = buildSyllabusBars({ lanes, chapters: INDEX, exams: ["nda", "cds"], focus: null });
    expect(bars?.rows.map((r) => r.label)).toEqual(["NDA"]);
  });

  it("gives the filled share of the track for the bar", () => {
    const bars = buildSyllabusBars({ lanes, chapters: INDEX, exams: ["nda"], focus: null });
    expect(bars?.rows[0].filledPct).toBe(50);
  });

  it("is null for a student with no judged answer anywhere: the card keeps its mock lead", () => {
    const blank = [lane("NDA", "Mathematics", [row("Matrices", 0, 0)])];
    expect(buildSyllabusBars({ lanes: blank, chapters: INDEX, exams: ["nda"], focus: null })).toBeNull();
    expect(buildSyllabusBars({ lanes: [], chapters: INDEX, exams: ["nda"], focus: null })).toBeNull();
  });

  it("still shows the focused exam's bars when the answers are in another exam", () => {
    const jeeOnly = [lane("MHT-CET", "Physics", [row("Optics", 4, 0.9)])];
    const bars = buildSyllabusBars({ lanes: jeeOnly, chapters: INDEX, exams: ["nda", "mht-cet"], focus: "nda" });
    expect(bars?.rows.every((r) => r.mastered + r.practising === 0)).toBe(true);
  });

  it("is null with no exams or no rows", () => {
    expect(buildSyllabusBars({ lanes, chapters: INDEX, exams: [], focus: null })).toBeNull();
    expect(buildSyllabusBars({ lanes, chapters: [], exams: ["nda"], focus: null })).toBeNull();
  });
});
