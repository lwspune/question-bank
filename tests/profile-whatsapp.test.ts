import { describe, it, expect } from "vitest";
import {
  needsWhatsappPrompt,
  meWhatsappAsk,
  homeRowAsk,
  isWhatsappSource,
  WHATSAPP_SOURCES,
  whatsappDecisionFields,
  WHATSAPP_ASK,
} from "@/lib/profile/whatsapp";

describe("needsWhatsappPrompt", () => {
  it("is true when there's no profile / never prompted", () => {
    expect(needsWhatsappPrompt(null)).toBe(true);
    expect(needsWhatsappPrompt(undefined)).toBe(true);
    expect(needsWhatsappPrompt({ whatsappPromptedAt: null })).toBe(true);
  });

  it("is false once the student has decided (opted in OR declined — ask once)", () => {
    expect(needsWhatsappPrompt({ whatsappPromptedAt: "2026-07-12T00:00:00.000Z" })).toBe(false);
  });
});

// 2026-12-08 (owner): ask every student once on /me, not only after a mock.
describe("meWhatsappAsk", () => {
  it("asks nothing once the student has decided either way", () => {
    expect(meWhatsappAsk({ hasMobile: true, whatsappPromptedAt: "2026-12-01T00:00:00Z" })).toBe("none");
    expect(meWhatsappAsk({ hasMobile: false, whatsappPromptedAt: "2026-12-01T00:00:00Z" })).toBe("none");
  });

  it("is one tap when a mobile is already on file", () => {
    expect(meWhatsappAsk({ hasMobile: true, whatsappPromptedAt: null })).toBe("one_tap");
  });

  it("asks for the number too when none is on file", () => {
    expect(meWhatsappAsk({ hasMobile: false, whatsappPromptedAt: null })).toBe("with_number");
  });
});

describe("homeRowAsk", () => {
  it("puts the WhatsApp ask first, so Home never carries two asks", () => {
    expect(homeRowAsk("one_tap", true)).toBe("whatsapp");
    expect(homeRowAsk("with_number", true)).toBe("whatsapp");
  });

  it("falls back to the push reminder once WhatsApp is decided", () => {
    expect(homeRowAsk("none", true)).toBe("push");
    expect(homeRowAsk("none", false)).toBeNull();
  });
});

describe("whatsapp sources", () => {
  it("names every place the ask is made, and nothing else", () => {
    expect([...WHATSAPP_SOURCES].sort()).toEqual(["account", "me", "mobile_sheet", "mock_result"]);
    expect(isWhatsappSource("me")).toBe(true);
    expect(isWhatsappSource("sms")).toBe(false);
    expect(isWhatsappSource(null)).toBe(false);
  });
});

describe("whatsappDecisionFields", () => {
  const now = new Date("2026-12-08T10:00:00Z");

  it("records the answer, when it was given and where", () => {
    expect(whatsappDecisionFields(true, "me", now)).toEqual({
      whatsapp_opt_in: true,
      whatsapp_prompted_at: "2026-12-08T10:00:00.000Z",
      whatsapp_source: "me",
    });
  });

  it("records a no the same way, so the student is asked once", () => {
    expect(whatsappDecisionFields(false, "mobile_sheet", now)).toMatchObject({
      whatsapp_opt_in: false,
      whatsapp_source: "mobile_sheet",
    });
  });
});

// Nothing is sent yet: the words must not promise a report that never comes
// (the old card promised a "weekly weak-area report"; 109 said yes to it).
describe("WHATSAPP_ASK wording", () => {
  const all = Object.values(WHATSAPP_ASK).join(" ");

  it("promises no weekly report", () => {
    expect(all).not.toMatch(/weekly|report/i);
  });

  it("says how often, and how to stop", () => {
    expect(WHATSAPP_ASK.body).toMatch(/one a day/i);
    expect(WHATSAPP_ASK.body).toMatch(/Account/);
  });

  it("carries the consent line with the privacy policy", () => {
    expect(WHATSAPP_ASK.consent).toMatch(/WhatsApp/);
    expect(WHATSAPP_ASK.consent).toMatch(/privacy policy/);
  });

  it("uses no em or en dashes", () => {
    expect(all).not.toMatch(/[–—]| -- | - /);
  });
});
