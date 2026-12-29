/**
 * The Most Asked hub's exam groups (UI audit wave 1, 2026-12-23). On a phone
 * the hub listed 176 subject cards one under another; it now shows one row per
 * exam, the viewer's own exams first and open. Spec: tests/homework-hub-groups.test.ts.
 */
import { EXAM_REGISTRY } from "@/lib/exam/examContext";
import { groupPlansByExam, homeworkExamLabel } from "./chapters";
import { subjectLabels } from "@/lib/nav/menuSubjects";

type HubPlan = { slug: string; examName: string; title: string; subjectName: string };

export type HubGroup<P extends HubPlan> = {
  examName: string;
  /** The exam's short name ("MH SSC 10"). */
  label: string;
  /** Registry slug, for "your exams first"; undefined off the registry. */
  slug?: string;
  /** Each plan with its subject named as the side menu names it ("Biology"). */
  rows: { plan: P; label: string }[];
};

export function hubExamGroups<P extends HubPlan>(plans: readonly P[]): HubGroup<P>[] {
  return groupPlansByExam(plans).map((g) => {
    const label = homeworkExamLabel(g.examName);
    const labels = subjectLabels(g.plans, label);
    return {
      examName: g.examName,
      label,
      slug: EXAM_REGISTRY.find((e) => e.examName === g.examName)?.slug,
      rows: g.plans.map((plan, i) => ({ plan, label: labels[i] })),
    };
  });
}

/** The viewer's exams first and open; everything else closed, in its order. */
export function orderHubGroups<G extends { slug?: string }>(groups: readonly G[], mySlugs: readonly string[]): (G & { open: boolean })[] {
  const isMine = (g: G) => g.slug !== undefined && mySlugs.includes(g.slug);
  return [
    ...groups.filter(isMine).map((g) => ({ ...g, open: true })),
    ...groups.filter((g) => !isMine(g)).map((g) => ({ ...g, open: false })),
  ];
}
