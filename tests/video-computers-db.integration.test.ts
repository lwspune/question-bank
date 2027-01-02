/**
 * The school computers' lesson list (migration 0410).
 *
 * Load-bearing properties:
 *  - a code is traded for a key once, in time, and only after the superadmin made the row;
 *  - a key works on the first computer that uses it and no other;
 *  - two computers never hold one lesson, and a computer holds one lesson at a time;
 *  - a silent computer's lesson goes to another only after 30 minutes, after fresh lessons;
 *  - three failures stop a lesson; a lesson whose text changed stops before it is drawn or goes live;
 *  - pausing (one or all) hands out nothing and stops what is being drawn;
 *  - nobody but the server can touch any of it.
 *
 * Skipped when env is missing.
 */
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";
import { hashSecret } from "@/lib/videoComputers/pair";
import { testRunId } from "./helpers/runId";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const RUN = testRunId();
const SLUG = `video-jobs-${RUN}`;
const MINUTE = 60_000;

describe.skipIf(!HAS_ENV)("the school computers' lesson list (0410)", () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
  const db = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY as string, { auth: { persistSession: false } });
  const anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string, { auth: { persistSession: false } });
  const lessons: string[] = [];
  const computers: string[] = [];
  let chapter = "";

  async function call<T>(fn: string, args: object = {}): Promise<T> {
    const { data, error } = await db.rpc(fn, args);
    if (error) throw new Error(`${fn}: ${error.message}`);
    return data as T;
  }
  const take = (c: string) => call<{ lesson: string; name: string; package: string } | null>("video_job_take", { p_computer: c });
  const job = async (id: string) => (await db.from("video_jobs").select("*").eq("concept_id", id).single()).data as Record<string, unknown>;
  const silentFor = (id: string, minutes: number) => db.from("video_jobs").update({ beat_at: new Date(Date.now() - minutes * MINUTE).toISOString() }).eq("concept_id", id);
  async function computer(row: object = {}) {
    const { data, error } = await db.from("video_computers").insert({ name: `T ${RUN}`.slice(0, 40), ...row }).select("id").single();
    if (error) throw new Error(error.message);
    computers.push(data.id);
    return data.id as string;
  }
  const add = (id: string, position: number) => call("video_job_add", { p_lesson: id, p_package: "1767200000000", p_seconds: 300, p_position: position });

  beforeAll(async () => {
    const ch = await db.from("learn_chapters").insert({ slug: SLUG, title: SLUG }).select("id").single();
    if (ch.error) throw new Error(ch.error.message);
    chapter = ch.data.id;
    const made = await db
      .from("learn_concepts")
      .insert([1, 2, 3].map((n) => ({ chapter_id: chapter, code: `C0${n}`, slug: `lesson-${n}`, title: `Lesson ${n}`, one_liner: "x", grp: "g", tier: "core", status: "approved", body: { n }, position: n })))
      .select("id, code")
      .order("code");
    if (made.error) throw new Error(made.error.message);
    lessons.push(...made.data.map((l) => l.id));
  });
  afterAll(async () => {
    await db.from("learn_chapters").delete().eq("slug", SLUG);
    await db.from("video_computers").delete().in("id", computers);
  });
  beforeEach(async () => {
    await db.from("video_work").update({ paused: false }).eq("only_row", true);
    await db.from("video_jobs").delete().in("concept_id", lessons);
    for (const [i, id] of lessons.entries()) await add(id, i);
  });

  it("trades a code for a key once, and only in time", async () => {
    const [code, key] = [await hashSecret(`code ${RUN}`), await hashSecret(`key ${RUN}`)];
    const swap = (hash: string) => call<string | null>("video_computer_pair", { p_pair_hash: hash, p_key_hash: key });
    expect(await swap(code)).toBeNull();
    const id = await computer({ pair_hash: code, pair_until: new Date(Date.now() - 1000).toISOString() });
    expect(await swap(code)).toBeNull();
    await db.from("video_computers").update({ pair_until: new Date(Date.now() + MINUTE).toISOString() }).eq("id", id);
    expect(await swap(code)).toMatch(/^T /);
    expect(await swap(code)).toBeNull();
  });

  it("locks a key to the first computer that uses it", async () => {
    const key = await hashSecret(`lock ${RUN}`);
    const id = await computer({ key_hash: key });
    const enter = (machine: string) => call<{ id?: string; refused?: string }>("video_computer_enter", { p_key_hash: key, p_machine: machine, p_specs: "i5" });
    expect((await enter("a".repeat(43))).id).toBe(id);
    expect((await enter("b".repeat(43))).refused).toBe("other");
    expect((await enter("a".repeat(43))).id).toBe(id);
    await db.from("video_computers").update({ off_at: new Date().toISOString() }).eq("id", id);
    expect((await enter("a".repeat(43))).refused).toBe("off");
  });

  it("gives each lesson to one computer, even when all ask at once", async () => {
    const pcs = await Promise.all([1, 2, 3, 4].map(() => computer()));
    const got = await Promise.all(pcs.map(take));
    const ids = got.filter(Boolean).map((j) => j?.lesson);
    expect(ids.length).toBe(3);
    expect(new Set(ids).size).toBe(3);
  });

  it("gives a computer its own lesson back, in the list's order", async () => {
    const pc = await computer();
    const first = await take(pc);
    expect(first).toMatchObject({ lesson: lessons[0], name: `${SLUG}__lesson-1`, package: "1767200000000" });
    expect((await take(pc))?.lesson).toBe(lessons[0]);
  });

  it("passes on a silent computer's lesson after 30 minutes, fresh lessons first", async () => {
    const [slow, other] = [await computer(), await computer()];
    await take(slow);
    await silentFor(lessons[0], 29);
    expect((await take(other))?.lesson).toBe(lessons[1]);
    await silentFor(lessons[0], 31);
    const third = await computer();
    expect((await take(third))?.lesson).toBe(lessons[2]);
    const fourth = await computer();
    expect((await take(fourth))?.lesson).toBe(lessons[0]);
    // The first computer wakes up: it is told to stop, and cannot put a video live.
    expect(await call("video_job_beat", { p_computer: slow, p_lesson: lessons[0], p_progress: 50 })).toBe(false);
    expect(await call("video_job_mine", { p_computer: slow, p_lesson: lessons[0] })).toBe("no");
    expect(await call("video_job_live", { p_computer: slow, p_lesson: lessons[0], p_making_seconds: 9 })).toBe(false);
    expect(await call("video_job_beat", { p_computer: fourth, p_lesson: lessons[0], p_progress: 50 })).toBe(true);
  });

  it("stops a lesson after three failures, and keeps why", async () => {
    await db.from("video_jobs").delete().in("concept_id", lessons.slice(1));
    const pc = await computer();
    for (const n of [1, 2, 3]) {
      expect((await take(pc))?.lesson).toBe(lessons[0]);
      await call("video_job_failed", { p_computer: pc, p_lesson: lessons[0], p_problem: `no ${n}` });
    }
    expect(await take(pc)).toBeNull();
    expect(await job(lessons[0])).toMatchObject({ status: "stopped", failures: 3, problem: "no 3", computer_id: null });
  });

  it("stops a lesson six computers went silent on", async () => {
    await db.from("video_jobs").delete().in("concept_id", lessons.slice(1));
    await take(await computer());
    await db.from("video_jobs").update({ lost: 5 }).eq("concept_id", lessons[0]);
    await silentFor(lessons[0], 31);
    expect(await take(await computer())).toBeNull();
    expect((await job(lessons[0])).status).toBe("stopped");
  });

  it("stops a lesson whose text changed, before drawing and before going live", async () => {
    const pc = await computer();
    await take(pc);
    await db.from("learn_concepts").update({ title: "Lesson 1, new" }).eq("id", lessons[0]);
    await db.from("learn_concepts").update({ title: "Lesson 2, new" }).eq("id", lessons[1]);
    expect(await call("video_job_mine", { p_computer: pc, p_lesson: lessons[0] })).toBe("changed");
    await call("video_job_failed", { p_computer: pc, p_lesson: lessons[0], p_problem: "changed", p_stop: true });
    expect((await job(lessons[0])).status).toBe("stopped");
    expect((await take(pc))?.lesson).toBe(lessons[2]);
    expect((await job(lessons[1])).status).toBe("stopped");
    await add(lessons[1], 0);
    expect((await job(lessons[1])).status).toBe("waiting");
  });

  it("pauses one computer or all of them", async () => {
    const pc = await computer();
    await take(pc);
    const beat = () => call("video_job_beat", { p_computer: pc, p_lesson: lessons[0], p_progress: 10 });
    expect(await beat()).toBe(true);
    await db.from("video_computers").update({ paused: true }).eq("id", pc);
    expect(await beat()).toBe(false);
    expect(await take(pc)).toBeNull();
    await db.from("video_computers").update({ paused: false }).eq("id", pc);
    await db.from("video_work").update({ paused: true }).eq("only_row", true);
    expect(await beat()).toBe(false);
    expect(await take(await computer())).toBeNull();
  });

  it("counts a finished video and shows it all on the page", async () => {
    const pc = await computer();
    await take(pc);
    expect(await call("video_job_live", { p_computer: pc, p_lesson: lessons[0], p_making_seconds: 1200 })).toBe(true);
    const state = await call<{ computers: { id: string; made: number; makingSeconds: number; lesson: unknown }[]; lessons: { id: string; status: string }[] }>("video_computers_state");
    expect(state.computers.find((c) => c.id === pc)).toMatchObject({ made: 1, makingSeconds: 1200, lesson: null });
    expect(state.lessons.find((l) => l.id === lessons[0])?.status).toBe("live");
  });

  it("is the server's alone", async () => {
    for (const t of ["video_computers", "video_jobs", "video_work"]) expect((await anon.from(t).select("*")).error).not.toBeNull();
    expect((await anon.rpc("video_computers_state")).error).not.toBeNull();
    expect((await anon.rpc("video_job_take", { p_computer: lessons[0] })).error).not.toBeNull();
  });
});
