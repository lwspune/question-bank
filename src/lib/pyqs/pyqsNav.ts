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
 * Inside a stage (owner, 2026-12-06): small headings by what the exam is for,
 * its registry `goal` (School boards, Engineering & medical, Government jobs),
 * in a fixed order per stage, so boards and entrance exams are no longer one
 * mixed list. A heading is a label, not a fold. Under a heading, the exams go
 * most-chosen first (the /browse order, byDemand below), and a family (MPSC,
 * SSC, CBSE) stays one run, which the menu folds into one row.
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */
import { EXAM_REGISTRY, EXAM_TIERS, getExamBySlug, TIER_LABELS, type ExamEntry, type ExamGoal, type ExamTier } from "@/lib/exam/examContext";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";
import { groupExamFamilies } from "@/lib/exam/examFamily";
import { GOAL_LABEL, goalOfNode } from "@/lib/exam/examGoals";
import { EXAM_DEMAND_ORDER } from "@/lib/exam/demandOrder";
import type { ExamFamilyNode } from "@/lib/exam/examFamily";
import type { SideNavFamily, SideNavGroup, SideNavHeading } from "@/lib/nav/sideNavGroups";

export type PyqsNavItem = {
  href: string;
  label: string;
  slug?: string;
  group?: SideNavGroup;
  family?: SideNavFamily;
  heading?: SideNavHeading;
};

/**
 * Each stage's headings, in order: what most students of that stage sit comes
 * first. Every goal is listed for every stage (a test holds it), so an exam
 * with a new goal cannot fall out of the menu.
 */
export const STAGE_GOAL_ORDER: Record<ExamTier, readonly ExamGoal[]> = {
  school: ["boards", "defence", "scholarship", "science", "management", "law", "government", "teaching", "engineering"],
  senior: ["science", "defence", "boards", "management", "law", "scholarship", "government", "teaching", "engineering"],
  graduate: ["government", "defence", "teaching", "engineering", "law", "management", "science", "boards", "scholarship"],
};

/** The menu's shorter names where GOAL_LABEL is long for a narrow drawer. */
function headingLabel(tier: ExamTier, goal: ExamGoal): string {
  if (goal === "science") return "Engineering & medical";
  if (goal === "engineering") return "Engineering";
  if (goal === "defence" && tier === "school") return "Defence schools";
  return GOAL_LABEL[goal];
}

/**
 * Most-chosen first, as sortByDemand, with one difference: an exam left alone
 * in its stage (ISC Class 12 without ICSE, UP Board Class 12 without Class 10)
 * ranks as its board or family, whose name is what EXAM_DEMAND_ORDER lists.
 */
function byDemand(nodes: ExamFamilyNode<ExamEntry>[]): ExamFamilyNode<ExamEntry>[] {
  const rank = (n: ExamFamilyNode<ExamEntry>) => {
    const keys = n.kind === "family" ? [n.key] : [n.item.slug as string, n.item.family, n.item.board];
    const at = keys.map((k) => (k ? EXAM_DEMAND_ORDER.indexOf(k) : -1)).find((i) => i >= 0);
    return at ?? EXAM_DEMAND_ORDER.length;
  };
  return nodes
    .map((node, index) => ({ node, index }))
    .sort((a, b) => rank(a.node) - rank(b.node) || a.index - b.index)
    .map((x) => x.node);
}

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
      : STAGES.flatMap(({ tier, group }) => {
          const resolve = (e: ExamEntry) => e;
          const nodes = byDemand(groupExamFamilies(exams.filter((e) => e.tier === tier), resolve));
          return STAGE_GOAL_ORDER[tier].flatMap((goal) => {
            const heading = { key: `${tier}-${goal}`, label: headingLabel(tier, goal) };
            return nodes
              .filter((node) => goalOfNode(node, resolve) === goal)
              .flatMap((node) =>
                node.kind === "flat"
                  ? [{ ...item(node.item), group, heading }]
                  : node.members.map((m) => ({ ...item(m.item), group, heading, family: { key: node.key, label: node.label } }))
              );
          });
        })),
  ];
}
