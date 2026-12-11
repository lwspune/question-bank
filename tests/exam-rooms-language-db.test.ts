/**
 * Integration test: a circle's question card carries the question's other
 * language (2026-12-11), read through the same loaders the window uses
 * (loadMessages, answerDaily) against the TEST project.
 *
 * - the pinned card carries the translated question and options;
 * - the translated solution, like the English one and the key, only after
 *   the student answered.
 *
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";
import { loadMessages, answerDaily } from "@/lib/rooms/server";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN_ID = testRunId();
const ROOM = `test-lang-${RUN_ID}`;

describe.skipIf(!HAS_ENV)("circle card language (2026-12-11)", () => {
  let admin: SupabaseClient;
  let user = "";
  let questionId = "";
  let optionIds: { id: string; label: string; is_correct: boolean }[] = [];

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const { data: u, error } = await admin.auth.admin.createUser({ email: `rooms-lang-${RUN_ID}@test.local`, email_confirm: true });
    if (error || !u.user) throw new Error(`createUser failed: ${error?.message}`);
    user = u.user.id;
    // A seed MCQ with no translation of its own, so the cleanup removes only ours.
    const { data: qs } = await admin
      .from("questions")
      .select("id, question_translations(lang)")
      .eq("question_format", "mcq")
      .like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`)
      .limit(20);
    const q = (qs ?? []).find((r) => !(r.question_translations as unknown[] | null)?.length);
    if (!q) throw new Error("no untranslated seed MCQ");
    questionId = q.id as string;
    const { data: opts } = await admin.from("options").select("id, label, is_correct").eq("question_id", questionId).order("label");
    optionIds = (opts ?? []) as typeof optionIds;
    const qt = await admin.from("question_translations").insert({ question_id: questionId, lang: "hi", text: "हिन्दी प्रश्न", context: null, solution: "हिन्दी हल" });
    if (qt.error) throw new Error(qt.error.message);
    const ot = await admin.from("option_translations").insert(optionIds.map((o) => ({ option_id: o.id, lang: "hi", text: `विकल्प ${o.label}` })));
    if (ot.error) throw new Error(ot.error.message);
    const room = await admin.from("exam_rooms").insert({ exam_slug: ROOM, open: true });
    if (room.error) throw new Error(room.error.message);
    const mem = await admin.from("exam_room_members").insert({ exam_slug: ROOM, user_id: user, display_name: "Lang T." });
    if (mem.error) throw new Error(mem.error.message);
    const pin = await admin.rpc("post_exam_room_daily", { p_exam_slug: ROOM, p_question_id: questionId, p_body: "Today's question." });
    if (pin.error) throw new Error(pin.error.message);
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("exam_rooms").delete().eq("exam_slug", ROOM); // cascades
    if (optionIds.length) await admin.from("option_translations").delete().in("option_id", optionIds.map((o) => o.id)).eq("lang", "hi");
    if (questionId) await admin.from("question_translations").delete().eq("question_id", questionId).eq("lang", "hi");
    if (user) await admin.auth.admin.deleteUser(user);
  });

  it("carries the translated question and options, but no solution before the answer", async () => {
    const { pinned } = await loadMessages(admin, user, ROOM, {});
    const t = pinned?.question?.translations?.hi;
    expect(t?.text).toBe("हिन्दी प्रश्न");
    expect(Object.values(t?.options ?? {}).length).toBe(optionIds.length);
    expect(t).not.toHaveProperty("solution");
    expect(pinned?.question?.answered).toBeNull();
  });

  it("adds the translated solution once the student answered", async () => {
    const { pinned } = await loadMessages(admin, user, ROOM, {});
    const r = await answerDaily(admin, user, ROOM, pinned!.id, optionIds[0].id);
    if ("dbError" in r) throw new Error(r.dbError);
    expect(r.question.answered).not.toBeNull();
    expect(r.question.translations?.hi?.solution).toBe("हिन्दी हल");
  });
});
