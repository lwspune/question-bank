/**
 * The PYQs pages' Exams side menu (2026-12-04), shaped like /mock's
 * (lib/mocks/mocksNav mockSideNav): "All exams", then every exam that has
 * PYQs chapter pages, in registry order. On an international exam's page it
 * lists the international exams only, as /mock does. Each item carries its
 * exam's slug, so the menu can put the student's own exams first after load
 * (examPicker mineFirstItems).
 *
 * On www the exams sit in three sections by stage, each folding (owner,
 * 2026-12-05: ~60 exams in one flat list), from the registry `tier` every
 * exam must declare, the axis students already pick by on /questions and
 * /welcome. The school tier's shared label (TIER_LABELS) names Class 9 and 10, but it also holds
 * Class 4-8 exams (MH Scholarship, AISSEE Class 6), so this menu names its
 * own sections. The international menu (a handful of exams) stays flat.
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */
import { EXAM_REGISTRY, getExamBySlug, type ExamTier } from "@/lib/exam/examContext";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";
import type { SideNavGroup } from "@/lib/nav/sideNavGroups";

export type PyqsNavItem = { href: string; label: string; slug?: string; group?: SideNavGroup };

const STAGES: { tier: ExamTier; group: SideNavGroup }[] = [
  { tier: "school", group: { label: "Up to Class 10", collapsible: true } },
  { tier: "senior", group: { label: "Class 11, 12 and droppers", collapsible: true } },
  { tier: "graduate", group: { label: "After graduation", collapsible: true } },
];

export function pyqsSideNav(examSlugsWithChapters: readonly string[], currentExamSlug?: string): PyqsNavItem[] {
  const intl = getExamBySlug(currentExamSlug)?.site === "intl";
  const has = new Set(examSlugsWithChapters);
  const exams = EXAM_REGISTRY.filter((e) => has.has(e.slug) && (e.site === "intl") === intl);
  const item = (e: (typeof exams)[number]) => ({ href: pyqsExamHref(e.slug), label: e.displayName, slug: e.slug as string });
  return [
    // The intl site's home is its exam list, as on /mock.
    { href: intl ? "/" : "/questions", label: "All exams" },
    ...(intl
      ? exams.map(item)
      : STAGES.flatMap(({ tier, group }) => exams.filter((e) => e.tier === tier).map((e) => ({ ...item(e), group })))),
  ];
}
