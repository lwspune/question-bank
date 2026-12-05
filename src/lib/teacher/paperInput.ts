/**
 * What the teacher site's paper routes accept (TEACHER_SITE_SPEC.md Phase 2).
 * Checked before any database call; migration 0321's CHECKs hold the same
 * limits again. A question picked twice keeps its first place.
 */
import { z } from "zod";
import { MAX_PAPER_QUESTIONS, MAX_TITLE_CHARS } from "./papers";

const Title = z.string().trim().min(1).max(MAX_TITLE_CHARS);
const Ids = z
  .array(z.string().uuid())
  .max(MAX_PAPER_QUESTIONS * 2)
  .transform((ids) => Array.from(new Set(ids)))
  .refine((ids) => ids.length <= MAX_PAPER_QUESTIONS, { message: `At most ${MAX_PAPER_QUESTIONS} questions.` });

const NewPaper = z.object({ title: Title, questionIds: Ids.default([]) });
const PaperEdit = z
  .object({ title: Title.optional(), questionIds: Ids.optional() })
  .refine((v) => v.title !== undefined || v.questionIds !== undefined, { message: "Nothing to change." });

type Parsed<T> = { ok: true; value: T } | { ok: false; message: string };

function parse<T>(schema: z.ZodType<T>, input: unknown): Parsed<T> {
  const r = schema.safeParse(input);
  return r.success ? { ok: true, value: r.data } : { ok: false, message: r.error.issues[0]?.message ?? "Invalid request." };
}

export function parseNewPaper(input: unknown): Parsed<{ title: string; questionIds: string[] }> {
  return parse(NewPaper, input);
}

export function parsePaperEdit(input: unknown): Parsed<{ title?: string; questionIds?: string[] }> {
  const r = parse(PaperEdit, input);
  if (!r.ok) return r;
  const value: { title?: string; questionIds?: string[] } = {};
  if (r.value.title !== undefined) value.title = r.value.title;
  if (r.value.questionIds !== undefined) value.questionIds = r.value.questionIds;
  return { ok: true, value };
}
