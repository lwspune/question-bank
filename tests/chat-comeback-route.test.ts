/**
 * /api/chat/comeback (V comes back, 0385): the paths that need no login. The
 * signed-in call runs with the student's own session, which a test has no
 * cookies for; tests/chat-come-back.integration.test.ts proves
 * v_mark_comeback with a real login.
 */
import { describe, it, expect } from "vitest";
import { POST } from "@/app/api/chat/comeback/route";

const Q = "11111111-1111-4111-8111-111111111111";
const post = (body: unknown) =>
  POST(new Request("http://localhost/api/chat/comeback", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body) }));

describe("/api/chat/comeback", () => {
  it("refuses a malformed mark before anything else", async () => {
    for (const body of [{ questionId: Q, action: "delete" }, { questionId: "x", action: "tap" }, "not json"]) {
      const res = await post(body);
      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ error: "Invalid request." });
    }
  });

  it("asks a signed-out visitor to sign in", async () => {
    const res = await post({ questionId: Q, action: "shown" });
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: "Sign in required." });
  });
});
