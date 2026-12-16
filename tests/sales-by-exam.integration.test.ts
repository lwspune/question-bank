/**
 * Integration test for public.sales_by_exam (migration 0359), the rows behind
 * /dashboard/sales "Sales by exam". The pure core (tests/sales-by-exam.test.ts)
 * places each row under an exam; this checks the rows the database hands it.
 *
 * Load-bearing properties:
 *  - the same sales as sales_by_period: paid passes (source 'razorpay') and
 *    book purchases; a comp grant is not a sale; a refunded sale is a row,
 *    flagged refunded;
 *  - the window is IST days, both ends included: 23:45 IST on the last day is
 *    in, 00:00 IST the next day is out, and so is 23:59 IST the day before;
 *  - practised_exam is the exam the buyer practised most BEFORE paying:
 *    questions answered (question_practiced, answer_wrong) and mocks started;
 *    the 7 days before win over the 30 days before, even with fewer answers;
 *    practice after the purchase, or older than 30 days, does not count;
 *  - the profile's focus_exam and target_exams come back as stored;
 *  - students and anon cannot call it (service role only).
 *
 * Its sales are dated July 1999 and each has its own amount, so rows other
 * tests leave in the shared test database cannot be mistaken for its own.
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN = testRunId();
const PAY = (n: string) => `pay_byexam_${RUN}_${n}`;
/** IST wall time -> ISO. */
const ist = (local: string) => new Date(`${local}+05:30`).toISOString();

type Row = {
  kind: string;
  refunded: boolean;
  amount: number;
  currency: string;
  scope: string | null;
  ebook_slug: string | null;
  practised_exam: string | null;
  focus_exam: string | null;
  target_exams: string[] | null;
};

/** Every amount this test sells at, so its rows can be told apart. */
const AMOUNTS = {
  sevenDays: 10101,
  thirtyDays: 10203,
  oldPractice: 10305,
  afterPurchase: 10407,
  mock: 10509,
  lastMinute: 10611,
  nextDay: 10713,
  dayBefore: 10815,
  book: 10917,
  comp: 11019,
} as const;
const OURS = new Set<number>(Object.values(AMOUNTS));

describe.skipIf(!HAS_ENV)("sales_by_exam", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  const users: Record<string, string> = {};
  let mockId = "";
  let bookSlug = "";

  async function rows(from: string, to: string): Promise<Row[]> {
    const { data, error } = await admin.rpc("sales_by_exam", { p_from: from, p_to: to });
    if (error) throw new Error(`sales_by_exam: ${error.message}`);
    return ((data ?? []) as Row[]).filter((r) => OURS.has(Number(r.amount)));
  }
  const byAmount = (list: Row[], amount: number) => list.find((r) => Number(r.amount) === amount);

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });

    for (const name of ["a", "b", "c", "d", "e", "f"]) {
      const created = await admin.auth.admin.createUser({
        email: `sales_byexam_${name}_${RUN}@test.invalid`,
        password: "sales-test-1234",
        email_confirm: true,
      });
      if (created.error) throw new Error(`create user ${name}: ${created.error.message}`);
      users[name] = created.data.user!.id;
    }

    const exam = async (name: string) => {
      const { data, error } = await admin.from("exams").select("id").eq("name", name).single();
      if (error) throw new Error(`exam ${name}: ${error.message}`);
      // The exam's oldest row is a seed row, never another file's fixture (tests/test-db-sharing.test.ts).
      const q = await admin
        .from("questions")
        .select("id")
        .eq("exam_id", data.id)
        .order("created_at", { ascending: true })
        .limit(1)
        .single();
      if (q.error) throw new Error(`question of ${name}: ${q.error.message}`);
      return { id: data.id as string, question: q.data.id as string };
    };
    const nda = await exam("NDA");
    const cet = await exam("MHT-CET");

    mockId = randomUUID();
    const { error: mockError } = await admin.from("mock_tests").insert({
      id: mockId,
      slug: `sales-byexam-${RUN}`,
      exam_id: cet.id,
      paper_code: "maths",
      pyq_year: 2099,
      title: `Sales by exam ${RUN}`,
      duration_secs: 60,
      marking: { correct: 1, wrong: 0 },
      sections: [{ key: "mathematics", label: "Mathematics", count: 1 }],
      questions: [{ position: 1, questionId: cet.question, sectionKey: "mathematics", marks: 1, negMarks: 0 }],
      total_questions: 1,
      total_marks: 1,
      status: "draft",
    });
    if (mockError) throw new Error(`insert mock: ${mockError.message}`);
    const { error: attemptError } = await admin.from("mock_attempts").insert({
      mock_id: mockId,
      user_id: users.e,
      started_at: ist("1999-07-14T10:00:00"),
      expires_at: ist("1999-07-14T10:01:00"),
      status: "submitted",
    });
    if (attemptError) throw new Error(`insert attempt: ${attemptError.message}`);

    const practice = (who: string, kind: string, question: string, at: string) => ({
      user_id: users[who],
      kind,
      ref_kind: "question",
      ref_id: question,
      metadata: {},
      created_at: ist(at),
    });
    const { error: practiceError } = await admin.from("user_activity").insert([
      // a: one NDA answer 2 days before, three MHT-CET answers 20 days before: the 7 days win.
      practice("a", "question_practiced", nda.question, "1999-07-08T09:00:00"),
      practice("a", "answer_wrong", cet.question, "1999-06-20T09:00:00"),
      practice("a", "answer_wrong", cet.question, "1999-06-20T09:05:00"),
      practice("a", "question_practiced", cet.question, "1999-06-20T09:10:00"),
      // b: MHT-CET 15 days before, nothing in the last 7.
      practice("b", "question_practiced", cet.question, "1999-06-25T09:00:00"),
      // c: practice 70 days before only: too old.
      practice("c", "question_practiced", nda.question, "1999-05-01T09:00:00"),
      // d: practice an hour AFTER paying does not count.
      practice("d", "question_practiced", nda.question, "1999-07-10T11:00:00"),
    ]);
    if (practiceError) throw new Error(`insert practice: ${practiceError.message}`);

    // c has no usable practice: the profile comes back for the page to fall back on.
    const { error: profileError } = await admin
      .from("student_profiles")
      .upsert({ user_id: users.c, target_exams: ["nda", "mht-cet"], focus_exam: "nda" }, { onConflict: "user_id" });
    if (profileError) throw new Error(`profile: ${profileError.message}`);

    const pass = (who: string, ref: string, at: string, amount: number, over: Record<string, unknown> = {}) => ({
      user_id: users[who],
      scope: "mocks",
      source: "razorpay",
      status: "active",
      granted_at: ist(at),
      provider_ref: PAY(ref),
      amount_paise: amount,
      currency: "INR",
      ...over,
    });
    const { error: passError } = await admin.from("entitlements").insert([
      pass("a", "a", "1999-07-10T12:00:00", AMOUNTS.sevenDays, { scope: "practice" }),
      pass("b", "b", "1999-07-10T12:00:00", AMOUNTS.thirtyDays, { status: "revoked" }),
      pass("c", "c", "1999-07-10T12:00:00", AMOUNTS.oldPractice),
      pass("d", "d", "1999-07-10T10:00:00", AMOUNTS.afterPurchase),
      pass("e", "e", "1999-07-15T10:00:00", AMOUNTS.mock),
      pass("f", "f1", "1999-07-31T23:45:00", AMOUNTS.lastMinute),
      pass("f", "f2", "1999-08-01T00:00:00", AMOUNTS.nextDay),
      pass("f", "f3", "1999-07-09T23:59:00", AMOUNTS.dayBefore),
      pass("f", "f4", "1999-07-12T10:00:00", AMOUNTS.comp, { source: "comp", provider_ref: null }),
    ]);
    if (passError) throw new Error(`insert passes: ${passError.message}`);

    const { data: book, error: bookError } = await admin.from("ebooks").select("slug").limit(1).single();
    if (bookError) throw new Error(`pick a book: ${bookError.message}`);
    bookSlug = book.slug;
    const { error: buyError } = await admin.from("ebook_purchases").insert({
      user_id: users.f,
      ebook_slug: bookSlug,
      amount_paise: AMOUNTS.book,
      payment_id: PAY("book"),
      created_at: ist("1999-07-20T09:00:00"),
    });
    if (buyError) throw new Error(`insert book purchase: ${buyError.message}`);
  });

  afterAll(async () => {
    if (!admin) return;
    const ids = Object.values(users);
    await admin.from("ebook_purchases").delete().eq("payment_id", PAY("book"));
    await admin.from("user_activity").delete().in("user_id", ids);
    await admin.from("entitlements").delete().in("user_id", ids);
    await admin.from("mock_attempts").delete().in("user_id", ids);
    if (mockId) await admin.from("mock_tests").delete().eq("id", mockId);
    await admin.from("student_profiles").delete().in("user_id", ids);
    for (const id of ids) await admin.auth.admin.deleteUser(id);
  });

  it("returns the window's paid sales, IST days with both ends included", async () => {
    const got = await rows("1999-07-10", "1999-07-31");
    expect(got.map((r) => Number(r.amount)).sort()).toEqual(
      [
        AMOUNTS.sevenDays,
        AMOUNTS.thirtyDays,
        AMOUNTS.oldPractice,
        AMOUNTS.afterPurchase,
        AMOUNTS.mock,
        AMOUNTS.lastMinute,
        AMOUNTS.book,
      ].sort()
    );
  });

  it("a null start reads from the first sale", async () => {
    const got = await rows(null as unknown as string, "1999-07-31");
    expect(byAmount(got, AMOUNTS.dayBefore)).toBeDefined();
    expect(byAmount(got, AMOUNTS.nextDay)).toBeUndefined();
  });

  it("names the exam practised most before paying, the last 7 days first", async () => {
    const got = await rows("1999-07-10", "1999-07-31");
    expect(byAmount(got, AMOUNTS.sevenDays)).toMatchObject({ kind: "pass", scope: "practice", practised_exam: "NDA" });
    expect(byAmount(got, AMOUNTS.thirtyDays)).toMatchObject({ practised_exam: "MHT-CET", refunded: true });
    expect(byAmount(got, AMOUNTS.mock)).toMatchObject({ practised_exam: "MHT-CET" });
    expect(byAmount(got, AMOUNTS.oldPractice)?.practised_exam).toBeNull();
    expect(byAmount(got, AMOUNTS.afterPurchase)?.practised_exam).toBeNull();
  });

  it("hands back the profile as stored, and books with their slug", async () => {
    const got = await rows("1999-07-10", "1999-07-31");
    expect(byAmount(got, AMOUNTS.oldPractice)).toMatchObject({ focus_exam: "nda", target_exams: ["nda", "mht-cet"] });
    expect(byAmount(got, AMOUNTS.sevenDays)).toMatchObject({ refunded: false, currency: "INR", ebook_slug: null });
    expect(byAmount(got, AMOUNTS.book)).toMatchObject({ kind: "book", ebook_slug: bookSlug, scope: null });
  });

  it("is refused to anon", async () => {
    const { error } = await anon.rpc("sales_by_exam", { p_from: "1999-07-10", p_to: "1999-07-31" });
    expect(error).not.toBeNull();
  });
});
