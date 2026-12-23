import { describe, expect, it } from "vitest";
import { alreadyQuoted, isQuoteCandidate } from "../scripts/lib/quoteCandidates";

describe("isQuoteCandidate", () => {
  it("takes a 9 or 10 score with words", () => {
    expect(isQuoteCandidate({ kind: "score", score: 9, text: "everything at one place, thanks developers!" })).toBe(true);
    expect(isQuoteCandidate({ kind: "score", score: 10, text: "It is free of cost with rich content" })).toBe(true);
  });

  it("drops a score under 9 whatever it says", () => {
    expect(isQuoteCandidate({ kind: "score", score: 8, text: "very good site for my preparation" })).toBe(false);
  });

  it("drops a comment with too few letters to stand alone", () => {
    expect(isQuoteCandidate({ kind: "score", score: 10, text: "W" })).toBe(false);
    expect(isQuoteCandidate({ kind: "score", score: 10, text: "☠️" })).toBe(false);
    expect(isQuoteCandidate({ kind: "score", score: 10, text: "good 👍👍👍" })).toBe(false);
  });

  it("takes a Useful study rating with words, not Okay or Not useful", () => {
    const text = "it was very helpful for last min revision";
    expect(isQuoteCandidate({ kind: "study", rating: "useful", text })).toBe(true);
    expect(isQuoteCandidate({ kind: "study", rating: "okay", text })).toBe(false);
    expect(isQuoteCandidate({ kind: "study", rating: "not_useful", text })).toBe(false);
  });

  it("takes any feedback-form message with words: praise hides inside requests", () => {
    expect(isQuoteCandidate({ kind: "form", text: "your website layout and font is quite easy on eye" })).toBe(true);
    expect(isQuoteCandidate({ kind: "form", text: "ok" })).toBe(false);
  });
});

describe("alreadyQuoted", () => {
  const quotes = [{ text: "everything at one place, thanks developers!" }];

  it("matches a comment that holds a stored quote, ignoring case, spaces and punctuation", () => {
    expect(alreadyQuoted("Everything at one place , thanks developers !", quotes)).toBe(true);
    expect(alreadyQuoted("Hi sir. everything at one place, thanks developers! Please add CUET", quotes)).toBe(true);
  });

  it("does not match a different comment", () => {
    expect(alreadyQuoted("thanks developers", quotes)).toBe(false);
    expect(alreadyQuoted("great notes for NDA maths", quotes)).toBe(false);
  });
});
