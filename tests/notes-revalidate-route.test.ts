/**
 * /api/notes/revalidate (ARCHITECTURE_SPEC.md 1.4): after `notes:publish` writes chapters, it
 * calls this so the pages that render them are rebuilt from the database. Bearer CRON_SECRET;
 * refuses everything when the secret is unset. next/cache is mocked.
 */
import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";

const revalidatePath = vi.fn();
vi.mock("next/cache", () => ({ revalidatePath: (...a: unknown[]) => revalidatePath(...a) }));

import { POST } from "@/app/api/notes/revalidate/route";
import { notesRevalidateTargets } from "@/lib/notes/refreshPaths";
import { NOTES_CHAPTER_INDEX } from "@/lib/notes/chapterIndex";

const SECRET = "s".repeat(64);
const req = (auth: string | null, body: unknown) =>
  new NextRequest("https://www.pyqvault.com/api/notes/revalidate", {
    method: "POST",
    headers: { ...(auth ? { authorization: auth } : {}), "content-type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

const chapter = { subjectRoute: NOTES_CHAPTER_INDEX[0].subjectRoute, chapterSlug: NOTES_CHAPTER_INDEX[0].chapterSlug };

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("CRON_SECRET", SECRET);
});
afterEach(() => vi.unstubAllEnvs());

describe("/api/notes/revalidate", () => {
  it("refuses a missing or wrong bearer, and everything when no secret is set", async () => {
    expect((await POST(req(null, { chapters: [chapter] }))).status).toBe(401);
    expect((await POST(req(`Bearer ${"x".repeat(64)}`, { chapters: [chapter] }))).status).toBe(401);
    vi.stubEnv("CRON_SECRET", "");
    expect((await POST(req(`Bearer ${SECRET}`, { chapters: [chapter] }))).status).toBe(503);
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("refuses a body that is not a list of chapter keys", async () => {
    for (const body of ["not json", {}, { chapters: "x" }, { chapters: [{ subjectRoute: "a" }] }, { chapters: [{ subjectRoute: "A b", chapterSlug: "c" }] }]) {
      expect((await POST(req(`Bearer ${SECRET}`, body))).status).toBe(400);
    }
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("refuses more chapters than the registry has", async () => {
    const many = Array.from({ length: 5001 }, () => chapter);
    expect((await POST(req(`Bearer ${SECRET}`, { chapters: many }))).status).toBe(400);
  });

  it("rebuilds every page of each chapter and says how many, never cached", async () => {
    const res = await POST(req(`Bearer ${SECRET}`, { chapters: [chapter] }));
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toMatch(/no-store/);
    const want = notesRevalidateTargets([chapter]);
    expect(await res.json()).toEqual({ ok: true, paths: want.length });
    expect(revalidatePath.mock.calls).toEqual(want.map((t) => [t.path, t.type]));
  });
});
