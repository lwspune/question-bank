/**
 * The PYQs pages' Exams side menu (2026-12-04), shaped like /mock's
 * (lib/mocks/mocksNav mockSideNav): "All exams", then every exam that has
 * PYQs chapter pages, in registry order. On an international exam's page it
 * lists the international exams only, as /mock does. Each item carries its
 * exam's slug, so the menu can put the student's own exams first after load
 * (examPicker mineFirstItems).
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */
import { EXAM_REGISTRY, getExamBySlug } from "@/lib/exam/examContext";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";

export type PyqsNavItem = { href: string; label: string; slug?: string };

export function pyqsSideNav(examSlugsWithChapters: readonly string[], currentExamSlug?: string): PyqsNavItem[] {
  const intl = getExamBySlug(currentExamSlug)?.site === "intl";
  const has = new Set(examSlugsWithChapters);
  return [
    // The intl site's home is its exam list, as on /mock.
    { href: intl ? "/" : "/questions", label: "All exams" },
    ...EXAM_REGISTRY.filter((e) => has.has(e.slug) && (e.site === "intl") === intl).map((e) => ({
      href: pyqsExamHref(e.slug),
      label: e.displayName,
      slug: e.slug as string,
    })),
  ];
}
