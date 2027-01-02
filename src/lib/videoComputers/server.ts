import "server-only";
import { startVideoUpload, finishVideoUpload, VideoError } from "@/lib/learn/videoServer";
import { createTypedAdminClient } from "@/lib/supabase/admin";
import { hashSecret, newSecret } from "./pair";
import type { State } from "./status";

/** The school computers on the server (migration 0410). Routes check the key or the superadmin first. */

const BUCKET = "video-work";
/** Long enough to fetch the program on a slow school line. */
const FILE_SECONDS = 3600;
/** A scanned code must be picked up at once; a link is carried to the school. */
const CODE_MINUTES = 5;
const LINK_DAYS = 30;

const soon = (minutes: number) => new Date(Date.now() + minutes * 60_000).toISOString();

/** What the database's functions return is jsonb: each caller names its shape. */
async function call<T>(fn: Parameters<ReturnType<typeof createTypedAdminClient>["rpc"]>[0], args?: object): Promise<T> {
  const { data, error } = await createTypedAdminClient().rpc(fn, args as never);
  if (error) throw new Error(`${fn}: ${error.message}`);
  return data as T;
}

async function signed(path: string): Promise<string> {
  const { data, error } = await createTypedAdminClient().storage.from(BUCKET).createSignedUrl(path, FILE_SECONDS);
  if (error) throw new Error(`signing ${path}: ${error.message}`);
  return data.signedUrl;
}

// ---- a computer's calls ----

/** The secret for a key, once. Null while nobody has approved it. */
export async function join(secret: string): Promise<{ key: string; name: string } | null> {
  const key = newSecret();
  const name = await call<string | null>("video_computer_pair", { p_pair_hash: await hashSecret(secret), p_key_hash: await hashSecret(key) });
  return name ? { key, name } : null;
}

export type Caller = { id: string; name: string; paused: boolean };

export async function enter(key: string, machine: string, specs: string | null): Promise<Caller> {
  const who = await call<Caller | { refused: "other" | "off" }>("video_computer_enter", { p_key_hash: await hashSecret(key), p_machine: machine, p_specs: specs });
  if (!("refused" in who)) return who;
  if (who.refused === "other") throw new VideoError(403, "This link is already in use on another computer. Each computer needs its own.");
  throw new VideoError(410, "This computer was switched off on the Video computers page.");
}

export type ProgramFile = { name: string; sha256: string };

async function program(): Promise<ProgramFile[]> {
  const { data, error } = await createTypedAdminClient().from("video_work").select("files").single();
  if (error) throw new Error(`video_work: ${error.message}`);
  return data.files as ProgramFile[];
}

/** A file of the program, for anyone holding a working key. */
export async function programFile(key: string, name: string): Promise<string> {
  const { data, error } = await createTypedAdminClient().from("video_computers").select("id").eq("key_hash", await hashSecret(key)).is("off_at", null).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new VideoError(401, "This computer is not on the list.");
  const file = (await program()).find((f) => f.name === name);
  if (!file) throw new VideoError(404, "No such file.");
  return signed(`program/${file.sha256}/${file.name}`);
}

type Job = { lesson: string; package: string; seconds: number; name: string; title: string };

/**
 * The program as it is now, and a lesson when there is one and nobody paused this computer.
 * `unfit` is why this computer cannot draw at all (no browser, no disk space): it gets no lesson.
 */
export async function next(c: Caller, wantsLesson: boolean, unfit: string | null) {
  const files = await program();
  if (unfit) check(await table().update({ problem: unfit.slice(0, 1000), problem_at: new Date().toISOString() }).eq("id", c.id));
  const job = wantsLesson && !unfit ? await call<Job | null>("video_job_take", { p_computer: c.id }) : null;
  if (!job) return { name: c.name, paused: c.paused, files, job: null };
  const [timed, voice] = await Promise.all(["json", "wav"].map((kind) => signed(`lessons/${job.lesson}/${job.package}.${kind}`)));
  return { name: c.name, paused: c.paused, files, job: { ...job, timed, voice } };
}

export const beat = (c: Caller, lesson: string, progress: number) => call<boolean>("video_job_beat", { p_computer: c.id, p_lesson: lesson, p_progress: progress });

export const failed = (c: Caller, lesson: string, problem: string, stop = false) =>
  call<null>("video_job_failed", { p_computer: c.id, p_lesson: lesson, p_problem: problem, p_stop: stop });

async function mustHold(c: Caller, lesson: string) {
  const mine = await call<"yes" | "no" | "changed">("video_job_mine", { p_computer: c.id, p_lesson: lesson });
  if (mine === "changed") {
    await failed(c, lesson, "The lesson's text changed after its voice was made.", true);
    throw new VideoError(409, "The lesson's text changed.");
  }
  if (mine !== "yes") throw new VideoError(409, "Another computer has this lesson now.");
}

export async function upload(c: Caller, lesson: string) {
  await mustHold(c, lesson);
  const { version, uploads } = await startVideoUpload(lesson, true, Date.now());
  return { version, uploads: uploads.map(({ part, url }) => ({ part, url })) };
}

/** Makes the video live. Returns the lesson page's address. */
export async function finish(c: Caller, o: { lesson: string; version: string; seconds: number; took: number }): Promise<string> {
  await mustHold(c, o.lesson);
  const path = await finishVideoUpload({ lessonId: o.lesson, version: o.version, captions: true, seconds: o.seconds });
  await call<boolean>("video_job_live", { p_computer: c.id, p_lesson: o.lesson, p_making_seconds: o.took });
  return path;
}

// ---- the superadmin's calls ----

export const readState = () => call<State>("video_computers_state");

const table = () => createTypedAdminClient().from("video_computers");
const check = ({ error }: { error: { message: string; code?: string } | null }) => {
  if (error) throw new Error(error.message);
};

/** Adds the computer whose screen shows this code. */
export async function approve(code: string, name: string): Promise<string> {
  // Codes that were approved and never picked up.
  check(await table().delete().is("key_hash", null).is("machine_hash", null).eq("videos_made", 0).lt("pair_until", new Date().toISOString()));
  const { data, error } = await table().insert({ name, pair_hash: code, pair_until: soon(CODE_MINUTES) }).select("id").single();
  if (error?.code === "23505") throw new VideoError(409, "This code was already added. Look at the computer.");
  if (error) throw new Error(error.message);
  return data.id;
}

/** One link each. The secret is in the reply and nowhere else. */
export async function createLinks(names: readonly string[]): Promise<{ name: string; secret: string }[]> {
  const links = names.map((name) => ({ name, secret: newSecret() }));
  check(await table().insert(await Promise.all(links.map(async (l) => ({ name: l.name, pair_hash: await hashSecret(l.secret), pair_until: soon(LINK_DAYS * 1440) })))));
  return links;
}

/** A new link for the same computer: the old one, and whatever computer held it, stop working. */
export async function renewLink(id: string): Promise<{ name: string; secret: string }> {
  await release(id);
  const secret = newSecret();
  const { data, error } = await table()
    .update({ pair_hash: await hashSecret(secret), pair_until: soon(LINK_DAYS * 1440), key_hash: null, machine_hash: null, off_at: null })
    .eq("id", id)
    .select("name")
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new VideoError(404, "No such computer.");
  return { name: data.name, secret };
}

/** Its lesson goes back on the list at once. */
const release = async (id: string) =>
  check(await createTypedAdminClient().from("video_jobs").update({ status: "waiting", computer_id: null, progress: 0 }).eq("computer_id", id).eq("status", "making"));

export const pause = async (id: string, on: boolean) => check(await table().update({ paused: on }).eq("id", id));
export const pauseAll = async (on: boolean) => check(await createTypedAdminClient().from("video_work").update({ paused: on }).eq("only_row", true));

export async function switchOff(id: string) {
  check(await table().update({ off_at: new Date().toISOString(), pair_hash: null, pair_until: null }).eq("id", id));
  await release(id);
}

export async function removeComputer(id: string) {
  await release(id);
  check(await table().delete().eq("id", id));
}

export const retryLesson = async (id: string) =>
  check(
    await createTypedAdminClient()
      .from("video_jobs")
      .update({ status: "waiting", failures: 0, lost: 0, problem: null })
      .eq("concept_id", id)
      .eq("status", "stopped"),
  );
