/** A pick on a basic, sent to POST /api/steps/answer, which grades it again and keeps it. False when it was not kept. */
import type { Basic } from "./plan";

export async function saveBasicPick(basic: Basic, pick: number, seconds: number, surface: "v_basics" | "back_basics" | "study"): Promise<boolean> {
  try {
    const res = await fetch("/api/steps/answer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({ questionId: basic.questionId, step: basic.step, pick, seconds, surface }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
