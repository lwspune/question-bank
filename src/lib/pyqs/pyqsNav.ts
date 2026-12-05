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
 * exam must declare, the axis students already pick by on /questions. The
 * sections carry the /questions picker's own labels (TIER_LABELS), so the two
 * name a stage the same way. The international menu (a handful of exams)
 * stays flat.
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */
import { EXAM_REGISTRY, EXAM_TIERS, getExamBySlug, TIER_LABELS } from "@/lib/exam/examContext";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";
import { groupExamFamilies } from "@/lib/exam/examFamily";
import type { SideNavFamily, SideNavGroup } from "@/lib/nav/sideNavGroups";

export type PyqsNavItem = { href: string; label: string; slug?: string; group?: SideNavGroup; family?: SideNavFamily };

const STAGES = EXAM_TIERS.map((tier) => ({ tier, group: { label: TIER_LABELS[tier], collapsible: true } as SideNavGroup }));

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
      : STAGES.flatMap(({ tier, group }) =>
          groupExamFamilies(exams.filter((e) => e.tier === tier), (e) => e).flatMap((node) =>
            node.kind === "flat"
              ? [{ ...item(node.item), group }]
              : node.members.map((m) => ({ ...item(m.item), group, family: { key: node.key, label: node.label } }))
          )
        )),
  ];
}
