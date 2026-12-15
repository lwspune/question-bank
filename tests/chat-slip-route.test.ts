/**
 * /api/chat/slip (V remembers the slip, 0355): the paths that need no login.
 * The signed-in read and Forget this run with the student's own session,
 * which a test has no cookies for; tests/chat-slip.integration.test.ts proves
 * those reads with a real login.
 */
import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { GET, DELETE } from "@/app/api/chat/slip/route";

const Q = "5c3bac95-e120-4ccc-b83e-dbbe02cae9a0";
const req = (q: string, method = "GET") => new NextRequest(`http://localhost:3000/api/chat/slip?q=${q}`, { method });

describe("/api/chat/slip", () => {
  it("refuses a question id that is not one", async () => {
    expect((await GET(req("nope"))).status).toBe(400);
    expect((await DELETE(req("nope", "DELETE"))).status).toBe(400);
  });

  it("gives a signed-out visitor no slip, never cached", async () => {
    const res = await GET(req(Q));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ slip: null });
    expect(res.headers.get("Cache-Control")).toBe("private, no-store");
  });

  it("asks a signed-out visitor to sign in before forgetting", async () => {
    expect((await DELETE(req(Q, "DELETE"))).status).toBe(401);
  });
});
