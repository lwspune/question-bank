/**
 * /api/cron/edge-blocks (migration 0366): the routes the AWS sync function calls.
 * GET says what CloudFront's key-value store must change (edge_blocks_pending);
 * POST reports what reached it (edge_blocks_ack). Both need the cron bearer, and
 * refuse every call when CRON_SECRET is unset. The admin client is mocked.
 */
import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";

const rpc = vi.fn(async (_name: string, _args?: unknown) => ({ data: null as unknown, error: null as { message: string } | null }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: vi.fn(() => ({ rpc })) }));

import { GET, POST } from "@/app/api/cron/edge-blocks/route";

const SECRET = "s".repeat(64);
const req = (method: "GET" | "POST", auth: string | null, body?: unknown) =>
  new NextRequest("https://www.pyqvault.com/api/cron/edge-blocks", {
    method,
    headers: { ...(auth ? { authorization: auth } : {}), "content-type": "application/json" },
    ...(body === undefined ? {} : { body: typeof body === "string" ? body : JSON.stringify(body) }),
  });

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("CRON_SECRET", SECRET);
});
afterEach(() => vi.unstubAllEnvs());

describe("/api/cron/edge-blocks", () => {
  it("refuses a missing or wrong bearer, and everything when no secret is set", async () => {
    expect((await GET(req("GET", null))).status).toBe(401);
    expect((await GET(req("GET", `Bearer ${"x".repeat(64)}`))).status).toBe(401);
    expect((await POST(req("POST", "Bearer nope", { puts: [], deletes: [] }))).status).toBe(401);
    vi.stubEnv("CRON_SECRET", "");
    expect((await GET(req("GET", `Bearer ${SECRET}`))).status).toBe(503);
    expect(rpc).not.toHaveBeenCalled();
  });

  it("GET answers the pending changes, never cached", async () => {
    const pending = { puts: [{ id: 1, key: "a:14061", expires: 1800000000 }], deletes: [] };
    rpc.mockResolvedValueOnce({ data: pending, error: null });
    const res = await GET(req("GET", `Bearer ${SECRET}`));
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toMatch(/no-store/);
    expect(await res.json()).toEqual({ ok: true, ...pending });
    expect(rpc).toHaveBeenCalledWith("edge_blocks_pending", undefined);
  });

  it("POST records what reached CloudFront", async () => {
    rpc.mockResolvedValueOnce({ data: 2, error: null });
    const res = await POST(req("POST", `Bearer ${SECRET}`, { puts: [1, 2], deletes: [3] }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, changed: 2 });
    expect(rpc).toHaveBeenCalledWith("edge_blocks_ack", { p_put_ids: [1, 2], p_delete_ids: [3] });
  });

  it("POST refuses a body that is not two lists of ids", async () => {
    for (const body of ["not json", { puts: ["1"], deletes: [] }, { puts: [1] }, { puts: [-1], deletes: [] }, { puts: Array(501).fill(1), deletes: [] }]) {
      const res = await POST(req("POST", `Bearer ${SECRET}`, body));
      expect(res.status, JSON.stringify(body).slice(0, 40)).toBe(400);
    }
    expect(rpc).not.toHaveBeenCalled();
  });

  it("answers 500 when the database fails", async () => {
    rpc.mockResolvedValueOnce({ data: null, error: { message: "down" } });
    expect((await GET(req("GET", `Bearer ${SECRET}`))).status).toBe(500);
  });
});
