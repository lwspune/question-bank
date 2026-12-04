import { describe, expect, it } from "vitest";
import {
  MAX_MOBILE_TABS,
  MOBILE_TAB_IDS,
  isMobileTabActive,
  resolveMobileTabs,
} from "@/lib/nav/mobileTabs";
import { resolveExamNav, type ExamIdMap } from "@/lib/exam/examNav";
import { EXAM_REGISTRY, getActiveTab } from "@/lib/exam/examContext";
import { FIX_TAB_HREF } from "@/lib/nav/fifthTab";

const EXAM_IDS: ExamIdMap = Object.fromEntries(
  EXAM_REGISTRY.map((e, i) => [e.slug, `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`])
);

describe("mobile tab bar — shape", () => {
  it("is exactly five tabs, in reading order", () => {
    const tabs = resolveMobileTabs(resolveExamNav(null, EXAM_IDS));
    expect(tabs.map((t) => t.id)).toEqual(["bank", "homework", "notes", "mock", "board"]);
    expect(tabs).toHaveLength(MAX_MOBILE_TABS);
  });

  it("never exceeds five — iOS and Material both cap a bottom nav there", () => {
    for (const slug of [null, ...EXAM_REGISTRY.map((e) => e.slug)]) {
      const tabs = resolveMobileTabs(resolveExamNav(slug, EXAM_IDS));
      expect(tabs.length).toBeLessThanOrEqual(MAX_MOBILE_TABS);
    }
  });

  it("never carries the staff-only surfaces — Papers and Books live in the account menu", () => {
    for (const slug of [null, ...EXAM_REGISTRY.map((e) => e.slug)]) {
      const ids = resolveMobileTabs(resolveExamNav(slug, EXAM_IDS)).map((t) => t.id);
      expect(ids).not.toContain("papers");
      expect(ids).not.toContain("books");
    }
  });

  it("never carries Blog — it is public but still not one of the five", () => {
    // Blog is a PrimaryNav tab from sm up and an account-menu entry below it.
    // Unlike Papers/Books the reason is not permissions, it is the cap itself:
    // a sixth tab puts touch targets near 60px at 360px. Pinned here so the
    // next person to add an editorial surface has to make that trade openly.
    for (const slug of [null, ...EXAM_REGISTRY.map((e) => e.slug)]) {
      const ids = resolveMobileTabs(resolveExamNav(slug, EXAM_IDS)).map((t) => t.id);
      expect(ids).not.toContain("blog");
    }
  });

  it("swaps exactly one tab by tier and never grows", () => {
    // The 10-tap-target row this replaced was caused by a nav whose SHAPE moved
    // with permissions. Only the fifth slot moves (Board for most students, Fix
    // for graduates, who never use Board), a swap, never a sixth tab. Homework
    // holds the second slot for every exam since 2026-11-04 (Learn had it from
    // 2026-10-28; both Learn and Guides are in the account menu). Same count,
    // and still no staff surfaces.
    for (const fifth of ["board", "fix"] as const) {
      for (const exam of [null, ...EXAM_REGISTRY]) {
        const ids = resolveMobileTabs(resolveExamNav(exam?.slug ?? null, EXAM_IDS), fifth).map((t) => t.id);
        expect(ids).toEqual(["bank", "homework", "notes", "mock", fifth]);
      }
    }
  });

  it("never carries Guides — it lives in the account menu on a phone", () => {
    for (const slug of [null, ...EXAM_REGISTRY.map((e) => e.slug)]) {
      const ids = resolveMobileTabs(resolveExamNav(slug, EXAM_IDS)).map((t) => t.id);
      expect(ids).not.toContain("guides");
    }
  });

  it("never carries Learn — it lives in the account menu since Homework took its slot", () => {
    for (const slug of [null, ...EXAM_REGISTRY.map((e) => e.slug)]) {
      const ids = resolveMobileTabs(resolveExamNav(slug, EXAM_IDS)).map((t) => t.id);
      expect(ids).not.toContain("learn");
    }
  });

  it("sends Homework to the exam's homework page, or to every plan without an exam", () => {
    const homeworkFor = (slug: string | null) =>
      resolveMobileTabs(resolveExamNav(slug, EXAM_IDS)).find((t) => t.id === "homework")!;
    expect(homeworkFor("cbse-12")).toEqual({ id: "homework", label: "Most Asked", href: "/homework/exam/cbse-12" });
    expect(homeworkFor("jee-mains").href).toBe("/homework/exam/jee-mains");
    expect(homeworkFor(null).href).toBe("/homework");
  });

  it("shows Board when nobody says otherwise", () => {
    const ids = resolveMobileTabs(resolveExamNav(null, EXAM_IDS)).map((t) => t.id);
    expect(ids[4]).toBe("board");
  });

  it("sends the Fix tab to the drill, tagged so its visits can be counted", () => {
    const fix = resolveMobileTabs(resolveExamNav("cds", EXAM_IDS), "fix").find((t) => t.id === "fix")!;
    expect(fix).toEqual({ id: "fix", label: "Fix", href: "/drill?from=nav" });
    expect(fix.href).toBe(FIX_TAB_HREF);
  });

  it("labels every tab", () => {
    const tabs = resolveMobileTabs(resolveExamNav("nda", EXAM_IDS));
    for (const tab of tabs) {
      expect(tab.label.trim()).not.toBe("");
    }
    expect(tabs.map((t) => t.label)).toEqual(["PYQs", "Most Asked", "Notes", "Mocks", "Board"]);
  });

  it("exports its id list in the same order it renders", () => {
    const tabs = resolveMobileTabs(resolveExamNav(null, EXAM_IDS));
    expect([...MOBILE_TAB_IDS]).toEqual(tabs.map((t) => t.id));
  });
});

describe("mobile tab bar — hrefs mirror the desktop nav", () => {
  // The two navs never render at once, but they must agree about where a tab
  // goes. Deriving both from resolveExamNav is what keeps them from drifting.
  it("matches resolveExamNav for every registered exam and for no choice", () => {
    for (const slug of [null, ...EXAM_REGISTRY.map((e) => e.slug)]) {
      const nav = resolveExamNav(slug, EXAM_IDS);
      const byId = Object.fromEntries(
        resolveMobileTabs(nav).map((t) => [t.id, t.href])
      );
      expect(byId.bank).toBe(nav.bankHref);
      expect(byId.homework).toBe(nav.homeworkHref);
      expect(byId.notes).toBe(nav.notesHref);
      expect(byId.board).toBe(nav.boardHref);
      expect(byId.mock).toBe(nav.mockHref);
    }
  });

  it("routes Mocks to the exam's catalogue, or the index without mocks", () => {
    const tabFor = (slug: string | null) =>
      resolveMobileTabs(resolveExamNav(slug, EXAM_IDS)).find((t) => t.id === "mock")!.href;
    expect(tabFor("nda")).toBe("/mock/exam/nda");
    expect(tabFor("cbse-11")).toBe("/mock");
    expect(tabFor(null)).toBe("/mock");
  });

  it("personalises Notes only for an exam with notes", () => {
    const byId = (slug: string) =>
      Object.fromEntries(
        resolveMobileTabs(resolveExamNav(slug, EXAM_IDS, ["nda"])).map((t) => [t.id, t.href])
      );
    // The exam's PYQs page since 2026-12-04 (was the filtered /browse).
    expect(byId("nda").bank).toBe("/questions/nda");
    expect(byId("nda").notes).toBe("/notes/nda");
    expect(byId("neet").notes).toBe("/notes");
  });
});

describe("mobile tab bar — active state", () => {
  it("lights exactly one tab for a primary route", () => {
    const cases: Array<[string, string]> = [
      ["/browse", "bank"],
      // The PYQs pages light the PYQs tab since 2026-12-04.
      ["/questions/nda", "bank"],
      ["/questions/nda/maths/vectors", "bank"],
      ["/notes/nda-physics/sound", "notes"],
      ["/mock/nda-2024-apr-maths", "mock"],
      ["/board/mh-sb-9", "board"],
      ["/drill", "fix"],
      ["/homework", "homework"],
      ["/homework/exam/cbse-12", "homework"],
      ["/homework/cbse-12-mathematics/top/integrals", "homework"],
    ];
    for (const [path, expected] of cases) {
      const active = getActiveTab(path);
      const lit = [...MOBILE_TAB_IDS, "fix" as const].filter((id) => isMobileTabActive(id, active));
      expect(lit).toEqual([expected]);
    }
  });

  it("lights nothing on a route the bar does not own", () => {
    // /dashboard and /account own no tab, /guide has had none on a phone since
    // 2026-10-28 and /learn since 2026-11-04 (both in the account menu). The
    // question landing pages joined the PYQs tab on 2026-12-04.
    for (const path of ["/dashboard", "/account", "/guide/nda-maths", "/learn/cbse-12-maths"]) {
      const active = getActiveTab(path);
      expect(MOBILE_TAB_IDS.some((id) => isMobileTabActive(id, active))).toBe(false);
    }
  });

  it("lights nothing for the staff surfaces, which have no tab in this bar", () => {
    for (const path of ["/dashboard/papers", "/books"]) {
      const active = getActiveTab(path);
      expect(MOBILE_TAB_IDS.some((id) => isMobileTabActive(id, active))).toBe(false);
    }
  });

  it("does not match a route that merely shares a prefix", () => {
    expect(isMobileTabActive("bank", getActiveTab("/browser-other"))).toBe(false);
  });
});
