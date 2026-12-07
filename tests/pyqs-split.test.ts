/**
 * The PYQs tab split (owner, 2026-12-04; ended 2026-12-05 after ~50 minutes,
 * run again from 2026-12-07 as experiment `pyqs-tab-2` once the pages were
 * fixed): half of signed-in students keep the old tab (/browse), so the new one
 * is judged against a control group, not against last fortnight.
 */
import { describe, it, expect } from "vitest";
import { pyqsTabArm, pyqsTabDestination, viewerTabArm } from "@/lib/pyqs/tabSplit";
import { pyqsTabFromNav } from "@/lib/pyqs/tabHref";
import { onboardingArm } from "@/lib/growth/snapshot";

const HEX = "0123456789abcdef";
const id = (first: string, last: string) => `${first}0000000-0000-4000-8000-00000000000${last}`;

describe("pyqsTabArm: which half a student is in", () => {
  it("splits on the LAST character of the account id: even keeps the old tab", () => {
    expect(pyqsTabArm(id("a", "0"))).toBe("old");
    expect(pyqsTabArm(id("a", "1"))).toBe("new");
    expect(pyqsTabArm(id("a", "e"))).toBe("old");
    expect(pyqsTabArm(id("a", "F"))).toBe("new");
  });

  it("halves the ids evenly", () => {
    const arms = [...HEX].map((c) => pyqsTabArm(id("0", c)));
    expect(arms.filter((a) => a === "old")).toHaveLength(8);
  });

  it("does not follow the old practice-first split, which used the FIRST character", () => {
    const pairs = new Map<string, number>();
    for (const f of HEX) for (const l of HEX) {
      const k = `${onboardingArm(id(f, l))}|${pyqsTabArm(id(f, l))}`;
      pairs.set(k, (pairs.get(k) ?? 0) + 1);
    }
    expect([...pairs.values()]).toEqual([64, 64, 64, 64]);
  });

  it("gives an unreadable id the new tab", () => {
    expect(pyqsTabArm("")).toBe("new");
    expect(pyqsTabArm("zz")).toBe("new");
  });
});

describe("viewerTabArm: the half the header uses before and after the session", () => {
  it("uses the session's half once it is there", () => {
    expect(viewerTabArm({ loading: false, arm: "old" })).toBe("old");
    expect(viewerTabArm({ loading: false, arm: "new" })).toBe("new");
  });

  it("keeps the old tab while a signed-in student's session loads, so a quick tap does not cross over", () => {
    expect(viewerTabArm({ loading: true, arm: null })).toBe("old");
  });

  it("gives a signed-out visitor (no session, done loading) the new tab", () => {
    expect(viewerTabArm({ loading: false, arm: null })).toBe("new");
  });
});

describe("pyqsTabFromNav with the split", () => {
  const stored = { nda: { href: "/questions/nda/mathematics/probability", title: "Probability", at: 1 } };
  const browseHref = "/browse?examId=x";

  it("sends the old half to the filtered bank", () => {
    expect(pyqsTabFromNav({ bankHref: "/questions/nda", examSlug: "nda", stored, arm: "old", browseHref })).toBe(browseHref);
  });

  it("sends the new half to the remembered chapter or the exam page", () => {
    expect(pyqsTabFromNav({ bankHref: "/questions/nda", examSlug: "nda", stored, arm: "new", browseHref })).toBe(
      "/questions/nda/mathematics/probability"
    );
    expect(pyqsTabFromNav({ bankHref: "/questions/cds", examSlug: "cds", stored, arm: "new", browseHref })).toBe("/questions/cds");
  });

  it("leaves a tab that was never the PYQs page alone in either half (no exam, an intl exam)", () => {
    expect(pyqsTabFromNav({ bankHref: "/browse", examSlug: null, stored, arm: "old", browseHref })).toBe("/browse");
    expect(pyqsTabFromNav({ bankHref: "/browse?examId=i", examSlug: "imat", stored, arm: "old", browseHref })).toBe("/browse?examId=i");
  });
});

describe("pyqsTabFromNav for a student with no exam, and for staff (2026-12-04)", () => {
  const stored = { nda: { href: "/questions/nda/mathematics/probability", title: "Probability", at: 1 } };
  const browseHref = "/browse?examId=x";

  it("sends the new half with no exam to the PYQs exam picker, the old half to the bank", () => {
    expect(pyqsTabFromNav({ bankHref: "/browse", examSlug: null, stored, arm: "new", browseHref: "/browse" })).toBe("/questions");
    expect(pyqsTabFromNav({ bankHref: "/browse", examSlug: null, stored, arm: "old", browseHref: "/browse" })).toBe("/browse");
  });

  it("always sends staff to the bank, whichever half, with or without an exam", () => {
    expect(pyqsTabFromNav({ bankHref: "/questions/nda", examSlug: "nda", stored, arm: "new", browseHref, isStaff: true })).toBe(browseHref);
    expect(pyqsTabFromNav({ bankHref: "/browse", examSlug: null, stored, arm: "new", browseHref: "/browse", isStaff: true })).toBe("/browse");
  });

  it("gives a superadmin the new tab, whichever half their account falls in (owner, 2026-12-04)", () => {
    const su = { stored, browseHref, isStaff: true, isSuperadmin: true };
    expect(pyqsTabFromNav({ ...su, bankHref: "/questions/nda", examSlug: "nda", arm: "old" })).toBe("/questions/nda/mathematics/probability");
    expect(pyqsTabFromNav({ ...su, bankHref: "/questions/nda", examSlug: "nda", arm: "new" })).toBe("/questions/nda/mathematics/probability");
    expect(pyqsTabFromNav({ ...su, bankHref: "/browse", examSlug: null, arm: "old" })).toBe("/questions");
  });
});

describe("pyqsTabDestination: where a tap went, for the tap event", () => {
  it("names the bank, the exam page or a chapter", () => {
    expect(pyqsTabDestination("/browse?examId=x", "nda")).toBe("browse");
    expect(pyqsTabDestination("/browse", null)).toBe("browse");
    expect(pyqsTabDestination("/questions/nda", "nda")).toBe("exam");
    expect(pyqsTabDestination("/questions/nda/mathematics/probability", "nda")).toBe("chapter");
  });

  it("names the exam picker (/questions) apart from the bank", () => {
    expect(pyqsTabDestination("/questions", null)).toBe("index");
  });
});
