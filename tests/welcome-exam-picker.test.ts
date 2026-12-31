import { describe, it, expect } from "vitest";
import {
  WELCOME_SHORTLISTS,
  searchWelcomeExams,
  welcomeExamRows,
} from "@/lib/profile/examChoices";
import { PYQVAULT_EXAMS } from "@/lib/exam/examContext";
import { STAGES, type Stage } from "@/lib/profile/onboarding";

/**
 * The /welcome exam question after a class is picked (2026-12-22): a short
 * board row and a short exam row, taken from what students in that class
 * actually picked, and a search box for every other exam. It replaced 18-36
 * chips (plus 46-64 behind "Show all exams") that pushed Continue two screens
 * down on a phone.
 */
const live = PYQVAULT_EXAMS.filter((e) => !e.noPublicContent);
const liveSlugs = new Set(live.map((e) => e.slug));
const values = (rows: { value: string }[]) => rows.map((r) => r.value);

describe("WELCOME_SHORTLISTS", () => {
  it("names only exams that exist on www and have questions", () => {
    for (const stage of STAGES) {
      const { boards, exams } = WELCOME_SHORTLISTS[stage];
      for (const slug of [...boards, ...exams]) expect(liveSlugs.has(slug), `${stage}: ${slug}`).toBe(true);
    }
  });

  it("keeps every class to one phone screen: at most 8 chips", () => {
    for (const stage of STAGES) {
      const { boards, exams } = WELCOME_SHORTLISTS[stage];
      expect(boards.length + exams.length, stage).toBeLessThanOrEqual(8);
      expect(exams.length, stage).toBeGreaterThan(0);
    }
  });

  it("puts board exams only in the board row, and only the class's own boards", () => {
    const std: Record<Stage, number[]> = { "class-9-10": [6, 7, 8, 9, 10], "class-11": [11], "class-12": [12], dropper: [], college: [] };
    for (const stage of STAGES) {
      const { boards, exams } = WELCOME_SHORTLISTS[stage];
      for (const slug of boards) {
        const e = live.find((x) => x.slug === slug)!;
        expect(e.board, slug).toBeTruthy();
        expect(std[stage], slug).toContain(Number(e.std));
      }
      for (const slug of exams) expect(live.find((x) => x.slug === slug)!.board, slug).toBeFalsy();
    }
  });

  it("gives someone repeating a year, or at college, no board row", () => {
    expect(WELCOME_SHORTLISTS.dropper.boards).toEqual([]);
    expect(WELCOME_SHORTLISTS.college.boards).toEqual([]);
  });
});

describe("welcomeExamRows", () => {
  it("Class 12: the most picked boards by board name, then the entrance exams", () => {
    const rows = welcomeExamRows("class-12", [], PYQVAULT_EXAMS);
    expect(rows.boards).toEqual([
      { value: "mh-hsc-12", label: "Maharashtra State Board (HSC)" },
      { value: "cbse-12", label: "CBSE" },
      { value: "up-board-12", label: "UP Board" },
    ]);
    expect(values(rows.exams)).toEqual(["mht-cet", "jee-mains", "neet", "nda", "worksheets-11-12"]);
    expect(rows.exams[0]).toEqual({ value: "mht-cet", label: "MHT-CET" });
    expect(rows.examsLegend).toBe("Entrance exams");
  });

  it("Class 4-10: boards keep their class, since 9 and 10 share one answer", () => {
    const rows = welcomeExamRows("class-9-10", [], PYQVAULT_EXAMS);
    expect(rows.boards.map((b) => b.label)).toEqual(["Maharashtra Class 10 (SSC)", "CBSE Class 10", "Maharashtra Class 9"]);
  });

  it("a pick made through search joins its row, after the short list", () => {
    const rows = welcomeExamRows("class-12", ["bihar-12", "jee-advanced"], PYQVAULT_EXAMS);
    expect(values(rows.boards)).toEqual(["mh-hsc-12", "cbse-12", "up-board-12", "bihar-12"]);
    expect(rows.boards.at(-1)!.label).toBe("Bihar Board");
    expect(values(rows.exams).at(-1)).toBe("jee-advanced");
  });

  it("a board from another class keeps its class on the chip", () => {
    const rows = welcomeExamRows("class-12", ["cbse-10"], PYQVAULT_EXAMS);
    expect(rows.boards.find((b) => b.value === "cbse-10")!.label).toBe("CBSE Class 10");
  });

  it("no class yet: no short list, but anything already picked stays visible", () => {
    expect(welcomeExamRows(null, [], PYQVAULT_EXAMS)).toMatchObject({ boards: [], exams: [] });
    const rows = welcomeExamRows(null, ["nda", "cbse-12"], PYQVAULT_EXAMS);
    expect(values(rows.exams)).toEqual(["nda"]);
    expect(rows.boards).toEqual([{ value: "cbse-12", label: "CBSE Class 12" }]);
  });

  it("never offers a slug twice, and ignores a stored slug that is no longer an exam", () => {
    const rows = welcomeExamRows("class-12", ["nda", "mh-hsc-12", "not-an-exam"], PYQVAULT_EXAMS);
    const all = [...values(rows.boards), ...values(rows.exams)];
    expect(new Set(all).size).toBe(all.length);
    expect(all).not.toContain("not-an-exam");
  });
});

describe("searchWelcomeExams", () => {
  it("finds every live exam by its own name", () => {
    for (const e of live) {
      expect(searchWelcomeExams(e.displayName, PYQVAULT_EXAMS, { limit: 100 }).map((r) => r.value), e.slug).toContain(e.slug);
    }
  });

  it("finds a board by a few letters, and says it is a board", () => {
    const hits = searchWelcomeExams("bih", PYQVAULT_EXAMS);
    expect(hits.map((h) => h.value)).toEqual(expect.arrayContaining(["bihar-12", "bihar-10"]));
    expect(hits.find((h) => h.value === "bihar-12")).toEqual({ value: "bihar-12", label: "Bihar Board Class 12", kind: "Board exam" });
  });

  it("finds exams by the names students use: full name, family, board", () => {
    expect(searchWelcomeExams("sainik", PYQVAULT_EXAMS).map((h) => h.value)).toContain("aissee-9");
    expect(searchWelcomeExams("hsc", PYQVAULT_EXAMS).map((h) => h.value)).toContain("mh-hsc-12");
    expect(searchWelcomeExams("maharashtra", PYQVAULT_EXAMS).map((h) => h.value)).toContain("mh-ssc-10");
    expect(searchWelcomeExams("jee adv", PYQVAULT_EXAMS).map((h) => h.value)).toEqual(["jee-advanced"]);
  });

  it("lists the student's own class first: a Class 12 student typing 'bih' sees Bihar Class 12 above Class 10", () => {
    expect(searchWelcomeExams("bih", PYQVAULT_EXAMS, { stage: "class-12" }).map((h) => h.value).slice(0, 2)).toEqual(["bihar-12", "bihar-10"]);
    expect(searchWelcomeExams("bih", PYQVAULT_EXAMS, { stage: "class-9-10" }).map((h) => h.value).slice(0, 2)).toEqual(["bihar-10", "bihar-12"]);
  });

  it("puts every exam of the class before any other, and caps after ordering", () => {
    const isClass12 = (slug: string) => {
      const e = PYQVAULT_EXAMS.find((x) => x.slug === slug);
      return e?.board ? Number(e.std) === 12 : e?.tier === "senior";
    };
    const all = searchWelcomeExams("board", PYQVAULT_EXAMS, { stage: "class-12", limit: 100 }).map((h) => h.value);
    const fits = all.map(isClass12);
    expect(fits.indexOf(false) === -1 || fits.slice(fits.indexOf(false)).every((f) => !f)).toBe(true);
    expect(searchWelcomeExams("board", PYQVAULT_EXAMS, { stage: "class-12" }).map((h) => h.value)).toEqual(all.slice(0, 8));
  });

  it("labels a worksheet bank as a practice course", () => {
    expect(searchWelcomeExams("worksheets", PYQVAULT_EXAMS)[0]).toMatchObject({ value: "worksheets-11-12", kind: "Practice course" });
  });

  it("returns nothing for an empty box, caps the list, and never offers an exam with no questions", () => {
    expect(searchWelcomeExams("   ", PYQVAULT_EXAMS)).toEqual([]);
    expect(searchWelcomeExams("a", PYQVAULT_EXAMS).length).toBeLessThanOrEqual(8);
    const withheld = PYQVAULT_EXAMS.filter((e) => e.noPublicContent);
    for (const e of withheld) expect(searchWelcomeExams(e.displayName, PYQVAULT_EXAMS, { limit: 100 }).map((h) => h.value)).not.toContain(e.slug);
  });
});
