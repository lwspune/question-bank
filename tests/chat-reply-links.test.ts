/**
 * Links in V's AI replies (2026-10-15). A path becomes tappable only when V
 * was GIVEN it (a page in its facts or a chapter its search returned), so a
 * made-up address is never a link.
 */
import { describe, it, expect } from "vitest";
import { pathsInReply, allowedReplyLinks, splitReplyLinks, plainLinks, plainQuotes, linkLabel } from "@/lib/chat/replyLinks";

describe("pathsInReply", () => {
  it("finds site paths written in the reply", () => {
    expect(pathsInReply("Try /pricing or /questions/cbse-12/physics/atoms.")).toEqual([
      "/pricing",
      "/questions/cbse-12/physics/atoms",
    ]);
  });

  it("does not read a fraction or a class number as a path", () => {
    expect(pathsInReply("x/sin x, 11th/12th and 1/2 marks")).toEqual([]);
  });

  it("finds a path inside brackets", () => {
    expect(pathsInReply("the notes (/notes) are free")).toEqual(["/notes"]);
  });
});

describe("allowedReplyLinks", () => {
  it("keeps only the paths V was given", () => {
    const allowed = new Set(["/pricing", "/questions/neet/physics/atoms"]);
    const reply = "See /pricing, /questions/neet/physics/atoms and /made-up/page.";
    expect(allowedReplyLinks(reply, allowed)).toEqual(["/pricing", "/questions/neet/physics/atoms"]);
  });

  it("lists a path once even when the reply repeats it", () => {
    expect(allowedReplyLinks("/pricing and /pricing", new Set(["/pricing"]))).toEqual(["/pricing"]);
  });
});

describe("splitReplyLinks", () => {
  it("splits the reply into text and the given links", () => {
    expect(splitReplyLinks("Buy it at /pricing today.", ["/pricing"])).toEqual([
      { kind: "text", text: "Buy it at " },
      { kind: "link", href: "/pricing" },
      { kind: "text", text: " today." },
    ]);
  });

  it("leaves a path that is not in the list as plain text", () => {
    expect(splitReplyLinks("Go to /made-up now", [])).toEqual([{ kind: "text", text: "Go to /made-up now" }]);
  });

  it("does not link the start of a longer path", () => {
    expect(splitReplyLinks("see /notes/nda", ["/notes"])).toEqual([{ kind: "text", text: "see /notes/nda" }]);
  });
});

// 2026-11-07: a reply showed (\"A horse rider covers...\") with the backslashes: V copied an escaped quote.
describe("plainQuotes", () => {
  it("turns an escaped quote into a plain one, and leaves maths alone", () => {
    expect(plainQuotes('the question (\\"A horse rider\\")')).toBe('the question ("A horse rider")');
    expect(plainQuotes("so \\(x^2 \\ge 0\\) holds")).toBe("so \\(x^2 \\ge 0\\) holds");
  });
});

// 2026-10-19 replay: given several chapter pages, V sometimes wrote markdown links, which the
// chat shows as raw brackets. The reply is cleaned before it is stored or shown.
describe("plainLinks", () => {
  it("turns a markdown link to a site page into its text and the bare path", () => {
    expect(plainLinks("Start with [Ray Optics](/questions/cbse-12/physics/ray-optics).")).toBe(
      "Start with Ray Optics (/questions/cbse-12/physics/ray-optics)."
    );
  });

  it("keeps just the path when the link text is the path itself", () => {
    expect(plainLinks("Start with [/questions/neet/botany/cell](/questions/neet/botany/cell), then")).toBe(
      "Start with /questions/neet/botany/cell, then"
    );
  });

  it("leaves the path tappable once cleaned", () => {
    const reply = plainLinks("See [Atoms](/questions/cbse-12/physics/atoms)");
    expect(allowedReplyLinks(reply, new Set(["/questions/cbse-12/physics/atoms"]))).toEqual(["/questions/cbse-12/physics/atoms"]);
  });

  it("leaves brackets that are not a link, and outside addresses, alone", () => {
    expect(plainLinks("Option [A] (x) and [site](https://example.com)")).toBe("Option [A] (x) and [site](https://example.com)");
  });
});

// 2026-11-21 (owner's phone): "Your notes are at /notes/nda-maths/probability/classical-probability-counting"
// ran over three lines. A link shows a name; the path stays the target.
describe("linkLabel", () => {
  it("a name the tool gave wins", () => {
    expect(linkLabel("/notes/nda-maths/probability/classical-probability-counting", { "/notes/nda-maths/probability/classical-probability-counting": "Classical Probability & Counting" })).toBe(
      "Classical Probability & Counting"
    );
  });

  it("a notes part, a notes chapter, a questions page and a board chapter read as words", () => {
    expect(linkLabel("/notes/nda-maths/probability/classical-probability-counting")).toBe("Classical probability counting");
    expect(linkLabel("/notes/nda-maths/probability")).toBe("Probability notes");
    expect(linkLabel("/questions/nda/mathematics/probability")).toBe("Probability questions");
    expect(linkLabel("/board/cbse-12/physics/ray-optics")).toBe("Ray optics");
    // A Learn lesson and a Learn chapter (2026-11-22): what each page is, never its path.
    expect(linkLabel("/learn/lesson/matrices/matrix-multiplication")).toBe("Matrix multiplication lesson");
    expect(linkLabel("/learn/cbse-12-maths/integrals")).toBe("Integrals lessons");
  });

  // 2026-12-07: find_paper links a paper page, /question-papers/<exam>/<subject>/<sitting>, four parts deep.
  it("a past paper reads as its subject, sitting and year", () => {
    expect(linkLabel("/question-papers/mh-hsc-12/mathematics/2026-june")).toBe("Mathematics paper, June 2026");
    expect(linkLabel("/question-papers/mh-ssc-10/science-and-technology-i/2026")).toBe("Science and technology I paper 2026");
    expect(linkLabel("/question-papers/cbse-12/physics/2024-55-2")).toBe("Physics paper 2024 (55/2)");
    expect(linkLabel("/question-papers/up-board-10/mathematics/2026-822-gb")).toBe("Mathematics paper 2026 (822 GB)");
    expect(linkLabel("/question-papers/karnataka-12/physics/2024-33-exam-1")).toBe("Physics paper 2024 (33 exam 1)");
    // A paper's one-language page (0326) reads the same.
    expect(linkLabel("/question-papers/up-board-10/mathematics/2026-822-gb/en")).toBe("Mathematics paper 2026 (822 GB)");
  });

  it("any other page keeps its short path", () => {
    expect(linkLabel("/question-papers/cbse-12")).toBe("/question-papers/cbse-12");
    expect(linkLabel("/pricing")).toBe("/pricing");
    expect(linkLabel("/notes")).toBe("/notes");
  });
});
