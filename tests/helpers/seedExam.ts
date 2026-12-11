/**
 * seedExamId(): THE way a test borrows an exam for its fixture rows.
 *
 *   const examId = await seedExamId(admin);          // MHT-CET
 *   const otherId = await seedExamId(admin, "NDA");  // a second seeded exam
 *
 * Both exams are made by `npm run testdb:seed` and nothing deletes them.
 * Never borrow "the first exam by name": other tests make and delete their
 * own exams, and one sorting first gets borrowed and then deleted under you,
 * taking every row hung on it (mock_tests.exam_id is ON DELETE CASCADE).
 * tests/test-db-sharing.test.ts fails a test that tries.
 */
import type { SupabaseClient } from "@supabase/supabase-js";

export const SEED_EXAM = "MHT-CET";
export const SECOND_SEED_EXAM = "NDA";

export async function seedExamId(admin: SupabaseClient, name: string = SEED_EXAM): Promise<string> {
  const { data, error } = await admin.from("exams").select("id").eq("name", name).single();
  if (error || !data) {
    throw new Error(`seed exam "${name}" is missing from the test project (npm run testdb:seed): ${error?.message ?? "no row"}`);
  }
  return (data as { id: string }).id;
}
