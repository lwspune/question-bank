/**
 * The /learn hub groups its courses by exam (2026-11-27: 27 courses over 10 exams, where it had 3),
 * and each exam's Learn link (EXAM_REGISTRY.learnPath) goes to its course, or to its group on the
 * hub when it has several. The registry is code and the courses are data, so this pins the two
 * together through the generated chapter-link file.
 */
import { describe, expect, it } from "vitest";
import { EXAM_REGISTRY } from "@/lib/exam/examContext";
import { LEARN_BANK_CHAPTERS } from "@/lib/learn/bankLinks.generated";
import { chapterCountLabel, examFromHash, groupCoursesByExam, learnPathFor, subjectCountLabel } from "@/lib/learn/hub";

const c = (exam: string, subject: string) => ({ slug: `${exam}-${subject}`, exam, subject });

describe("groupCoursesByExam", () => {
  it("groups by exam in the registry's order, subjects in Maths, Physics, Chemistry, Biology order", () => {
    const groups = groupCoursesByExam([c("mh-hsc-12", "biology"), c("nda", "maths"), c("mh-hsc-12", "maths"), c("mh-hsc-12", "chemistry"), c("mh-hsc-12", "physics")]);
    const order = (slug: string) => EXAM_REGISTRY.findIndex((e) => e.slug === slug);
    expect(groups.map((g) => g.exam)).toEqual(["nda", "mh-hsc-12"].sort((a, b) => order(a) - order(b)));
    const hsc = groups.find((g) => g.exam === "mh-hsc-12")!;
    expect(hsc.courses.map((x) => x.subject)).toEqual(["maths", "physics", "chemistry", "biology"]);
    expect(hsc.name).toBe(EXAM_REGISTRY.find((e) => e.slug === "mh-hsc-12")!.displayName);
  });

  it("puts an exam the registry does not know last, rather than dropping it", () => {
    const groups = groupCoursesByExam([c("zz-unknown", "maths"), c("nda", "maths")]);
    expect(groups.map((g) => g.exam)).toEqual(["nda", "zz-unknown"]);
  });
});

// 2026-12-27: each exam on the hub is a closed fold (38 courses over 10 exams had made the open
// list ~4,000 px on a phone). An old link to an exam's group (/learn#cbse-12) opens that fold.
describe("examFromHash", () => {
  const exams = ["nda", "cbse-12", "mh-sb-9"];
  it("names the exam a hash points at, with or without the #", () => {
    expect(examFromHash("#cbse-12", exams)).toBe("cbse-12");
    expect(examFromHash("nda", exams)).toBe("nda");
  });
  it("ignores an empty hash, an unknown exam and a hash only partly matching", () => {
    expect(examFromHash("", exams)).toBeNull();
    expect(examFromHash("#", exams)).toBeNull();
    expect(examFromHash("#neet", exams)).toBeNull();
    expect(examFromHash("#cbse", exams)).toBeNull();
  });
  it("decodes an encoded hash", () => {
    expect(examFromHash("#mh%2Dsb%2D9", exams)).toBe("mh-sb-9");
    expect(examFromHash("#%E0%A4", exams)).toBeNull();
  });
});

describe("subjectCountLabel", () => {
  it("counts subjects on a fold's summary line", () => {
    expect(subjectCountLabel(1)).toBe("1 subject");
    expect(subjectCountLabel(9)).toBe("9 subjects");
  });
  // NDA Economics has one chapter: its card read "1 chapters" until 2026-12-27.
  it("counts chapters on a course card", () => {
    expect(chapterCountLabel(1)).toBe("1 chapter");
    expect(chapterCountLabel(31)).toBe("31 chapters");
  });
});

describe("learnPathFor", () => {
  // Several: plain /learn since 2026-12-24 (learn-for-you), so the For you block at the top is
  // what the student sees first, not their group further down.
  it("one course: the course itself; several: the hub, at its top; none: nothing", () => {
    expect(learnPathFor("mh-sb-9", ["mh-sb-9-maths"])).toBe("/learn/mh-sb-9-maths");
    expect(learnPathFor("neet", ["neet-physics", "neet-chemistry"])).toBe("/learn");
    expect(learnPathFor("cds", [])).toBeUndefined();
  });
});

describe("EXAM_REGISTRY.learnPath matches the imported courses", () => {
  const byExam = new Map<string, Set<string>>();
  for (const key of Object.keys(LEARN_BANK_CHAPTERS)) {
    const course = key.split("/")[0];
    const exam = course.slice(0, course.lastIndexOf("-"));
    if (!byExam.has(exam)) byExam.set(exam, new Set());
    byExam.get(exam)!.add(course);
  }

  it("every exam with a course links to it, and no other exam claims one", () => {
    for (const e of EXAM_REGISTRY) expect(e.learnPath, e.slug).toBe(learnPathFor(e.slug, [...(byExam.get(e.slug) ?? [])]));
    expect(byExam.size).toBeGreaterThanOrEqual(10);
  });
});
