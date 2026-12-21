import { describe, it, expect } from "vitest";
import { welcomeAfterBoxDestination } from "@/lib/auth/welcomeAfterBox";

// A Google sign-in inside a download box never leaves the page, so a brand-new
// account skipped /welcome: 1,289 of 1,318 such sign-ups, 6-19 Dec 2026. The
// box now sends them through it when it closes.
const NEW = { onboardedAt: null };
const DONE = { onboardedAt: "2026-12-20T10:00:00Z" };

describe("welcomeAfterBoxDestination", () => {
  it("sends a new account that signed in inside the box to /welcome, back to this page", () => {
    expect(
      welcomeAfterBoxDestination({
        signedInHere: "u1",
        currentUserId: "u1",
        state: NEW,
        here: "/questions/jee-mains/chemistry/amines",
      })
    ).toBe("/welcome?next=%2Fquestions%2Fjee-mains%2Fchemistry%2Famines");
  });

  it("keeps the page's filters in the return path", () => {
    expect(
      welcomeAfterBoxDestination({ signedInHere: "u1", currentUserId: "u1", state: NEW, here: "/browse?exam=nda&ch=3" })
    ).toBe(`/welcome?next=${encodeURIComponent("/browse?exam=nda&ch=3")}`);
  });

  it("counts an account with no profile row yet as new", () => {
    expect(welcomeAfterBoxDestination({ signedInHere: "u1", currentUserId: "u1", state: null, here: "/mock" })).toBe(
      "/welcome?next=%2Fmock"
    );
  });

  it("stays when nobody signed in inside a box", () => {
    expect(welcomeAfterBoxDestination({ signedInHere: null, currentUserId: "u1", state: NEW, here: "/mock" })).toBeNull();
  });

  it("stays when the box sign-in was a different account than the one signed in now", () => {
    expect(welcomeAfterBoxDestination({ signedInHere: "u1", currentUserId: "u2", state: NEW, here: "/mock" })).toBeNull();
  });

  it("stays when signed out by now", () => {
    expect(welcomeAfterBoxDestination({ signedInHere: "u1", currentUserId: null, state: NEW, here: "/mock" })).toBeNull();
  });

  it("stays when the account already did /welcome (done or skipped)", () => {
    expect(welcomeAfterBoxDestination({ signedInHere: "u1", currentUserId: "u1", state: DONE, here: "/mock" })).toBeNull();
  });

  it("falls back to /browse for a return path that could leave the site", () => {
    expect(
      welcomeAfterBoxDestination({ signedInHere: "u1", currentUserId: "u1", state: NEW, here: "//evil.example/x" })
    ).toBe("/welcome?next=%2Fbrowse");
  });

  it("never loops back to /welcome itself", () => {
    expect(
      welcomeAfterBoxDestination({ signedInHere: "u1", currentUserId: "u1", state: NEW, here: "/welcome?next=%2Fmock" })
    ).toBe("/welcome?next=%2Fbrowse");
  });
});
