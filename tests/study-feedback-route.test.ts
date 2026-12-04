/**
 * POST /api/study-feedback (migration 0314): saves "How was this?" for the
 * signed-in student, one row per moment + ref (a re-tap updates it). The
 * session and the database client are mocked; RLS is
 * tests/study-feedback-rls.test.ts.
 */
import { vi, describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const upsert = vi.fn();
vi.mock("@/lib/auth", () => ({ getSessionUser: vi.fn() }));
vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: vi.fn(() => ({ from: () => ({ upsert }) })),
}));

import { getSessionUser } from "@/lib/auth";
import { POST } from "@/app/api/study-feedback/route";

const call = (body: unknown) =>
  POST(
    new NextRequest("http://localhost/api/study-feedback", {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "content-type": "application/json" },
    })
  );

const student = { id: "u1", email: "s@example.com", name: null, preferredName: null, createdAt: null };

describe("POST /api/study-feedback", () => {
  beforeEach(() => {
    upsert.mockReset();
    upsert.mockResolvedValue({ error: null });
    vi.mocked(getSessionUser).mockReset();
  });

  it("upserts the student's row on (user, moment, ref)", async () => {
    vi.mocked(getSessionUser).mockResolvedValue(student);
    const res = await call({ moment: "drill", ref: "a,b", rating: "useful", comment: " good " });
    expect(res.status).toBe(200);
    expect(upsert).toHaveBeenCalledTimes(1);
    const [row, opts] = upsert.mock.calls[0];
    expect(row).toMatchObject({ user_id: "u1", moment: "drill", ref: "a,b", rating: "useful", comment: "good" });
    expect(opts).toEqual({ onConflict: "user_id,moment,ref" });
  });

  it("401 when signed out, nothing written", async () => {
    vi.mocked(getSessionUser).mockResolvedValue(null);
    const res = await call({ moment: "drill", ref: "a", rating: "useful" });
    expect(res.status).toBe(401);
    expect(upsert).not.toHaveBeenCalled();
  });

  it("400 on an unknown moment or rating, nothing written", async () => {
    vi.mocked(getSessionUser).mockResolvedValue(student);
    expect((await call({ moment: "mock", ref: "a", rating: "useful" })).status).toBe(400);
    expect((await call({ moment: "drill", ref: "a", rating: "great" })).status).toBe(400);
    expect(upsert).not.toHaveBeenCalled();
  });

  it("500 with a plain message when the write fails", async () => {
    vi.mocked(getSessionUser).mockResolvedValue(student);
    upsert.mockResolvedValue({ error: { message: "boom" } });
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await call({ moment: "download", ref: "p", rating: "okay" });
    expect(res.status).toBe(500);
    errSpy.mockRestore();
  });
});
