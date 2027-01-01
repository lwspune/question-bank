import { describe, expect, it } from "vitest";
import { courseHref, courseSlug, lessonCourses, pickCourse } from "@/lib/lessons/courses";
import { sessionsByChapter } from "@/lib/lessons/registry";

/** The Class slides page shows one subject at a time, its chapters under short headings (owner, 2027-01-01). */
const courses = lessonCourses();

describe("class slides by subject", () => {
  it("puts every chapter under a heading of its own subject, once", () => {
    const shown = courses.flatMap((c) => c.headings.flatMap((h) => h.chapters.map((g) => g.key)));
    expect([...shown].sort()).toEqual(sessionsByChapter().map((g) => g.key).sort());
    expect(courses.flatMap((c) => c.headings.filter((h) => h.title === "Other chapters").flatMap((h) => h.chapters.map((g) => g.key)))).toEqual([]);
  });

  it("names no chapter that has no slides, so a renamed chapter is caught", () => {
    expect(courses.flatMap((c) => c.unknown)).toEqual([]);
  });

  it("keeps the teaching order inside a heading", () => {
    const order = new Map(sessionsByChapter().map((g, i) => [g.key, i]));
    for (const h of courses.flatMap((c) => c.headings)) {
      const at = h.chapters.map((g) => order.get(g.key)!);
      expect(at, h.title).toEqual([...at].sort((a, b) => a - b));
    }
  });

  it("gives every subject its own address", () => {
    expect(new Set(courses.map((c) => c.slug)).size).toBe(courses.length);
    expect(courseSlug({ exam: "MHT-CET", subject: "Physics" })).toBe("mht-cet-physics");
    expect(courseHref({ exam: "MHT-CET", subject: "Physics" })).toBe("/dashboard/lessons?course=mht-cet-physics");
  });
});

describe("which subject opens", () => {
  const pick = (i: Partial<Parameters<typeof pickCourse>[1]>) => pickCourse(courses, { asked: undefined, remembered: undefined, batches: [], ...i }).slug;

  it("the one asked for, then the last one used, then the batch's exam, then the first", () => {
    const all = { asked: "mht-cet-chemistry", remembered: "nda-mathematics", batches: ["CDS"] };
    expect(pick(all)).toBe("mht-cet-chemistry");
    expect(pick({ ...all, asked: undefined })).toBe("nda-mathematics");
    expect(pick({ batches: ["CDS"] })).toBe("cds-elementary-mathematics");
    expect(pick({})).toBe(courses[0].slug);
  });

  it("reads the exam from a batch's name, the first one it names", () => {
    expect(pick({ batches: ["NEET 2027", "LWS_CDS_(Sep26)"] })).toBe("cds-elementary-mathematics");
    expect(pick({ batches: ["LWS_NDA_CDS_Apr27"] })).toBe("nda-mathematics");
    expect(pick({ batches: ["CET 2027 Morning"] })).toBe("mht-cet-maths");
    expect(pick({ batches: ["Agenda 2027"] })).toBe(courses[0].slug);
  });

  it("passes over an address or an exam that has no slides", () => {
    expect(pick({ asked: "old-thing", remembered: "gone", batches: ["NEET", "NDA"] })).toBe("nda-mathematics");
  });
});
