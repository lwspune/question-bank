/**
 * Integration test for reactions on circle messages (migration 0298). The rules
 * live in the guard trigger and the counting function, so they are tested
 * against the database itself (the TEST project; tests/setup.ts refuses prod):
 *
 * - one reaction per student per message: a second one replaces the first;
 * - only one of the six words;
 * - only a member, not while muted, only in an open circle;
 * - never on a grey line or a hidden message;
 * - exam_room_reaction_counts: per message and reaction, with "mine", only for
 *   messages of the circle asked about, and none for a hidden message;
 * - anon cannot read reactions (RLS on, no policies).
 *
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN_ID = testRunId();
const ROOM = `test-react-${RUN_ID}`;
const OTHER = `test-react-other-${RUN_ID}`;

describe.skipIf(!HAS_ENV)("exam room reactions (0298)", () => {
  let admin: SupabaseClient;
  let anonClient: SupabaseClient;
  const users: string[] = [];
  let a = "";
  let b = "";
  let c = "";
  let outsider = "";
  let teamPost = 0;
  let otherPost = 0;

  const react = (userId: string, messageId: number, reaction: string) =>
    admin.from("exam_room_reactions").upsert({ message_id: messageId, user_id: userId, reaction }, { onConflict: "message_id,user_id" });

  const counts = async (slug: string, ids: number[], viewer: string) => {
    const { data, error } = await admin.rpc("exam_room_reaction_counts", { p_exam_slug: slug, p_message_ids: ids, p_user_id: viewer });
    if (error) throw new Error(error.message);
    return (data ?? []) as { message_id: number; reaction: string; n: number; mine: boolean }[];
  };

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anonClient = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    for (const who of ["a", "b", "c", "out"]) {
      const { data, error } = await admin.auth.admin.createUser({ email: `react-${who}-${RUN_ID}@test.local`, email_confirm: true });
      if (error || !data.user) throw new Error(`createUser failed: ${error?.message}`);
      users.push(data.user.id);
    }
    [a, b, c, outsider] = users;
    const rooms = await admin.from("exam_rooms").insert([
      { exam_slug: ROOM, open: true },
      { exam_slug: OTHER, open: true },
    ]);
    if (rooms.error) throw new Error(rooms.error.message);
    const members = await admin.from("exam_room_members").insert([
      { exam_slug: ROOM, user_id: a, display_name: "Asha K." },
      { exam_slug: ROOM, user_id: b, display_name: "Bala M." },
      { exam_slug: ROOM, user_id: c, display_name: "Chetan P." },
      { exam_slug: OTHER, user_id: a, display_name: "Asha K." },
    ]);
    if (members.error) throw new Error(members.error.message);
    const team = await admin
      .from("exam_room_messages")
      .insert({ exam_slug: ROOM, author_kind: "team", display_name: "PYQ Vault team", body: "Three tips for Maths." })
      .select("id")
      .single();
    if (team.error) throw new Error(team.error.message);
    teamPost = Number(team.data.id);
    const other = await admin
      .from("exam_room_messages")
      .insert({ exam_slug: OTHER, author_kind: "team", display_name: "PYQ Vault team", body: "Another circle." })
      .select("id")
      .single();
    if (other.error) throw new Error(other.error.message);
    otherPost = Number(other.data.id);
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("exam_rooms").delete().in("exam_slug", [ROOM, OTHER]); // cascades
    for (const id of users) await admin.auth.admin.deleteUser(id);
  });

  it("keeps one reaction per student per message, a second replacing the first", async () => {
    expect((await react(a, teamPost, "like")).error).toBeNull();
    expect((await react(a, teamPost, "love")).error).toBeNull();
    const { data } = await admin.from("exam_room_reactions").select("reaction").eq("message_id", teamPost).eq("user_id", a);
    expect(data).toEqual([{ reaction: "love" }]);
  });

  it("takes only one of the six words", async () => {
    const r = await react(b, teamPost, "angry");
    expect(r.error?.code).toBe("23514");
  });

  it("refuses a student who has not joined the circle", async () => {
    const r = await react(outsider, teamPost, "like");
    expect(r.error?.message).toMatch(/exam_room:not_member/);
  });

  it("refuses a muted student until the mute ends", async () => {
    await admin
      .from("exam_room_members")
      .update({ muted_until: new Date(Date.now() + 3600_000).toISOString() })
      .eq("exam_slug", ROOM)
      .eq("user_id", c);
    expect((await react(c, teamPost, "like")).error?.message).toMatch(/exam_room:muted/);
    await admin.from("exam_room_members").update({ muted_until: null }).eq("exam_slug", ROOM).eq("user_id", c);
  });

  it("refuses a grey line", async () => {
    // Joining wrote Bala's first-join line (0291).
    const { data: line } = await admin
      .from("exam_room_messages")
      .select("id")
      .eq("exam_slug", ROOM)
      .eq("author_kind", "system")
      .eq("user_id", b)
      .single();
    const r = await react(a, Number(line!.id), "like");
    expect(r.error?.message).toMatch(/exam_room:react_target/);
  });

  it("refuses a hidden message, and counts none on one hidden later", async () => {
    const msg = await admin
      .from("exam_room_messages")
      .insert({ exam_slug: ROOM, author_kind: "team", display_name: "PYQ Vault team", body: "Soon hidden." })
      .select("id")
      .single();
    const id = Number(msg.data!.id);
    expect((await react(b, id, "fire")).error).toBeNull();
    await admin.from("exam_room_messages").update({ hidden_at: new Date().toISOString(), hidden_reason: "staff" }).eq("id", id);
    expect((await react(c, id, "fire")).error?.message).toMatch(/exam_room:react_target/);
    expect(await counts(ROOM, [id], b)).toEqual([]);
  });

  it("refuses a closed circle", async () => {
    await admin.from("exam_rooms").update({ open: false }).eq("exam_slug", OTHER);
    const r = await react(a, otherPost, "like");
    expect(r.error?.message).toMatch(/exam_room:closed/);
    await admin.from("exam_rooms").update({ open: true }).eq("exam_slug", OTHER);
  });

  it("counts per message and reaction, says which is mine, and only for the circle asked about", async () => {
    expect((await react(b, teamPost, "love")).error).toBeNull();
    expect((await react(c, teamPost, "thanks")).error).toBeNull();
    expect((await react(a, otherPost, "fire")).error).toBeNull();

    const forB = await counts(ROOM, [teamPost, otherPost], b);
    const byReaction = Object.fromEntries(forB.map((r) => [r.reaction, { n: r.n, mine: r.mine, message: Number(r.message_id) }]));
    expect(byReaction).toEqual({
      love: { n: 2, mine: true, message: teamPost },
      thanks: { n: 1, mine: false, message: teamPost },
    });
  });

  it("lets a student take their reaction away", async () => {
    const del = await admin.from("exam_room_reactions").delete().eq("message_id", teamPost).eq("user_id", c);
    expect(del.error).toBeNull();
    const left = await counts(ROOM, [teamPost], c);
    expect(left.find((r) => r.reaction === "thanks")).toBeUndefined();
  });

  it("shows anon nothing", async () => {
    const { data } = await anonClient.from("exam_room_reactions").select("message_id");
    expect(data ?? []).toEqual([]);
    const rpc = await anonClient.rpc("exam_room_reaction_counts", { p_exam_slug: ROOM, p_message_ids: [teamPost], p_user_id: a });
    expect(rpc.error).not.toBeNull();
  });
});
