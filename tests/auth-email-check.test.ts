/**
 * Checks on the email a student types at sign-up (2026-11-29).
 *
 * Email sign-up now asks for a code sent to the address, so an address that
 * cannot receive mail stops the student at the code step. These checks catch
 * the two kinds we saw before any email is sent: a mistyped big-provider
 * domain (gmail.cm, gmail.comaanurag: the student is offered the fix) and a
 * temporary inbox (refused: the account would lose its results email and its
 * password reset the day the inbox expires).
 */
import { describe, expect, it } from "vitest";
import { isDisposableEmail, suggestEmailFix } from "@/lib/auth/emailCheck";
import { validateSignup } from "@/lib/auth/credentials";

describe("suggestEmailFix", () => {
  it("offers gmail.com for the typos seen in real sign-ups", () => {
    expect(suggestEmailFix("riya@gmail.cm")).toBe("riya@gmail.com");
    expect(suggestEmailFix("riya@gmail.comaanurag")).toBe("riya@gmail.com");
  });

  it("offers gmail.com for common slips", () => {
    for (const d of ["gmial.com", "gmai.com", "gamil.com", "gmal.com", "gnail.com", "gmail.con", "gmail.co", "gmail.om", "gmaill.com", "gmail.comm", "gmail.in", "12gmail.com"]) {
      expect(suggestEmailFix(`a.b@${d}`), d).toBe("a.b@gmail.com");
    }
  });

  it("offers the other big providers' spelling", () => {
    expect(suggestEmailFix("x@yahooo.com")).toBe("x@yahoo.com");
    expect(suggestEmailFix("x@yaahomail.com")).toBe("x@yahoo.com");
    expect(suggestEmailFix("x@hotmial.com")).toBe("x@hotmail.com");
    expect(suggestEmailFix("x@outlok.com")).toBe("x@outlook.com");
    expect(suggestEmailFix("x@rediffmail.con")).toBe("x@rediffmail.com");
  });

  it("ignores case and surrounding spaces, and keeps the name as typed", () => {
    expect(suggestEmailFix("  Riya.K@GMAIL.CM ")).toBe("Riya.K@gmail.com");
  });

  it("says nothing for correct or unknown domains", () => {
    expect(suggestEmailFix("riya@gmail.com")).toBeNull();
    expect(suggestEmailFix("riya@yahoo.co.in")).toBeNull();
    expect(suggestEmailFix("riya@school.edu.in")).toBeNull();
    expect(suggestEmailFix("riya@mankindpharma.com")).toBeNull();
    expect(suggestEmailFix("not an email")).toBeNull();
  });
});

describe("isDisposableEmail", () => {
  it("names the well-known temporary inbox services", () => {
    for (const d of ["mailinator.com", "yopmail.com", "guerrillamail.com", "10minutemail.com", "temp-mail.org", "sharklasers.com", "maildrop.cc"]) {
      expect(isDisposableEmail(`a@${d}`), d).toBe(true);
    }
  });

  it("names placeholder domains that are not anyone's inbox", () => {
    expect(isDisposableEmail("a@test.com")).toBe(true);
    expect(isDisposableEmail("a@example.com")).toBe(true);
    expect(isDisposableEmail("a@x.test")).toBe(true);
  });

  it("matches subdomains and ignores case", () => {
    expect(isDisposableEmail("a@MX.Mailinator.com")).toBe(true);
  });

  it("leaves real providers and organisations alone", () => {
    for (const e of ["a@gmail.com", "a@proton.me", "a@myamu.ac.in", "a@pyqvault.com", "a@outlook.com"]) {
      expect(isDisposableEmail(e), e).toBe(false);
    }
  });
});

describe("validateSignup refuses a temporary inbox", () => {
  it("returns an email-field error", () => {
    const v = validateSignup({ email: "a@yopmail.com", password: "longenough1", confirm: "longenough1" });
    expect(v.ok).toBe(false);
    if (!v.ok) {
      expect(v.field).toBe("email");
      expect(v.message).toMatch(/own email/i);
    }
  });

  it("still accepts an ordinary address", () => {
    expect(validateSignup({ email: "a@gmail.com", password: "longenough1", confirm: "longenough1" }).ok).toBe(true);
  });
});
