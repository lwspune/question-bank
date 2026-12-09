/**
 * The WhatsApp ask (owner, 2026-12-08): collect consent everywhere a student
 * gives or has a mobile, in ONE shared component so the wording and the
 * consent record cannot drift between places.
 *
 * - the mobile box (after a download / 5 answers) turns into the ask once the
 *   number saves, instead of closing;
 * - the mock result card is the same component;
 * - /me asks once, ahead of the push reminder row;
 * - nothing says "weekly report": nothing is sent yet.
 *
 * A source scan, because this repo renders no components in tests.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");

const SHEET = ["src", "lib", "profile", "MobilePromptProvider.tsx"];
const RESULT_CARD = ["src", "app", "mock", "attempt", "[attemptId]", "result", "WhatsappOptIn.tsx"];
const ME_VIEW = ["src", "app", "me", "MeView.tsx"];
const ACCOUNT = ["src", "app", "account", "ProfileForm.tsx"];

describe("WhatsApp ask surfaces", () => {
  it("the mobile box asks about WhatsApp after the number saves", () => {
    const src = read(...SHEET);
    expect(src).toMatch(/<WhatsappAsk[^>]*source="mobile_sheet"/);
  });

  it("the mock result card uses the shared ask", () => {
    expect(read(...RESULT_CARD)).toMatch(/<WhatsappAsk[^>]*source="mock_result"/);
  });

  it("/me asks once, choosing between WhatsApp and push by homeRowAsk", () => {
    const src = read(...ME_VIEW);
    expect(src).toMatch(/homeRowAsk\(/);
    expect(src).toMatch(/<MeWhatsappAsk\b/);
  });

  it("Account records its source and promises no weekly report", () => {
    const src = read(...ACCOUNT);
    expect(src).toMatch(/whatsappSource\s*[:=]\s*"account"/);
    expect(src).not.toMatch(/weekly weak-area report/i);
  });

  it("V knows about the ask, and that nothing is sent yet", async () => {
    const { WHATSAPP_V_FACT } = await import("@/lib/profile/whatsapp");
    expect(WHATSAPP_V_FACT).toMatch(/Account/);
    expect(WHATSAPP_V_FACT).toMatch(/not (sending|sent)|nothing is sent/i);
    expect(read("src", "lib", "chat", "facts.ts")).toMatch(/WHATSAPP_V_FACT/);
  });

  it("no ask anywhere still promises a weekly report", () => {
    for (const f of [SHEET, RESULT_CARD, ME_VIEW, ACCOUNT]) {
      expect(read(...f), f.join("/")).not.toMatch(/weekly (weak-area )?report/i);
    }
  });
});
