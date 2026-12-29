import type { SupabaseClient } from "@supabase/supabase-js";
import { AUDIENCE } from "@/lib/relevance/config";
import type { Filters, Difficulty, QuestionFormat } from "./filters";
import { publicPyqNote, type PublicQuestionKind } from "./publicPyqNote";
import { translationsFromRows, type AltLang, type Translation } from "@/lib/i18n/bilingual";
import { usableVisual } from "@/lib/visuals/visual";
import type { RepeatLine } from "./repeatLine";
import { loadRepeatLinesSafe } from "./repeatQuery";
import { loadPassagePlacesSafe } from "@/lib/questions/passageQuery";
import type { PassagePlace } from "@/lib/questions/passageLabel";

export type OptionRow = {
  label: "A" | "B" | "C" | "D" | "E" | "F";
  text: string;
  isCorrect: boolean;
  imageUrl: string | null;
};

export type QuestionRow = {
  id: string;
  text: string;
  context: string | null;
  difficulty: Difficulty;
  solution: string | null;
  imageUrl: string | null;
  /** Optional per-question SOLUTION diagram (migration 0042). Shown in the "model answer" reveal
   *  on /browse + the answer-key solution block only — never the question paper (would leak the answer). */
  solutionImageUrl?: string | null;
  /** Animated solution (migration 0184), already through usableVisual(): null unless it parses and its
   *  self-check agrees with its answer. Shown beside the solution, never instead of it. */
  solutionVisual?: unknown | null;
  /** A nudge shown before an answer: the card's Hint button (migration 0370). Null = no hint, no button.
   *  Checked by lib/questions/hintCheck before it is written, so it never names the answer. */
  hint?: string | null;
  setId: string | null;
  /** MCQ (4 options, one correct) or subjective (no options, model answer in `solution`). Migration 0041.
   *  Optional on the view-model — absent means MCQ (real DB rows always carry it; hand-built fixtures default to MCQ). */
  questionFormat?: QuestionFormat;
  /** The exact answer for a `numeric` (NAT) question; null for mcq/subjective. Migration 0061. */
  numericAnswer?: number | null;
  /** Top of an accepted range for a numeric answer; null = numericAnswer is exact. Migration 0214. */
  numericAnswerMax?: number | null;
  /** Original Q-number from the source PYQ paper's Excel "Q" column (nullable for the 150 pre-migration MHT-CET seed rows). */
  questionNumber: string | null;
  /** PYQ metadata — surfaced as the `[Q# · disambiguator · year]` provenance chip on the question card. */
  pyqYear: number | null;
  pyqMonth: string | null;
  /**
   * REDACTED BY DEFAULT. `queryQuestionsByIds` passes the raw column through
   * `publicPyqNote` unless the caller asks for `includeRawProvenance`, so for
   * a non-superadmin viewer this is either a short sitting identifier
   * ("10th May Shift 1") or null — never the source blurb naming a publisher,
   * the founding tenant, or how we derived the answer. Redacting in the read
   * layer rather than at render keeps the blurb out of the client payload of
   * the 317 ISR-cached `/questions` pages too.
   */
  pyqNote: string | null;
  /** `pyq` | `practice` (migration 0036). Drives the `pyqNote` redaction above. */
  questionKind?: PublicQuestionKind;
  exam: { id: string; name: string };
  subject: { id: string; name: string };
  chapter: { id: string; name: string };
  subtopic: { id: string; name: string } | null;
  options: OptionRow[];
  /**
   * The question as printed in another language (migration 0118) — today only
   * Marathi, on MPSC papers. Absent for an English-only question. Same key and
   * id as the English row: this is a presentation, never a second question.
   */
  translations?: Partial<Record<AltLang, Translation>>;
  /**
   * Officially CANCELLED by the exam body (migration 0119): the notice to show.
   * Such a question has NO correct option — surfaces must say so rather than
   * mark any pick right or wrong. Absent/null for every normal question.
   */
  cancelledNote?: string | null;
  /**
   * "Asked in 3 papers: ..." under the answered question (2026-11-12,
   * lib/questions/repeatLine.ts). Only when the caller asked for it
   * (`withRepeatLines`); absent or null = no line.
   */
  repeat?: RepeatLine | null;
  /**
   * This question's place among its passage's questions in the chapter
   * (migration 0392). Only when the caller asked (`withPassages`); null = no passage.
   */
  passage?: PassagePlace | null;
};

/**
 * Slim shape for the cart panel: enough to render a breadcrumb + a text snippet
 * and to sort by Subject → Chapter → source_row. Skips options/solution/images
 * so the cart-preview payload stays small even for a 200-question cart.
 */
export type QuestionPreview = {
  id: string;
  text: string;
  questionNumber: string | null;
  sourceRow: number | null;
  exam: { id: string; name: string };
  subject: { id: string; name: string };
  chapter: { id: string; name: string };
  subtopic: { id: string; name: string } | null;
};

export type QueryResult = {
  totalCount: number;
  rows: QuestionRow[];
  /** Whether a page boundary cuts the first or last passage. Only with `withPassages` and a chapter picked. */
  cut?: { previousPage: boolean; nextPage: boolean };
};

export const DEFAULT_PAGE_SIZE = 25;

/**
 * Postgres cancels a statement that exceeds `statement_timeout` with SQLSTATE
 * 57014. Matched on the code where PostgREST supplies one, with a message
 * fallback because it does not always pass the code through.
 */
function isStatementTimeout(error: { code?: string | null; message?: string | null }): boolean {
  if (error.code === "57014") return true;
  return /canceling statement due to statement timeout/i.test(error.message ?? "");
}

export async function queryQuestions(
  client: SupabaseClient,
  orgId: string | null,
  filters: Filters,
  pageSize: number = DEFAULT_PAGE_SIZE,
  /**
   * Hand the caller the UNREDACTED `pyq_note`. Superadmin-only, and only on
   * routes that resolve identity during server render — see
   * `queryQuestionsByIds`.
   */
  opts?: {
    includeRawProvenance?: boolean;
    /**
     * Called with the page's ids, in page order, the moment phase A knows
     * them and BEFORE phase B's row fetch is awaited, so a caller can start a
     * lookup that needs only the ids (e.g. /browse's tag chips) in parallel
     * with the rows instead of after them. Never called for an empty page.
     * Kick work off and return; this function does not await it.
     */
    onPageIds?: (ids: string[]) => void;
    /** Attach each row's repeat line (lib/questions/repeatQuery.ts). Card screens only. */
    withRepeatLines?: boolean;
    /** Attach each row's place in its passage, and report a passage the page cuts. Card screens only. */
    withPassages?: boolean;
  }
): Promise<QueryResult> {
  // Principle filter resolves to a question-id list via the tag table BEFORE
  // building the main query, so the result narrows by `id IN (taggedIds)` and
  // AND-composes with every other filter. RLS still applies (same client).
  // Short-circuit to empty result when zero questions are tagged — `.in("id",
  // [])` would generate a malformed array literal that PostgREST 400's on.
  let principleNarrow: string[] | null = null;
  if (filters.principleSlug) {
    const { data: tagRows, error: tagErr } = await client
      .from("question_principle_tags")
      .select("question_id")
      .eq("principle_slug", filters.principleSlug);
    if (tagErr) throw new Error(`principle tag lookup: ${tagErr.message}`);
    const taggedIds = (tagRows ?? []).map((r) => (r as { question_id: string }).question_id);
    if (taggedIds.length === 0) {
      return { totalCount: 0, rows: [] };
    }
    principleNarrow = taggedIds;
  }

  // Syllabus-fit screen (migration 0062). The table is an EXCLUSION list, so
  // 'answerable' subtracts and 'excluded' intersects. Applied regardless of the
  // selected exam: exclusions only ever reference JEE questions, so subtracting
  // them is a no-op for every other exam. Whether the CHAPTER has actually been
  // adjudicated is NOT decided here — see fitCoverage() in lib/relevance/fit.ts,
  // which the UI renders as a caveat so "unreviewed" can't read as "vetted".
  let excludedIds: string[] | null = null;
  if (filters.fit !== "all") {
    const { data: exRows, error: exErr } = await client
      .from("question_audience_exclusions")
      .select("question_id")
      .eq("audience", AUDIENCE);
    if (exErr) throw new Error(`audience exclusion lookup: ${exErr.message}`);
    excludedIds = (exRows ?? []).map(
      (r) => (r as { question_id: string }).question_id
    );
    // Nothing excluded yet: 'answerable' is then unconstrained, but 'excluded'
    // must return empty rather than `.in("id", [])`, which PostgREST 400s on.
    if (filters.fit === "excluded" && excludedIds.length === 0) {
      return { totalCount: 0, rows: [] };
    }
  }

  // When orgId is null, no org filter is applied — RLS scopes the result:
  //   anon role        → only PUBLIC rows
  //   authenticated    → PUBLIC rows + caller's own org's PRIVATE rows
  //   service-role     → everything (used in tests with explicit orgId)
  // PHASE A — resolve WHICH questions this page contains, and how many match.
  //
  // Deliberately selects ids ONLY. This query carries the ORDER BY, and the
  // sort's payload is every selected column: fetching the wide row shape here
  // made Postgres sort ~22k rows at ~922 bytes each to keep 25 of them, an
  // `external merge` spilling ~14 MB to disk on EVERY call (~500 ms mean,
  // 3.2 s unfiltered, on a fully warm cache). Narrowed to an id the same sort
  // is ~30 bytes a row, fits in work_mem, and writes nothing. The wide row
  // shape is fetched in phase B for the 25 ids that survive.
  //
  // The `list_key` embed (a computed relationship, migration 0392) rides along
  // only when it is being ordered ON: PostgREST resolves `order("list_key(..)")`
  // against the SELECT, so it has to be present. Its keys are the question's
  // own, or its passage's anchor's, so a passage sorts as one block.
  //
  // `count: "exact"` stays here and is NOT the problem: PostgREST already
  // compiles it to its own narrow `pgrst_source_count` CTE, measured at 10 ms
  // as an index-only scan. Splitting it out by hand would buy nothing.
  //
  // Branched rather than a ternary INSIDE .select(): supabase-js parses the
  // select string at the TYPE level, and a union of two string literals makes
  // that parser fail (TS2352) even though both branches are individually valid.
  const orderBySubtopic = filters.chapterIds.length > 0;
  const from = client.from("questions");
  let q = orderBySubtopic
    ? from.select("id, list_anchor_id, list_key(topic_order, created_at, source_row, anchor_id)", {
        count: "exact",
      })
    : from.select("id", { count: "exact" });

  if (orgId !== null) q = q.eq("org_id", orgId);
  if (principleNarrow !== null) q = q.in("id", principleNarrow);
  if (excludedIds !== null && excludedIds.length > 0) {
    q =
      filters.fit === "excluded"
        ? q.in("id", excludedIds)
        : q.not("id", "in", `(${excludedIds.join(",")})`);
  }

  if (filters.examId) q = q.eq("exam_id", filters.examId);
  if (filters.subjectId) q = q.eq("subject_id", filters.subjectId);
  if (filters.chapterIds.length > 0) q = q.in("chapter_id", filters.chapterIds);
  // Subtopic vs extras: principle drill links include both — questions in
  // named-keyword subtopics PLUS curated extras where the principle is the
  // lever but the subtopic name doesn't carry the keyword. The two sets are
  // OR'd; other filters (exam/subject/chapter/difficulty/year/q) AND-narrow
  // on top.
  const hasSubtopics = filters.subtopicIds.length > 0;
  const hasExtras = filters.extraIds.length > 0;
  if (hasSubtopics && hasExtras) {
    q = q.or(
      `subtopic_id.in.(${filters.subtopicIds.join(",")}),id.in.(${filters.extraIds.join(",")})`
    );
  } else if (hasSubtopics) {
    q = q.in("subtopic_id", filters.subtopicIds);
  } else if (hasExtras) {
    q = q.in("id", filters.extraIds);
  }
  if (filters.difficulties.length > 0)
    q = q.in("difficulty", filters.difficulties);
  // PYQ (default) / Practice / All — the question_kind axis (migration 0036).
  // 'all' applies no filter; otherwise narrow to the chosen corpus.
  if (filters.kind !== "all") q = q.eq("question_kind", filters.kind);
  // MCQ / Subjective / Numeric — the question_format axis (migrations 0041 +
  // 0061), orthogonal to question_kind. Measured with an exam in scope: 13 ms,
  // `questions_public_kind_exam_created_idx` still supplies the ordering and
  // this rides along as a cheap filter. No index was added for it.
  if (filters.format !== "all") q = q.eq("question_format", filters.format);
  if (filters.pyqYears.length > 0) q = q.in("pyq_year", filters.pyqYears);
  if (filters.q.trim()) {
    q = q.textSearch("search_vector", filters.q.trim(), {
      type: "websearch",
      config: "english",
    });
  }

  const start = (filters.page - 1) * pageSize;
  const end = start + pageSize - 1;
  // One row more on each side, to see whether the page cuts a passage.
  const peek = opts?.withPassages && orderBySubtopic ? 1 : 0;
  const lead = start > 0 ? peek : 0;
  // When a chapter is in scope, lead with the subtopic's teaching order so a
  // chapter's questions read in the order the chapter is taught (matrix-ops
  // before special-matrices, etc. — sourced from /notes via order_index).
  // NULLs (subtopics with no teaching order — every chapter outside the ~11
  // noted ones) sort last and so tie, leaving the historical ordering intact.
  // Skipped entirely on the unfiltered/all-questions view, where a global
  // order_index sort would meaninglessly interleave unrelated chapters.
  if (orderBySubtopic) {
    // PostgREST orders the PARENT result by an embedded to-one column via the
    // `embed(col)` order spec, NOT the `{ referencedTable }` option (that orders
    // the child collection, a no-op for a to-one embed). supabase-js has no
    // typed form for this, so the column is passed as a literal string.
    // The anchor's date and row come before its id, so a question with no
    // passage keeps exactly the place it had.
    q = q
      .order("list_key(topic_order)", { ascending: true, nullsFirst: false })
      .order("list_key(created_at)", { ascending: false })
      .order("list_key(source_row)", { ascending: true, nullsFirst: false })
      .order("list_key(anchor_id)", { ascending: true })
      // Inside a passage: the paper's own order, whatever day each row came in.
      .order("source_row", { ascending: true, nullsFirst: false });
  }
  // Bulk uploads insert rows with identical created_at timestamps;
  // source_row breaks the tie (so within one upload, Excel-row order is
  // preserved — Q34 before Q35 in the same set, etc.). id is the final
  // tiebreaker for the rare case where source_row is also tied
  // (sync-receiver inserts, ad-hoc imports without source_row).
  q = q
    .order("created_at", { ascending: false })
    .order("source_row", { ascending: true, nullsFirst: false })
    .order("id", { ascending: true })
    .range(start - lead, end + peek);

  // `next build` prerenders every /questions/<exam>/<subject>/<chapter> landing
  // page concurrently, and that burst could trip Postgres' statement timeout.
  // (An earlier note here claimed the query ran in ~13 ms and blamed pure
  // contention. It did not: pg_stat_statements put the mean at ~500 ms and an
  // unfiltered EXPLAIN at 3.2 s, nearly all of it the wide sort now removed
  // above. The 13 ms was an index lookup, not the statement the app issues.)
  // Retry ONLY a cancelled statement, briefly; anything else propagates at once.
  let { data, error, count } = await q;
  for (let attempt = 0; attempt < 2 && error && isStatementTimeout(error); attempt += 1) {
    await new Promise((r) => setTimeout(r, 250 * (attempt + 1)));
    ({ data, error, count } = await q);
  }
  if (error) throw new Error(`questions query: ${error.message}`);

  const totalCount = count ?? 0;
  const found = (data ?? []) as { id: string; list_anchor_id?: string | null }[];
  const page = found.slice(lead, lead + pageSize);
  const pageIds = page.map((r) => r.id);
  const samePassage = (a?: (typeof found)[number], b?: (typeof found)[number]) =>
    !!a?.list_anchor_id && a.list_anchor_id === b?.list_anchor_id;
  const cut = peek
    ? { previousPage: lead > 0 && samePassage(found[0], page[0]), nextPage: samePassage(page[page.length - 1], found[lead + pageSize]) }
    : undefined;
  // A page past the end of the result set still has a real total to report.
  if (pageIds.length === 0) return { totalCount, rows: [] };
  opts?.onPageIds?.(pageIds);

  // PHASE B — the wide row shape, for these 25 ids only.
  //
  // `queryQuestionsByIds` uses the SAME client, so RLS is re-applied at the
  // identical scope and visibility cannot widen; org scoping already happened
  // in phase A, so fetching exactly those ids cannot reach outside the page.
  // It restores the caller's id order, which is what carries phase A's ORDER BY
  // through to the result — see the ordering tests in tests/browse-query.test.ts.
  const rows = await queryQuestionsByIds(client, pageIds, {
    includeRawProvenance: opts?.includeRawProvenance,
    withRepeatLines: opts?.withRepeatLines,
    withPassages: opts?.withPassages,
  });

  return { totalCount, rows, ...(cut ? { cut } : {}) };
}

/**
 * Fetch questions by an explicit ordered list of IDs and return them in the
 * caller's order (cart-insertion order). IDs that don't resolve under the
 * current RLS scope (deleted, made PRIVATE, etc.) are dropped silently —
 * callers decide whether to surface "some questions are no longer available".
 *
 * RLS still applies. Empty input → no DB round-trip.
 *
 * PROVENANCE IS REDACTED HERE, not at render. `pyq_note` carries a source
 * blurb on every practice/worksheet/textbook row (a publisher's name, the
 * founding tenant's name, or the fact that we derived the answer ourselves),
 * so it goes through `publicPyqNote` unless the caller passes
 * `includeRawProvenance`. Doing it in the read layer means the blurb never
 * reaches the client payload at all — which matters because the 317
 * ISR-cached `/questions` pages ship one copy of that payload to everyone.
 *
 * The flag is DEFAULT-OFF on purpose: a new caller that has not thought about
 * this gets the safe behaviour, and the cached routes cannot opt in by
 * accident (they have no identity to resolve during a prerender anyway).
 */
export async function queryQuestionsByIds(
  client: SupabaseClient,
  ids: string[],
  opts?: {
    includeRawProvenance?: boolean;
    /** Attach each row's repeat line, read in parallel with the rows. Card screens only. */
    withRepeatLines?: boolean;
    /** Attach each row's place in its passage (lib/questions/passageQuery.ts). Card screens only. */
    withPassages?: boolean;
  }
): Promise<QuestionRow[]> {
  if (ids.length === 0) return [];
  const repeatLines = opts?.withRepeatLines ? loadRepeatLinesSafe(client, ids) : null;
  const passages = opts?.withPassages ? loadPassagePlacesSafe(client, ids) : null;

  const { data, error } = await client
    .from("questions")
    .select(
      `
      id, text, context, difficulty, solution, hint, image_url, solution_image_url, solution_visual, set_id, question_format, numeric_answer, numeric_answer_max,
      question_number, pyq_year, pyq_month, pyq_note, question_kind, cancelled_note,
      exam:exams!exam_id(id, name),
      subject:subjects!subject_id(id, name),
      chapter:chapters!chapter_id(id, name),
      subtopic:subtopics!subtopic_id(id, name),
      options(label, text, is_correct, image_url, option_translations(lang, text)),
      question_translations(lang, text, context, solution, hint)
    `
    )
    .in("id", ids);

  if (error) throw new Error(`questions by ids: ${error.message}`);

  type RawOption = {
    label: "A" | "B" | "C" | "D";
    text: string;
    is_correct: boolean;
    image_url: string | null;
    option_translations: { lang: string; text: string }[] | null;
  };
  type RawTaxonomy = { id: string; name: string };
  type Raw = {
    id: string;
    text: string;
    context: string | null;
    difficulty: Difficulty;
    solution: string | null;
    image_url: string | null;
    solution_image_url: string | null;
    solution_visual: unknown;
    hint: string | null;
    set_id: string | null;
    question_format: QuestionFormat;
    numeric_answer: number | null;
    numeric_answer_max: number | null;
    question_number: string | null;
    pyq_year: number | null;
    pyq_month: string | null;
    pyq_note: string | null;
    question_kind: PublicQuestionKind | null;
    cancelled_note: string | null;
    exam: RawTaxonomy | RawTaxonomy[] | null;
    subject: RawTaxonomy | RawTaxonomy[] | null;
    chapter: RawTaxonomy | RawTaxonomy[] | null;
    subtopic: RawTaxonomy | RawTaxonomy[] | null;
    options: RawOption[] | null;
    question_translations: { lang: string; text: string; context: string | null; solution: string | null; hint: string | null }[] | null;
  };

  const flatten = (v: RawTaxonomy | RawTaxonomy[] | null): RawTaxonomy | null =>
    Array.isArray(v) ? v[0] ?? null : v;

  const byId = new Map<string, QuestionRow>();
  for (const r of (data ?? []) as Raw[]) {
    byId.set(r.id, {
      id: r.id,
      text: r.text,
      context: r.context,
      difficulty: r.difficulty,
      solution: r.solution,
      imageUrl: r.image_url,
      solutionImageUrl: r.solution_image_url,
      solutionVisual: usableVisual(r.solution_visual),
      hint: r.hint,
      setId: r.set_id,
      questionFormat: r.question_format,
      numericAnswer: r.numeric_answer,
      numericAnswerMax: r.numeric_answer_max,
      questionNumber: r.question_number,
      pyqYear: r.pyq_year,
      pyqMonth: r.pyq_month,
      pyqNote: opts?.includeRawProvenance
        ? r.pyq_note
        : publicPyqNote(r.pyq_note, r.question_kind),
      questionKind: r.question_kind ?? undefined,
      exam: flatten(r.exam)!,
      subject: flatten(r.subject)!,
      chapter: flatten(r.chapter)!,
      subtopic: flatten(r.subtopic),
      options: (r.options ?? [])
        .map((o) => ({
          label: o.label,
          text: o.text,
          isCorrect: o.is_correct,
          imageUrl: o.image_url,
        }))
        .sort((a, b) => a.label.localeCompare(b.label)),
      translations: translationsFromRows(r.question_translations, r.options),
      cancelledNote: r.cancelled_note,
    });
  }

  if (repeatLines) {
    const lines = await repeatLines;
    for (const [id, row] of byId) row.repeat = lines.get(id) ?? null;
  }

  if (passages) {
    const places = await passages;
    for (const [id, row] of byId) row.passage = places.get(id) ?? null;
  }

  // Preserve the caller's order; skip ids that didn't resolve.
  return ids
    .map((id) => byId.get(id))
    .filter((row): row is QuestionRow => row !== undefined);
}

/**
 * Slim variant for the cart panel — same RLS scope, same order semantics,
 * but no options/solution/images. Use this when the consumer only needs to
 * render breadcrumbs + a text snippet.
 */
export async function queryQuestionPreviewsByIds(
  client: SupabaseClient,
  ids: string[]
): Promise<QuestionPreview[]> {
  if (ids.length === 0) return [];

  const { data, error } = await client
    .from("questions")
    .select(
      `
      id, text, question_number, source_row,
      exam:exams!exam_id(id, name),
      subject:subjects!subject_id(id, name),
      chapter:chapters!chapter_id(id, name),
      subtopic:subtopics!subtopic_id(id, name)
    `
    )
    .in("id", ids);

  if (error) throw new Error(`question previews: ${error.message}`);

  type RawTaxonomy = { id: string; name: string };
  type Raw = {
    id: string;
    text: string;
    question_number: string | null;
    source_row: number | null;
    exam: RawTaxonomy | RawTaxonomy[] | null;
    subject: RawTaxonomy | RawTaxonomy[] | null;
    chapter: RawTaxonomy | RawTaxonomy[] | null;
    subtopic: RawTaxonomy | RawTaxonomy[] | null;
  };

  const flatten = (v: RawTaxonomy | RawTaxonomy[] | null): RawTaxonomy | null =>
    Array.isArray(v) ? v[0] ?? null : v;

  const byId = new Map<string, QuestionPreview>();
  for (const r of (data ?? []) as Raw[]) {
    byId.set(r.id, {
      id: r.id,
      text: r.text,
      questionNumber: r.question_number,
      sourceRow: r.source_row,
      exam: flatten(r.exam)!,
      subject: flatten(r.subject)!,
      chapter: flatten(r.chapter)!,
      subtopic: flatten(r.subtopic),
    });
  }

  return ids
    .map((id) => byId.get(id))
    .filter((row): row is QuestionPreview => row !== undefined);
}
