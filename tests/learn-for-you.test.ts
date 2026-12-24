/**
 * /learn's "For you" block (growth registry "learn-for-you", 2026-12-24): which of a student's
 * chapters Learn offers to fix, the lesson to continue, the reviews due and where to start, from
 * their exams, their open mistakes (learn_my_misses) and their Learn progress (learn_my_progress).
 * Pure. Lesson chapters are shared between courses (NEET and CBSE 12 Physics teach the same
 * lessons), so a concept is counted once however many of the student's courses show it.
 */
import { describe, expect, it } from "vitest";
import { buildForYou, FIX_LIMIT, learnExamsFor } from "@/lib/learn/forYou";
import type { ConceptProgress, Outline, Pool } from "@/lib/learn/lessonState";

const concept = (code: string, prereqs: string[] = []) => ({
  code,
  slug: code.toLowerCase(),
  title: `Concept ${code}`,
  one_liner: code,
  grp: "g",
  tier: "core",
  prereqs,
  published: true,
});
const heat: Pool = { title: "Heat", concepts: [concept("A"), concept("B", ["A"])] };
const elec: Pool = { title: "Electrostatics", concepts: [concept("P"), concept("Q", ["P"])] };
const chemHeat: Pool = { title: "Chemical heat", concepts: [concept("H")] };
const optics: Pool = { title: "Optics", concepts: [concept("O")] };

const ch = (slug: string, title: string, pool: string, concepts: string[]) => ({ slug, title, standard: 12, pyqvault: null, parts: [{ chapter: pool, concepts }] });

// Course slugs not in bankLinks.generated.ts: a chapter's bank name is its title, its subject the course's.
const xPhysics: Outline = {
  slug: "x-physics",
  title: "X Physics",
  exam: "x",
  subject: "physics",
  standard: 12,
  chapters: [ch("thermo", "Thermodynamics", "heat", ["A", "B"]), ch("elec", "Electrostatics", "elec", ["P", "Q"])],
  pools: { heat, elec },
};
const xChemistry: Outline = {
  slug: "x-chemistry",
  title: "X Chemistry",
  exam: "x",
  subject: "chemistry",
  standard: 12,
  chapters: [ch("thermo-c", "Thermodynamics", "chem-heat", ["H"])],
  pools: { "chem-heat": chemHeat },
};
const yPhysics: Outline = {
  slug: "y-physics",
  title: "Y Physics",
  exam: "y",
  subject: "physics",
  standard: 12,
  chapters: [ch("heat-y", "Heat", "heat", ["A", "B"]), ch("optics", "Optics", "optics", ["O"])],
  pools: { heat, optics },
};

const NOW = Date.parse("2026-12-24T06:00:00Z");
const miss = (subject: string, chapter: string, misses: number) => ({ subject, chapter, misses, last_missed_at: "2026-12-20T00:00:00Z" });
const learning = (updatedAt: string): ConceptProgress => ({ state: "learning", nextReviewAt: null, updatedAt });
const masteredDue: ConceptProgress = { state: "mastered", nextReviewAt: "2026-12-23T00:00:00Z", updatedAt: "2026-12-10T00:00:00Z" };
const masteredLater: ConceptProgress = { state: "mastered", nextReviewAt: "2027-01-10T00:00:00Z", updatedAt: "2026-12-10T00:00:00Z" };

const empty = { missesByExam: {}, learner: new Map<string, ConceptProgress>(), now: NOW };

describe("learnExamsFor", () => {
  const learnExams = new Set(["x", "y", "z"]);

  it("puts the focus exam first, keeps the rest in the order chosen, and drops exams with no Learn course", () => {
    expect(learnExamsFor({ targets: ["cds", "y", "x"], focus: "x", cookie: null, learnExams })).toEqual(["x", "y"]);
    expect(learnExamsFor({ targets: ["y", "x"], focus: null, cookie: null, learnExams })).toEqual(["y", "x"]);
  });

  it("ignores a focus the student did not choose, and keeps at most two exams", () => {
    expect(learnExamsFor({ targets: ["y"], focus: "x", cookie: null, learnExams })).toEqual(["y"]);
    expect(learnExamsFor({ targets: ["x", "y", "z"], focus: null, cookie: null, learnExams })).toEqual(["x", "y"]);
  });

  it("falls back to the exam cookie only when no chosen exam has a course", () => {
    expect(learnExamsFor({ targets: ["cds"], focus: null, cookie: "z", learnExams })).toEqual(["z"]);
    expect(learnExamsFor({ targets: ["x"], focus: null, cookie: "z", learnExams })).toEqual(["x"]);
    expect(learnExamsFor({ targets: [], focus: null, cookie: "cds", learnExams })).toEqual([]);
  });
});

describe("buildForYou: fix your mistakes", () => {
  it("ranks the student's Learn chapters by questions still wrong, most first, across courses", () => {
    const r = buildForYou({
      ...empty,
      exams: ["x"],
      outlines: [xPhysics, xChemistry],
      missesByExam: { x: [miss("Physics", "Thermodynamics", 2), miss("Physics", "Electrostatics", 6), miss("Chemistry", "Thermodynamics", 4)] },
    });
    expect(r.fix.map((f) => [f.course, f.chapter, f.misses])).toEqual([
      ["x-physics", "elec", 6],
      ["x-chemistry", "thermo-c", 4],
      ["x-physics", "thermo", 2],
    ]);
    expect(r.fix[0]).toMatchObject({ title: "Electrostatics", subject: "Physics", href: "/learn/x-physics/elec" });
  });

  it("matches a miss to its own subject: a Chemistry Thermodynamics miss never lands on Physics Thermodynamics", () => {
    const r = buildForYou({ ...empty, exams: ["x"], outlines: [xPhysics, xChemistry], missesByExam: { x: [miss("Chemistry", "Thermodynamics", 3)] } });
    expect(r.fix.map((f) => f.course)).toEqual(["x-chemistry"]);
  });

  it("drops chapters Learn does not teach and keeps at most FIX_LIMIT", () => {
    const r = buildForYou({
      ...empty,
      exams: ["x", "y"],
      outlines: [xPhysics, xChemistry, yPhysics],
      missesByExam: {
        x: [miss("Physics", "Kinematics", 9), miss("Physics", "Electrostatics", 1), miss("Physics", "Thermodynamics", 2), miss("Chemistry", "Thermodynamics", 3)],
        y: [miss("Physics", "Optics", 5)],
      },
    });
    expect(FIX_LIMIT).toBe(3);
    expect(r.fix.map((f) => f.chapter)).toEqual(["optics", "thermo-c", "thermo"]);
  });

  it("reads each exam's misses only against that exam's courses", () => {
    const r = buildForYou({ ...empty, exams: ["x", "y"], outlines: [xPhysics, yPhysics], missesByExam: { y: [miss("Physics", "Electrostatics", 4)] } });
    expect(r.fix).toEqual([]);
  });
});

describe("buildForYou: continue and reviews", () => {
  it("continues the concept touched last, in the first course chapter that shows it", () => {
    const learner = new Map<string, ConceptProgress>([
      ["heat/A", { state: "mastered", nextReviewAt: "2027-01-10T00:00:00Z", updatedAt: "2026-12-01T00:00:00Z" }],
      ["heat/B", learning("2026-12-20T00:00:00Z")],
      ["elec/P", learning("2026-12-22T00:00:00Z")],
    ]);
    const r = buildForYou({ ...empty, exams: ["x", "y"], outlines: [xPhysics, yPhysics], learner });
    expect(r.next).toEqual({
      course: "x-physics",
      subject: "Physics",
      title: "Concept P",
      chapterTitle: "Electrostatics",
      mastered: 0,
      total: 2,
      href: "/learn/lesson/elec/p?course=x-physics",
    });
  });

  it("counts a concept due for review once, though two of the student's courses show it", () => {
    const learner = new Map<string, ConceptProgress>([
      ["heat/A", masteredDue],
      ["heat/B", masteredLater],
      ["optics/O", masteredDue],
    ]);
    const r = buildForYou({ ...empty, exams: ["x", "y"], outlines: [xPhysics, yPhysics], learner });
    expect(r.due).toBe(2);
    expect(r.next).toBeNull();
    expect(r.start).toBeNull();
  });
});

describe("buildForYou: start here", () => {
  it("with nothing to fix, continue or review: the first lesson of the first course of the first exam", () => {
    const r = buildForYou({ ...empty, exams: ["y", "x"], outlines: [xPhysics, yPhysics] });
    expect(r.fix).toEqual([]);
    expect(r.next).toBeNull();
    expect(r.due).toBe(0);
    expect(r.start).toEqual({ course: "y-physics", subject: "Physics", title: "Concept A", chapterTitle: "Heat", href: "/learn/lesson/heat/a?course=y-physics" });
  });

  it("is not offered when there is a mistake to fix or a lesson to continue", () => {
    const withMiss = buildForYou({ ...empty, exams: ["x"], outlines: [xPhysics], missesByExam: { x: [miss("Physics", "Electrostatics", 1)] } });
    expect(withMiss.start).toBeNull();
    const withProgress = buildForYou({ ...empty, exams: ["x"], outlines: [xPhysics], learner: new Map([["heat/A", learning("2026-12-20T00:00:00Z")]]) });
    expect(withProgress.start).toBeNull();
  });

  it("offers nothing for a student with no Learn exam", () => {
    expect(buildForYou({ ...empty, exams: [], outlines: [] })).toEqual({ fix: [], next: null, due: 0, start: null });
  });
});
