import { describe, it, expect } from "vitest";
import {
  addToBatch,
  parsePracticeBatch,
  PRACTICE_BATCH_MAX,
  PRACTICE_SURFACES,
  DEFAULT_PRACTICE_SURFACE,
  toPickLabel,
  practicePage,
  PRACTICE_PAGES,
} from "@/lib/questions/practiceBatch";

const uuid = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

describe("addToBatch — client-side queue", () => {
  it("adds a new id", () => {
    expect(addToBatch([], uuid(1))).toEqual([uuid(1)]);
  });

  it("DEDUPES — re-revealing the same question is not a second practice event", () => {
    const b = addToBatch([uuid(1)], uuid(1));
    expect(b).toEqual([uuid(1)]);
  });

  it("caps the queue so a long session cannot grow it without bound", () => {
    let b: string[] = [];
    for (let i = 0; i < PRACTICE_BATCH_MAX + 20; i += 1) b = addToBatch(b, uuid(i));
    expect(b).toHaveLength(PRACTICE_BATCH_MAX);
  });

  it("drops the OLDEST when full, so the most recent work always survives a flush", () => {
    let b: string[] = [];
    for (let i = 0; i < PRACTICE_BATCH_MAX; i += 1) b = addToBatch(b, uuid(i));
    b = addToBatch(b, uuid(999));
    expect(b).toContain(uuid(999));
    expect(b).not.toContain(uuid(0));
    expect(b).toHaveLength(PRACTICE_BATCH_MAX);
  });

  it("never mutates the queue it was handed", () => {
    const original = [uuid(1)];
    addToBatch(original, uuid(2));
    expect(original).toEqual([uuid(1)]);
  });
});

describe("parsePracticeBatch — untrusted request body", () => {
  it("accepts a clean batch", () => {
    const r = parsePracticeBatch({ questionIds: [uuid(1), uuid(2)] });
    expect(r).toEqual({ ok: true, ids: [uuid(1), uuid(2)], surface: "bank", page: null, picks: {}, celebrate: false });
  });

  it("dedupes server-side too — the client is not trusted to have done it", () => {
    const r = parsePracticeBatch({ questionIds: [uuid(1), uuid(1), uuid(2)] });
    expect(r.ok && r.ids).toEqual([uuid(1), uuid(2)]);
  });

  it("rejects anything that is not an array of ids", () => {
    for (const bad of [null, undefined, 42, "abc", {}, { questionIds: "x" }, { questionIds: {} }]) {
      expect(parsePracticeBatch(bad).ok, JSON.stringify(bad)).toBe(false);
    }
  });

  it("rejects an empty batch — there is nothing to record", () => {
    expect(parsePracticeBatch({ questionIds: [] }).ok).toBe(false);
  });

  it("rejects ids that are not uuids, rather than writing junk refs", () => {
    expect(parsePracticeBatch({ questionIds: ["../../etc/passwd"] }).ok).toBe(false);
    expect(parsePracticeBatch({ questionIds: [uuid(1), "not-a-uuid"] }).ok).toBe(false);
  });

  it("rejects an oversized batch instead of silently truncating it", () => {
    const ids = Array.from({ length: PRACTICE_BATCH_MAX + 1 }, (_, i) => uuid(i));
    const r = parsePracticeBatch({ questionIds: ids });
    expect(r.ok).toBe(false);
    // Truncating would make the client's view and ours disagree without either
    // side knowing; a 400 tells the caller its batch was wrong.
    if (!r.ok) expect(r.error).toMatch(/too many|batch/i);
  });

  it("accepts a batch of exactly the maximum", () => {
    const ids = Array.from({ length: PRACTICE_BATCH_MAX }, (_, i) => uuid(i));
    expect(parsePracticeBatch({ questionIds: ids }).ok).toBe(true);
  });

  it("normalises uuid case so the same question cannot arrive twice", () => {
    const r = parsePracticeBatch({ questionIds: [uuid(1).toUpperCase(), uuid(1)] });
    expect(r.ok && r.ids).toEqual([uuid(1)]);
  });
});

describe("parsePracticeBatch — which SURFACE the reveal happened on", () => {
  // A reveal in a /guide worked example and a reveal on /browse are the same
  // ACT but different products. Recording them under one indistinguishable kind
  // is what made "do guides contribute to retention?" unanswerable in the first
  // place, so the surface is part of the contract, not a nice-to-have.

  it("defaults to the bank when the field is absent", () => {
    // Load-bearing for DEPLOY, not for tidiness: a tab opened before this
    // shipped still sendBeacon()s the old {questionIds} body on page-hide, and
    // that reveal genuinely was a bank reveal. Rejecting it would throw away
    // real practice from every open session at the moment of deploy.
    const r = parsePracticeBatch({ questionIds: [uuid(1)] });
    expect(r.ok && r.surface).toBe(DEFAULT_PRACTICE_SURFACE);
    expect(DEFAULT_PRACTICE_SURFACE).toBe("bank");
  });

  it("accepts every surface on the allowlist", () => {
    for (const surface of PRACTICE_SURFACES) {
      const r = parsePracticeBatch({ questionIds: [uuid(1)], surface });
      expect(r.ok && r.surface, surface).toBe(surface);
    }
  });

  it("carries the guide surface through, since that is the whole point", () => {
    const r = parsePracticeBatch({ questionIds: [uuid(1)], surface: "guide" });
    expect(r).toEqual({ ok: true, ids: [uuid(1)], surface: "guide", page: null, picks: {}, celebrate: false });
  });

  it("carries the board surface through — the reader is its own product", () => {
    // /board was emitting from day one (it shares useRevealMeter with /browse)
    // but had no value of its own, so every reveal in the textbook reader took
    // the bank default and vanished into the bank's row. Recorded-but-
    // indistinguishable is the failure this list exists to prevent, and it is
    // harder to notice than a dark surface: the events are there, just filed
    // under another product.
    const r = parsePracticeBatch({ questionIds: [uuid(1)], surface: "board" });
    expect(r).toEqual({ ok: true, ids: [uuid(1)], surface: "board", page: null, picks: {}, celebrate: false });
  });

  it("REJECTS an unknown surface rather than falling back to the bank", () => {
    // A silent fallback would file guide reveals as bank reveals — the exact
    // mislabelling this field exists to prevent, and invisible from both ends.
    for (const bad of ["blog", "notes", "BANK", "", 42, null, {}]) {
      const r = parsePracticeBatch({ questionIds: [uuid(1)], surface: bad });
      expect(r.ok, JSON.stringify(bad)).toBe(false);
    }
  });

  it("still validates the ids when a surface is supplied", () => {
    expect(parsePracticeBatch({ questionIds: ["nope"], surface: "guide" }).ok).toBe(false);
    expect(parsePracticeBatch({ questionIds: [], surface: "guide" }).ok).toBe(false);
  });

  it("keeps the surface list closed — it is written into metadata and queried by name", () => {
    expect(PRACTICE_SURFACES).toEqual(["bank", "guide", "board", "daily"]);
  });
});

describe("parsePracticeBatch — which OPTION was tapped (bank verdicts, 2026-10-02)", () => {
  // The client says only WHICH option the student tapped. Whether that was
  // right is decided by the server against the key (lib/questions/bankVerdict),
  // because a browser-asserted verdict could retire its own drill questions.

  it("has no picks when the field is absent — every pre-verdict body still parses", () => {
    // Deploy back-compat: an open tab running the old bundle keeps sending
    // {questionIds, surface}. Those reveals are real and must still record.
    const r = parsePracticeBatch({ questionIds: [uuid(1)], surface: "bank" });
    expect(r.ok && r.picks).toEqual({});
  });

  it("carries a pick through, keyed by the normalised question id", () => {
    const r = parsePracticeBatch({
      questionIds: [uuid(1).toUpperCase(), uuid(2)],
      surface: "bank",
      picks: { [uuid(1).toUpperCase()]: "c" },
    });
    expect(r.ok && r.picks).toEqual({ [uuid(1)]: "C" });
  });

  it("accepts a reveal without a pick beside one with a pick", () => {
    // "Show solution" reveals without tapping an option: a reveal, not an attempt.
    const r = parsePracticeBatch({ questionIds: [uuid(1), uuid(2)], picks: { [uuid(2)]: "A" } });
    expect(r.ok && r.ids).toEqual([uuid(1), uuid(2)]);
    expect(r.ok && r.picks).toEqual({ [uuid(2)]: "A" });
  });

  it("REJECTS a pick for a question that is not in the batch", () => {
    // A verdict with no reveal row would be a fact about nothing the student did here.
    const r = parsePracticeBatch({ questionIds: [uuid(1)], picks: { [uuid(2)]: "A" } });
    expect(r.ok).toBe(false);
  });

  it("REJECTS a label outside A–E rather than guessing what was meant", () => {
    // The bank stores A–E (E since migration 0140: IMAT prints five options).
    for (const bad of ["F", "", "AB", 1, null, {}]) {
      const r = parsePracticeBatch({ questionIds: [uuid(1)], picks: { [uuid(1)]: bad } });
      expect(r.ok, JSON.stringify(bad)).toBe(false);
    }
  });

  it("REJECTS picks that are not a plain object", () => {
    for (const bad of [[], "A", 42, null]) {
      const r = parsePracticeBatch({ questionIds: [uuid(1)], picks: bad });
      expect(r.ok, JSON.stringify(bad)).toBe(false);
    }
  });
});

describe("parsePracticeBatch — the question of the day (2026-10-04)", () => {
  it("carries the daily surface through: answering it is its own product, measured apart", () => {
    const r = parsePracticeBatch({ questionIds: [uuid(1)], surface: "daily", picks: { [uuid(1)]: "B" } });
    expect(r).toEqual({ ok: true, ids: [uuid(1)], surface: "daily", page: null, picks: { [uuid(1)]: "B" }, celebrate: false });
  });
});

describe("parsePracticeBatch — asking for a milestone check (2026-10-04)", () => {
  // The award costs a totals read, so the client asks only on a flush it reads
  // the answer of; a page-hide beacon cannot show a message, so it never asks.
  it("is false when absent — every older body still parses", () => {
    const r = parsePracticeBatch({ questionIds: [uuid(1)] });
    expect(r.ok && r.celebrate).toBe(false);
  });

  it("is true only for a literal true", () => {
    expect((parsePracticeBatch({ questionIds: [uuid(1)], celebrate: true }) as { celebrate: boolean }).celebrate).toBe(true);
    for (const v of ["true", 1, {}, null]) {
      const r = parsePracticeBatch({ questionIds: [uuid(1)], celebrate: v });
      expect(r.ok && r.celebrate, JSON.stringify(v)).toBe(false);
    }
  });
});

describe("toPickLabel — a label the server will accept, or nothing", () => {
  // The server rejects a WHOLE batch on a label outside A-E, so a caller that
  // sent one would lose every reveal in that flush. Checked before sending.
  it("accepts A-E in either case", () => {
    expect(toPickLabel("a")).toBe("A");
    expect(toPickLabel("D")).toBe("D");
    // IMAT prints five options; an E pick dropped here was a lost reveal.
    expect(toPickLabel("e")).toBe("E");
  });
  it("returns null for anything else", () => {
    for (const bad of ["F", "", "(a)", "AB"]) expect(toPickLabel(bad), bad).toBeNull();
  });
});

describe("practicePage — which PAGE an answer was given on (experiment pyqs-tab-2, 2026-12-07)", () => {
  it("names the filtered bank", () => {
    expect(practicePage("/browse")).toBe("browse");
    expect(practicePage("/browse/anything")).toBe("browse");
  });

  it("names every PYQs page: the index, an exam, a chapter, a question page", () => {
    expect(practicePage("/questions")).toBe("pyqs");
    expect(practicePage("/questions/nda")).toBe("pyqs");
    expect(practicePage("/questions/nda/mathematics/probability")).toBe("pyqs");
    expect(practicePage("/questions/jee-mains/physics/kinematics/some-question")).toBe("pyqs");
  });

  it("files everything else as other, and does not mistake a look-alike prefix", () => {
    expect(practicePage("/board/cbse-12/physics/optics")).toBe("other");
    expect(practicePage("/homework/nda-maths")).toBe("other");
    expect(practicePage("/question-papers/cbse-12")).toBe("other");
    expect(practicePage("/browsers")).toBe("other");
    expect(practicePage("")).toBe("other");
  });

  it("every answer it gives is one the parser accepts", () => {
    for (const p of ["/browse", "/questions/nda", "/me"]) expect(PRACTICE_PAGES).toContain(practicePage(p));
  });
});

describe("parsePracticeBatch — the page field", () => {
  const ids = [uuid(1)];

  it("carries a known page through", () => {
    const r = parsePracticeBatch({ questionIds: ids, page: "pyqs" });
    expect(r.ok && r.page).toBe("pyqs");
  });

  it("treats a body with no page (a tab opened before it shipped) as unknown, not as a guess", () => {
    const r = parsePracticeBatch({ questionIds: ids });
    expect(r.ok && r.page).toBeNull();
  });

  it("rejects an unknown page, like an unknown surface", () => {
    expect(parsePracticeBatch({ questionIds: ids, page: "home" }).ok).toBe(false);
    expect(parsePracticeBatch({ questionIds: ids, page: 3 }).ok).toBe(false);
  });
});
