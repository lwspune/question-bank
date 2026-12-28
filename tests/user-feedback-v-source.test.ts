/**
 * Feedback V passes to the team (migration 0314): user_feedback gains a
 * `source` ('form' | 'v') and a kind 'problem' beside 'feature'.
 *
 * - Only the server writes source 'v' (a student's own insert stays 'form').
 * - A problem, like a feature request, must carry a message.
 * - saveVFeedback masks an email or phone before storing.
 * - The team can reply to a problem exactly as to a feature request, and the
 *   student sees both on /feedback.
 *
 * Runs against the TEST project. Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { saveVDiagramRequest, saveVFeedback } from "@/lib/feedback/vFeedback";
import { saveFeedbackReply, listOwnRequests } from "@/lib/feedback/replyService";
import type { SendPayload, SendResult } from "@/lib/email/resend";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const PASSWORD = "vfb-test-password-1234";
const RUN_ID = testRunId();
const EMAIL = `vfb-${RUN_ID}@test.local`;

describe.skipIf(!HAS_ENV)("user_feedback source + problem (0314)", () => {
  let admin: SupabaseClient;
  let student: SupabaseClient;
  let userId: string;

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const { data } = await admin.auth.admin.createUser({ email: EMAIL, password: PASSWORD, email_confirm: true });
    userId = data.user!.id;
    student = createClient(url, anon, { auth: { persistSession: false } });
    await mustSignIn(EMAIL, student, { email: EMAIL, password: PASSWORD });
  });

  afterAll(async () => {
    if (userId) await admin.auth.admin.deleteUser(userId);
  });

  it("a student's own insert is stamped source 'form'", async () => {
    const { data, error } = await student
      .from("user_feedback")
      .insert({ user_id: userId, kind: "feature", message: "add CUET" })
      .select("source")
      .single();
    expect(error).toBeNull();
    expect(data!.source).toBe("form");
  });

  it("a student cannot claim source 'v'", async () => {
    const { error } = await student
      .from("user_feedback")
      .insert({ user_id: userId, kind: "problem", message: "pdf broken", source: "v" });
    expect(error).not.toBeNull();
  });

  it("a problem must carry a message, and an unknown source is refused", async () => {
    const noMessage = await admin.from("user_feedback").insert({ user_id: userId, kind: "problem", source: "v" });
    expect(noMessage.error).not.toBeNull();
    const badSource = await admin
      .from("user_feedback")
      .insert({ user_id: userId, kind: "problem", message: "x", source: "email" });
    expect(badSource.error).not.toBeNull();
  });

  it("saveVFeedback stores a V row with personal details masked", async () => {
    const id = await saveVFeedback(admin, userId, {
      kind: "problem",
      message: "The PDF will not open, mail me at someone@example.com or 9876543210",
    });
    const { data } = await admin.from("user_feedback").select("kind, source, message").eq("id", id).single();
    expect(data).toEqual({
      kind: "problem",
      source: "v",
      message: "The PDF will not open, mail me at [email] or [phone]",
    });
  });

  it("the same missing drawing is asked for once per student", async () => {
    const message = "Diagram wanted: vestigial organs (SSC, Biology)";
    const first = await saveVDiagramRequest(admin, userId, message);
    expect(await saveVDiagramRequest(admin, userId, message)).toBe(first);
    const { data } = await admin.from("user_feedback").select("kind").eq("user_id", userId).eq("message", message);
    expect(data).toEqual([{ kind: "feature" }]);
  });

  it("the team can reply to a problem, and the student sees it on /feedback", async () => {
    const id = await saveVFeedback(admin, userId, { kind: "problem", message: "Timer froze on mock" });
    const sent: SendPayload[] = [];
    const send = async (p: SendPayload): Promise<SendResult> => {
      sent.push(p);
      return { ok: true, providerId: `fake-${sent.length}` };
    };
    const res = await saveFeedbackReply(
      admin,
      { feedbackId: id, reply: { status: "received", note: "Looking into it" }, repliedBy: null },
      { send }
    );
    expect(res.ok).toBe(true);
    expect(sent).toHaveLength(1);

    const own = await listOwnRequests(student);
    const mine = own.find((r) => r.id === id);
    expect(mine?.reply?.status).toBe("received");
    expect(own.some((r) => r.message === "add CUET")).toBe(true);
  });
});
