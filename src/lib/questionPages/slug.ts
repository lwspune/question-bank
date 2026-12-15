/**
 * A question page's URL (QUESTION_PAGES_SPEC.md section 6). Pure.
 * Spec: tests/question-pages.test.ts.
 *
 *   /questions/<exam>/<subject>/<chapter>/<first words of the stem>-<id8>
 *
 * The words are for people and search engines; the first 8 characters of the
 * question's id are what finds it. So correcting a stem changes the words, the
 * old URL 308s to the new one (lib/questionPages/resolve), and no link breaks.
 */
import { latexToDisplay, latexToPlain } from "./plainMath";
export { mathSafePrefix } from "./plainMath";
import { slugifyName } from "@/lib/questions/slugs";

const SLUG_WORDS = 8;
const SLUG_MAX = 60;
const PREFIX_LEN = 8;

/** The stem's prose on one line: no tables, images or bold; maths left as written. */
function stemLine(text: string): string {
  const lines = text
    .split("\n")
    // A pipe-table row (lib: parseTableBlocks) says nothing in a title.
    .filter((l) => !/^\s*\|/.test(l))
    .join(" ");
  const noImages = lines.replace(/!\[[^\]]*\]\([^)]*\)/g, " ");
  return noImages.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*\s][^*]*)\*/g, "$1");
}

/**
 * The stem as one line of plain text: no maths markup, tables, images or bold.
 * It builds the URL, so it never changes (tests pin the slugs). Titles and
 * structured data read displayStem.
 */
export function plainStem(text: string): string {
  return latexToPlain(stemLine(text));
}

/** plainStem for people: matrices, cases and arrows written out, no LaTeX words left. */
export function displayStem(text: string): string {
  return latexToDisplay(stemLine(text));
}

export function questionSlug(text: string): string {
  const words = slugifyName(plainStem(text)).split("-").filter(Boolean).slice(0, SLUG_WORDS);
  let slug = "";
  for (const w of words) {
    const next = slug ? `${slug}-${w}` : w;
    if (next.length > SLUG_MAX) break;
    slug = next;
  }
  // One very long first word: cut it rather than return nothing.
  if (!slug && words.length) slug = words[0].slice(0, SLUG_MAX);
  return slug || "question";
}

export function idPrefix(id: string): string {
  return id.slice(0, PREFIX_LEN).toLowerCase();
}

export function questionSegment(text: string, id: string): string {
  return `${questionSlug(text)}-${idPrefix(id)}`;
}

/** The id prefix a segment ends with, or null when it carries none. */
export function parseQuestionSegment(segment: string): string | null {
  const m = /(?:^|-)([0-9a-f]{8})$/.exec(segment.toLowerCase());
  return m ? m[1] : null;
}

/** Every uuid that starts with the prefix lies in this range (a primary-key range read). */
export function idRange(prefix: string): { lo: string; hi: string } {
  return {
    lo: `${prefix}-0000-0000-0000-000000000000`,
    hi: `${prefix}-ffff-ffff-ffff-ffffffffffff`,
  };
}

export function questionPageHref(chapterHref: string, text: string, id: string): string {
  return `${chapterHref}/${questionSegment(text, id)}`;
}
