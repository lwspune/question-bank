import { describe, expect, it } from "vitest";
import { answerActions } from "@/lib/learn/answerActions";

// The buttons under an answered Learn question (2026-12-24). The owner got stuck after "Keep
// practising": every answer offered only "Next question", with no way on to the next concept.
const back = { href: "/learn/neet-biology/the-living-world", label: "Back to the chapter" };
const next = { href: "/learn/lesson/systematics/nomenclature?course=neet-biology", title: "Binomial nomenclature" };
const base = { answered: true, mastered: false, inRefresher: false, refresherDone: false, reviewDone: false, routed: false, back, next };

describe("buttons after an answer", () => {
  it("shows nothing before the question is answered", () => {
    expect(answerActions({ ...base, answered: false })).toEqual([]);
  });

  it("asks the next question while the concept is being learnt", () => {
    expect(answerActions(base)).toEqual([{ kind: "more", label: "Next question", main: true }]);
  });

  it("softens the next question when a refresher is suggested", () => {
    expect(answerActions({ ...base, routed: true })).toEqual([{ kind: "more", label: "Keep trying here", main: false }]);
  });

  it("once mastered, offers the next concept first, then the chapter, then more practice", () => {
    expect(answerActions({ ...base, mastered: true })).toEqual([
      { kind: "link", href: next.href, label: "Next concept: Binomial nomenclature", main: true },
      { kind: "link", href: back.href, label: "Back to the chapter", main: false },
      { kind: "more", label: "Keep practising", main: false },
    ]);
  });

  it("offers the same ways on after a miss once mastered (a miss is no trap)", () => {
    expect(answerActions({ ...base, mastered: true, routed: true }).map((a) => a.label)).toEqual([
      "Next concept: Binomial nomenclature",
      "Back to the chapter",
      "Keep practising",
    ]);
  });

  it("makes the chapter the main way on for the chapter's last concept", () => {
    expect(answerActions({ ...base, mastered: true, next: null })).toEqual([
      { kind: "link", href: back.href, label: "Back to the chapter", main: true },
      { kind: "more", label: "Keep practising", main: false },
    ]);
  });

  it("offers the next concept alone where the student did not come from a course", () => {
    expect(answerActions({ ...base, mastered: true, back: null }).map((a) => a.label)).toEqual(["Next concept: Binomial nomenclature", "Keep practising"]);
  });

  it("keeps asking questions when a mastered concept has nowhere to go", () => {
    expect(answerActions({ ...base, mastered: true, back: null, next: null })).toEqual([{ kind: "more", label: "Next question", main: true }]);
  });

  it("in a refresher, offers the way back after enough questions, never the next concept", () => {
    const backTo = { href: "/learn/lesson/c/from", label: "Back to Taxonomic categories" };
    expect(answerActions({ ...base, mastered: true, inRefresher: true, refresherDone: true, back: backTo })).toEqual([
      { kind: "link", href: backTo.href, label: "Back to Taxonomic categories", main: true },
      { kind: "more", label: "One more question", main: false },
    ]);
  });

  it("in a refresher not yet done, just asks the next question", () => {
    expect(answerActions({ ...base, mastered: true, inRefresher: true, refresherDone: false })).toEqual([{ kind: "more", label: "Next question", main: true }]);
  });

  it("after a finished review, offers the chapter and more practice", () => {
    expect(answerActions({ ...base, reviewDone: true, next: null })).toEqual([
      { kind: "link", href: back.href, label: "Back to the chapter", main: true },
      { kind: "more", label: "Keep practising", main: false },
    ]);
  });
});
