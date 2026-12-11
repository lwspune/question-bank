/**
 * The data API's question object (v1): the partner guide's "The question
 * format", field for field. The same object goes in the snapshot file, the
 * changes feed and the single-question call. Its own shape on purpose, not
 * nda-tracker's QuestionPayload: a contract with outside companies must not
 * move when an internal sync does.
 *
 * Every field is present; an empty one is null (or [] for a list).
 */
import { getExamByName } from "@/lib/exam/examContext";
import { slugifyName } from "@/lib/questions/slugs";
import { publicPyqNote } from "@/lib/questions/publicPyqNote";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import type { DataLanguage } from "./languages";

/** One language's print of a question, as stored: option text by label. */
export type DataTranslationRow = {
  text: string;
  context: string | null;
  solution: string | null;
  options: Record<string, string>;
};

/** One language's print of a question, as sent: every option label, null where untranslated. */
export type DataTranslation = {
  text: string;
  context: string | null;
  solution: string | null;
  options: { label: string; text: string | null }[];
};

export type DataQuestionRow = {
  id: string;
  created_at: string;
  exam_name: string;
  subject_name: string;
  chapter_name: string;
  subtopic_name: string | null;
  pyq_year: number | null;
  pyq_month: string | null;
  pyq_note: string | null;
  question_format: "mcq" | "msq" | "numeric" | "subjective";
  difficulty: "EASY" | "MODERATE" | "HARD";
  context: string | null;
  text: string;
  image_url: string | null;
  solution: string | null;
  solution_image_url: string | null;
  numeric_answer: number | string | null;
  numeric_answer_max: number | string | null;
  cancelled_note: string | null;
  options: { label: string; text: string; image_url: string | null; is_correct: boolean }[];
  /** From data_question_versions; null when the question was never logged (version 1). */
  version: number | null;
  updated_at: string | null;
  /** The question's translations by language (at most one today, migration 0171). */
  translations?: Partial<Record<DataLanguage, DataTranslationRow>>;
};

export type DataQuestion = {
  id: string;
  version: number;
  updated_at: string;
  exam: { slug: string; name: string };
  subject: string;
  chapter: string;
  subtopic: string | null;
  sitting: { year: number | null; month: number | null; label: string | null };
  format: "mcq" | "msq" | "numeric" | "written";
  difficulty: "easy" | "moderate" | "hard";
  context: string | null;
  text: string;
  image: string | null;
  options: { label: string; text: string; image: string | null }[];
  correct_options: string[];
  numeric_answer: { value: number; max: number | null } | null;
  solution: string | null;
  solution_image: string | null;
  notice: string | null;
  free_mark: boolean;
  /** Only the languages the partner receives; {} when none. */
  translations: Partial<Record<DataLanguage, DataTranslation>>;
};

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** 1-12 for a month name, full or short ("May", "Apr", "Sept"); null otherwise. */
export function monthNumber(name: string | null | undefined): number | null {
  if (!name) return null;
  const key = name.trim().toLowerCase();
  if (key.length < 3) return null;
  const i = MONTHS.indexOf(key.slice(0, 3));
  if (i < 0) return null;
  const full = new Date(2000, i, 1).toLocaleString("en-US", { month: "long" }).toLowerCase();
  return full.startsWith(key) ? i + 1 : null;
}

/** ISO 8601 in UTC, to the second, as the guide writes it. */
function isoSeconds(value: string): string {
  return new Date(value).toISOString().replace(/\.\d{3}Z$/, "Z");
}

const num = (v: number | string | null): number | null => (v === null || v === "" ? null : Number(v));
const link = (supabaseUrl: string, path: string | null) => (path ? publicImageUrl(supabaseUrl, path) : null);

export function buildDataQuestion(
  row: DataQuestionRow,
  supabaseUrl: string,
  langs: readonly DataLanguage[] = [],
): DataQuestion {
  const format = row.question_format === "subjective" ? "written" : row.question_format;
  const hasOptions = format === "mcq" || format === "msq";
  const options = hasOptions ? [...row.options].sort((a, b) => a.label.localeCompare(b.label)) : [];
  const value = format === "numeric" ? num(row.numeric_answer) : null;

  return {
    id: row.id,
    version: row.version ?? 1,
    updated_at: isoSeconds(row.updated_at ?? row.created_at),
    exam: { slug: getExamByName(row.exam_name)?.slug ?? slugifyName(row.exam_name), name: row.exam_name },
    subject: row.subject_name,
    chapter: row.chapter_name,
    subtopic: row.subtopic_name,
    sitting: { year: row.pyq_year, month: monthNumber(row.pyq_month), label: publicPyqNote(row.pyq_note, "pyq") },
    format,
    difficulty: row.difficulty.toLowerCase() as DataQuestion["difficulty"],
    context: row.context,
    text: row.text,
    image: link(supabaseUrl, row.image_url),
    options: options.map((o) => ({ label: o.label, text: o.text, image: link(supabaseUrl, o.image_url) })),
    correct_options: options.filter((o) => o.is_correct).map((o) => o.label),
    numeric_answer: value === null ? null : { value, max: num(row.numeric_answer_max) },
    solution: row.solution,
    solution_image: link(supabaseUrl, row.solution_image_url),
    notice: row.cancelled_note,
    free_mark: row.cancelled_note !== null,
    translations: translationsFor(row, options.map((o) => o.label), langs),
  };
}

function translationsFor(
  row: DataQuestionRow,
  labels: readonly string[],
  langs: readonly DataLanguage[],
): Partial<Record<DataLanguage, DataTranslation>> {
  const out: Partial<Record<DataLanguage, DataTranslation>> = {};
  for (const lang of langs) {
    const t = row.translations?.[lang];
    if (!t) continue;
    out[lang] = {
      text: t.text,
      context: t.context,
      solution: t.solution,
      options: labels.map((label) => ({ label, text: t.options[label] ?? null })),
    };
  }
  return out;
}
