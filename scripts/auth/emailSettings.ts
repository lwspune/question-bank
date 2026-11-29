/**
 * The Supabase Auth email settings, as data (2026-11-29). Pure: no network.
 *
 * Supabase keeps these in its dashboard, where a change leaves no trace in the
 * repo. They live here so the code pages (lib/auth/emailCode.ts) and the
 * emails they rely on cannot drift apart: the pages ask for a code, so both
 * emails must show {{ .Token }} and carry no {{ .ConfirmationURL }} link (it
 * points at supabase.co, which Gmail files as phishing next to a pyqvault.com
 * sender).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CODE_LENGTH } from "@/lib/auth/emailCode";

const DIR = join(process.cwd(), "scripts", "auth", "templates");

export function readTemplates(): { confirmation: string; recovery: string } {
  return {
    confirmation: readFileSync(join(DIR, "confirmation.html"), "utf8"),
    recovery: readFileSync(join(DIR, "recovery.html"), "utf8"),
  };
}

/**
 * The fields to send to PATCH /v1/projects/<ref>/config/auth.
 * `confirmEmail` turns on "Confirm email" (mailer_autoconfirm false). It is a
 * separate step on purpose: the live site must already ask for the code, or
 * a new email account would be stuck with nothing to type it into.
 */
export function emailSettingsPatch(
  templates: { confirmation: string; recovery: string },
  opts: { confirmEmail: boolean }
): Record<string, string | number | boolean> {
  const patch: Record<string, string | number | boolean> = {
    mailer_otp_length: CODE_LENGTH,
    mailer_otp_exp: 3600,
    mailer_subjects_confirmation: "Your PYQ Vault sign-up code",
    mailer_templates_confirmation_content: templates.confirmation,
    mailer_subjects_recovery: "Your PYQ Vault password reset code",
    mailer_templates_recovery_content: templates.recovery,
  };
  if (opts.confirmEmail) patch.mailer_autoconfirm = false;
  return patch;
}
