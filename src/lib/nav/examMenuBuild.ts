/**
 * THE exam menu behind the five main tabs (PYQs, Most Asked, Notes, Mocks,
 * Board), one builder for all (owner, 2026-12-29: each tab had its own, and
 * four different menus had grown). A tab passes the exams it covers and where
 * each opens; order, stages, headings and folds come from here, so they match.
 *
 * "All exams", then the exams in three folding sections by stage (registry
 * `tier`, labelled as the /questions picker labels them). Inside a stage, small
 * headings by what the exam is for (registry `goal`), in a fixed order: labels,
 * not folds. Under a heading, most-chosen first (byDemand), a family's exams
 * together, folded into one row (owner, 2026-12-05 and 12-06). JEE Advanced
 * sits right under JEE Mains (FOLLOWS). Class 11-12 puts School boards first,
 * and University, Law and Management share a heading there (owner, 2026-12-14).
 *
 * The page's own exam is marked `current` and carries its subjects in this tab;
 * lib/pyqs/examMenu then puts it and the reader's exams on top. An
 * international exam's page lists the international exams only, flat.
 *
 * Pure. Spec: tests/shared-exam-menu.test.ts, tests/pyqs-personal.test.ts.
 */
import { EXAM_REGISTRY, EXAM_TIERS, getExamBySlug, TIER_LABELS, type ExamEntry, type ExamGoal, type ExamTier } from "@/lib/exam/examContext";
import { groupExamFamilies } from "@/lib/exam/examFamily";
import { GOAL_LABEL, goalOfNode } from "@/lib/exam/examGoals";
import { EXAM_DEMAND_ORDER } from "@/lib/exam/demandOrder";
import type { ExamFamilyNode } from "@/lib/exam/examFamily";
import type { SideNavFamily, SideNavGroup, SideNavHeading } from "@/lib/nav/sideNavGroups";
import type { MenuSubject } from "@/lib/nav/menuSubjects";

export type ExamMenuItem = {
  href: string;
  label: string;
  slug?: string;
  /** One link for a whole family (Mocks' MPSC): its exams, and their pages, which light it up. */
  members?: string[];
  alsoActive?: string[];
  group?: SideNavGroup;
  family?: SideNavFamily;
  heading?: SideNavHeading;
  /** The page's own exam. */
  current?: boolean;
  /** The current exam's subjects in this tab. */
  subjects?: MenuSubject[];
  /** Start with the subjects folded (a notes chapter, whose own list matters more). */
  subjectsClosed?: boolean;
  /** Never shown as the page you are on (the way back up from a notes chapter). */
  quiet?: boolean;
};

/**
 * Each stage's headings, in order: what most students of that stage sit comes
 * first. Every goal is listed for every stage (a test holds it), so an exam
 * with a new goal cannot fall out of the menu.
 */
export const STAGE_GOAL_ORDER: Record<ExamTier, readonly ExamGoal[]> = {
  school: ["boards", "defence", "scholarship", "science", "medical", "research", "university", "management", "law", "government", "teaching", "engineering"],
  senior: ["boards", "science", "medical", "research", "defence", "university", "law", "management", "scholarship", "government", "teaching", "engineering"],
  graduate: ["government", "defence", "teaching", "engineering", "law", "management", "university", "science", "medical", "research", "boards", "scholarship"],
};

/** Goals that share one heading in a stage, placed where the first of them comes in STAGE_GOAL_ORDER. */
const SHARED_HEADING: Partial<Record<ExamTier, { goals: readonly ExamGoal[]; key: string; label: string }>> = {
  senior: { goals: ["university", "law", "management"], key: "senior-university-law-management", label: "University, law & management" },
};

/**
 * A stage's headings in order, each with the goals it holds. A shared heading
 * takes the place of its first goal, so its exams are listed together, most
 * chosen first, not goal by goal.
 */
function stageHeadings(tier: ExamTier): { heading: SideNavHeading; goals: readonly ExamGoal[] }[] {
  const shared = SHARED_HEADING[tier];
  const out: { heading: SideNavHeading; goals: readonly ExamGoal[] }[] = [];
  for (const goal of STAGE_GOAL_ORDER[tier]) {
    if (shared?.goals.includes(goal)) {
      if (!out.some((h) => h.heading.key === shared.key)) out.push({ heading: { key: shared.key, label: shared.label, goal: shared.goals[0] }, goals: shared.goals });
      continue;
    }
    out.push({ heading: { key: `${tier}-${goal}`, label: headingLabel(tier, goal), goal }, goals: [goal] });
  }
  return out;
}

/** The menu's shorter names where GOAL_LABEL is long for a narrow drawer. */
function headingLabel(tier: ExamTier, goal: ExamGoal): string {
  if (goal === "engineering") return "Engineering";
  if (goal === "university") return "University";
  if (goal === "defence" && tier === "school") return "Defence schools";
  return GOAL_LABEL[goal];
}

/** An exam that always sits right after another, whatever its own demand. */
const FOLLOWS: Record<string, string> = { "jee-advanced": "jee-mains" };

function withFollowers(nodes: ExamFamilyNode<ExamEntry>[]): ExamFamilyNode<ExamEntry>[] {
  const slugOf = (n: ExamFamilyNode<ExamEntry>) => (n.kind === "flat" ? (n.item.slug as string) : null);
  const out = nodes.filter((n) => !FOLLOWS[slugOf(n) ?? ""] || !nodes.some((m) => slugOf(m) === FOLLOWS[slugOf(n)!]));
  for (const n of nodes) {
    const lead = FOLLOWS[slugOf(n) ?? ""];
    if (!lead) continue;
    const at = out.findIndex((m) => slugOf(m) === lead);
    if (at >= 0) out.splice(at + 1, 0, n);
  }
  return out;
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

export function buildExamMenu(input: {
  /** Where "All exams" goes on www; an international menu's goes to the intl home. */
  allHref: string;
  examHref: (slug: string) => string;
  /** The exams this tab has something for. The current exam is listed either way. */
  examSlugs: readonly string[];
  current?: { slug: string; subjects?: MenuSubject[] };
  /** One link in place of an exam's family, where the tab has a page for it. */
  familyLink?: (slug: string) => { href: string; label: string; slug: string; members: string[]; alsoActive: string[] } | null;
}): ExamMenuItem[] {
  const { allHref, examHref, examSlugs, current, familyLink } = input;
  const intl = getExamBySlug(current?.slug)?.site === "intl";
  const has = new Set(examSlugs);
  if (current) has.add(current.slug);
  const exams = EXAM_REGISTRY.filter((e) => has.has(e.slug) && (e.site === "intl") === intl);

  const item = (e: ExamEntry): ExamMenuItem => {
    const link = familyLink?.(e.slug);
    const base = link ?? { href: examHref(e.slug), label: e.displayName, slug: e.slug as string };
    const isCurrent = current && (current.slug === base.slug || (link?.members.includes(current.slug) ?? false));
    if (!isCurrent) return base;
    return { ...base, current: true, ...(current.subjects?.length ? { subjects: current.subjects } : {}) };
  };

  const all: ExamMenuItem = { href: intl ? "/" : allHref, label: "All exams" };
  if (intl) return [all, ...exams.map(item)];

  const resolve = (e: ExamEntry) => e;
  const staged = STAGES.flatMap(({ tier, group }) => {
    const nodes = withFollowers(byDemand(groupExamFamilies(exams.filter((e) => e.tier === tier), resolve)));
    return stageHeadings(tier).flatMap(({ heading, goals }) =>
      nodes
        .filter((node) => goals.includes(goalOfNode(node, resolve) as ExamGoal))
        .flatMap((node): ExamMenuItem[] =>
          node.kind === "flat"
            ? [{ ...item(node.item), group, heading }]
            : node.members.map((m) => ({
                ...item(m.item),
                group,
                heading,
                ...(familyLink?.(m.item.slug) ? {} : { family: { key: node.key, label: node.label } }),
              }))
        )
    );
  });
  // A family with one link would otherwise be listed once per exam.
  const seen = new Set<string>();
  return [all, ...staged.filter((i) => !seen.has(i.href) && seen.add(i.href))];
}
