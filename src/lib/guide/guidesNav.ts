/**
 * Cross-exam navigation model for the /guide tree, derived from EXAM_REGISTRY.
 *
 * The /guide index and the per-exam hubs (/guide/nda, /guide/mht-cet) render
 * the SAME rail — an exam switcher — exactly as /notes and /notes/<examSlug>
 * do. Before 2026-08-22 those three pages were the only ones in either tree
 * with no side nav at all: the 11 subject guides had one (their own routes),
 * /notes had one, and the guide index/hubs had none.
 *
 * DELIBERATELY THINNER THAN notesNav.ts. That module also groups SUBJECTS,
 * because /notes derives everything from the NOTES_CHAPTERS registry. The
 * guide equivalent is GUIDE_CATALOG (src/lib/guide/guideCatalog.ts, 2026-09-29),
 * which the per-exam hubs read; the rail only models the exam level, which is
 * all it needs. If the rail ever has to show subjects, read them from there.
 *
 * Pure (no DB / no React); unit-tested in tests/guides-nav.test.ts.
 */

import { EXAM_REGISTRY, type ExamSlug } from "@/lib/exam/examContext";

export type GuideExamGroup = {
  slug: ExamSlug;
  /** Short label for the rail, e.g. "NDA". */
  displayName: string;
  /** The exam's /guide subtree — non-null by construction here. */
  guidesPath: string;
};

/** Every exam with a shipped /guide subtree, in EXAM_REGISTRY order. */
export function getGuideExamGroups(): GuideExamGroup[] {
  return EXAM_REGISTRY.filter((e) => e.guidesPath !== null).map((e) => ({
    slug: e.slug,
    displayName: e.displayName,
    guidesPath: e.guidesPath as string,
  }));
}

/**
 * The rail itself: the index first, then one entry per guide-bearing exam.
 *
 * The index MUST lead — GuideSideNav defaults its `landingHref` to the first
 * item and exact-matches that one, so any other order leaves "All exams"
 * highlighted on every per-exam hub.
 */
export function buildGuideSideNav(): { href: string; label: string; slug?: string }[] {
  return [
    { href: "/guide", label: "All exams" },
    // The slug lets the menu list the student's own exams first (2026-12-04).
    ...getGuideExamGroups().map((g) => ({
      href: g.guidesPath,
      label: g.displayName,
      slug: g.slug,
    })),
  ];
}
