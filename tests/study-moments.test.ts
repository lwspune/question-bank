/**
 * "How was this?" at the end of a study moment (migration 0314): the pure
 * rules. Validation mirrors the DB CHECKs on study_feedback; the once-a-day
 * rule decides whether a prompt may show; the summary feeds /dashboard/feedback.
 */
import { describe, it, expect } from "vitest";
import {
  STUDY_MOMENTS,
  STUDY_RATINGS,
  STUDY_RATING_LABELS,
  REF_MAX,
  COMMENT_MAX,
  validateStudyFeedback,
  shouldShowMomentPrompt,
  drillRef,
  downloadRef,
  summarizeStudyFeedback,
} from "@/lib/feedback/studyMoments";

describe("validateStudyFeedback", () => {
  it("accepts a moment, a ref and a rating, comment optional", () => {
    expect(validateStudyFeedback({ moment: "drill", ref: "a,b", rating: "useful" })).toEqual({
      ok: true,
      value: { moment: "drill", ref: "a,b", rating: "useful", comment: null },
    });
  });

  it("trims the comment and turns a blank one into null", () => {
    const r = validateStudyFeedback({ moment: "learn_lesson", ref: "x/y", rating: "okay", comment: "  too long  " });
    expect(r).toEqual({ ok: true, value: { moment: "learn_lesson", ref: "x/y", rating: "okay", comment: "too long" } });
    const blank = validateStudyFeedback({ moment: "learn_lesson", ref: "x/y", rating: "okay", comment: "   " });
    expect(blank.ok && blank.value.comment).toBeNull();
  });

  it("refuses an unknown moment or rating", () => {
    expect(validateStudyFeedback({ moment: "mock", ref: "x", rating: "useful" }).ok).toBe(false);
    expect(validateStudyFeedback({ moment: "drill", ref: "x", rating: "great" }).ok).toBe(false);
  });

  it("refuses an empty or over-long ref, and an over-long comment", () => {
    expect(validateStudyFeedback({ moment: "drill", ref: "", rating: "useful" }).ok).toBe(false);
    expect(validateStudyFeedback({ moment: "drill", ref: "x".repeat(REF_MAX + 1), rating: "useful" }).ok).toBe(false);
    expect(
      validateStudyFeedback({ moment: "drill", ref: "x", rating: "useful", comment: "y".repeat(COMMENT_MAX + 1) }).ok
    ).toBe(false);
  });

  it("has one label per rating, and the four moments the plan named", () => {
    expect(STUDY_MOMENTS).toEqual(["drill", "notes_checkpoint", "learn_lesson", "download"]);
    expect(STUDY_RATINGS.map((r) => STUDY_RATING_LABELS[r])).toEqual(["Useful", "Okay", "Not useful"]);
  });
});

describe("shouldShowMomentPrompt (one prompt a day)", () => {
  const today = "2026-12-04";

  it("shows when nothing was shown before", () => {
    expect(shouldShowMomentPrompt(null, today, "a")).toBe(true);
  });

  it("shows when the last prompt was on another day", () => {
    expect(shouldShowMomentPrompt({ day: "2026-12-03", ref: "b" }, today, "a")).toBe(true);
  });

  it("hides a second, different moment on the same day", () => {
    expect(shouldShowMomentPrompt({ day: today, ref: "b" }, today, "a")).toBe(false);
  });

  it("keeps showing the same moment today (a re-render must not hide it)", () => {
    expect(shouldShowMomentPrompt({ day: today, ref: "a" }, today, "a")).toBe(true);
  });

  it("treats a garbled stored value as nothing stored", () => {
    expect(shouldShowMomentPrompt({ day: 5, ref: null } as unknown as { day: string; ref: string }, today, "a")).toBe(true);
  });
});

describe("drillRef", () => {
  it("is the drill's question ids, sorted, so the same set gives the same ref", () => {
    expect(drillRef(["c", "a", "b"])).toBe("a,b,c");
    expect(drillRef(["b", "c", "a"])).toBe(drillRef(["c", "a", "b"]));
  });

  it("fits the ref cap even for a long drill", () => {
    const ids = Array.from({ length: 40 }, (_, i) => `00000000-0000-0000-0000-${String(i).padStart(12, "0")}`);
    expect(drillRef(ids).length).toBeLessThanOrEqual(REF_MAX);
  });
});

describe("downloadRef", () => {
  it("names the download by where it came from and what it was", () => {
    expect(downloadRef("mock", "nda-2025-i-maths")).toBe("mock:nda-2025-i-maths");
  });

  it("is cut to the ref cap", () => {
    expect(downloadRef("browse", "x".repeat(900)).length).toBe(REF_MAX);
  });
});

describe("summarizeStudyFeedback", () => {
  it("counts each rating per moment and keeps comments newest first", () => {
    const s = summarizeStudyFeedback([
      { moment: "drill", ref: "r1", rating: "useful", comment: null, createdAt: "2026-12-01T00:00:00Z", who: "A" },
      { moment: "drill", ref: "r2", rating: "not_useful", comment: "too easy", createdAt: "2026-12-03T00:00:00Z", who: "B" },
      { moment: "download", ref: "p", rating: "okay", comment: "fine", createdAt: "2026-12-02T00:00:00Z", who: "C" },
    ]);
    expect(s.count).toBe(3);
    expect(s.byMoment.drill).toEqual({ count: 2, useful: 1, okay: 0, not_useful: 1 });
    expect(s.byMoment.download).toEqual({ count: 1, useful: 0, okay: 1, not_useful: 0 });
    expect(s.byMoment.learn_lesson.count).toBe(0);
    expect(s.comments.map((c) => c.comment)).toEqual(["too easy", "fine"]);
  });

  it("ignores rows with an unknown moment or rating", () => {
    const s = summarizeStudyFeedback([
      { moment: "mock", ref: "x", rating: "useful", comment: null, createdAt: "2026-12-01T00:00:00Z", who: "A" },
      { moment: "drill", ref: "x", rating: "meh", comment: null, createdAt: "2026-12-01T00:00:00Z", who: "A" },
    ]);
    expect(s.count).toBe(0);
  });
});
