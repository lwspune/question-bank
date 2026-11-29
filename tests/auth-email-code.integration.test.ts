/**
 * Integration test: the email-code calls the sign-up and reset pages make, run
 * against the TEST project's real Supabase Auth (2026-11-29).
 *
 * The code itself arrives by email, which a test cannot read, so the admin
 * API's generateLink stands in for the email: it makes the same one-time code
 * Supabase would send ({{ .Token }} in the template) without sending anything.
 * What is proved is the half that is ours: the exact verifyOtp / updateUser
 * calls in lib/auth/emailCode.ts turn a code into a session, a confirmed
 * email and a working new password, and a wrong code is refused.
 *
 * Skipped when env is missing.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { resetPasswordWithCode, verifySignupCode } from "@/lib/auth/emailCode";
import { testRunId } from "./helpers/runId";
import { SIGN_IN_TEST_TIMEOUT_MS, signInWorks } from "./helpers/fixture";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN_ID = testRunId();
const SIGNUP_EMAIL = `email-code-signup-${RUN_ID}@test.local`;
const RESET_EMAIL = `email-code-reset-${RUN_ID}@test.local`;
const PASSWORD = "email-code-first-1234";
const NEW_PASSWORD = "email-code-second-5678";

function anonClient(): SupabaseClient {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false },
  });
}

describe.skipIf(!HAS_ENV)("email codes", () => {
  let admin: SupabaseClient;
  const made: string[] = [];

  beforeAll(() => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
  });

  afterAll(async () => {
    for (const id of made) await admin.auth.admin.deleteUser(id);
  });

  it("a sign-up code signs the student in and confirms the email", async () => {
    const { data, error } = await admin.auth.admin.generateLink({
      type: "signup",
      email: SIGNUP_EMAIL,
      password: PASSWORD,
    });
    expect(error).toBeNull();
    made.push(data.user!.id);
    const code = data.properties!.email_otp;

    const student = anonClient();
    const wrong = await verifySignupCode(student, SIGNUP_EMAIL, code === "000000" ? "111111" : "000000");
    expect(wrong.ok).toBe(false);

    const right = await verifySignupCode(student, SIGNUP_EMAIL, code);
    expect(right).toEqual({ ok: true });
    const { data: me } = await student.auth.getUser();
    expect(me.user?.email).toBe(SIGNUP_EMAIL);
    expect(me.user?.email_confirmed_at).toBeTruthy();
  });

  it("a reset code sets a new password that signs in, and the old one stops working", async () => {
    const { data: created } = await admin.auth.admin.createUser({
      email: RESET_EMAIL,
      password: PASSWORD,
      email_confirm: true,
    });
    made.push(created.user!.id);
    const { data, error } = await admin.auth.admin.generateLink({ type: "recovery", email: RESET_EMAIL });
    expect(error).toBeNull();

    const student = anonClient();
    const result = await resetPasswordWithCode(student, {
      email: RESET_EMAIL,
      code: data.properties!.email_otp,
      password: NEW_PASSWORD,
    });
    expect(result).toEqual({ ok: true });

    expect(await signInWorks("old password", anonClient(), { email: RESET_EMAIL, password: PASSWORD })).toBe(false);
    expect(await signInWorks("new password", anonClient(), { email: RESET_EMAIL, password: NEW_PASSWORD })).toBe(true);
  }, SIGN_IN_TEST_TIMEOUT_MS);

  it("a wrong reset code changes nothing", async () => {
    const student = anonClient();
    const result = await resetPasswordWithCode(student, {
      email: RESET_EMAIL,
      code: "000000",
      password: "email-code-third-9999",
    });
    expect(result.ok).toBe(false);
    const { data: session } = await student.auth.getSession();
    expect(session.session).toBeNull();
  });
});
