/**
 * /api/chat/forget (V's Clear chat, 0384): the path that needs no login. The
 * signed-in call runs with the student's own session, which a test has no
 * cookies for; tests/chat-memory.integration.test.ts proves v_forget_my_chats
 * with a real login.
 */
import { describe, it, expect } from "vitest";
import { POST } from "@/app/api/chat/forget/route";

describe("/api/chat/forget", () => {
  it("asks a signed-out visitor to sign in (V keeps no memory for them)", async () => {
    const res = await POST();
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: "Sign in required." });
  });
});
