/**
 * V reacts to "thanks" and "ok" (owner, 2026-12-12): an emoji on the student's
 * own message instead of a text reply, and no AI call. lib/chat/reaction.ts.
 * The cases are the real acknowledgements students typed in Oct-Dec 2026.
 */
import { describe, it, expect } from "vitest";
import { asksQuestion, reactionFor, vReactionView, isVReaction } from "@/lib/chat/reaction";

const STATEMENT = "Keep going with Rotational Dynamics, and ask me anytime you get stuck on a question.";
const QUESTION = "It is in SSC CGL Tier II and also in NDA. Do you mean one of those?";

describe("reactionFor: thanks", () => {
  it.each([
    "Thank you",
    "thanks",
    "Thanks!",
    "thank you.",
    "Ok thanks",
    "O thanks",
    "okk thank youu",
    "thanku",
    "thank u",
    "Thankyou so much",
    "thanks a lot",
    "thank you sir",
    "thanks V",
    "thx",
    "tysm",
    "Dhanyavad",
    "shukriya",
    "🙏",
    "Thank you 🙏",
    "ok 🙏",
  ])("%j gets thanks, as the first message and after a statement", (msg) => {
    expect(reactionFor(msg, null)).toBe("thanks");
    expect(reactionFor(msg, STATEMENT)).toBe("thanks");
  });

  it("thanks gets thanks even after V asked something", () => {
    expect(reactionFor("Thank you", QUESTION)).toBe("thanks");
  });
});

describe("reactionFor: ok", () => {
  it.each(["Ok", "ok", "Oky", "K", "kk", "okk", "Okay 👍", "okay", "got it", "Understood", "noted", "alright", "👍", "👍🏻", "👌"])(
    "%j gets like after a statement and as the first message",
    (msg) => {
      expect(reactionFor(msg, STATEMENT)).toBe("like");
      expect(reactionFor(msg, null)).toBe("like");
    }
  );

  it("an ok after V asked something is an answer, so it gets a normal reply", () => {
    expect(reactionFor("Ok", QUESTION)).toBeNull();
    expect(reactionFor("👍", QUESTION)).toBeNull();
    // The question need not be last: V often asks, then gives an example (a real reply).
    expect(
      reactionFor(
        "Ok",
        'Which chapter would you like me to teach? Tell me the subject too if it helps, for example "Electric charges and fields, Physics".'
      )
    ).toBeNull();
  });
});

describe("reactionFor: everything else gets a normal reply", () => {
  it.each([
    // A refusal, not thanks.
    "No thanks",
    // Signed in after V asked them to: V must answer (a real message).
    "Ok done",
    "done",
    // Answers to V's questions.
    "yes",
    "Haan",
    "no",
    // More than an acknowledgement.
    "thanks, one more doubt",
    "ok but what about question 5",
    "ok explain again",
    "Thank you, can you make a plan",
    // Ambiguous on their own.
    "hmm",
    "❤️",
    "😂",
    "",
    "   ",
  ])("%j", (msg) => {
    expect(reactionFor(msg, null)).toBeNull();
    expect(reactionFor(msg, STATEMENT)).toBeNull();
  });

  it("never reacts to a long message, whatever it starts with", () => {
    expect(reactionFor(`thanks ${"a".repeat(60)}`, null)).toBeNull();
  });
});

describe("asksQuestion", () => {
  it("finds a question mark near the end of V's reply", () => {
    expect(asksQuestion(QUESTION)).toBe(true);
    expect(asksQuestion("Want me to explain it step by step?\n")).toBe(true);
    expect(asksQuestion(STATEMENT)).toBe(false);
  });

  it("ignores a question mark far from the end (a question V answered itself)", () => {
    expect(asksQuestion(`Why does it rise? ${"Because the field is stronger. ".repeat(12)}`)).toBe(false);
  });
});

describe("vReactionView / isVReaction", () => {
  it("draws the circles' own emoji with a label", () => {
    expect(vReactionView("thanks")).toEqual({ emoji: "🙏", label: "thank you" });
    expect(vReactionView("like")).toEqual({ emoji: "👍", label: "thumbs up" });
  });

  it("accepts only the two kinds (a stored chat may carry anything)", () => {
    expect(isVReaction("thanks")).toBe(true);
    expect(isVReaction("like")).toBe(true);
    expect(isVReaction("love")).toBe(false);
    expect(isVReaction(null)).toBe(false);
  });
});
