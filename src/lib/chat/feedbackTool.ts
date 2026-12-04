/**
 * send_feedback (2026-12-04): V passes a student's request or complaint to
 * the team.
 *
 * Students tell V things they never put in the /feedback form ("add CUET",
 * "the PDF won't open"), and those lived only in chat logs, found by hand in
 * the weekly v:denials read. Saved as user_feedback with source 'v' (migration
 * 0314, lib/feedback/vFeedback), they land on /dashboard/feedback, where the
 * team replies and the student sees the reply on /feedback.
 *
 * Always offered (the tool list is part of the cached prefix); signed out it
 * saves nothing and says so. Pure: the save is injected.
 * Spec: tests/chat-feedback-tool.test.ts.
 */
import type { VTool } from "./anthropic";

/** One or two sentences in the student's own words; well under the DB's 1,000. */
export const FEEDBACK_MESSAGE_MAX = 500;

export type FeedbackToolDeps = {
  signedIn: boolean;
  /** Saves it as the student's feedback; false when the write failed. */
  send: (input: { kind: "feature" | "problem"; message: string }) => Promise<boolean>;
};

export function feedbackTool(d: FeedbackToolDeps): VTool {
  return {
    name: "send_feedback",
    logResult: true,
    description:
      "Pass the student's feedback about PYQ Vault to the team: a feature or content they ask for that the site does not have (an exam, a chapter, a feature), or a problem with the site (a page or download that does not work, a wrong charge, a bug). Use it when they ask for something missing or complain, after answering what you can. Not for a slip in one question's solution: report_solution_issue is for that. Not for praise or chat.",
    input_schema: {
      type: "object",
      properties: {
        kind: {
          type: "string",
          enum: ["feature", "problem"],
          description: "feature: something they want added. problem: something on the site that does not work as it should.",
        },
        message: {
          type: "string",
          description: "What they want or what went wrong, in one or two sentences, in their words where you can, with any exam, page or paper they named.",
        },
      },
      required: ["kind", "message"],
    },
    run: async (input) => {
      const i = (input ?? {}) as { kind?: unknown; message?: unknown };
      const kind = i.kind === "feature" || i.kind === "problem" ? i.kind : null;
      if (!kind) return "Call this again with kind 'feature' (something to add) or 'problem' (something broken).";
      const message = typeof i.message === "string" ? i.message.trim() : "";
      if (!message || message.length > FEEDBACK_MESSAGE_MAX) {
        return "Say what they want or what went wrong in one sentence, then call this again.";
      }
      if (!d.signedIn) {
        return "They are signed out, so nothing was sent. Say in one line that once they sign in they can send it from the Send feedback page (/feedback), or tell you again.";
      }
      const ok = await d.send({ kind, message }).catch(() => false);
      if (!ok) {
        return "It could not be sent. Say so in one line and point them to the Send feedback page (/feedback).";
      }
      return "Sent to the team. Say so in one short line: the team reads every message and any reply shows on their Send feedback page (/feedback). Never promise it will be added or fixed, or when.";
    },
  };
}
