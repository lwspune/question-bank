/** What /study says when it has no lesson for a student: a next step they can take, never a dead end. */
import { describe, expect, it } from "vitest";
import { getExamBySlug } from "@/lib/exam/examContext";
import type { DueQuestion } from "@/lib/drill/select";
import { noLesson } from "@/lib/study/none";

const due = (...chapters: string[]) => chapters.map((chapterId, i) => ({ questionId: `q${i}`, chapterId }) as unknown as DueQuestion);
const hsc = getExamBySlug("mh-hsc-12");
const mp = getExamBySlug("mp-12");

describe("no lesson to give", () => {
  it("sends a student with no mistakes to practise their exam, not to an empty list", () => {
    const n = noLesson({ due: [], exam: hsc, notesHref: "/notes/mh-hsc-12" });
    expect(n.why).toBe("no_mistakes");
    expect(n.links).toEqual([{ label: "Practise a chapter", href: "/questions/mh-hsc-12" }]);
    expect(n.line).toContain("3 questions wrong");
    // Only the subjects lessons are made for.
    expect(n.line).toContain("Physics, Chemistry or Mathematics");
  });

  it("says how many are waiting when it is fewer than 3 in a chapter", () => {
    const one = noLesson({ due: due("a"), exam: hsc, notesHref: null });
    expect(one.why).toBe("too_few");
    expect(one.line).toContain("You have 1 so far.");
    expect(one.links.map((l) => l.href)).toEqual(["/review", "/questions/mh-hsc-12"]);
    const spread = noLesson({ due: due("a", "a", "b", "b"), exam: hsc, notesHref: null });
    expect(spread.line).toContain("You have 4 waiting, but not 3 in the same chapter.");
  });

  it("does not ask for 3 mistakes from a student who has them", () => {
    const n = noLesson({ due: due("a", "a", "a"), exam: hsc, notesHref: null });
    expect(n.why).toBe("no_checks");
    expect(n.line).not.toContain("3");
    expect(n.links[0]).toEqual({ label: "Go to your mistakes", href: "/review" });
  });

  it("says so when the exam has no lessons", () => {
    const fresh = noLesson({ due: [], exam: mp, notesHref: "/notes/mp-12" });
    expect(fresh.why).toBe("exam");
    expect(fresh.line).toContain(`I do not have lessons for ${mp!.displayName} yet.`);
    expect(fresh.links.map((l) => l.href)).toEqual(["/questions/mp-12", "/notes/mp-12"]);
    expect(noLesson({ due: [], exam: mp, notesHref: null }).links).toHaveLength(1);
    // Three mistakes change nothing there.
    const some = noLesson({ due: due("a", "a", "a"), exam: mp, notesHref: "/notes/mp-12" });
    expect(some.why).toBe("exam");
    expect(some.links.map((l) => l.href)).toEqual(["/review", "/questions/mp-12"]);
  });

  it("names the exams it covers when it does not know the student's", () => {
    const n = noLesson({ due: [], exam: null, notesHref: null });
    expect(n.links).toEqual([{ label: "Practise a chapter", href: "/questions" }]);
    for (const name of ["JEE Main", "NDA", "MHT-CET", "CBSE Class 12"]) expect(n.line).toContain(name);
  });
});
