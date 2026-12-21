/**
 * The PYQs tab split (owner, 2026-12-04; ended 2026-12-05 after ~50 minutes,
 * run again from 2026-12-07 as experiment `pyqs-tab-2` once the pages were
 * fixed): half of signed-in students keep the old tab (/browse), so the new one
 * is judged against a control group, not against last fortnight.
 */
import { describe, it, expect } from "vitest";
import { parsePyqsTabMode, pyqsTabArm, pyqsTabArmFor, pyqsTabDestination, pyqsTabVFact, viewerTabArm } from "@/lib/pyqs/tabSplit";
import { pyqsTabFromNav } from "@/lib/pyqs/tabHref";
/** The old practice-first split (ended 2026-11-12): odd FIRST hex digit = practice-first. */
const onboardingArm = (userId: string) => (parseInt(userId.charAt(0), 16) % 2 === 1 ? "practice-first" : "mock-first");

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

  it("gives a superadmin the half the SERVER picked (pyqsTabArmFor), not the bank staff get (2026-12-10)", () => {
    const su = { stored, browseHref, isStaff: true, isSuperadmin: true };
    expect(pyqsTabFromNav({ ...su, bankHref: "/questions/nda", examSlug: "nda", arm: "new" })).toBe("/questions/nda/mathematics/probability");
    expect(pyqsTabFromNav({ ...su, bankHref: "/browse", examSlug: null, arm: "new" })).toBe("/questions");
    // The switch on "/browse for everyone" reaches the owner's account too.
    expect(pyqsTabFromNav({ ...su, bankHref: "/questions/nda", examSlug: "nda", arm: "old" })).toBe(browseHref);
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

describe("the switch (owner, 2026-12-10): split, the new tab for everyone, or /browse for everyone", () => {
  const EVEN = id("a", "0");
  const ODD = id("a", "1");

  it("reads the three positions and treats anything else as the split (today's behaviour)", () => {
    expect(parsePyqsTabMode("split")).toBe("split");
    expect(parsePyqsTabMode("new")).toBe("new");
    expect(parsePyqsTabMode("old")).toBe("old");
    expect(parsePyqsTabMode("NEW")).toBe("split");
    expect(parsePyqsTabMode(null)).toBe("split");
    expect(parsePyqsTabMode(undefined)).toBe("split");
    expect(parsePyqsTabMode(1)).toBe("split");
  });

  it("split: the half comes from the account id, and a superadmin gets the new tab", () => {
    expect(pyqsTabArmFor({ mode: "split", userId: EVEN, isSuperadmin: false })).toBe("old");
    expect(pyqsTabArmFor({ mode: "split", userId: ODD, isSuperadmin: false })).toBe("new");
    expect(pyqsTabArmFor({ mode: "split", userId: EVEN, isSuperadmin: true })).toBe("new");
  });

  it("new: everyone gets the new tab, whichever half", () => {
    for (const userId of [EVEN, ODD]) for (const isSuperadmin of [false, true]) {
      expect(pyqsTabArmFor({ mode: "new", userId, isSuperadmin })).toBe("new");
    }
  });

  it("old: everyone gets /browse, the superadmin too", () => {
    for (const userId of [EVEN, ODD]) for (const isSuperadmin of [false, true]) {
      expect(pyqsTabArmFor({ mode: "old", userId, isSuperadmin })).toBe("old");
    }
  });

  it("tells V only what is true in each position", () => {
    expect(pyqsTabVFact("split")).toMatch(/half of signed-in students/);
    // 2026-12-20: "why has the look of pyq section changed" got "I don't have any information".
    expect(pyqsTabVFact("new")).toMatch(/opened \/browse until December 2026.*since 10 December 2026/);
    expect(pyqsTabVFact("new")).toMatch(/\/browse is still there for filters/);
    const old = pyqsTabVFact("old");
    expect(old).toMatch(/\/browse/);
    expect(old).not.toMatch(/half/);
    // Both lines keep the link advice: the pages stay open by address in every position.
    for (const line of [pyqsTabVFact("split"), old]) expect(line).toMatch(/give the link/);
  });
});
