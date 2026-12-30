/**
 * A homework plan's chapters for its Top 10 PYQs tab (2026-11-04), and plans
 * grouped by exam for the Homework tab's pages. Pure; spec tests/homework-tab.test.ts.
 *
 * A chapter is listed when the plan holds a question FILED under it as the
 * first part of a slot: that is the rule the Top 10 itself reads by
 * (lib/homework/query.ts loadChapterTop), so every listed chapter has a list.
 */
import { slugify } from "@/lib/board/query";
import { EXAM_REGISTRY, PYQVAULT_EXAMS } from "@/lib/exam/examContext";
import { buildExamMenu, type ExamMenuItem } from "@/lib/nav/examMenuBuild";
import { menuSubjectName, orderMenuSubjects, subjectLabels } from "@/lib/nav/menuSubjects";
import { examHomeworkPageHref, HOMEWORK_HUB, planHref, topChapterHref } from "./links";

export type PlanChapterRow = { id: string; name: string; orderIndex: number | null };
export type PlanChapter = { id: string; name: string; slug: string };

/** Each chapter once, in book order (no position last, by name), with a unique address slug. */
export function planChapters(rows: readonly PlanChapterRow[]): PlanChapter[] {
  const byId = new Map<string, PlanChapterRow>();
  for (const r of rows) if (r.name && !byId.has(r.id)) byId.set(r.id, r);
  const sorted = [...byId.values()].sort((a, b) => {
    const ao = a.orderIndex ?? Number.POSITIVE_INFINITY;
    const bo = b.orderIndex ?? Number.POSITIVE_INFINITY;
    return ao !== bo ? ao - bo : a.name.localeCompare(b.name);
  });
  const seen = new Set<string>();
  const out: PlanChapter[] = [];
  for (const r of sorted) {
    const slug = slugify(r.name);
    // A second chapter whose name slugs alike would never be reachable by its
    // address; leave it out rather than shadow the first.
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    out.push({ id: r.id, name: r.name, slug });
  }
  return out;
}

/** The chapters either side of one, for the links under its Top 10. */
export function chapterNeighbours<C extends { slug: string }>(
  chapters: readonly C[],
  slug: string
): { prev: C | null; next: C | null } {
  const i = chapters.findIndex((c) => c.slug === slug);
  if (i < 0) return { prev: null, next: null };
  return { prev: chapters[i - 1] ?? null, next: chapters[i + 1] ?? null };
}

/** The Chapters button's list on a chapter's Top 10 page (2026-12-30): the plan's chapters, in book order. */
export function chaptersSideNav(planSlug: string, chapters: readonly PlanChapter[]): { href: string; label: string }[] {
  return chapters.map((c) => ({ href: topChapterHref(planSlug, c.slug), label: c.name }));
}

/** Plans under their exam, exams in the order they first appear. */
export function groupPlansByExam<P extends { examName: string }>(plans: readonly P[]): { examName: string; plans: P[] }[] {
  const groups = new Map<string, P[]>();
  for (const p of plans) {
    const list = groups.get(p.examName) ?? [];
    list.push(p);
    groups.set(p.examName, list);
  }
  return [...groups].map(([examName, list]) => ({ examName, plans: list }));
}

/** The site's short name for an exam ("MH SSC 10"), from its DB name; the DB name off the registry. */
export function homeworkExamLabel(examName: string): string {
  return EXAM_REGISTRY.find((e) => e.examName === examName)?.displayName ?? examName;
}

const isIntlExamName = (examName: string) => EXAM_REGISTRY.find((e) => e.examName === examName)?.site === "intl";

/** The plans www lists: an international exam's plans live on intl alone (2026-11-17). */
export function wwwPlans<P extends { examName: string }>(plans: readonly P[]): P[] {
  return plans.filter((p) => !isIntlExamName(p.examName));
}

type NavPlan = { slug: string; title?: string; examName: string; subjectName: string };

/** Each plan's subject alone, as the menu names it; from the titles when two plans share a subject. */
function planSubjectNames(plans: readonly { title?: string; subjectName: string }[], examLabel: string): string[] {
  const names = plans.map((p) => p.subjectName);
  return (new Set(names).size === names.length ? names : subjectLabels(plans, examLabel)).map(menuSubjectName);
}

/**
 * One exam's plans for its Most Asked page (owner, 2026-12-29), in the Exams
 * menu's order: A to Z by title had put HSC 12 Physics, its most tapped
 * subject, last of nine. `label` is the short name a phone row shows.
 */
export function examPlanRows<P extends { slug: string; title?: string; subjectName: string }>(
  plans: readonly P[],
  examLabel: string
): { plan: P; label: string }[] {
  const labels = planSubjectNames(plans, examLabel);
  const bySlug = new Map(plans.map((p) => [p.slug, p]));
  return orderMenuSubjects(plans.map((p, i) => ({ key: p.slug, label: labels[i], href: planHref(p.slug) }))).map((s) => ({
    plan: bySlug.get(s.key)!,
    label: s.label,
  }));
}

/**
 * The Most Asked tab's exam menu: the shared one (lib/nav/examMenuBuild) over
 * the exams with plans. Inside an exam (owner, 2026-12-29; from 2026-11-04 it
 * listed that exam's plans alone) the exam sits on top, open on its plans, each
 * named by its subject; two plans of one subject keep what their titles say.
 */
export function homeworkSideNav(plans: readonly NavPlan[], examName: string | null = null): ExamMenuItem[] {
  const entryOf = (name: string) => EXAM_REGISTRY.find((e) => e.examName === name);
  const exam = examName === null ? undefined : entryOf(examName);
  const mine = exam ? plans.filter((p) => p.examName === exam.examName) : [];
  const labels = planSubjectNames(mine, exam?.displayName ?? "");
  return buildExamMenu({
    allHref: HOMEWORK_HUB,
    examHref: examHomeworkPageHref,
    examSlugs: plans.flatMap((p) => entryOf(p.examName)?.slug ?? []),
    ...(exam && {
      current: {
        slug: exam.slug,
        subjects: orderMenuSubjects(mine.map((p, i) => ({ key: p.slug, label: labels[i], href: planHref(p.slug) }))),
      },
    }),
  });
}

/**
 * A group's questions as homework slots (2026-11-04), for its See all page: one
 * slot per question, headed by the paper it came from, a case study's parts in
 * one slot. No group link: the page IS the group.
 */
export function groupItems(
  members: readonly { position: number; sub: number; questionId: string; sitting: string }[]
): { position: number; sub: number; questionId: string; chapter: string; note: string; group: null }[] {
  return members.map((m) => ({ position: m.position, sub: m.sub, questionId: m.questionId, chapter: "", note: m.sitting, group: null }));
}

/** The line under a group page's title: what links the questions, and how many follow. */
export function groupHeading(group: { tier: "repeat" | "type"; sittings: readonly string[] }, questions: number): string {
  const asked = `asked ${group.sittings.length} times: ${group.sittings.join(", ")}`;
  return group.tier === "repeat"
    ? `The same question, ${asked}. Every wording below, oldest first.`
    : `This type of question, ${asked}. All ${questions} questions below, oldest first.`;
}
