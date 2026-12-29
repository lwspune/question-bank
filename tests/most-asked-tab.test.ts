/**
 * The Most Asked tab and an exam's Most Asked page (owner, 2026-12-29): with no
 * saved exam the tab opens the exam the page is about, and the exam page lists
 * the main subjects first, in short rows on a phone.
 */
import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { homeworkTabHref, NO_PLAN_EXAMS } from "@/lib/homework/tabHref";
import { examPlanRows } from "@/lib/homework/chapters";
import { examFromPath } from "@/lib/exam/examFromPath";
import { isExamSlug } from "@/lib/exam/examContext";
import PlanCard from "@/app/homework/_components/PlanCard";

describe("homeworkTabHref", () => {
  const tab = (path: string | null, examSlug: string | null = null) =>
    homeworkTabHref({ homeworkHref: examSlug ? `/homework/exam/${examSlug}` : "/homework", examSlug, path });

  it("opens the exam the page is about", () => {
    expect(tab("/questions/mh-hsc-12")).toBe("/homework/exam/mh-hsc-12");
    expect(tab("/notes/nda-maths/lines")).toBe("/homework/exam/nda");
  });

  it("goes up from a plan, a day or a Top 10 to the exam, and from the exam page to every exam", () => {
    expect(tab("/homework/mh-hsc-12-physics")).toBe("/homework/exam/mh-hsc-12");
    expect(tab("/homework/mh-hsc-12-physics/top/oscillations")).toBe("/homework/exam/mh-hsc-12");
    expect(tab("/homework/exam/mh-hsc-12")).toBe("/homework");
    expect(tab("/homework/exam/mh-hsc-12/")).toBe("/homework");
  });

  it("keeps the full list where the page names no exam, one with no plans, or an intl one", () => {
    expect(tab("/")).toBe("/homework");
    expect(tab("/homework")).toBe("/homework");
    expect(tab("/board/cbse-11")).toBe("/homework");
    expect(tab("/notes/imat/biology")).toBe("/homework");
    expect(tab(null)).toBe("/homework");
  });

  it("lets a saved exam win", () => {
    expect(tab("/questions/mh-hsc-12", "nda")).toBe("/homework/exam/nda");
  });

  it("names real exams as having no plans", () => {
    expect([...NO_PLAN_EXAMS].filter((s) => !isExamSlug(s))).toEqual([]);
  });
});

describe("examFromPath: an exam's Most Asked page", () => {
  it("reads the exam after /homework/exam/", () => {
    expect(examFromPath("/homework/exam/nda")).toBe("nda");
    expect(examFromPath("/homework/exam/ssc-cgl-tier-2")).toBe("ssc-cgl-tier-2");
    expect(examFromPath("/homework/exam")).toBeNull();
  });
});

describe("examPlanRows", () => {
  const plan = (slug: string, title: string, subjectName: string) => ({ slug, title, subjectName });

  it("puts the main subjects first, then A to Z, as the Exams menu does, with the subject alone as the short name", () => {
    const rows = examPlanRows(
      [
        plan("cs", "Maharashtra HSC Class 12 Computer Science", "Computer Science"),
        plan("en", "Maharashtra HSC Class 12 English", "English"),
        plan("bio", "MH HSC Class 12 Biology", "Biology"),
        plan("chem", "MH HSC Class 12 Chemistry", "Chemistry"),
        plan("maths", "MH HSC Class 12 Maths", "Mathematics"),
        plan("phy", "MH HSC Class 12 Physics", "Physics"),
      ],
      "MH HSC 12"
    );
    expect(rows.map((r) => [r.plan.slug, r.label])).toEqual([
      ["maths", "Mathematics"],
      ["phy", "Physics"],
      ["chem", "Chemistry"],
      ["bio", "Biology"],
      ["cs", "Computer Science"],
      ["en", "English"],
    ]);
  });
});

describe("PlanCard with a phone label", () => {
  const plan = { slug: "nda-physics", title: "NDA Physics", questions: 411, perDay: 5, chapters: 13 } as never;

  it("keeps the full title and '5 a day' in the HTML, off on phones", () => {
    const html = renderToStaticMarkup(createElement(PlanCard, { plan, phoneLabel: "Physics", rowOnPhone: true }));
    expect(html).toContain('<span class="max-sm:hidden">NDA Physics</span>');
    expect(html).toContain('<span class="sm:hidden">Physics</span>');
    expect(html).toContain('<span class="max-sm:hidden"> · 5 a day</span>');
  });

  it("is unchanged without one", () => {
    const html = renderToStaticMarkup(createElement(PlanCard, { plan }));
    expect(html).toContain("NDA Physics");
    expect(html).not.toContain("sm:hidden");
  });
});
