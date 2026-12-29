/**
 * The Board tab's exam menu (2026-12-29): the shared one (lib/nav/examMenuBuild)
 * over the textbook boards and the state boards. A subject opens the class page
 * on it (`#subject=`); a chapter page marks its own.
 *
 * Pure. Spec: tests/shared-exam-menu.test.ts.
 */
import { BOARD_EXAMS, STATE_BOARD_EXAMS } from "@/lib/exam/examContext";
import { buildExamMenu, type ExamMenuItem } from "@/lib/nav/examMenuBuild";
import { orderMenuSubjects } from "@/lib/nav/menuSubjects";
import { subjectHash } from "@/lib/nav/subjectPick";

export function boardSideNav(
  currentExamSlug?: string,
  subjects: readonly { subjectRoute: string; subjectName: string }[] = [],
  currentSubject?: string
): ExamMenuItem[] {
  const href = (slug: string) => `/board/${slug}`;
  return buildExamMenu({
    allHref: "/board",
    examHref: href,
    examSlugs: [...BOARD_EXAMS, ...STATE_BOARD_EXAMS].map((e) => e.slug),
    ...(currentExamSlug && {
      current: {
        slug: currentExamSlug,
        subjects: orderMenuSubjects(
          subjects.map((s) => ({
            key: s.subjectRoute,
            label: s.subjectName,
            href: `${href(currentExamSlug)}${subjectHash(s.subjectRoute)}`,
            ...(s.subjectRoute === currentSubject ? { current: true } : {}),
          }))
        ),
      },
    }),
  });
}
