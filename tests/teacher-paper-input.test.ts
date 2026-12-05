/**
 * What the teacher site's paper routes accept (TEACHER_SITE_SPEC.md Phase 2):
 * checked here before any database call, then held again by 0321's CHECKs.
 */
import { describe, it, expect } from "vitest";
import { randomUUID } from "node:crypto";
import { parseNewPaper, parsePaperEdit } from "@/lib/teacher/paperInput";

describe("parseNewPaper", () => {
  it("accepts a title and up to 200 question ids, trimming the title and dropping repeats in order", () => {
    const [a, b] = [randomUUID(), randomUUID()];
    expect(parseNewPaper({ title: "  Unit Test  ", questionIds: [a, b, a] })).toEqual({
      ok: true,
      value: { title: "Unit Test", questionIds: [a, b] },
    });
  });

  it("defaults to an empty paper", () => {
    expect(parseNewPaper({ title: "T" })).toEqual({ ok: true, value: { title: "T", questionIds: [] } });
  });

  it("refuses a blank or over-long title, a bad id, or over 200 questions", () => {
    expect(parseNewPaper({ title: "   " }).ok).toBe(false);
    expect(parseNewPaper({ title: "x".repeat(121) }).ok).toBe(false);
    expect(parseNewPaper({ title: "T", questionIds: ["not-a-uuid"] }).ok).toBe(false);
    expect(parseNewPaper({ title: "T", questionIds: Array.from({ length: 201 }, () => randomUUID()) }).ok).toBe(false);
    expect(parseNewPaper(null).ok).toBe(false);
  });
});

describe("parsePaperEdit", () => {
  it("accepts a rename, new questions, or both, and nothing else", () => {
    const a = randomUUID();
    expect(parsePaperEdit({ title: " New " })).toEqual({ ok: true, value: { title: "New" } });
    expect(parsePaperEdit({ questionIds: [a, a] })).toEqual({ ok: true, value: { questionIds: [a] } });
    expect(parsePaperEdit({}).ok).toBe(false);
    expect(parsePaperEdit({ title: "" }).ok).toBe(false);
  });
});
