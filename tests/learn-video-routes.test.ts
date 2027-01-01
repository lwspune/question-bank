/**
 * Lesson videos' two routes (migration 0409). Locked: only a superadmin starts, finishes or removes
 * one, and nothing is touched before that check; a video goes live only once its files are really
 * there; a replaced video keeps its last version and loses older ones; the viewer's read is cached
 * briefly and a failure never is.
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

const ID = "11111111-1111-4111-8111-111111111111";
const V = "1767200000000";
const db = { lesson: {} as unknown, previous: null as null | { version: string }, files: [] as { name: string; metadata: { size: number } }[] };
const rpc = vi.fn(async () => ({ error: null }));
const removeObjects = vi.fn(async () => ({ error: null }));
const deleteRow = vi.fn(async () => ({ error: null }));
const from = vi.fn((table: string) => ({
  select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: table === "learn_concepts" ? db.lesson : db.previous, error: null }) }) }),
  delete: () => ({ eq: deleteRow }),
}));
const storage = {
  from: () => ({
    createSignedUploadUrl: async (path: string) => ({ data: { path, token: `t:${path}` }, error: null }),
    list: async () => ({ data: db.files, error: null }),
    remove: removeObjects,
  }),
};
vi.mock("@/lib/supabase/admin", () => ({ createTypedAdminClient: () => ({ from, rpc, storage }) }));
const anonRpc = vi.fn();
vi.mock("@/lib/supabase/server", () => ({ createSupabaseAnonClient: () => ({ rpc: anonRpc }) }));

const { POST } = await import("@/app/api/admin/learn-videos/route");
const { GET } = await import("@/app/api/learn/video/route");

const post = (body: unknown) => POST(new NextRequest("http://localhost/api/admin/learn-videos", { method: "POST", body: JSON.stringify(body) }));
const get = (q: string) => GET(new NextRequest(`http://localhost/api/learn/video?${q}`));
const file = (name: string, size = 10) => ({ name, metadata: { size } });
const finish = { action: "finish", lessonId: ID, version: V, captions: true, seconds: 360 };

beforeEach(() => {
  vi.clearAllMocks();
  gate.ok = true;
  db.lesson = { id: ID, slug: "dot-product", status: "approved", learn_chapters: { slug: "vectors" } };
  db.previous = null;
  db.files = [file(`${V}.mp4`, 8_000_000), file(`${V}.webp`), file(`${V}.vtt`)];
});

describe("POST /api/admin/learn-videos", () => {
  it("refuses anyone but the superadmin before touching anything", async () => {
    gate.ok = false;
    for (const body of [{ action: "start", lessonId: ID, captions: true }, finish, { action: "remove", lessonId: ID }]) {
      expect((await post(body)).status).toBe(403);
    }
    expect(from).not.toHaveBeenCalled();
  });

  it("refuses a malformed request", async () => {
    for (const body of [null, { action: "publish", lessonId: ID }, { action: "start", lessonId: "../x", captions: true }, { ...finish, version: "1/../2" }, { ...finish, seconds: 0 }]) {
      expect((await post(body)).status).toBe(400);
    }
    expect(from).not.toHaveBeenCalled();
  });

  it("signs an address per file, under the lesson", async () => {
    const res = await post({ action: "start", lessonId: ID, captions: true });
    const { data } = await res.json();
    expect(data.version).toMatch(/^[0-9]{13}$/);
    expect(data.uploads.map((u: { path: string }) => u.path)).toEqual(["mp4", "webp", "vtt"].map((e) => `${ID}/${data.version}.${e}`));
  });

  it("signs nothing for a lesson that is not live", async () => {
    db.lesson = { ...(db.lesson as object), status: "draft" };
    expect((await post({ action: "start", lessonId: ID, captions: false })).status).toBe(404);
  });

  it("makes the video live and refreshes its lesson", async () => {
    expect((await post(finish)).status).toBe(200);
    expect(rpc).toHaveBeenCalledWith("learn_video_save", { p_concept: ID, p_version: V, p_captions: true, p_seconds: 360, p_bytes: 8_000_000 });
    expect(revalidatePath).toHaveBeenCalledWith("/learn/lesson/vectors/dot-product");
    expect(removeObjects).not.toHaveBeenCalled();
  });

  it("does not go live when a file is missing or empty", async () => {
    db.files = [file(`${V}.mp4`), file(`${V}.webp`)];
    expect((await post(finish)).status).toBe(409);
    db.files = [file(`${V}.mp4`, 0), file(`${V}.webp`), file(`${V}.vtt`)];
    expect((await post(finish)).status).toBe(409);
    expect(rpc).not.toHaveBeenCalled();
  });

  it("keeps the version it replaces and removes older ones", async () => {
    db.previous = { version: "1767100000000" };
    db.files.push(file("1767100000000.mp4"), file("1767000000000.mp4"), file("1767000000000.webp"));
    await post(finish);
    expect(removeObjects).toHaveBeenCalledWith([`${ID}/1767000000000.mp4`, `${ID}/1767000000000.webp`]);
  });

  it("removes the row and the files", async () => {
    expect((await post({ action: "remove", lessonId: ID })).status).toBe(200);
    expect(deleteRow).toHaveBeenCalled();
    expect(removeObjects).toHaveBeenCalledWith([`${ID}/${V}.mp4`, `${ID}/${V}.webp`, `${ID}/${V}.vtt`]);
    expect(revalidatePath).toHaveBeenCalled();
  });
});

describe("GET /api/learn/video", () => {
  it("returns the video, kept for 30 seconds", async () => {
    anonRpc.mockResolvedValue({ data: { id: ID, version: V, captions: true, seconds: 360 }, error: null });
    const res = await get("chapter=vectors&concept=dot-product");
    expect(await res.json()).toEqual({ ok: true, data: { video: { id: ID, version: V, captions: true, seconds: 360 } } });
    expect(res.headers.get("cache-control")).toContain("s-maxage=30");
  });
  it("says null for a lesson without one", async () => {
    anonRpc.mockResolvedValue({ data: null, error: null });
    expect(await (await get("chapter=vectors&concept=dot-product")).json()).toEqual({ ok: true, data: { video: null } });
  });
  it("never keeps a failure, and reads nothing for a bad address", async () => {
    anonRpc.mockResolvedValue({ data: null, error: { message: "down" } });
    const res = await get("chapter=vectors&concept=dot-product");
    expect(res.status).toBe(500);
    expect(res.headers.get("cache-control")).toBe("no-store");
    anonRpc.mockClear();
    expect((await get("chapter=../x&concept=y")).status).toBe(400);
    expect(anonRpc).not.toHaveBeenCalled();
  });
});
