/**
 * The email code behind email sign-up and password reset (2026-11-29).
 * Client-safe: the pages call these with the browser client.
 *
 * Why codes: email sign-up used to confirm nothing, so anyone could make an
 * account on someone else's address, and Supabase later joined the real
 * owner's Google sign-in into it (18 accounts joined that way by 29 Nov). Now
 * an email account is usable only once the code sent to it is typed. Codes,
 * not links, because Supabase's stock link points at supabase.co while the
 * email comes from pyqvault.com, and Gmail files that shape as phishing. A
 * code also works when the email is read on another device.
 *
 * The emails themselves are Supabase Auth templates showing {{ .Token }}:
 * scripts/auth/templates/, applied by scripts/auth/apply-email-settings.ts.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { MIN_PASSWORD_LENGTH, isValidPassword, signUpErrorMessage } from "@/lib/auth/credentials";

/** The project's code length (Supabase `mailer_otp_length`). */
export const CODE_LENGTH = 6;
/** Supabase refuses a second code to the same address within this many seconds. */
export const RESEND_WAIT_SECONDS = 60;

const MAX_CODE_DIGITS = 8;

/** Digits only, so a pasted "123 456" works; never longer than a code can be. */
export function cleanCode(raw: string): string {
  return raw.replace(/\D/g, "").slice(0, MAX_CODE_DIGITS);
}

/** 6 to 8 digits: the length is a project setting, so either side of a change works. */
export function isCompleteCode(code: string): boolean {
  return /^\d{6,8}$/.test(code);
}

export type AuthErrorLike = { code?: string; status?: number; message?: string; reasons?: readonly string[] };

/** What a student reads when a code step fails. Unknown errors pass through. */
export function codeErrorMessage(error: AuthErrorLike): string {
  const message = error.message ?? "";
  if (error.code === "otp_expired" || /token has expired or is invalid/i.test(message)) {
    return "That code is wrong or has expired. Check it, or send a new one.";
  }
  if (
    error.code === "over_email_send_rate_limit" ||
    error.status === 429 ||
    /only request this after|rate limit/i.test(message)
  ) {
    return "Please wait a minute before asking for another code.";
  }
  if (error.code === "same_password") {
    return "Please choose a different password from your old one.";
  }
  if (error.code === "weak_password") return signUpErrorMessage(error);
  return message || "Something went wrong. Please try again.";
}

export type SignUpOutcome = "signed-in" | "code-sent" | "already-registered";

/**
 * What supabase.auth.signUp's answer means for the page. With confirmation
 * on there is no session until the code is typed. An address that already
 * has a confirmed account comes back with no identities and no email is sent
 * (Supabase hides that the account exists, but the page must say something).
 */
export function signUpOutcome(data: {
  session: unknown | null;
  user: { identities?: readonly unknown[] | null } | null;
}): SignUpOutcome {
  if (data.session) return "signed-in";
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return "already-registered";
  }
  return "code-sent";
}

export type ResetValidation = { ok: true } | { ok: false; field: "code" | "password" | "confirm"; message: string };

export function validateReset(input: { code: string; password: string; confirm: string }): ResetValidation {
  if (!isCompleteCode(input.code)) {
    return { ok: false, field: "code", message: `Enter the ${CODE_LENGTH}-digit code from the email.` };
  }
  if (!isValidPassword(input.password)) {
    return { ok: false, field: "password", message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.` };
  }
  if (input.password !== input.confirm) {
    return { ok: false, field: "confirm", message: "Passwords don't match." };
  }
  return { ok: true };
}

export type CodeResult = { ok: true } | { ok: false; message: string };

function failed(error: AuthErrorLike): CodeResult {
  return { ok: false, message: codeErrorMessage(error) };
}

/** Type the sign-up code: confirms the email and signs the student in. */
export async function verifySignupCode(client: SupabaseClient, email: string, code: string): Promise<CodeResult> {
  const { data, error } = await client.auth.verifyOtp({ email: email.trim(), token: cleanCode(code), type: "email" });
  if (error) return failed(error);
  if (!data.session) return { ok: false, message: "Something went wrong. Please try again." };
  return { ok: true };
}

/** Send the sign-up code again (also for an unconfirmed account at sign-in). */
export async function sendSignupCode(client: SupabaseClient, email: string): Promise<CodeResult> {
  const { error } = await client.auth.resend({ type: "signup", email: email.trim() });
  return error ? failed(error) : { ok: true };
}

/**
 * Send a password reset code. Supabase answers the same whether or not the
 * address has an account, so the page never says which.
 */
export async function sendResetCode(client: SupabaseClient, email: string): Promise<CodeResult> {
  const { error } = await client.auth.resetPasswordForEmail(email.trim());
  return error ? failed(error) : { ok: true };
}

/** Type the reset code and the new password: signs in, then sets the password. */
export async function resetPasswordWithCode(
  client: SupabaseClient,
  input: { email: string; code: string; password: string },
): Promise<CodeResult> {
  const { data, error } = await client.auth.verifyOtp({
    email: input.email.trim(),
    token: cleanCode(input.code),
    type: "recovery",
  });
  if (error) return failed(error);
  if (!data.session) return { ok: false, message: "Something went wrong. Please try again." };
  const { error: updateError } = await client.auth.updateUser({ password: input.password });
  return updateError ? failed(updateError) : { ok: true };
}
