/**
 * The one-off answer-key email (2026-11-28: Homi Bhabha 2026-27 Std IX, sent the
 * day of the exam to students preparing for it). Pure: the recipient pick, the
 * template, and the attachment reaching Resend's request body.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { SITE_URL } from "@/lib/brand";
import { ANSWER_KEY_KIND, answerKeyDedupeKey, selectAnswerKeyRecipients } from "@/lib/email/answerKey";
import { buildAnswerKeyEmail } from "@/lib/email/templates";
import { sendEmail } from "@/lib/email/resend";

const UNSUB = "11111111-2222-3333-4444-555555555555";
const CLICK = "AbCdEfGhIjKlMnOpQrStUvWxYz012345";

const student = (userId: string, over: Partial<{ email: string | null; emailOptOut: boolean; name: string }> = {}) => ({
  userId,
  email: over.email === undefined ? `${userId}@x.com` : over.email,
  name: over.name ?? "Asha Patil",
  createdAt: "2026-11-01T00:00:00Z",
  emailOptOut: over.emailOptOut ?? false,
});

describe("selectAnswerKeyRecipients", () => {
  it("mails each audience student once, and says why the rest are skipped", () => {
    const students = [
      student("a"),
      student("b", { emailOptOut: true }),
      student("c", { email: null }),
      student("d"),
      student("outsider"),
    ];
    const sent = new Set([answerKeyDedupeKey("hb-9-2026", "d")]);
    const r = selectAnswerKeyRecipients({ students, audience: new Set(["a", "b", "c", "d"]), sentKeys: sent, paper: "hb-9-2026" });
    expect(r.picks.map((p) => p.userId)).toEqual(["a"]);
    expect(r.picks[0].dedupeKey).toBe("answer_key:hb-9-2026:a");
    expect(r.skipped).toEqual([
      { userId: "b", reason: "opted out" },
      { userId: "c", reason: "no email" },
      { userId: "d", reason: "already sent" },
    ]);
  });

  it("the kind is the one the email_sends CHECK allows (migration 0297)", () => {
    expect(ANSWER_KEY_KIND).toBe("answer_key");
  });
});

describe("buildAnswerKeyEmail", () => {
  const email = buildAnswerKeyEmail({
    name: "Asha Patil",
    unsubscribeToken: UNSUB,
    clickToken: CLICK,
    mockSlug: "hb-9-2026",
  });

  it("names the paper, says it is not MSTA's key, and names the four disputed questions", () => {
    expect(email.subject).toBe("Homi Bhabha 2026-27 Std IX: answer key");
    for (const body of [email.text, email.html]) {
      expect(body).toContain("Hi Asha");
      expect(body).toMatch(/not the official key/i);
      expect(body).toContain("MSTA");
      expect(body).toMatch(/36, 62, 71 and 89/);
      expect(body).toMatch(/attached/i);
    }
  });

  it("every content link is tracked; only the unsubscribe pair is not", () => {
    const links = [...email.html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    const content = links.filter((l) => !l.includes("/unsubscribe/"));
    expect(content.length).toBeGreaterThan(0);
    for (const l of content) expect(l.startsWith(`${SITE_URL}/api/e/${CLICK}`)).toBe(true);
    expect(email.html).toContain(`${SITE_URL}/unsubscribe/${UNSUB}`);
    expect(email.text).toContain(`${SITE_URL}/unsubscribe/${UNSUB}`);
    expect(email.headers?.["List-Unsubscribe"]).toBe(`<${SITE_URL}/api/unsubscribe/${UNSUB}>`);
  });

  it("escapes the name in HTML and uses no dashes in its own copy", () => {
    const e = buildAnswerKeyEmail({ name: "<b>X</b>", unsubscribeToken: UNSUB, clickToken: CLICK, mockSlug: "hb-9-2026" });
    expect(e.html).not.toContain("<b>X</b>");
    expect(email.text + email.html).not.toMatch(/[–—]/);
  });
});

describe("sendEmail attachments", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("passes attachments to Resend as filename + base64 content", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("EMAIL_FROM", "PYQ Vault <mocks@pyqvault.com>");
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "msg_1" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const out = await sendEmail({
      to: "s@x.com",
      subject: "s",
      text: "t",
      html: "h",
      attachments: [{ filename: "key.pdf", content: Buffer.from("%PDF-1.4") }],
    });
    expect(out).toEqual({ ok: true, providerId: "msg_1" });
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.attachments).toEqual([{ filename: "key.pdf", content: Buffer.from("%PDF-1.4").toString("base64") }]);
  });

  it("sends no attachments key when there are none", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("EMAIL_FROM", "PYQ Vault <mocks@pyqvault.com>");
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "msg_2" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await sendEmail({ to: "s@x.com", subject: "s", text: "t", html: "h" });
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).not.toHaveProperty("attachments");
  });
});
