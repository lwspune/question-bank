/**
 * The data API's reads and the checking call, over the service-role client.
 * Partners never hold a database session: a key is checked by
 * data_api_authorize (migration 0344) and every read here is scoped by what
 * that call returned.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { getExamBySlug } from "@/lib/exam/examContext";
import { readInChunks } from "@/lib/supabase/readInChunks";
import type { DataQuestionRow, DataTranslationRow } from "./payload";
import { orderLanguages, type DataLanguage } from "./languages";
import { isDataApiErrorCode, type DataApiErrorCode } from "./errors";

export type DataEndpoint = "exams" | "snapshot" | "changes" | "question" | "reports" | "report";

export type GrantedExam = { exam_id: string; starts_on: string; ends_on: string; status: "active" | "ended" | "not_started" };

export type AuthResult =
  | { ok: true; partnerId: string; keyId: string; requestId: number; exams: GrantedExam[] }
  | { ok: false; error: DataApiErrorCode; retryAfter: number | null };

export async function authorizeCall(
  admin: SupabaseClient,
  keyHash: string,
  endpoint: DataEndpoint,
  examId: string | null,
  now: Date | null,
): Promise<AuthResult> {
  const { data, error } = await admin.rpc("data_api_authorize", {
    p_key_hash: keyHash,
    p_endpoint: endpoint,
    p_exam_id: examId,
    p_now: now ? now.toISOString() : null,
  });
  if (error) throw new Error(`data_api_authorize: ${error.message}`);
  const r = data as {
    ok: boolean;
    error?: string;
    retry_after?: number;
    partner_id?: string;
    key_id?: string;
    request_id?: number;
    exams?: GrantedExam[];
  };
  if (!r.ok) {
    if (!isDataApiErrorCode(r.error)) throw new Error(`data_api_authorize: unknown outcome ${String(r.error)}`);
    return { ok: false, error: r.error, retryAfter: r.retry_after ?? null };
  }
  return { ok: true, partnerId: r.partner_id!, keyId: r.key_id!, requestId: r.request_id!, exams: r.exams ?? [] };
}

/** How many rows a call returned, on its log row. Best effort: a lost count must not fail the call. */
export async function recordRows(admin: SupabaseClient, requestId: number, rows: number): Promise<void> {
  const { error } = await admin.from("data_api_requests").update({ rows }).eq("id", requestId);
  if (error) console.error("data api: recording rows failed", error.message);
}

/** Marks a call refused after the check passed, so it does not count against the day's limits. */
export async function recordOutcome(admin: SupabaseClient, requestId: number, outcome: string): Promise<void> {
  const { error } = await admin.from("data_api_requests").update({ outcome, rows: 0 }).eq("id", requestId);
  if (error) console.error("data api: recording outcome failed", error.message);
}

/** The exams row for a registry slug, or null for a slug we do not know. */
export async function examForSlug(admin: SupabaseClient, slug: string): Promise<{ id: string; name: string } | null> {
  const entry = getExamBySlug(slug);
  if (!entry) return null;
  const { data, error } = await admin.from("exams").select("id, name").eq("name", entry.examName).maybeSingle();
  if (error) throw new Error(`exam lookup: ${error.message}`);
  return (data as { id: string; name: string } | null) ?? null;
}

const QUESTION_COLUMNS =
  "id, created_at, exam_id, pyq_year, pyq_month, pyq_note, question_format, difficulty, context, text, image_url, " +
  "solution, solution_image_url, numeric_answer, numeric_answer_max, cancelled_note, " +
  "exams(name), subjects(name), chapters(name), subtopics(name), options(id, label, text, image_url, is_correct)";

type RawQuestion = Omit<
  DataQuestionRow,
  "exam_name" | "subject_name" | "chapter_name" | "subtopic_name" | "version" | "updated_at" | "options" | "translations"
> & {
  exam_id: string;
  options: (DataQuestionRow["options"][number] & { id: string })[] | null;
  exams: { name: string } | null;
  subjects: { name: string } | null;
  chapters: { name: string } | null;
  subtopics: { name: string } | null;
};

/**
 * The SHARED questions among these ids, as builder rows keyed by id, with
 * their exam id. A question that is not shared any more (private, blocked,
 * never-shared, deleted) is simply absent. `langs`: the translations to read
 * with them (the partner's languages); none by default.
 */
export async function loadSharedQuestions(
  admin: SupabaseClient,
  ids: readonly string[],
  langs: readonly DataLanguage[] = [],
): Promise<Map<string, { examId: string; row: DataQuestionRow }>> {
  const [shared, questions, versions] = await Promise.all([
    readInChunks<{ id: string }>(ids, (part, from, to) =>
      admin.from("data_shared_questions").select("id").in("id", part).order("id").range(from, to),
    ),
    readInChunks<RawQuestion>(ids, (part, from, to) =>
      admin.from("questions").select(QUESTION_COLUMNS).in("id", part).order("id").range(from, to).returns<RawQuestion[]>(),
    ),
    readInChunks<{ question_id: string; version: number; updated_at: string }>(ids, (part, from, to) =>
      admin
        .from("data_question_versions")
        .select("question_id, version, updated_at")
        .in("question_id", part)
        .order("question_id")
        .range(from, to),
    ),
  ]);
  const sharedIds = new Set(shared.map((r) => r.id));
  const versionOf = new Map(versions.map((v) => [v.question_id, v]));
  const translations = await loadTranslations(
    admin,
    questions.filter((q) => sharedIds.has(q.id)),
    langs,
  );
  const out = new Map<string, { examId: string; row: DataQuestionRow }>();
  for (const q of questions) {
    if (!sharedIds.has(q.id)) continue;
    const v = versionOf.get(q.id);
    out.set(q.id, {
      examId: q.exam_id,
      row: {
        ...q,
        exam_name: q.exams?.name ?? "",
        subject_name: q.subjects?.name ?? "",
        chapter_name: q.chapters?.name ?? "",
        subtopic_name: q.subtopics?.name ?? null,
        options: (q.options ?? []).map(({ label, text, image_url, is_correct }) => ({ label, text, image_url, is_correct })),
        version: v?.version ?? null,
        updated_at: v?.updated_at ?? null,
        translations: translations.get(q.id) ?? {},
      },
    });
  }
  return out;
}

/** The questions' translations in these languages, by question id then language. */
async function loadTranslations(
  admin: SupabaseClient,
  questions: readonly RawQuestion[],
  langs: readonly DataLanguage[],
): Promise<Map<string, Partial<Record<DataLanguage, DataTranslationRow>>>> {
  const out = new Map<string, Partial<Record<DataLanguage, DataTranslationRow>>>();
  if (langs.length === 0 || questions.length === 0) return out;
  const rows = await readInChunks<{ question_id: string; lang: DataLanguage; text: string; context: string | null; solution: string | null }>(
    questions.map((q) => q.id),
    (part, from, to) =>
      admin
        .from("question_translations")
        .select("question_id, lang, text, context, solution")
        .in("question_id", part)
        .in("lang", langs as DataLanguage[])
        .order("question_id")
        .order("lang")
        .range(from, to),
  );
  if (rows.length === 0) return out;
  for (const r of rows) {
    const byLang = out.get(r.question_id) ?? {};
    byLang[r.lang] = { text: r.text, context: r.context, solution: r.solution, options: {} };
    out.set(r.question_id, byLang);
  }

  // An option is translated only where its question is (migration 0171).
  const optionOf = new Map<string, { questionId: string; label: string }>();
  for (const q of questions) {
    if (!out.has(q.id)) continue;
    for (const o of q.options ?? []) optionOf.set(o.id, { questionId: q.id, label: o.label });
  }
  const options = await readInChunks<{ option_id: string; lang: DataLanguage; text: string }>(
    [...optionOf.keys()],
    (part, from, to) =>
      admin
        .from("option_translations")
        .select("option_id, lang, text")
        .in("option_id", part)
        .in("lang", langs as DataLanguage[])
        .order("option_id")
        .order("lang")
        .range(from, to),
  );
  for (const o of options) {
    const at = optionOf.get(o.option_id);
    const t = at ? out.get(at.questionId)?.[o.lang] : undefined;
    if (at && t) t.options[at.label] = o.text;
  }
  return out;
}

/** Per exam, how many shared questions carry each of these languages (0 where none). */
export async function loadTranslationCounts(
  admin: SupabaseClient,
  examIds: readonly string[],
  langs: readonly DataLanguage[],
): Promise<Map<string, Map<DataLanguage, number>>> {
  const out = new Map<string, Map<DataLanguage, number>>();
  for (const id of examIds) out.set(id, new Map(langs.map((l) => [l, 0])));
  if (examIds.length === 0 || langs.length === 0) return out;
  const { data, error } = await admin.rpc("data_translation_counts", { p_exam_ids: examIds, p_langs: langs });
  if (error) throw new Error(`data_translation_counts: ${error.message}`);
  for (const r of (data ?? []) as { exam_id: string; lang: DataLanguage; question_count: number }[]) {
    out.get(r.exam_id)?.set(r.lang, r.question_count);
  }
  return out;
}

/** The languages a partner receives, in the list's order. */
export async function loadPartnerLanguages(admin: SupabaseClient, partnerId: string): Promise<DataLanguage[]> {
  const { data, error } = await admin.from("data_partners").select("languages").eq("id", partnerId).maybeSingle<{ languages: string[] }>();
  if (error) throw new Error(`partner languages: ${error.message}`);
  return orderLanguages(data?.languages ?? []);
}

export type FeedChange = { question_id: string; action: "upsert" | "remove"; reasons: string[] };

export type FeedPage =
  | { ok: true; changes: FeedChange[]; hasMore: boolean; next: { xid: string; id: string } }
  | { ok: false; error: "cursor_expired" };

export async function readFeed(
  admin: SupabaseClient,
  examId: string,
  after: { xid: string; id: string },
  limit: number,
): Promise<FeedPage> {
  const { data, error } = await admin.rpc("data_api_changes", {
    p_exam_id: examId,
    p_after_xid: after.xid,
    p_after_id: after.id,
    p_limit: limit,
  });
  if (error) throw new Error(`data_api_changes: ${error.message}`);
  const r = data as { ok: boolean; error?: string; changes?: FeedChange[]; has_more?: boolean; next_xid?: string; next_id?: number | string };
  if (!r.ok) return { ok: false, error: "cursor_expired" };
  return { ok: true, changes: r.changes ?? [], hasMore: !!r.has_more, next: { xid: String(r.next_xid), id: String(r.next_id) } };
}

/** Exam names, subject names and shared-question counts for the exams list. */
export async function loadExamSummaries(
  admin: SupabaseClient,
  examIds: readonly string[],
): Promise<Map<string, { name: string; subjects: string[]; questionCount: number }>> {
  const out = new Map<string, { name: string; subjects: string[]; questionCount: number }>();
  if (examIds.length === 0) return out;
  const [exams, subjects] = await Promise.all([
    admin.from("exams").select("id, name").in("id", examIds as string[]),
    admin.from("subjects").select("id, exam_id, name").in("exam_id", examIds as string[]).order("name"),
  ]);
  if (exams.error) throw new Error(`exams: ${exams.error.message}`);
  if (subjects.error) throw new Error(`subjects: ${subjects.error.message}`);
  for (const e of exams.data as { id: string; name: string }[]) {
    // Counted per subject, so a subject with nothing shared (a practice-only
    // book) is not listed. A partner has a handful of exams, each ~15 subjects.
    const names: string[] = [];
    let total = 0;
    for (const s of (subjects.data as { id: string; exam_id: string; name: string }[]).filter((s) => s.exam_id === e.id)) {
      const { count, error } = await admin
        .from("data_shared_questions")
        .select("id", { count: "exact", head: true })
        .eq("exam_id", e.id)
        .eq("subject_id", s.id);
      if (error) throw new Error(`question count: ${error.message}`);
      if ((count ?? 0) > 0) {
        names.push(s.name);
        total += count ?? 0;
      }
    }
    out.set(e.id, { name: e.name, subjects: names, questionCount: total });
  }
  return out;
}
