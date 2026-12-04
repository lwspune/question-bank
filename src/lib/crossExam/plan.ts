/**
 * An exam-twin plan (scripts/cross-exam/pairs/<plan>.json): the runs for one
 * exam subject against one board family. A board entry is "<class key>|<chapter>";
 * the class key names the board exam (boardExams) and, where the board files the
 * chapter under another subject than the exam does, that subject (boardSubjects:
 * Class 10 physics is in "Science and Technology I").
 */
import type { ChapterRef } from "@/lib/crossExam/settled";

export type PlanRun = { slug: string; targets: string[]; board: string[] };

export type Plan = {
  exam: string;
  subject: string;
  boardExams: Record<string, string>;
  boardSubjects?: Record<string, string>;
  runs: PlanRun[];
};

/** The run's chapter names as full references. */
export function planRefs(plan: Plan, run: PlanRun): { targets: ChapterRef[]; board: ChapterRef[] } {
  return {
    targets: run.targets.map((chapter) => ({ exam: plan.exam, subject: plan.subject, chapter })),
    board: run.board.map((b) => {
      const [cls, chapter] = b.split("|");
      const exam = plan.boardExams[cls];
      if (!exam) throw new Error(`board "${b}": no boardExams entry for "${cls}"`);
      return { exam, subject: plan.boardSubjects?.[cls] ?? plan.subject, chapter };
    }),
  };
}
