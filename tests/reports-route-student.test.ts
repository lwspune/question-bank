/**
 * POST /api/questions/[id]/reports accepts any signed-in user (2026-12-04).
 *
 * It asked getSessionMember, which is null for a student (no org row), so
 * every student report answered 401 "Sign in to report a question" while they
 * WERE signed in: 2 reporters in all time, both staff. The session read and
 * createReport are mocked; the database side is tests/reports-student.test.ts.
 */
import { vi, describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";

vi.mock("@/lib/auth", () => ({
  getSessionUser: vi.fn(),
  getSessionMember: vi.fn(async () => null),
}));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient: vi.fn(() => ({})) }));
vi.mock("@/lib/reports/createReport", () => ({ createReport: vi.fn() }));

import { getSessionUser } from "@/lib/auth";
import { createReport } from "@/lib/reports/createReport";
import { POST } from "@/app/api/questions/[id]/reports/route";

const QID = "11111111-1111-4111-8111-111111111111";
const call = (body: unknown) =>
  POST(
    new NextRequest(`http://localhost/api/questions/${QID}/reports`, {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "content-type": "application/json" },
    }),
    { params: Promise.resolve({ id: QID }) }
  );

describe("report route: who may report", () => {
  beforeEach(() => {
    vi.mocked(createReport).mockReset();
    vi.mocked(getSessionUser).mockReset();
  });

  it("files a signed-in STUDENT's report (no org membership needed)", async () => {
    vi.mocked(getSessionUser).mockResolvedValue({
      id: "student-1", email: "s@example.com", name: null, preferredName: null, createdAt: null,
    });
    vi.mocked(createReport).mockResolvedValue({ kind: "ok", id: "r1" });
    const res = await call({ category: "wrong-answer", details: "B not C" });
    expect(res.status).toBe(201);
    expect(vi.mocked(createReport).mock.calls[0][1]).toMatchObject({ questionId: QID, reportedBy: "student-1" });
  });

  it("still asks a signed-out visitor to sign in", async () => {
    vi.mocked(getSessionUser).mockResolvedValue(null);
    const res = await call({ category: "wrong-answer" });
    expect(res.status).toBe(401);
    expect(createReport).not.toHaveBeenCalled();
  });

  it("answers 429 with a plain message once the day's cap is reached", async () => {
    vi.mocked(getSessionUser).mockResolvedValue({
      id: "student-1", email: "s@example.com", name: null, preferredName: null, createdAt: null,
    });
    vi.mocked(createReport).mockResolvedValue({ kind: "daily_limit" });
    const res = await call({ category: "other" });
    expect(res.status).toBe(429);
    const body = (await res.json()) as { error: string };
    expect(body.error).toMatch(/30/);
  });
});
