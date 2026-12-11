/**
 * One exam's published mocks, read by exam (2026-12-04). The PYQs exam page
 * needs only its own exam's papers for the "papers" line, and reading every
 * published mock in the bank cost 720 KB a render. The exam-scoped read must
 * return exactly what the bank-wide read returns for that exam, in the same
 * order, and nothing of another exam.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { getPublishedMocks, getPublishedMocksOfExam } from "@/lib/mocks/query";
import { SECOND_SEED_EXAM, SEED_EXAM, seedExamId } from "./helpers/seedExam";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

describe.skipIf(!HAS_ENV)("published mocks of one exam", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  const ids = [randomUUID(), randomUUID(), randomUUID()];
  let exams: { id: string; name: string }[] = [];

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    // Two SEEDED exams by name (tests/helpers/seedExam.ts): "the first two by
    // name" can be another test's own exam, deleted mid-run with our mocks.
    exams = await Promise.all(
      [SEED_EXAM, SECOND_SEED_EXAM].map(async (name) => ({ id: await seedExamId(admin, name), name })),
    );
    // Two papers of the first exam (one a draft), one of the second.
    const rows = [
      { id: ids[0], exam: exams[0], status: "published", year: 2025 },
      { id: ids[1], exam: exams[0], status: "draft", year: 2024 },
      { id: ids[2], exam: exams[1], status: "published", year: 2025 },
    ].map((r) => ({
      id: r.id,
      slug: `mocks-of-exam-test-${r.id}`,
      exam_id: r.exam.id,
      paper_code: "test",
      pyq_year: r.year,
      title: "mocks-of-exam fixture",
      duration_secs: 60,
      marking: { correct: 4, wrong: -1 },
      total_questions: 0,
      total_marks: 0,
      status: r.status,
    }));
    const { error: insErr } = await admin.from("mock_tests").insert(rows);
    if (insErr) throw new Error(`mock fixtures: ${insErr.message}`);
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("mock_tests").delete().in("id", ids);
  });

  it("returns exactly the bank-wide list's papers of that exam, in the same order", async () => {
    const all = await getPublishedMocks(anon);
    for (const exam of exams) {
      const mine = await getPublishedMocksOfExam(anon, exam.id);
      expect(mine.map((m) => m.id)).toEqual(all.filter((m) => m.examName === exam.name).map((m) => m.id));
      expect(mine.every((m) => m.examName === exam.name)).toBe(true);
    }
  });

  it("holds the exam's published fixture, not its draft or another exam's", async () => {
    const mine = (await getPublishedMocksOfExam(anon, exams[0].id)).map((m) => m.id);
    expect(mine).toContain(ids[0]);
    expect(mine).not.toContain(ids[1]);
    expect(mine).not.toContain(ids[2]);
  });
});
