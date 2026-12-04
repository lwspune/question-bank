/**
 * Where students find answer-sheet checking (2026-12-04). Pure.
 *
 * Three places: a card on Home (/me), a card at the end of a /board chapter,
 * and a card in a board exam's circle. Only 3 sheets arrived in the first 8
 * weeks, when the box lived on a paper page alone.
 *
 * None of them names a price or "free" (owner, 2026-12-04, the same rule as
 * the pass: feedback "no pass in general copy"). The price shows only in the
 * upload box, where the student meets it.
 */
import { getExamBySlug, hasQuestionPapers } from "@/lib/exam/examContext";
import { slugify } from "@/lib/slug";

export const ANSWER_CHECK_PROMO_COPY = {
  homeTitle: "Write a full past paper, get it checked",
  homeBody: "Write a past paper on paper, timed, then upload photos of your answers. You get marks for every question, with what earned them and what was missing, within 48 hours.",
  homeLink: "Pick a paper",
  boardTitle: "Finished this chapter? Try it in a real paper.",
  boardBody: "Write a past board paper on paper and upload your answers. You get marks for every question within 48 hours.",
  boardLink: "Open the past papers",
  circleTitle: "Write a past paper and get your answers checked",
  circleLink: "Pick a paper",
} as const;

/** The exam whose past papers Home suggests: the first of theirs that has any. */
export function answerCheckHomeExam(
  examSlugs: readonly string[],
  sentASheet: boolean
): { slug: string; name: string; href: string } | null {
  if (sentASheet) return null;
  for (const slug of examSlugs) {
    const exam = getExamBySlug(slug);
    if (exam && hasQuestionPapers(exam)) {
      return { slug: exam.slug, name: exam.displayName, href: `/question-papers/${exam.slug}` };
    }
  }
  return null;
}

/** The subject's past papers page, when at least one of its papers is published. */
export function subjectPapersHref(
  papers: readonly { examName: string; subjectName: string }[],
  examSlug: string,
  examName: string,
  subjectName: string
): string | null {
  return papers.some((p) => p.examName === examName && p.subjectName === subjectName)
    ? `/question-papers/${examSlug}/${slugify(subjectName)}`
    : null;
}

/** The circle card's link, for a circle whose exam has past papers; else no card. */
export function circleCheckHref(examSlug: string): string | null {
  const exam = getExamBySlug(examSlug);
  return exam && hasQuestionPapers(exam) ? `/question-papers/${exam.slug}` : null;
}

/** localStorage: the IST day the student closed the circle card. */
export const CIRCLE_CHECK_HIDE_KEY = "qb_circle_check_hidden";

/** Closed today? It comes back the next IST day. */
export function circleCheckHidden(hiddenOn: string | null, todayIst: string): boolean {
  return hiddenOn === todayIst;
}
