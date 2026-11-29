/**
 * The email code behind sign-up and password reset (2026-11-29).
 *
 * Email sign-up confirmed nothing: anyone could make an account with someone
 * else's address and a password of their own, and when the real owner later
 * signed in with Google, Supabase joined the two (18 accounts had been joined
 * that way by 29 Nov). Now an email account is usable only after the code
 * sent to it is typed, and a forgotten password is reset with a code too.
 * Codes, not links: the stock link points at supabase.co while the email
 * comes from pyqvault.com, which Gmail files as phishing.
 */
import { describe, expect, it } from "vitest";
import {
  cleanCode,
  codeErrorMessage,
  isCompleteCode,
  signUpOutcome,
  validateReset,
} from "@/lib/auth/emailCode";

describe("cleanCode", () => {
  it("keeps digits only, so a pasted '123 456' or '123-456' works", () => {
    expect(cleanCode(" 123 456 ")).toBe("123456");
    expect(cleanCode("123-456")).toBe("123456");
  });

  it("stops at 8 digits", () => {
    expect(cleanCode("1234567890")).toBe("12345678");
  });
});

describe("isCompleteCode", () => {
  it("accepts 6 to 8 digits (the project's code length is a setting)", () => {
    expect(isCompleteCode("123456")).toBe(true);
    expect(isCompleteCode("12345678")).toBe(true);
  });

  it("refuses short or non-digit codes", () => {
    expect(isCompleteCode("12345")).toBe(false);
    expect(isCompleteCode("12a456")).toBe(false);
    expect(isCompleteCode("")).toBe(false);
  });
});

describe("codeErrorMessage", () => {
  it("names a wrong or old code plainly", () => {
    expect(codeErrorMessage({ code: "otp_expired", message: "Token has expired or is invalid" })).toMatch(
      /wrong or has expired/
    );
    expect(codeErrorMessage({ message: "Token has expired or is invalid" })).toMatch(/wrong or has expired/);
  });

  it("asks the student to wait when codes are sent too fast", () => {
    expect(codeErrorMessage({ code: "over_email_send_rate_limit", status: 429 })).toMatch(/wait/i);
    expect(
      codeErrorMessage({ message: "For security purposes, you can only request this after 42 seconds." })
    ).toMatch(/wait/i);
  });

  it("explains a refused new password the same way sign-up does", () => {
    expect(codeErrorMessage({ code: "weak_password", reasons: ["pwned"] })).toMatch(/data leak/);
  });

  it("asks for a different password when it matches the old one", () => {
    expect(codeErrorMessage({ code: "same_password" })).toMatch(/different/i);
  });

  it("passes anything else through", () => {
    expect(codeErrorMessage({ message: "Something odd" })).toBe("Something odd");
    expect(codeErrorMessage({})).toMatch(/try again/i);
  });
});

describe("signUpOutcome", () => {
  it("is signed-in when Supabase returns a session (confirmation off)", () => {
    expect(signUpOutcome({ session: { access_token: "x" }, user: { identities: [{}] } })).toBe("signed-in");
  });

  it("is code-sent when there is no session yet", () => {
    expect(signUpOutcome({ session: null, user: { identities: [{}] } })).toBe("code-sent");
  });

  it("is already-registered when the email has a confirmed account (Supabase returns no identities)", () => {
    expect(signUpOutcome({ session: null, user: { identities: [] } })).toBe("already-registered");
  });
});

describe("validateReset", () => {
  it("wants a complete code first", () => {
    const v = validateReset({ code: "123", password: "longenough1", confirm: "longenough1" });
    expect(v).toEqual({ ok: false, field: "code", message: expect.stringMatching(/code/) });
  });

  it("wants a long enough password, typed twice", () => {
    expect(validateReset({ code: "123456", password: "short", confirm: "short" })).toMatchObject({
      ok: false,
      field: "password",
    });
    expect(validateReset({ code: "123456", password: "longenough1", confirm: "longenough2" })).toMatchObject({
      ok: false,
      field: "confirm",
    });
  });

  it("passes a complete form", () => {
    expect(validateReset({ code: "123456", password: "longenough1", confirm: "longenough1" })).toEqual({ ok: true });
  });
});
