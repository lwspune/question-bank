/**
 * The daily results job's reads and writes (migration 0375): what
 * planResultOpenings needs, and carrying out its plans. Service role, called by
 * scripts/results/auto.ts (no "server-only", so the script can import it).
 *
 * Opening twice is impossible by the table: one auto card per (exam,
 * sitting_key) is a unique index, and a second insert is counted as already
 * there, not as an error. A move touches only a card the job opened itself.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { getExamByName, getExamBySlug, isExamSlug, type ExamSlug } from "@/lib/exam/examContext";
import type { KnownAnnouncement, ResultPlan, SittingForResults } from "./auto";
import type { ResultStage } from "./summary";

export type ResultInputs = {
  sittings: SittingForResults[];
  announcements: KnownAnnouncement[];
  /** Students who chose each exam (student_profiles.target_exams). */
  studentCounts: Map<string, number>;
  /** exams.id per slug, for the inserts. */
  examIds: Map<string, string>;
};

export async function loadResultInputs(db: SupabaseClient): Promise<ResultInputs> {
  const { data: sittingRows, error: sErr } = await db
    .from("exam_sittings")
    .select("exam, sitting, label, date, result_on")
    .order("date")
    .limit(1000);
  if (sErr) throw new Error(`exam_sittings: ${sErr.message}`);
  const sittings: SittingForResults[] = (sittingRows ?? []).flatMap((r) =>
    isExamSlug(r.exam as string)
      ? [{
          exam: r.exam as ExamSlug,
          sitting: r.sitting as string,
          label: r.label as string,
          date: r.date as string,
          resultOn: (r.result_on as string | null) ?? null,
        }]
      : []
  );

  const { data: annRows, error: aErr } = await db
    .from("result_announcements")
    .select("id, sitting, sitting_key, stage, announced_on, ask_until, opened_by, exams(name)")
    .order("announced_on", { ascending: false })
    .limit(1000);
  if (aErr) throw new Error(`result_announcements: ${aErr.message}`);
  type RawAnn = {
    id: string; sitting: string; sitting_key: string | null; stage: ResultStage;
    announced_on: string; ask_until: string; opened_by: "staff" | "auto";
    // An untyped client types an embed as a list; PostgREST returns one row for a to-one join.
    exams: { name: string } | { name: string }[] | null;
  };
  const announcements: KnownAnnouncement[] = ((annRows ?? []) as RawAnn[]).flatMap((a) => {
    const embedded = Array.isArray(a.exams) ? a.exams[0] : a.exams;
    const exam = getExamByName(embedded?.name);
    if (!exam) return [];
    return [{
      id: a.id,
      exam: exam.slug,
      sittingKey: a.sitting_key,
      sitting: a.sitting,
      stage: a.stage,
      announcedOn: a.announced_on,
      askUntil: a.ask_until,
      openedBy: a.opened_by,
    }];
  });

  // One head-count per exam that has a sitting: a count header, never rows.
  const studentCounts = new Map<string, number>();
  const examIds = new Map<string, string>();
  for (const slug of [...new Set(sittings.map((s) => s.exam))]) {
    const { count, error } = await db
      .from("student_profiles")
      .select("user_id", { count: "exact", head: true })
      .contains("target_exams", [slug]);
    if (error) throw new Error(`student_profiles ${slug}: ${error.message}`);
    studentCounts.set(slug, count ?? 0);
  }
  const names = [...new Set(sittings.map((s) => s.exam))].flatMap((slug) => {
    const name = getExamBySlug(slug)?.examName;
    return name ? [{ slug, name }] : [];
  });
  if (names.length) {
    const { data: examRows, error } = await db.from("exams").select("id, name").in("name", names.map((n) => n.name));
    if (error) throw new Error(`exams: ${error.message}`);
    for (const n of names) {
      const row = (examRows ?? []).find((r) => r.name === n.name);
      if (row) examIds.set(n.slug, row.id as string);
    }
  }
  return { sittings, announcements, studentCounts, examIds };
}

export async function applyResultPlans(
  db: SupabaseClient,
  plans: readonly ResultPlan[],
  examIds: ReadonlyMap<string, string>
): Promise<{ opened: number; moved: number; alreadyThere: number }> {
  let opened = 0;
  let moved = 0;
  let alreadyThere = 0;
  for (const p of plans) {
    if (p.action === "open") {
      const examId = examIds.get(p.exam);
      if (!examId) throw new Error(`no exam row for ${p.exam}`);
      const { error } = await db.from("result_announcements").insert({
        exam_id: examId,
        sitting: p.sitting,
        sitting_key: p.sittingKey,
        stage: p.stage,
        score_line: p.scoreLine,
        announced_on: p.announcedOn,
        ask_until: p.askUntil,
        opened_by: "auto",
      });
      if (error?.code === "23505") alreadyThere++;
      else if (error) throw new Error(`open ${p.exam} ${p.sitting}: ${error.message}`);
      else opened++;
    } else if (p.action === "move") {
      const { data, error } = await db
        .from("result_announcements")
        .update({ announced_on: p.announcedOn, ask_until: p.askUntil })
        .eq("id", p.announcementId)
        .eq("opened_by", "auto")
        .select("id");
      if (error) throw new Error(`move ${p.exam} ${p.sitting}: ${error.message}`);
      if ((data ?? []).length) moved++;
    }
  }
  return { opened, moved, alreadyThere };
}
