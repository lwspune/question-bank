/**
 * Six-option multiple-select questions (A-F) through the commit path.
 *
 * The Balbharati Std XII Information Technology book prints its "choose three
 * correct answers" questions with six options, a) to f). `option_label` allowed
 * A-E (0001 + 0140); migration 0387 adds F. commitStaged must store all six,
 * with F among the correct set, and record the set itself as `msq`.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { commitStaged } from "@/lib/upload/commit";
import { msqContentHash } from "@/lib/upload/hash";
import type { ParsedRowPayload, StoredOptionLabel } from "@/lib/upload/validate";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN_ID = testRunId();

const LABELS: StoredOptionLabel[] = ["A", "B", "C", "D", "E", "F"];

function msq(sourceRow: number, text: string, optionTexts: string[], correct: StoredOptionLabel[]): ParsedRowPayload {
  return {
    sourceRow,
    subjectName: "Physics",
    chapterName: `Six Options ${RUN_ID}`,
    subtopicName: "Probe",
    text,
    difficulty: "MODERATE",
    questionFormat: "msq",
    options: LABELS.slice(0, optionTexts.length).map((label, i) => ({
      label,
      text: optionTexts[i],
      isCorrect: correct.includes(label),
    })),
    contentHash: msqContentHash(text, optionTexts, correct),
  };
}

describe.skipIf(!HAS_ENV)("commitStaged + six options (msq)", () => {
  let admin: SupabaseClient;
  let orgId: string;
  let adminUserId: string;
  let examId: string;

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });

    const { data: u } = await admin.auth.admin.createUser({
      email: `commit-six-${RUN_ID}@test.local`,
      password: "commit-six-pw-1234",
      email_confirm: true,
    });
    adminUserId = u.user!.id;

    const { data: org } = await admin
      .from("organizations")
      .insert({ name: `Commit-Six Org ${RUN_ID}` })
      .select("id")
      .single();
    orgId = org!.id;

    await admin.from("org_members").insert({ org_id: orgId, user_id: adminUserId, role: "ADMIN" });

    const { data: exam } = await admin.from("exams").select("id").eq("name", "MHT-CET").single();
    examId = exam!.id;
  });

  afterAll(async () => {
    if (orgId) await admin.from("organizations").delete().eq("id", orgId);
    if (adminUserId) await admin.auth.admin.deleteUser(adminUserId);
  });

  it("stores all six options with F in the correct set, as msq", async () => {
    const row = msq(
      1,
      `Six-option probe ${RUN_ID}: which three are vowels?`,
      ["a", "b", "c", "d", "e", "f (a vowel here)"],
      ["A", "E", "F"]
    );

    const result = await commitStaged(admin, {
      orgId,
      examId,
      filename: `six-${RUN_ID}.json`,
      createdBy: adminUserId,
      rows: [row],
      visibility: "PRIVATE",
    });

    expect(result.errors).toEqual([]);
    expect(result.inserted).toBe(1);

    const { data: q } = await admin
      .from("questions")
      .select("id, question_format")
      .eq("org_id", orgId)
      .eq("content_hash", row.contentHash)
      .single();
    expect(q!.question_format).toBe("msq");

    const { data: opts } = await admin
      .from("options")
      .select("label, is_correct")
      .eq("question_id", q!.id)
      .order("label");
    expect(opts!.map((o) => o.label)).toEqual(["A", "B", "C", "D", "E", "F"]);
    expect(opts!.filter((o) => o.is_correct).map((o) => o.label)).toEqual(["A", "E", "F"]);
  });
});
