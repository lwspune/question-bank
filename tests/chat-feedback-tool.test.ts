/**
 * V passes a student's feedback to the team (send_feedback, 2026-12-04).
 *
 * Students tell V things they never put in the /feedback form: "add CUET",
 * "the timer froze". The tool saves it as user_feedback (source 'v', kind
 * 'feature' or 'problem'); the team reads and replies at /dashboard/feedback.
 * Always offered (the tool list is cached); signed out it saves nothing and
 * says so. Pure: the save is injected.
 */
import { describe, it, expect, vi } from "vitest";
import { feedbackTool, FEEDBACK_MESSAGE_MAX } from "@/lib/chat/feedbackTool";

describe("send_feedback", () => {
  it("sends a request with its kind and the student's message, trimmed", async () => {
    const send = vi.fn(async () => true);
    const tool = feedbackTool({ signedIn: true, send });
    const out = await tool.run({ kind: "feature", message: "  Please add CUET papers  " });
    expect(send).toHaveBeenCalledWith({ kind: "feature", message: "Please add CUET papers" });
    expect(out).toMatch(/^Sent/);
    expect(out).toContain("/feedback");
  });

  it("sends a problem", async () => {
    const send = vi.fn(async () => true);
    await feedbackTool({ signedIn: true, send }).run({ kind: "problem", message: "Timer froze on the mock" });
    expect(send).toHaveBeenCalledWith({ kind: "problem", message: "Timer froze on the mock" });
  });

  it("signed out: sends nothing and asks V to say sign in", async () => {
    const send = vi.fn(async () => true);
    const out = await feedbackTool({ signedIn: false, send }).run({ kind: "feature", message: "add CUET" });
    expect(send).not.toHaveBeenCalled();
    expect(out).toMatch(/signed out/i);
  });

  it("refuses an unknown kind, an empty message and one over the cap, sending nothing", async () => {
    const send = vi.fn(async () => true);
    const tool = feedbackTool({ signedIn: true, send });
    expect(await tool.run({ kind: "praise", message: "nice" })).toMatch(/feature|problem/);
    expect(await tool.run({ kind: "feature", message: "   " })).toMatch(/one sentence/i);
    expect(await tool.run({ kind: "feature", message: "x".repeat(FEEDBACK_MESSAGE_MAX + 1) })).toMatch(/one sentence/i);
    expect(send).not.toHaveBeenCalled();
  });

  it("a failed save is said plainly and points to the form", async () => {
    const out = await feedbackTool({ signedIn: true, send: async () => false }).run({ kind: "problem", message: "x" });
    expect(out).toMatch(/could not/i);
    expect(out).toContain("/feedback");
  });

  it("a save that throws counts as failed", async () => {
    const out = await feedbackTool({
      signedIn: true,
      send: async () => {
        throw new Error("db down");
      },
    }).run({ kind: "problem", message: "x" });
    expect(out).toMatch(/could not/i);
  });

  it("is not for a slip in a question's solution (report_solution_issue is)", () => {
    const tool = feedbackTool({ signedIn: true, send: async () => true });
    expect(tool.name).toBe("send_feedback");
    expect(tool.description).toMatch(/report_solution_issue/);
  });
});
