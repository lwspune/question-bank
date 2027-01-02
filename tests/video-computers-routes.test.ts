/**
 * The school computers' routes (0410). Locked: a computer without a good key, or with another
 * computer's, gets nothing; a video goes live only for the computer that holds the lesson, and only
 * if the lesson still says what the voice reads; only the superadmin adds or manages computers.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("server-only", () => ({}));
class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}
const gate = { ok: true };
vi.mock("@/lib/auth", () => ({
  HttpError,
  requireSuperadmin: vi.fn(async () => {
    if (!gate.ok) throw new HttpError(403, "Superadmin only.");
    return { id: "admin" };
  }),
}));
const revalidatePath = vi.fn();
vi.mock("next/cache", () => ({ revalidatePath }));
class VideoError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}
const finishVideoUpload = vi.fn(async (_: object) => "/learn/lesson/vectors/dot-product");
const startVideoUpload = vi.fn(async (_id: string, _captions: boolean, _now: number) => ({ version: "1767200000000", uploads: [{ part: "mp4", path: "a/b.mp4", token: "t", url: "https://s/up" }] }));
vi.mock("@/lib/learn/videoServer", () => ({ finishVideoUpload, startVideoUpload, VideoError }));

const answers: Record<string, unknown> = {};
const updateRow = vi.fn((_row: object) => ({ eq: async () => ({ error: null }) }));
const rpc = vi.fn(async (fn: string, _args?: object) => ({ data: answers[fn] ?? null, error: null }));
const from = vi.fn((_table: string) => ({ select: () => ({ single: async () => ({ data: { files: [] }, error: null }) }), update: updateRow }));
const createSignedUrl = vi.fn(async (path: string) => ({ data: { signedUrl: `https://s/${path}` }, error: null }));
vi.mock("@/lib/supabase/admin", () => ({ createTypedAdminClient: () => ({ rpc, from, storage: { from: () => ({ createSignedUrl }) } }) }));

const computer = await import("@/app/api/video-computers/route");
const admin = await import("@/app/api/admin/video-computers/route");

const LESSON = "11111111-1111-4111-8111-111111111111";
const KEY = "k".repeat(43);
const machine = "m".repeat(43);
const post = (body: unknown, key: string | null = KEY) =>
  computer.POST(new NextRequest("http://localhost/api/video-computers", { method: "POST", body: JSON.stringify(body), headers: key ? { "x-computer-key": key } : {} }));
const finish = { action: "finish", machine, lesson: LESSON, version: "1767200000000", seconds: 300, took: 900 };
const called = (fn: string) => rpc.mock.calls.filter((c) => c[0] === fn);

beforeEach(() => {
  vi.clearAllMocks();
  gate.ok = true;
  for (const k of Object.keys(answers)) delete answers[k];
  Object.assign(answers, { video_computer_enter: { id: LESSON, name: "PC 01", paused: false }, video_job_mine: "yes", video_job_live: true, video_job_beat: true });
});

describe("a computer's calls", () => {
  it("gives nothing without a key, or with another computer's", async () => {
    expect((await post({ action: "next", machine }, null)).status).toBe(401);
    answers.video_computer_enter = { refused: "other" };
    expect((await post({ action: "next", machine })).status).toBe(403);
    answers.video_computer_enter = { refused: "off" };
    expect((await post(finish)).status).toBe(410);
    expect(called("video_job_take")).toEqual([]);
    expect(finishVideoUpload).not.toHaveBeenCalled();
  });
  it("refuses a malformed request", async () => {
    for (const b of [null, { action: "next" }, { ...finish, version: "../x" }, { ...finish, lesson: "x" }, { action: "drop", machine }]) expect((await post(b)).status).toBe(400);
  });
  it("hands over a lesson with its two files", async () => {
    answers.video_job_take = { lesson: LESSON, name: "vectors__dot-product", package: "1767200000000", seconds: 300, title: "Dot product" };
    const { data } = await (await post({ action: "next", machine, specs: "i5" })).json();
    expect(data.job).toMatchObject({ lesson: LESSON, name: "vectors__dot-product", timed: `https://s/lessons/${LESSON}/1767200000000.json`, voice: `https://s/lessons/${LESSON}/1767200000000.wav` });
  });
  it("records what is wrong with a computer, and gives it no lesson", async () => {
    answers.video_job_take = { lesson: LESSON, package: "1767200000000" };
    const { data } = await (await post({ action: "next", machine, problem: "Microsoft Edge was not found." })).json();
    expect(data.job).toBeNull();
    expect(updateRow.mock.calls[0][0]).toMatchObject({ problem: "Microsoft Edge was not found." });
  });
  it("puts a video live only for the computer that holds the lesson", async () => {
    answers.video_job_mine = "no";
    expect((await post(finish)).status).toBe(409);
    expect((await post({ action: "upload", machine, lesson: LESSON })).status).toBe(409);
    expect(finishVideoUpload).not.toHaveBeenCalled();
    answers.video_job_mine = "yes";
    expect((await post(finish)).status).toBe(200);
    expect(finishVideoUpload).toHaveBeenCalledWith({ lessonId: LESSON, version: "1767200000000", captions: true, seconds: 300 });
    expect(called("video_job_live")).toHaveLength(1);
    expect(revalidatePath).toHaveBeenCalledWith("/learn/lesson/vectors/dot-product");
  });
  it("stops a lesson whose text changed instead of putting it live", async () => {
    answers.video_job_mine = "changed";
    expect((await post(finish)).status).toBe(409);
    expect(finishVideoUpload).not.toHaveBeenCalled();
    expect(called("video_job_failed")[0][1]).toMatchObject({ p_stop: true });
  });
  it("trades a secret for a key, or says not yet", async () => {
    const { data: waiting } = await (await post({ action: "join", secret: "s".repeat(43) }, null)).json();
    expect(waiting).toBeNull();
    answers.video_computer_pair = "PC 01";
    const { data } = await (await post({ action: "join", secret: "s".repeat(43) }, null)).json();
    expect(data.name).toBe("PC 01");
    expect(data.key).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(JSON.stringify(rpc.mock.calls)).not.toContain(data.key);
  });
});

describe("the superadmin's calls", () => {
  const ask = (body: unknown) => admin.POST(new NextRequest("http://localhost/api/admin/video-computers", { method: "POST", body: JSON.stringify(body) }));
  it("refuses anyone else before touching anything", async () => {
    gate.ok = false;
    for (const b of [{ action: "approve", code: "c".repeat(43), name: "PC 01" }, { action: "links", names: ["PC 01"] }, { action: "pauseAll", on: true }]) expect((await ask(b)).status).toBe(403);
    expect((await admin.GET()).status).toBe(403);
    expect(from).not.toHaveBeenCalled();
    expect(rpc).not.toHaveBeenCalled();
  });
  it("refuses a malformed request", async () => {
    for (const b of [null, { action: "approve", code: "short", name: "PC 01" }, { action: "approve", code: "c".repeat(43), name: " " }, { action: "links", names: [] }, { action: "off", id: "x" }]) expect((await ask(b)).status).toBe(400);
  });
});
