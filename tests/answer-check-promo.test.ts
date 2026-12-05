/**
 * Where students find answer-sheet checking (2026-12-04): a card on Home, a
 * card at the end of a /board chapter and a card in a board exam's circle.
 * None of them names a price or "free" (owner: the price shows only in the
 * upload box), and each points at past papers that exist.
 */
import { describe, it, expect } from "vitest";
import {
  ANSWER_CHECK_PROMO_COPY,
  CIRCLE_CHECK_HIDE_KEY,
  answerCheckHomeExam,
  circleCheckHref,
  circleCheckHidden,
  subjectPapersHref,
} from "@/lib/answerSheets/promo";

describe("answerCheckHomeExam", () => {
  it("picks the first of the student's exams that has past papers to write", () => {
    expect(answerCheckHomeExam(["nda", "cbse-12", "mh-hsc-12"], false)).toMatchObject({
      slug: "cbse-12",
      href: "/question-papers/cbse-12",
    });
  });

  it("takes a papers-only board too (UP Board has no /board reader)", () => {
    expect(answerCheckHomeExam(["up-board-12"], false)).toMatchObject({ slug: "up-board-12" });
  });

  it("shows nothing to a student with no board exam, or one who has sent a sheet", () => {
    expect(answerCheckHomeExam(["nda", "jee-mains"], false)).toBeNull();
    expect(answerCheckHomeExam(["cbse-12"], true)).toBeNull();
    expect(answerCheckHomeExam([], false)).toBeNull();
  });
});

describe("subjectPapersHref", () => {
  const papers = [
    { examName: "CBSE Class 12", subjectName: "Physics" },
    { examName: "CBSE Class 12", subjectName: "Chemistry" },
  ];

  it("links the subject's past papers when it has any", () => {
    expect(subjectPapersHref(papers, "cbse-12", "CBSE Class 12", "Physics")).toBe("/question-papers/cbse-12/physics");
  });

  it("links nothing for a subject with no published paper", () => {
    expect(subjectPapersHref(papers, "cbse-12", "CBSE Class 12", "Biology")).toBeNull();
    expect(subjectPapersHref(papers, "cbse-11", "CBSE Class 11", "Physics")).toBeNull();
  });
});

describe("the circle card", () => {
  it("shows in the circles of exams with past papers, linking them", () => {
    expect(circleCheckHref("cbse-10")).toBe("/question-papers/cbse-10");
    expect(circleCheckHref("mh-ssc-10")).toBe("/question-papers/mh-ssc-10");
    expect(circleCheckHref("nda")).toBeNull();
    expect(circleCheckHref("not-an-exam")).toBeNull();
  });

  it("stays closed for the rest of the IST day it was closed on", () => {
    expect(CIRCLE_CHECK_HIDE_KEY).toBe("qb_circle_check_hidden");
    expect(circleCheckHidden(null, "2026-12-04")).toBe(false);
    expect(circleCheckHidden("2026-12-04", "2026-12-04")).toBe(true);
    expect(circleCheckHidden("2026-12-03", "2026-12-04")).toBe(false);
  });
});

describe("the promo copy", () => {
  it("never names a price or a free sheet", () => {
    for (const line of Object.values(ANSWER_CHECK_PROMO_COPY)) {
      expect(line).not.toMatch(/free|₹|rs\.?\s?\d|\d+\s?rupees|price|pay/i);
    }
  });
});
