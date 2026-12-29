/**
 * Homework a teacher sets for a batch: reads and writes (migration 0395). The
 * decisions are in core.ts.
 *
 * TWO CLIENTS. `rls` is the teacher's own client: it says which batches,
 * assignments and questions they may touch, so another branch's teacher is
 * refused by the database. `admin` is the service role, used only after that
 * answer and only for what a teacher's client cannot do: write the test row
 * (mock_tests has no staff write policy), read their students' saved answers,
 * and hand in what a student left open when homework closes.
 */
import "server-only";
import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { gradeQuestionsFor, questionOutcome } from "@/lib/mocks/attempt";
import { answeredShape } from "@/lib/mocks/answeredShape";
import { isAnswered, type SavedResponse } from "@/lib/mocks/answers";
import { loadAnswerKey, loadReviewQuestions, type MockSnapshotQuestion, type ReviewQuestionContent } from "@/lib/mocks/query";
import { submitAttempt } from "@/lib/mocks/service";
import {
  classProgress,
  homeworkRow,
  homeworkSlug,
  mostMissed,
  type HomeworkInput,
  type HomeworkState,
  type MissedQuestion,
  type ProgressAttempt,
  type StudentProgress,
} from "./core";

/** An `.in()` list rides in the URL. */
const CHUNK = 200;

async function inChunks<T>(ids: readonly string[], read: (chunk: string[]) => Promise<T[]>): Promise<T[]> {
  const out: T[] = [];
  for (let i = 0; i < ids.length; i += CHUNK) out.push(...(await read(ids.slice(i, i + CHUNK))));
  return out;
}

const one = <T>(v: T | T[] | null | undefined): T | null => (Array.isArray(v) ? v[0] : v) ?? null;

export type PickedQuestion = {
  id: string;
  text: string;
  format: string;
  examId: string;
  examName: string;
  chapter: string;
  cancelled: boolean;
  /** Students read PUBLIC questions only, so a private one cannot be set. */
  isPrivate: boolean;
};

/** The questions with these ids that the caller can see, in the order given. */
export async function loadPickedQuestions(rls: SupabaseClient, ids: readonly string[]): Promise<PickedQuestion[]> {
  const rows = await inChunks([...new Set(ids)], async (chunk) => {
    const { data, error } = await rls
      .from("questions")
      .select("id, text, question_format, visibility, cancelled_note, exam_id, exam:exams(name), chapter:chapters(name)")
      .in("id", chunk);
    if (error) throw new Error(`loadPickedQuestions: ${error.message}`);
    return (data ?? []) as Record<string, unknown>[];
  });
  const byId = new Map(
    rows.map((r): [string, PickedQuestion] => [
      r.id as string,
      {
        id: r.id as string,
        text: (r.text as string) ?? "",
        format: (r.question_format as string) ?? "mcq",
        examId: r.exam_id as string,
        examName: one(r.exam as { name: string } | null)?.name ?? "",
        chapter: one(r.chapter as { name: string } | null)?.name ?? "",
        cancelled: Boolean(r.cancelled_note),
        isPrivate: r.visibility !== "PUBLIC",
      },
    ])
  );
  return [...new Set(ids)].flatMap((id) => byId.get(id) ?? []);
}

/** A saved paper's questions, in paper order. RLS decides whose papers these are. */
export async function paperQuestionIds(rls: SupabaseClient, paperId: string): Promise<string[]> {
  const { data, error } = await rls
    .from("paper_questions")
    .select("question_id")
    .eq("paper_id", paperId)
    .order("section_key", { ascending: true })
    .order("position", { ascending: true });
  if (error) throw new Error(`paperQuestionIds: ${error.message}`);
  return (data ?? []).map((r) => r.question_id as string);
}

/** A chapter's public questions; `markedOnly` leaves the written ones out. */
export async function chapterQuestionIds(rls: SupabaseClient, chapterId: string, markedOnly: boolean): Promise<string[]> {
  const rows = await readAllPages<{ id: string }>((from, to) => {
    let q = rls
      .from("questions")
      .select("id")
      .eq("chapter_id", chapterId)
      .eq("visibility", "PUBLIC")
      .is("cancelled_note", null);
    if (markedOnly) q = q.neq("question_format", "subjective");
    return q.order("id").range(from, to);
  });
  return rows.map((r) => r.id);
}

/** Every question already in homework or a mock set for one of these batches. */
export async function questionsAlreadySet(rls: SupabaseClient, batchIds: readonly string[]): Promise<Set<string>> {
  const out = new Set<string>();
  if (batchIds.length === 0) return out;
  const { data, error } = await rls
    .from("mock_assignments")
    .select("mock:mock_tests(questions)")
    .in("batch_id", batchIds.slice(0, CHUNK));
  if (error) throw new Error(`questionsAlreadySet: ${error.message}`);
  for (const r of (data ?? []) as Record<string, unknown>[]) {
    for (const q of one(r.mock as { questions: { questionId: string }[] } | null)?.questions ?? []) out.add(q.questionId);
  }
  return out;
}

export type CreateHomeworkResult = { ok: true; assignmentIds: string[] } | { ok: false; error: string };

/** Make the homework and set it for each batch. All or nothing. */
export async function createHomework(
  rls: SupabaseClient,
  admin: SupabaseClient,
  who: { orgId: string; userId: string },
  input: HomeworkInput
): Promise<CreateHomeworkResult> {
  const { data: batches, error: bErr } = await rls
    .from("batches")
    .select("id")
    .eq("org_id", who.orgId)
    .in("id", input.batchIds);
  if (bErr) throw new Error(`createHomework batches: ${bErr.message}`);
  if ((batches ?? []).length !== input.batchIds.length) {
    return { ok: false, error: "You cannot set homework for one of those batches." };
  }
  const questions = await loadPickedQuestions(rls, input.questionIds);
  if (questions.length !== input.questionIds.length) {
    return { ok: false, error: "Some of those questions are no longer in the bank. Pick them again." };
  }
  const hidden = questions.filter((q) => q.isPrivate).length;
  if (hidden > 0) {
    return {
      ok: false,
      error: `${hidden} of these ${hidden === 1 ? "questions is" : "questions are"} private, so students cannot open ${hidden === 1 ? "it" : "them"}. Take ${hidden === 1 ? "it" : "them"} out first.`,
    };
  }

  const id = randomUUID();
  const { error: mErr } = await admin
    .from("mock_tests")
    .insert(homeworkRow({ id, slug: homeworkSlug(id), orgId: who.orgId, title: input.title, questions }));
  if (mErr) throw new Error(`createHomework test: ${mErr.message}`);

  const { data, error } = await rls
    .from("mock_assignments")
    .insert(
      input.batchIds.map((batchId) => ({
        batch_id: batchId,
        mock_id: id,
        due_at: input.dueAt,
        note: input.note,
        assigned_by: who.userId,
        state: input.state,
      }))
    )
    .select("id");
  if (error) {
    // Nothing points at the test, so it goes too.
    await admin.from("mock_tests").delete().eq("id", id);
    if (error.code === "42501") return { ok: false, error: "You cannot set homework for one of those batches." };
    throw new Error(`createHomework assign: ${error.message}`);
  }
  return { ok: true, assignmentIds: (data ?? []).map((r) => r.id as string) };
}

type AssignmentRef = { id: string; batchId: string; mockId: string; homework: boolean };

/**
 * Draft, open or closed. False when the caller may not touch it. Closing hands
 * in what each student had answered; a student who had answered nothing goes
 * back to not started, since a 0 would say they tried.
 */
export async function setAssignmentState(
  rls: SupabaseClient,
  admin: SupabaseClient,
  assignmentId: string,
  state: HomeworkState
): Promise<boolean> {
  const { data, error } = await rls
    .from("mock_assignments")
    .update({ state })
    .eq("id", assignmentId)
    .select("id, batch_id, mock_id, mock:mock_tests(scope)")
    .maybeSingle();
  if (error) throw new Error(`setAssignmentState: ${error.message}`);
  if (!data) return false;
  const ref: AssignmentRef = {
    id: data.id as string,
    batchId: data.batch_id as string,
    mockId: data.mock_id as string,
    homework: one(data.mock as { scope: string } | { scope: string }[] | null)?.scope === "homework",
  };
  if (state === "closed" && ref.homework) await handInOpenWork(admin, ref);
  return true;
}

async function handInOpenWork(admin: SupabaseClient, ref: AssignmentRef): Promise<void> {
  // A student in another batch where it is still open keeps working.
  const { data: open, error: oErr } = await admin
    .from("mock_assignments")
    .select("batch_id")
    .eq("mock_id", ref.mockId)
    .eq("state", "open");
  if (oErr) throw new Error(`handInOpenWork open: ${oErr.message}`);
  const stillOpen = await enrolledIn(admin, (open ?? []).map((r) => r.batch_id as string));
  const users = [...(await enrolledIn(admin, [ref.batchId]))].filter((u) => !stillOpen.has(u));
  const attempts = await inChunks(users, async (chunk) => {
    const { data, error } = await admin
      .from("mock_attempts")
      .select("id, user_id, attempt_answers(selected_label, numeric_response, selected_labels)")
      .eq("mock_id", ref.mockId)
      .eq("status", "in_progress")
      .in("user_id", chunk);
    if (error) throw new Error(`handInOpenWork attempts: ${error.message}`);
    return (data ?? []) as { id: string; user_id: string; attempt_answers: Record<string, unknown>[] }[];
  });
  for (const a of attempts) {
    if (a.attempt_answers.some((r) => isAnswered(answeredShape(r)))) {
      await submitAttempt(admin, a.user_id, a.id, "manual");
    } else {
      const { error } = await admin.from("mock_attempts").delete().eq("id", a.id).eq("status", "in_progress");
      if (error) throw new Error(`handInOpenWork clear: ${error.message}`);
    }
  }
}

async function enrolledIn(db: SupabaseClient, batchIds: readonly string[]): Promise<Set<string>> {
  if (batchIds.length === 0) return new Set();
  const rows = await readAllPages<{ user_id: string }>((from, to) =>
    db
      .from("batch_enrollments")
      .select("user_id")
      .in("batch_id", batchIds.slice(0, CHUNK))
      .order("user_id")
      .order("batch_id")
      .range(from, to)
  );
  return new Set(rows.map((r) => r.user_id));
}

/**
 * Take an assignment away. Homework nobody started and no other batch has goes
 * with it; once a student has worked on it, it stays theirs to look back at.
 */
export async function deleteSetWork(rls: SupabaseClient, admin: SupabaseClient, assignmentId: string): Promise<boolean> {
  const { data, error } = await rls
    .from("mock_assignments")
    .delete()
    .eq("id", assignmentId)
    .select("mock_id")
    .maybeSingle();
  if (error) throw new Error(`deleteSetWork: ${error.message}`);
  if (!data) return false;
  const count = async (table: "mock_assignments" | "mock_attempts") => {
    const r = await admin.from(table).select("id", { count: "exact", head: true }).eq("mock_id", data.mock_id);
    if (r.error) throw new Error(`deleteSetWork ${table}: ${r.error.message}`);
    return r.count ?? 0;
  };
  if ((await count("mock_assignments")) === 0 && (await count("mock_attempts")) === 0) {
    await admin.from("mock_tests").delete().eq("id", data.mock_id).eq("status", "homework");
  }
  return true;
}

/** Move the due date. False when the caller may not touch it. */
export async function setAssignmentDue(rls: SupabaseClient, assignmentId: string, dueAt: string): Promise<boolean> {
  const { data, error } = await rls.from("mock_assignments").update({ due_at: dueAt }).eq("id", assignmentId).select("id");
  if (error) throw new Error(`setAssignmentDue: ${error.message}`);
  return (data ?? []).length > 0;
}

export type AssignmentSummary = {
  id: string;
  title: string;
  homework: boolean;
  questions: number;
  batchId: string;
  batchName: string;
  dueAt: string;
  state: HomeworkState;
  handedIn: number;
  students: number;
};

/** Everything set for the caller's batches, latest due date first. */
export async function listSetWork(rls: SupabaseClient, batchId?: string): Promise<AssignmentSummary[]> {
  let q = rls
    .from("mock_assignments")
    .select("id, batch_id, mock_id, due_at, state, batch:batches!inner(name, archived), mock:mock_tests(title, scope, total_questions)")
    .eq("batch.archived", false)
    .order("due_at", { ascending: false })
    .limit(200);
  if (batchId) q = q.eq("batch_id", batchId);
  const { data, error } = await q;
  if (error) throw new Error(`listSetWork: ${error.message}`);
  const rows = (data ?? []) as Record<string, unknown>[];
  if (rows.length === 0) return [];

  const batchIds = [...new Set(rows.map((r) => r.batch_id as string))];
  const mockIds = [...new Set(rows.map((r) => r.mock_id as string))];
  const [enrolled, finished] = await Promise.all([
    readAllPages<{ batch_id: string; user_id: string }>((from, to) =>
      rls.from("batch_enrollments").select("batch_id, user_id").in("batch_id", batchIds).order("batch_id").order("user_id").range(from, to)
    ),
    readAllPages<{ id: string; mock_id: string; user_id: string }>((from, to) =>
      rls.from("mock_attempts").select("id, mock_id, user_id").in("mock_id", mockIds).not("submitted_at", "is", null).order("id").range(from, to)
    ),
  ]);
  const done = new Set(finished.map((a) => `${a.mock_id}:${a.user_id}`));
  return rows.map((r) => {
    const mock = one(r.mock as { title: string; scope: string; total_questions: number } | null);
    const roster = enrolled.filter((e) => e.batch_id === r.batch_id);
    return {
      id: r.id as string,
      title: mock?.title ?? "(test removed)",
      homework: mock?.scope === "homework",
      questions: mock?.total_questions ?? 0,
      batchId: r.batch_id as string,
      batchName: one(r.batch as { name: string } | null)?.name ?? "",
      dueAt: r.due_at as string,
      state: r.state as HomeworkState,
      handedIn: roster.filter((e) => done.has(`${r.mock_id}:${e.user_id}`)).length,
      students: roster.length,
    };
  });
}

export type MissedView = MissedQuestion & { content: ReviewQuestionContent };

export type AssignmentReport = {
  id: string;
  title: string;
  homework: boolean;
  note: string | null;
  questions: number;
  written: number;
  batchId: string;
  batchName: string;
  dueAt: string;
  state: HomeworkState;
  students: StudentProgress[];
  /** The questions most of those who handed in got wrong, most first. */
  missed: MissedView[];
};

const MISSED_SHOWN = 10;

/** One homework (or assigned mock) for its teacher. Null when it is not theirs. */
export async function loadAssignmentReport(
  rls: SupabaseClient,
  admin: SupabaseClient,
  assignmentId: string
): Promise<AssignmentReport | null> {
  const { data, error } = await rls
    .from("mock_assignments")
    .select("id, batch_id, mock_id, due_at, note, state, batch:batches(name), mock:mock_tests(title, scope, questions)")
    .eq("id", assignmentId)
    .maybeSingle<{
      id: string;
      batch_id: string;
      mock_id: string;
      due_at: string;
      note: string | null;
      state: HomeworkState;
      batch: { name: string } | null;
      mock: { title: string; scope: string; questions: MockSnapshotQuestion[] } | null;
    }>();
  if (error) throw new Error(`loadAssignmentReport: ${error.message}`);
  if (!data) return null;
  const mock = data.mock;
  if (!mock) return null;

  const { data: enr, error: eErr } = await rls.from("batch_enrollments").select("user_id").eq("batch_id", data.batch_id);
  if (eErr) throw new Error(`loadAssignmentReport roster: ${eErr.message}`);
  const userIds = (enr ?? []).map((r) => r.user_id as string);
  const [roster, attempts] = await Promise.all([
    readPeople(admin, userIds),
    inChunks(userIds, async (chunk) => {
      const { data: rows, error: aErr } = await rls
        .from("mock_attempts")
        .select("id, user_id, started_at, submitted_at, score, max_score")
        .eq("mock_id", data.mock_id)
        .in("user_id", chunk);
      if (aErr) throw new Error(`loadAssignmentReport attempts: ${aErr.message}`);
      return (rows ?? []).map(
        (r): ProgressAttempt => ({
          attemptId: r.id as string,
          userId: r.user_id as string,
          startedAt: r.started_at as string,
          submittedAt: (r.submitted_at as string | null) ?? null,
          score: r.score === null ? null : Number(r.score),
          maxScore: r.max_score === null ? null : Number(r.max_score),
        })
      );
    }),
  ]);
  const students = classProgress(roster, attempts, data.due_at);
  return {
    id: data.id,
    title: mock.title,
    homework: mock.scope === "homework",
    note: data.note,
    questions: mock.questions.length,
    written: mock.questions.filter((q) => q.written).length,
    batchId: data.batch_id,
    batchName: data.batch?.name ?? "",
    dueAt: data.due_at,
    state: data.state,
    students,
    missed: await readMissed(
      admin,
      mock.questions,
      students.flatMap((s) => s.attemptId ?? [])
    ),
  };
}

/** Which questions these attempts got wrong, graded by the grader's own rule. */
async function readMissed(
  admin: SupabaseClient,
  questions: MockSnapshotQuestion[],
  attemptIds: readonly string[]
): Promise<MissedView[]> {
  if (attemptIds.length === 0) return [];
  const [key, rows] = await Promise.all([
    loadAnswerKey(admin, questions.map((q) => q.questionId)),
    inChunks(attemptIds, (chunk) =>
      readAllPages<Record<string, unknown>>((from, to) =>
        admin
          .from("attempt_answers")
          .select("attempt_id, question_id, selected_label, numeric_response, selected_labels")
          .in("attempt_id", chunk)
          .order("attempt_id")
          .order("question_id")
          .range(from, to)
      )
    ),
  ]);
  const saved = new Map<string, SavedResponse>(
    rows.map((r) => [`${r.attempt_id}:${r.question_id}`, answeredShape(r)])
  );
  const graded = gradeQuestionsFor(questions, key).filter((q) => !q.grace && !q.optionMarks);
  const verdicts = attemptIds.map((a) =>
    Object.fromEntries(graded.map((q) => [q.questionId, questionOutcome(q, saved.get(`${a}:${q.questionId}`)).verdict]))
  );
  const position = new Map(questions.map((q) => [q.questionId, q.position]));
  const missed = mostMissed(
    graded.map((q) => ({ questionId: q.questionId, position: position.get(q.questionId)! })),
    verdicts
  ).slice(0, MISSED_SHOWN);
  const ids = new Set(missed.map((m) => m.questionId));
  const content = await loadReviewQuestions(admin, questions.filter((q) => ids.has(q.questionId)));
  return missed.flatMap((m) => {
    const c = content.get(m.questionId);
    return c ? [{ ...m, content: c }] : [];
  });
}

/** Names for students whose ids already came back through the caller's RLS. */
export async function readPeople(
  admin: SupabaseClient,
  userIds: readonly string[]
): Promise<{ userId: string; name: string | null; email: string }[]> {
  const out: { userId: string; name: string | null; email: string }[] = [];
  const AT_ONCE = 20;
  for (let i = 0; i < userIds.length; i += AT_ONCE) {
    out.push(
      ...(await Promise.all(
        userIds.slice(i, i + AT_ONCE).map(async (userId) => {
          const { data } = await admin.auth.admin.getUserById(userId);
          const meta = (data.user?.user_metadata ?? {}) as { name?: string; full_name?: string };
          return { userId, name: meta.name ?? meta.full_name ?? null, email: data.user?.email ?? "(unknown)" };
        })
      ))
    );
  }
  return out;
}
