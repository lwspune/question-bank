/**
 * The PYQs tab split (owner, 2026-12-04): half of signed-in students keep the
 * old tab (/browse) for the trial, so the new one is judged against a control
 * group, not against last fortnight.
 */
import { describe, it, expect } from "vitest";
import { pyqsTabArm, pyqsTabDestination } from "@/lib/pyqs/tabSplit";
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

describe("pyqsTabFromNav: /browse for everyone but the superadmin (owner, 2026-12-05)", () => {
  const stored = { nda: { href: "/questions/nda/mathematics/probability", title: "Probability", at: 1 } };
  const browseHref = "/browse?examId=x";

  it("sends a student, a signed-out visitor and staff to the filtered bank, with or without a remembered chapter", () => {
    expect(pyqsTabFromNav({ bankHref: "/questions/nda", examSlug: "nda", stored, browseHref })).toBe(browseHref);
    expect(pyqsTabFromNav({ bankHref: "/questions/cds", examSlug: "cds", stored, browseHref })).toBe(browseHref);
    expect(pyqsTabFromNav({ bankHref: "/questions/nda", examSlug: "nda", stored, browseHref, isSuperadmin: false })).toBe(browseHref);
  });

  it("sends a student with no exam to the bare bank, not the exam picker", () => {
    expect(pyqsTabFromNav({ bankHref: "/browse", examSlug: null, stored, browseHref: "/browse" })).toBe("/browse");
  });

  it("leaves an intl exam on its own bank", () => {
    expect(pyqsTabFromNav({ bankHref: "/browse?examId=i", examSlug: "imat", stored, browseHref: "/browse?examId=i" })).toBe("/browse?examId=i");
  });

  it("gives the superadmin the PYQs pages: the remembered chapter, else the exam page, else the picker", () => {
    const su = { stored, browseHref, isSuperadmin: true };
    expect(pyqsTabFromNav({ ...su, bankHref: "/questions/nda", examSlug: "nda" })).toBe("/questions/nda/mathematics/probability");
    expect(pyqsTabFromNav({ ...su, bankHref: "/questions/cds", examSlug: "cds" })).toBe("/questions/cds");
    expect(pyqsTabFromNav({ ...su, bankHref: "/browse", examSlug: null, browseHref: "/browse" })).toBe("/questions");
    expect(pyqsTabFromNav({ ...su, bankHref: "/browse?examId=i", examSlug: "imat", browseHref: "/browse?examId=i" })).toBe("/browse?examId=i");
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
