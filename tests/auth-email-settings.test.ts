/**
 * The sign-up and reset emails must carry the code the pages ask for, and no
 * link (2026-11-29). A {{ .ConfirmationURL }} link points at supabase.co while
 * the email is from pyqvault.com: Gmail files that as phishing, which is why
 * the codes replaced links. "Confirm email" is turned on only by its own flag,
 * after the code pages are live.
 */
import { describe, expect, it } from "vitest";
import { emailSettingsPatch, readTemplates } from "../scripts/auth/emailSettings";
import { CODE_LENGTH } from "@/lib/auth/emailCode";

describe("auth email settings", () => {
  const templates = readTemplates();

  it("both emails show the code and carry no link", () => {
    for (const [name, html] of Object.entries(templates)) {
      expect(html, name).toContain("{{ .Token }}");
      expect(html, name).not.toMatch(/ConfirmationURL|TokenHash|href=/);
    }
  });

  it("asks for the code length the pages expect", () => {
    expect(emailSettingsPatch(templates, { confirmEmail: false }).mailer_otp_length).toBe(CODE_LENGTH);
  });

  it("leaves Confirm email alone unless asked", () => {
    expect(emailSettingsPatch(templates, { confirmEmail: false })).not.toHaveProperty("mailer_autoconfirm");
    expect(emailSettingsPatch(templates, { confirmEmail: true }).mailer_autoconfirm).toBe(false);
  });
});
