import { describe, it, expect } from "vitest";
import type { ExamSlug } from "@/lib/exam/examContext";
import {
  checkQuestion,
  tallyOutcomes,
  pendingChecks,
  answeredIds,
  yesLabel,
  sharePhrase,
  suggestDisplayName,
  validateResultAnswer,
  type OpenAnnouncement,
} from "@/lib/results/check";

const ann = (id: string, examSlug: ExamSlug, over: Partial<OpenAnnouncement> = {}): OpenAnnouncement => ({
  id,
  examSlug,
  examName: examSlug.toUpperCase(),
  sitting: "NDA 2 2026",
  stage: "written",
  scoreLine: null,
  announcedOn: "2026-10-10",
  askUntil: "2026-10-31",
  ...over,
});

describe("pendingChecks: which results a student is asked about", () => {
  const today = "2026-10-12";

  it("asks about an open result of an exam the student chose", () => {
    expect(pendingChecks([ann("a", "nda")], ["nda"], new Set(), today).map((a) => a.id)).toEqual(["a"]);
  });

  it("does not ask about an exam the student did not choose", () => {
    expect(pendingChecks([ann("a", "nda")], ["cds"], new Set(), today)).toEqual([]);
  });

  it("does not ask twice, whatever the answer was (dismissing counts)", () => {
    expect(pendingChecks([ann("a", "nda")], ["nda"], new Set(["a"]), today)).toEqual([]);
  });

  it("asks only inside the window, both ends included", () => {
    const a = ann("a", "nda");
    expect(pendingChecks([a], ["nda"], new Set(), "2026-10-09")).toEqual([]);
    expect(pendingChecks([a], ["nda"], new Set(), "2026-10-10")).toHaveLength(1);
    expect(pendingChecks([a], ["nda"], new Set(), "2026-10-31")).toHaveLength(1);
    expect(pendingChecks([a], ["nda"], new Set(), "2026-11-01")).toEqual([]);
  });

  it("puts the newest announcement first", () => {
    const older = ann("old", "nda", { announcedOn: "2026-10-01" });
    const newer = ann("new", "cds", { announcedOn: "2026-10-11" });
    expect(pendingChecks([older, newer], ["nda", "cds"], new Set(), today).map((a) => a.id)).toEqual(["new", "old"]);
  });
});

describe("validateResultAnswer: what the route accepts", () => {
  const base = { announcementId: "11111111-1111-4111-8111-111111111111" };

  it("accepts each plain answer", () => {
    for (const outcome of ["cleared", "not_cleared", "did_not_appear", "dismissed", "not_out_yet"]) {
      const r = validateResultAnswer({ ...base, outcome });
      expect(r.ok).toBe(true);
    }
  });

  it("accepts a cleared student who agrees to be shown, tidying the name", () => {
    const r = validateResultAnswer({ ...base, outcome: "cleared", showPublicly: true, displayName: "  Ratnesh   Garg " });
    expect(r).toEqual({
      ok: true,
      value: { announcementId: base.announcementId, outcome: "cleared", showPublicly: true, displayName: "Ratnesh Garg" },
    });
  });

  it("refuses a shown name the database would refuse", () => {
    for (const displayName of ["Panda_74", "a@b", "R", "Batch 2"]) {
      const r = validateResultAnswer({ ...base, outcome: "cleared", showPublicly: true, displayName });
      expect(r.ok).toBe(false);
    }
  });

  it("never shows a student who did not clear", () => {
    const r = validateResultAnswer({ ...base, outcome: "not_cleared", showPublicly: true, displayName: "Asha Rao" });
    expect(r.ok).toBe(false);
  });

  it("drops a name the student did not agree to show", () => {
    const r = validateResultAnswer({ ...base, outcome: "cleared", showPublicly: false, displayName: "Asha Rao" });
    expect(r).toEqual({
      ok: true,
      value: { announcementId: base.announcementId, outcome: "cleared", showPublicly: false, displayName: null },
    });
  });

  it("refuses an unknown answer or a malformed id", () => {
    expect(validateResultAnswer({ ...base, outcome: "maybe" }).ok).toBe(false);
    expect(validateResultAnswer({ announcementId: "x", outcome: "cleared" }).ok).toBe(false);
    expect(validateResultAnswer(null).ok).toBe(false);
  });
});

describe("suggestDisplayName: the name filled in for the student", () => {
  it("uses a real-looking account name, tidied", () => {
    expect(suggestDisplayName({ full_name: "  Aayush  Shankar " })).toBe("Aayush Shankar");
  });

  it("leaves it blank for a handle, so the student types their name", () => {
    expect(suggestDisplayName({ full_name: "Panda_74" })).toBe("");
    expect(suggestDisplayName({ name: "ssgoalpara9" })).toBe("");
    expect(suggestDisplayName(null)).toBe("");
  });
});

describe("checkQuestion: the card's question, per stage", () => {
  it("asks each stage in its own words", () => {
    expect(checkQuestion(ann("a", "nda"))).toBe("Did you clear the NDA 2 2026 written exam?");
    expect(checkQuestion(ann("a", "nda", { stage: "ssb" }))).toBe("Were you recommended at the NDA 2 2026 SSB?");
    expect(checkQuestion(ann("a", "nda", { stage: "final" }))).toBe("Did you make the NDA 2 2026 final merit list?");
  });

  it("asks a cleared stage about the sitting's own label, with no stage words added", () => {
    const a = ann("a", "ugc-net", { stage: "cleared", sitting: "UGC NET December 2026" });
    expect(checkQuestion(a)).toBe("Did you clear UGC NET December 2026?");
  });

  it("asks a score exam about the owner's line", () => {
    const a = ann("a", "mh-hsc-12", { stage: "score", sitting: "HSC boards 2027", scoreLine: "90% or more" });
    expect(checkQuestion(a)).toBe("Did you score 90% or more in HSC boards 2027?");
  });
});

describe("yesLabel and sharePhrase: the card's yes button and its consent line", () => {
  it("says cleared for a pass/fail stage", () => {
    expect(yesLabel(ann("a", "nda"))).toBe("Yes, I cleared it");
    expect(sharePhrase(ann("a", "nda"))).toBe("who cleared NDA 2 2026");
  });

  it("names the line for a score exam", () => {
    const a = ann("a", "mh-hsc-12", { stage: "score", sitting: "HSC boards 2027", scoreLine: "90% or more" });
    expect(yesLabel(a)).toBe("Yes");
    expect(sharePhrase(a)).toBe("who scored 90% or more in HSC boards 2027");
  });
});

describe("answeredIds: which answers stop the asking", () => {
  const today = "2026-10-20";

  it("counts every real answer, a dismissal included", () => {
    const rows = [
      { announcementId: "a", outcome: "cleared" as const, updatedOn: "2026-10-11" },
      { announcementId: "b", outcome: "dismissed" as const, updatedOn: "2026-10-11" },
    ];
    expect([...answeredIds(rows, today)].sort()).toEqual(["a", "b"]);
  });

  it("holds a 'not out yet' back for 7 days, then asks again", () => {
    const tapped = (updatedOn: string) => [{ announcementId: "a", outcome: "not_out_yet" as const, updatedOn }];
    expect(answeredIds(tapped("2026-10-14"), today).has("a")).toBe(true); // 6 days ago
    expect(answeredIds(tapped("2026-10-13"), today).has("a")).toBe(false); // 7 days ago
  });
});

describe("tallyOutcomes: the review page's answer counts", () => {
  it("counts each answer, with zeros for the ones nobody gave", () => {
    expect(tallyOutcomes(["cleared", "cleared", "not_cleared", "dismissed"])).toEqual({
      cleared: 2,
      not_cleared: 1,
      did_not_appear: 0,
      dismissed: 1,
      not_out_yet: 0,
    });
  });
});
