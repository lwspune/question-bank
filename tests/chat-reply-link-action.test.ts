import { describe, expect, it } from "vitest";
import { replyLinkAction } from "@/lib/chat/replyLinkAction";

const both = { notes: true, lesson: true };

describe("replyLinkAction: what a link in V's reply does when tapped", () => {
  it("opens a Learn lesson inside V (owner, 2026-11-29: the link left V and hit 'Not unlocked yet')", () => {
    expect(replyLinkAction("/learn/lesson/cbse-12-maths-matrices/inverse-by-transformations", both)).toEqual({
      kind: "lesson",
      target: { chapter: "cbse-12-maths-matrices", concept: "inverse-by-transformations", course: null },
    });
  });

  it("opens a notes part in the panel, as before", () => {
    expect(replyLinkAction("/notes/nda-maths/probability/classical-probability-counting", both)).toEqual({ kind: "notes" });
  });

  it("leaves the page for any other link", () => {
    for (const href of ["/pricing", "/learn", "/learn/cbse-12-maths", "/learn/cbse-12-maths/matrices", "/questions/nda/maths/matrices"]) {
      expect(replyLinkAction(href, both)).toEqual({ kind: "navigate" });
    }
  });

  it("stays a plain link where no handler is given (the /dashboard/chat view)", () => {
    expect(replyLinkAction("/learn/lesson/a/b", {})).toEqual({ kind: "navigate" });
    expect(replyLinkAction("/notes/nda-maths/probability/classical-probability-counting", {})).toEqual({ kind: "navigate" });
  });

  it("keeps the notes handler alone when only it is given", () => {
    expect(replyLinkAction("/learn/lesson/a/b", { notes: true })).toEqual({ kind: "navigate" });
    expect(replyLinkAction("/notes/nda-maths/probability/classical-probability-counting", { notes: true })).toEqual({ kind: "notes" });
  });
});
