/**
 * The header's exam row on the pages that draw ONE exam at a time, Map and
 * Progress (owner, 2027-01-02). Pure. Spec: tests/me-exam-picks.test.ts.
 *
 * Those pages had the Focus chips and, under "All", a second exam row of their
 * own: the same exams twice. Now the header's row is the only one. It has no
 * "All", and the exam on screen is the lit chip.
 *
 * WHAT A TAP DOES. With the focus on All, a chip is a link that changes this
 * page alone: saving it would quietly narrow Home and Review to one exam. With
 * one exam in focus, another exam's chip saves the focus, as on Home.
 */
type Option = { slug: string; examName: string; label: string };

export type ExamPick = {
  exam: string;
  label: string;
  /** The exam on screen. */
  on: boolean;
  /** The focus to save on tap, or null when the chip is a plain link. */
  saves: string | null;
  href: string | null;
};

export function examPicks(input: {
  /** The student's exams, in the order they chose them. */
  options: readonly Option[];
  /** The saved focus (slug), null for All. */
  focus: string | null;
  /** The exam the page is showing, by its database name. */
  shownExam: string | null;
  /** Exams outside the list the page also has something for. */
  extraExams: readonly string[];
  path: string;
  /** A name to show for an exam outside the list. */
  labelFor?: (examName: string) => string;
}): ExamPick[] {
  const { options, focus, shownExam, extraExams, path, labelFor = (e) => e } = input;
  const link = (exam: string) => `${path}?exam=${encodeURIComponent(exam)}`;
  const listed = new Set(options.map((o) => o.examName));
  const extras = [...new Set([...(shownExam ? [shownExam] : []), ...extraExams])].filter((e) => !listed.has(e));

  return [
    ...options.map((o): ExamPick => {
      const base = { exam: o.examName, label: o.label, on: o.examName === shownExam };
      if (focus === null) return { ...base, saves: null, href: link(o.examName) };
      // Already the saved focus (a link opened another exam): just go back to it.
      if (o.slug === focus) return { ...base, saves: null, href: path };
      return { ...base, saves: o.slug, href: null };
    }),
    ...extras.map((e): ExamPick => ({ exam: e, label: labelFor(e), on: e === shownExam, saves: null, href: link(e) })),
  ];
}
