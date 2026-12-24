/**
 * Spec for the client-side exam nav resolution.
 *
 * These hrefs used to be computed on the SERVER from the `qb_exam` cookie,
 * which forced every page on the site to render per-request — no page could
 * ever be cached. Moving the resolution to the browser is what unlocks caching,
 * so this pure core has to be exactly right: it is the whole primary nav.
 *
 * The exam-id map is passed IN rather than looked up, because it is public
 * taxonomy that is identical for every visitor — so the server can compute it
 * once, cache it, and embed it in a page that is shared by everyone.
 *
 * Since the header's exam pill was removed (2026-08-21) the cookie is written
 * ONLY by /welcome and /account, both of which require signing in. So "no
 * cookie" now means "nobody ever told us an exam" — which must resolve to the
 * neutral indexes, NOT to a silent NDA default that would strand an anonymous
 * JEE visitor in the NDA bank with no control to change it.
 */
import { describe, it, expect } from "vitest";
import { resolveExamNav, readExamSlugFromCookieString } from "@/lib/exam/examNav";

const IDS = {
  nda: "11111111-1111-1111-1111-111111111111",
  "mht-cet": "22222222-2222-2222-2222-222222222222",
  "cbse-12": "33333333-3333-3333-3333-333333333333",
} as Record<string, string | null>;

describe("resolveExamNav", () => {
  it("points the PYQs tab at the active exam's PYQs page (2026-12-04)", () => {
    // Was the filtered /browse until the PYQs tab became the board-style reader.
    expect(resolveExamNav("nda", IDS).bankHref).toBe("/questions/nda");
    expect(resolveExamNav("cbse-12", IDS).bankHref).toBe("/questions/cbse-12");
  });

  it("keeps an intl.pyqvault.com exam on the filtered bank (its nav is its own decision)", () => {
    expect(resolveExamNav("imat", { ...IDS, imat: "44444444-4444-4444-4444-444444444444" }).bankHref).toBe(
      "/browse?examId=44444444-4444-4444-4444-444444444444"
    );
  });

  it("falls back to the bare bank when the exam has no seeded UUID", () => {
    // An exam registered in code but not yet seeded in the DB must not produce
    // `/browse?examId=undefined`.
    expect(resolveExamNav("nda", {}).bankHref).toBe("/browse");
    expect(resolveExamNav("nda", { nda: null }).bankHref).toBe("/browse");
  });

  it("routes Guides to the exam subtree when one exists", () => {
    expect(resolveExamNav("nda", IDS).guidesHref).toBe("/guide/nda");
  });

  it("falls back to the index for an exam with no guide subtree", () => {
    // neet has no /guide subtree; mht-cet gained one on 2026-08-22, so it is
    // no longer the right exemplar for this fallback.
    expect(resolveExamNav("neet", IDS).guidesHref).toBe("/guide");
  });

  it("sends the Guides tab to the MHT-CET subtree for mht-cet", () => {
    expect(resolveExamNav("mht-cet", IDS).guidesHref).toBe("/guide/mht-cet");
  });

  it("sends the Board tab to the exam hub only for a board exam", () => {
    expect(resolveExamNav("cbse-12", IDS).boardHref).toBe("/board/cbse-12");
    expect(resolveExamNav("nda", IDS).boardHref).toBe("/board");
  });

  // Notes personalises ONLY for an exam that has shipped notes (EXAM_TIER_SPEC
  // §4.5). /notes/<slug> renders "teaching notes are coming soon" for an exam
  // with none, and that dead end is why this tab used to never personalise.
  // The notes-bearing set is passed in, so HeaderBar never bundles the notes
  // registry.
  it("sends Notes to the exam's hub only when that exam has notes", () => {
    const NOTES = ["nda", "mht-cet"] as const;
    expect(resolveExamNav("nda", IDS, NOTES).notesHref).toBe("/notes/nda");
    expect(resolveExamNav("cbse-12", IDS, NOTES).notesHref).toBe("/notes");
    expect(resolveExamNav(null, IDS, NOTES).notesHref).toBe("/notes");
  });

  it("keeps Notes on the index when no notes set is passed", () => {
    expect(resolveExamNav("nda", IDS).notesHref).toBe("/notes");
  });

  // An exam hub with one card is a dead tap: Guides goes straight to the guide.
  // The one-guide map is passed in, so HeaderBar never bundles the catalogue.
  it("sends Guides straight to the guide when the exam has only one", () => {
    const SOLE = { cds: "/guide/cds-maths" };
    expect(resolveExamNav("cds", IDS, [], SOLE).guidesHref).toBe("/guide/cds-maths");
    expect(resolveExamNav("nda", IDS, [], SOLE).guidesHref).toBe("/guide/nda");
    expect(resolveExamNav(null, IDS, [], SOLE).guidesHref).toBe("/guide");
  });

  it("keeps Guides on the exam hub when no one-guide map is passed", () => {
    expect(resolveExamNav("cds", IDS).guidesHref).toBe("/guide/cds");
  });

  it("sends Learn to the exam's course, its group on the Learn hub when it has several, or the hub when it has none", () => {
    // Learn is a tab for every visitor (2026-10-28); an exam without lessons
    // lands on /learn, which says they are coming and lists what is ready.
    // Several subjects per exam since 2026-11-27: the hub, at its top since 2026-12-24 (the For
    // you block shows that exam's courses first; it was the exam's group, an anchor, before).
    expect(resolveExamNav("mh-hsc-12", IDS).learnHref).toBe("/learn");
    expect(resolveExamNav("cbse-12", IDS).learnHref).toBe("/learn");
    expect(resolveExamNav("nda", IDS).learnHref).toBe("/learn");
    expect(resolveExamNav("mh-sb-9", IDS).learnHref).toBe("/learn/mh-sb-9-maths");
    expect(resolveExamNav("cds", IDS).learnHref).toBe("/learn");
    expect(resolveExamNav(null, IDS).learnHref).toBe("/learn");
  });

  it("sends Homework to the exam's homework page, which says when its plans are coming", () => {
    // Homework took Learn's tab for every visitor (2026-11-04). The exam page
    // lists that exam's plans, or says they are coming and links every plan.
    expect(resolveExamNav("cbse-10", IDS).homeworkHref).toBe("/homework/exam/cbse-10");
    expect(resolveExamNav("ssc-cgl", IDS).homeworkHref).toBe("/homework/exam/ssc-cgl");
    expect(resolveExamNav(null, IDS).homeworkHref).toBe("/homework");
    expect(resolveExamNav("not-an-exam", IDS).homeworkHref).toBe("/homework");
  });

  it("sends Mocks to the exam's catalogue only when it has mocks", () => {
    expect(resolveExamNav("nda", IDS).mockHref).toBe("/mock/exam/nda");
    expect(resolveExamNav("cbse-11", IDS).mockHref).toBe("/mock");
    expect(resolveExamNav(null, IDS).mockHref).toBe("/mock");
  });

  describe("when no exam has been chosen (null)", () => {
    // Every anonymous visitor is in this state, and they are most of the
    // traffic. Nav must be neutral rather than quietly NDA.
    it("routes every tab to its index", () => {
      const nav = resolveExamNav(null, IDS);
      expect(nav.bankHref).toBe("/browse");
      expect(nav.guidesHref).toBe("/guide");
      expect(nav.notesHref).toBe("/notes");
      expect(nav.mockHref).toBe("/mock");
      expect(nav.boardHref).toBe("/board");
      expect(nav.learnHref).toBe("/learn");
      expect(nav.homeworkHref).toBe("/homework");
    });
  });

  it("treats an unknown slug as no choice at all", () => {
    // A retired exam slug left in an old cookie must not resolve to NDA.
    const nav = resolveExamNav("not-an-exam", IDS);
    expect(nav.bankHref).toBe("/browse");
    expect(nav.guidesHref).toBe("/guide");
  });
});

describe("readExamSlugFromCookieString", () => {
  it("returns null when there are no cookies", () => {
    expect(readExamSlugFromCookieString("")).toBeNull();
  });

  it("reads the slug out of a cookie string with neighbours", () => {
    expect(
      readExamSlugFromCookieString("theme=dark; qb_exam=mht-cet; qb_revealed=3")
    ).toBe("mht-cet");
  });

  it("tolerates the leading space browsers put between cookies", () => {
    expect(readExamSlugFromCookieString("theme=dark;qb_exam=cbse-12")).toBe(
      "cbse-12"
    );
  });

  it("url-decodes the value", () => {
    expect(readExamSlugFromCookieString("qb_exam=mht%2Dcet")).toBe("mht-cet");
  });

  it("returns null for a junk or unknown value", () => {
    // A slug retired from the registry must read as "no choice", so the visitor
    // gets neutral nav rather than someone else's exam.
    expect(readExamSlugFromCookieString("qb_exam=deleted-exam")).toBeNull();
    expect(readExamSlugFromCookieString("qb_exam=")).toBeNull();
  });

  it("does not match a cookie whose name merely ENDS with qb_exam", () => {
    // `xqb_exam` must not be mistaken for `qb_exam`.
    expect(readExamSlugFromCookieString("xqb_exam=mht-cet")).toBeNull();
  });
});
