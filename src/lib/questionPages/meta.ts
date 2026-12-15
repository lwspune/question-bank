/**
 * A question page's head tags. Pure. Spec: tests/question-pages.test.ts.
 *
 * The title IS the stem, then the sitting, the shape ChatGPT and search
 * engines match a pasted question against (QUESTION_PAGES_SPEC.md section 4).
 */
import type { ExamRobots } from "@/lib/seo/examRobots";
import { displayStem } from "./slug";

const TITLE_STEM_MAX = 70;
const DESCRIPTION_STEM_MAX = 120;

/** Cut at a word, with an ellipsis, so a title never ends mid-word. */
function cut(text: string, max: number): string {
  if (text.length <= max) return text;
  const head = text.slice(0, max);
  const at = head.lastIndexOf(" ");
  return `${(at > max / 2 ? head.slice(0, at) : head).replace(/[\s,;:.]+$/, "")}…`;
}

export function questionPageTitle(input: { stem: string; examDisplay: string; year: number | null; sitting: string | null }): string {
  // "6 April 2023" beside the year 2023 reads "2023 (6 April)": the year is said once.
  const sitting = input.year ? input.sitting?.replace(new RegExp(`\\s*\\b${input.year}\\b\\s*`), " ").trim() : input.sitting?.trim();
  const when = [input.year, sitting ? `(${sitting})` : null].filter(Boolean).join(" ");
  return `${cut(displayStem(input.stem), TITLE_STEM_MAX)} | ${input.examDisplay}${when ? ` ${when}` : ""} PYQ`;
}

export function questionPageDescription(input: { stem: string; format: string | undefined }): string {
  const tail = input.format === "subjective" ? "Model answer." : "Answer and full worked solution.";
  return `${cut(displayStem(input.stem), DESCRIPTION_STEM_MAX)} ${tail}`;
}

export type QuestionPageRobots = {
  index: boolean;
  follow: boolean;
  noimageindex?: boolean;
  googleBot?: { index: boolean; follow: boolean; noimageindex?: boolean };
};

/** Every engine may index; Google only once `googleIndexes` (GOOGLE_INDEXES_QUESTION_PAGES). */
export function questionPageRobots(exam: ExamRobots | undefined | null, googleIndexes: boolean): QuestionPageRobots {
  const base: QuestionPageRobots = exam ? { ...exam } : { index: true, follow: true };
  if (googleIndexes) return base;
  return { ...base, googleBot: { ...base, index: false } as QuestionPageRobots["googleBot"] };
}
