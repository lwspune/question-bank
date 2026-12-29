/**
 * The PYQs tab's exam menu: the shared one (lib/nav/examMenuBuild) over every
 * exam with chapter pages. The exam page holds its subjects as tabs, so a
 * subject opens that page on it (`#subject=`, lib/nav/subjectPick).
 *
 * Pure. Spec: tests/pyqs-personal.test.ts, tests/shared-exam-menu.test.ts.
 */
import { buildExamMenu, type ExamMenuItem } from "@/lib/nav/examMenuBuild";
import { orderMenuSubjects } from "@/lib/nav/menuSubjects";
import { subjectHash } from "@/lib/nav/subjectPick";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";

export { STAGE_GOAL_ORDER } from "@/lib/nav/examMenuBuild";

export function pyqsSideNav(
  examSlugsWithChapters: readonly string[],
  currentExamSlug?: string,
  subjects: readonly { slug: string; name: string }[] = [],
  /** A chapter page's own subject. */
  currentSubject?: string
): ExamMenuItem[] {
  return buildExamMenu({
    allHref: "/questions",
    examHref: pyqsExamHref,
    examSlugs: examSlugsWithChapters,
    ...(currentExamSlug && {
      current: {
        slug: currentExamSlug,
        subjects: orderMenuSubjects(
          subjects.map((s) => ({
            key: s.slug,
            label: s.name,
            href: `${pyqsExamHref(currentExamSlug)}${subjectHash(s.slug)}`,
            ...(s.slug === currentSubject ? { current: true } : {}),
          }))
        ),
      },
    }),
  });
}
