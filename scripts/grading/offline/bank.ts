/**
 * The bank's past-paper questions of one exam subject, for matchChapters
 * (chapters.ts). Read-only, service role: the test's paper is matched against
 * every PUBLIC or PRIVATE row, since a teacher's paper may be one not yet public.
 */
import { createClient } from "@supabase/supabase-js";
import type { BankRow } from "../../../src/lib/answerSheets/chapterStrength";

const PAGE = 1000;

/** "June 2025", with the note only when it adds to it ("10th May Shift 1"); a note naming the year is the sitting already. */
function sittingName(month: string | null, year: number | null, note: string | null): string {
  const base = [month, year].filter(Boolean).join(" ");
  if (!note) return base;
  return year && note.includes(String(year)) ? note : `${base} ${note}`.trim();
}

export async function loadBankRows(examName: string, subjectName: string): Promise<BankRow[]> {
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const exam = await admin.from("exams").select("id").eq("name", examName).maybeSingle();
  if (exam.error) throw new Error(exam.error.message);
  if (!exam.data) throw new Error(`No exam named "${examName}" in the bank.`);
  const subject = await admin.from("subjects").select("id").eq("exam_id", exam.data.id).eq("name", subjectName).maybeSingle();
  if (subject.error) throw new Error(subject.error.message);
  if (!subject.data) throw new Error(`${examName} has no subject named "${subjectName}".`);

  const rows: BankRow[] = [];
  for (let from = 0; ; from += PAGE) {
    const r = await admin
      .from("questions")
      .select("id, question_number, text, pyq_year, pyq_month, pyq_note, chapters(name)")
      .eq("subject_id", subject.data.id)
      .eq("question_kind", "pyq")
      .not("question_number", "is", null)
      .order("id")
      .range(from, from + PAGE - 1);
    if (r.error) throw new Error(r.error.message);
    for (const q of r.data) {
      const ch = q.chapters as unknown as { name: string } | null;
      if (!ch) continue;
      rows.push({
        sitting: sittingName(q.pyq_month, q.pyq_year, q.pyq_note),
        number: q.question_number as string,
        text: q.text,
        chapter: ch.name,
      });
    }
    if (r.data.length < PAGE) break;
  }
  return rows;
}
