/**
 * V checks as it goes (owner 2026-12-23, migration 0373): the hidden check
 * lines V ends an explanation with, taken off the reply, checked, shuffled and
 * graded by code (lib/chat/checkLine.ts).
 */
import { describe, it, expect } from "vitest";
import {
  splitCheckLines,
  buildCheck,
  parseStoredCheck,
  checkPickResult,
  checkHistoryNote,
  checksOn,
  replyChecksOn,
  splitHiddenLines,
  checkForReply,
  resolveStoredCheck,
  CHECK_SKIP,
  type ReplyCheck,
} from "@/lib/chat/checkLine";

const BODY = "1. Split the power: \\(2^{x+2} = 4 \\cdot 2^x\\).\n2. Use \\(\\int a^x dx = \\frac{a^x}{\\log a} + C\\).\n3. So the integral is \\(\\frac{2^{x+2}}{\\log 2} + C\\).\n\nAnswer: (C)";
const LINES = [
  "Check after 1: What is \\(\\int a^x dx\\)?",
  "Right: \\(\\frac{a^x}{\\log a} + C\\)",
  "Wrong: \\(a^x \\log a + C\\) | That is the derivative of \\(a^x\\), not its integral.",
  "Wrong: \\(x a^{x-1} + C\\) | The power rule needs a fixed power, not a variable one.",
].join("\n");

describe("splitCheckLines", () => {
  it("takes the check lines off the reply and reads them", () => {
    const { text, raw } = splitCheckLines(`${BODY}\n\n${LINES}`);
    expect(text).toBe(BODY);
    expect(raw).toEqual({
      after: 1,
      question: "What is \\(\\int a^x dx\\)?",
      right: "\\(\\frac{a^x}{\\log a} + C\\)",
      wrongs: [
        { text: "\\(a^x \\log a + C\\)", why: "That is the derivative of \\(a^x\\), not its integral." },
        { text: "\\(x a^{x-1} + C\\)", why: "The power rule needs a fixed power, not a variable one." },
      ],
    });
  });

  it("reads bold labels and other letter cases the same", () => {
    const bold = LINES.replace("Check after 1:", "**Check after 1:**").replace("Right:", "**right:**");
    const { text, raw } = splitCheckLines(`${BODY}\n\n${bold}`);
    expect(text).toBe(BODY);
    expect(raw?.after).toBe(1);
    expect(raw?.right).toBe("\\(\\frac{a^x}{\\log a} + C\\)");
  });

  it("leaves a reply without check lines as it is", () => {
    expect(splitCheckLines(BODY)).toEqual({ text: BODY, raw: null });
  });

  it("still takes off check lines that are incomplete, and reads none", () => {
    const { text, raw } = splitCheckLines(`${BODY}\n\nCheck after 1: What is it?\nRight: 4`);
    expect(text).toBe(BODY);
    expect(raw).toBeNull();
  });

  it("reads none when a wrong option has no reason", () => {
    const noWhy = LINES.replace(" | The power rule needs a fixed power, not a variable one.", "");
    const { text, raw } = splitCheckLines(`${BODY}\n\n${noWhy}`);
    expect(text).toBe(BODY);
    expect(raw).toBeNull();
  });

  it("keeps a line that only starts with the word Right inside the explanation", () => {
    const reply = "1. Right angles add to 180.\n2. So x = 30.\n3. Done.\n\nAnswer: (B)";
    expect(splitCheckLines(reply)).toEqual({ text: reply, raw: null });
  });
});

describe("buildCheck", () => {
  const raw = splitCheckLines(`${BODY}\n\n${LINES}`).raw!;
  const first = () => 0; // Fisher-Yates with 0 rotates; any fixed draw makes the order testable

  it("puts the three options in a shuffled order and remembers which is right", () => {
    const check = buildCheck(raw, { steps: 3, hint: false, random: first })!;
    expect(check.after).toBe(1);
    expect(check.options).toHaveLength(3);
    expect(check.options[check.right].text).toBe(raw.right);
    expect(check.options[check.right].why).toBeNull();
    const wrong = check.options.filter((_, i) => i !== check.right);
    expect(wrong.map((o) => o.why)).toEqual(expect.arrayContaining([raw.wrongs[0].why, raw.wrongs[1].why]));
  });

  it("starts each why line with a capital letter, leaving maths and capitals alone", () => {
    const lower = {
      ...raw,
      wrongs: [
        { text: "6", why: "you left out \\(\\cos 60^\\circ\\)." },
        { text: "7.5", why: "\\(b\\) is not \\(c\\)." },
      ],
    };
    const check = buildCheck(lower, { steps: 3, hint: false, random: first })!;
    const whys = check.options.map((o) => o.why).filter(Boolean);
    expect(whys).toEqual(expect.arrayContaining(["You left out \\(\\cos 60^\\circ\\).", "\\(b\\) is not \\(c\\)."]));
  });

  it("refuses a check with fewer than 3 steps, or none held back", () => {
    expect(buildCheck(raw, { steps: 2, hint: false })).toBeNull();
    expect(buildCheck({ ...raw, after: 3 }, { steps: 3, hint: false })).toBeNull();
    expect(buildCheck({ ...raw, after: 0 }, { steps: 3, hint: false })).toBeNull();
  });

  it("takes a hint's check only after the whole hint", () => {
    expect(buildCheck({ ...raw, after: 0 }, { steps: 0, hint: true })?.after).toBe(0);
    expect(buildCheck({ ...raw, after: 1 }, { steps: 0, hint: true })).toBeNull();
  });

  it("refuses two options that are the same", () => {
    expect(buildCheck({ ...raw, wrongs: [raw.wrongs[0], { text: raw.right.replace(/ /g, ""), why: "x" }] }, { steps: 3, hint: false })).toBeNull();
  });

  it("refuses an option whose maths is left open", () => {
    expect(buildCheck({ ...raw, right: "\\(\\frac{a^x}{\\log a}" }, { steps: 3, hint: false })).toBeNull();
  });

  // v:eval 2026-12-23: V wrote \(\dfrac{1}{52\}\), an escaped brace that leaves the braces open, so KaTeX fails.
  it("refuses an option whose braces are left open", () => {
    expect(buildCheck({ ...raw, right: "\\(\\dfrac{1}{52\\}\\)" }, { steps: 3, hint: false })).toBeNull();
    expect(buildCheck({ ...raw, right: "\\(\\{1, 2\\}\\)" }, { steps: 3, hint: false })).not.toBeNull();
  });

  it("refuses text too long for the card", () => {
    expect(buildCheck({ ...raw, question: "x".repeat(301) }, { steps: 3, hint: false })).toBeNull();
    expect(buildCheck({ ...raw, right: "x".repeat(201) }, { steps: 3, hint: false })).toBeNull();
  });

  // The row's CHECK allows 3000 bytes (0373): Hindi at the character limits is 3 bytes a character and would
  // fail the insert, losing the reply's row. So the size is counted in bytes too.
  it("refuses a check over the row's 3000 bytes, though each part is under its own limit", () => {
    const hi = (n: number) => "क".repeat(n);
    const big = { after: 1, question: hi(290), right: hi(190), wrongs: [{ text: hi(191), why: hi(230) }, { text: hi(192), why: hi(230) }] };
    expect(buildCheck(big, { steps: 3, hint: false })).toBeNull();
    const fits = { after: 1, question: hi(100), right: hi(60), wrongs: [{ text: hi(61), why: hi(80) }, { text: hi(62), why: hi(80) }] };
    expect(buildCheck(fits, { steps: 3, hint: false })).not.toBeNull();
  });
});

describe("checkForReply: which replies get the check", () => {
  const raw = splitCheckLines(`${BODY}\n\n${LINES}`).raw!;
  it("an explanation of 3+ steps gets it, counted from the reply's own steps", () => {
    expect(checkForReply({ raw, reply: BODY, stepped: true, hint: false })?.after).toBe(1);
    expect(checkForReply({ raw, reply: "1. One.\n2. Two.\n\nAnswer: (C)", stepped: true, hint: false })).toBeNull();
  });
  it("a hint gets it only with after 0", () => {
    expect(checkForReply({ raw: { ...raw, after: 0 }, reply: "Think about the power rule.", stepped: false, hint: true })?.after).toBe(0);
    expect(checkForReply({ raw, reply: "Think about the power rule.", stepped: false, hint: true })).toBeNull();
  });
  // v:eval 2026-12-23: 2 of 4 checks asked for what the steps above it already said ("What is p?" after
  // step 1 said p = 1/4). A check whose right answer is on screen checks nothing.
  it("refuses a check whose right answer is already in the steps shown above it", () => {
    const seen = "1. A deck has 13 spades in 52, so \\(p = \\dfrac{1}{4}\\).\n2. The draws are independent.\n3. So \\(P = \\dfrac{1}{1024}\\).\n\nAnswer: (A)";
    const shown = { after: 2, question: "What is p?", right: "\\(\\dfrac{1}{4}\\)", wrongs: [{ text: "\\(\\dfrac{1}{52}\\)", why: "one card" }, { text: "\\(\\dfrac{3}{4}\\)", why: "that is q" }] };
    expect(checkForReply({ raw: shown, reply: seen, stepped: true, hint: false })).toBeNull();
    // The same answer coming only in a later step is fine: that is what the check asks the student to find.
    expect(checkForReply({ raw: { ...shown, right: "\\(\\dfrac{1}{1024}\\)" }, reply: seen, stepped: true, hint: false })).not.toBeNull();
    // A very short answer (a digit, a letter) is not looked for: it would be found anywhere.
    expect(checkForReply({ raw: { ...shown, right: "2", wrongs: [{ text: "3", why: "x" }, { text: "5", why: "y" }] }, reply: seen, stepped: true, hint: false })).not.toBeNull();
  });

  it("refuses a hint's check whose answer the hint already gives", () => {
    expect(checkForReply({ raw: { ...raw, after: 0, right: "\\(\\frac{4R}{3}\\)" }, reply: "The distance is \\(\\frac{4R}{3}\\) from the centre.", stepped: false, hint: true })).toBeNull();
  });

  it("any other reply, or no check written, gets none", () => {
    expect(checkForReply({ raw, reply: BODY, stepped: false, hint: false })).toBeNull();
    expect(checkForReply({ raw: null, reply: BODY, stepped: true, hint: false })).toBeNull();
  });
});

describe("parseStoredCheck", () => {
  const stored: ReplyCheck = {
    after: 1,
    question: "q?",
    options: [
      { text: "a", why: "no" },
      { text: "b", why: null },
      { text: "c", why: "no" },
    ],
    right: 1,
  };

  it("reads back a stored check", () => {
    expect(parseStoredCheck(JSON.parse(JSON.stringify(stored)))).toEqual(stored);
  });

  it("refuses anything else", () => {
    expect(parseStoredCheck(null)).toBeNull();
    expect(parseStoredCheck({ ...stored, right: 3 })).toBeNull();
    expect(parseStoredCheck({ ...stored, options: stored.options.slice(0, 2) })).toBeNull();
    expect(parseStoredCheck({ ...stored, after: -1 })).toBeNull();
  });
});

describe("checkPickResult and checkHistoryNote", () => {
  const check: ReplyCheck = {
    after: 2,
    question: "Moment of inertia of a solid sphere?",
    options: [
      { text: "2/3 m r^2", why: "That is a hollow sphere." },
      { text: "2/5 m r^2", why: null },
      { text: "1/2 m r^2", why: "That is a disc." },
    ],
    right: 1,
  };

  it("grades a pick, a skip and a bad value", () => {
    expect(checkPickResult(check, 1)).toBe("right");
    expect(checkPickResult(check, 0)).toBe("wrong");
    expect(checkPickResult(check, CHECK_SKIP)).toBe("skip");
    expect(checkPickResult(check, 3)).toBeNull();
    expect(checkPickResult(check, 1.5)).toBeNull();
  });

  it("tells V how the student did on its check, in its next turn", () => {
    expect(checkHistoryNote(check, 0)).toBe(
      '[Your check after step 2 ("Moment of inertia of a solid sphere?"): the student picked "2/3 m r^2", which is wrong.]'
    );
    expect(checkHistoryNote(check, 1)).toMatch(/picked the right answer/);
    expect(checkHistoryNote(check, CHECK_SKIP)).toMatch(/skipped it/);
    expect(checkHistoryNote(check, null)).toBeNull();
    expect(checkHistoryNote(null, 1)).toBeNull();
  });
});

describe("checksOn", () => {
  it("needs the AI, explanations and the switch", () => {
    const s = { aiEnabled: true, explainEnabled: true, checkAsItGoes: true };
    expect(checksOn(s)).toBe(true);
    expect(checksOn({ ...s, aiEnabled: false })).toBe(false);
    expect(checksOn({ ...s, explainEnabled: false })).toBe(false);
    expect(checksOn({ ...s, checkAsItGoes: false })).toBe(false);
  });
});

// 2026-12-26: a reply shown on the question card (the "How did you get it?" box) has nowhere to hold
// steps behind a check, so V is not asked for one there (lib/questions/askBox).
describe("replyChecksOn", () => {
  const s = { aiEnabled: true, explainEnabled: true, checkAsItGoes: true };
  it("asks for a check for a signed-in student in V's window", () => {
    expect(replyChecksOn(s, { signedIn: true, onCard: false })).toBe(true);
  });
  it("never on the card, signed out, or with the switch off", () => {
    expect(replyChecksOn(s, { signedIn: true, onCard: true })).toBe(false);
    expect(replyChecksOn(s, { signedIn: false, onCard: false })).toBe(false);
    expect(replyChecksOn({ ...s, checkAsItGoes: false }, { signedIn: true, onCard: false })).toBe(false);
  });
});

describe("splitHiddenLines: the check block and the Slip line, in either order", () => {
  const check = "Check after 1: What is g?\nRight: \\(9.8\\)\nWrong: \\(98\\) | ten times too big\nWrong: \\(0.98\\) | ten times too small";
  const body = "1. One.\n2. Two.\n3. Three.\nSo the answer is (B).";
  it("takes off a Slip line that comes after the check", () => {
    const r = splitHiddenLines(`${body}\n\n${check}\nSlip: you dropped the 2`);
    expect(r.text).toBe(body);
    expect(r.slip).toBe("you dropped the 2");
    expect(r.rawCheck?.question).toBe("What is g?");
  });
  it("takes off a Slip line that comes before the check", () => {
    const r = splitHiddenLines(`${body}\nSlip: you dropped the 2\n\n${check}`);
    expect(r.text).toBe(body);
    expect(r.slip).toBe("you dropped the 2");
    expect(r.rawCheck).not.toBeNull();
  });
  it("leaves a reply with neither as it is", () => {
    expect(splitHiddenLines(body)).toEqual({ text: body, slip: null, rawCheck: null });
  });
});

// V reuses a stored step-set check (owner 2026-12-23, #3): one line names it, code fills it in.
describe("stored checks: Check after N: stored K", () => {
  const STORED = [
    {
      kind: "formula" as const,
      concept: "a/b",
      conceptName: "Exponentials",
      question: "What is \\(\\int a^x dx\\)?",
      options: [
        { text: "\\(a^x \\log a + C\\)", why: "That is the derivative." },
        { text: "\\(\\frac{a^x}{\\log a} + C\\)", why: null },
        { text: "\\(x a^{x-1} + C\\)", why: "The power rule needs a fixed power." },
      ],
      right: 1,
    },
  ];
  it("reads the one-line form and takes it off the reply", () => {
    const { text, raw } = splitCheckLines(`${BODY}\n\nCheck after 1: stored 1`);
    expect(text).toBe(BODY);
    expect(raw).toEqual({ after: 1, question: "", right: "", wrongs: [], stored: 1 });
  });
  it("fills it from the stored check, so the usual rules then run on it", () => {
    const raw = resolveStoredCheck({ after: 1, question: "", right: "", wrongs: [], stored: 1 }, STORED);
    expect(raw).toEqual({
      after: 1,
      question: "What is \\(\\int a^x dx\\)?",
      right: "\\(\\frac{a^x}{\\log a} + C\\)",
      wrongs: [
        { text: "\\(a^x \\log a + C\\)", why: "That is the derivative." },
        { text: "\\(x a^{x-1} + C\\)", why: "The power rule needs a fixed power." },
      ],
    });
    const check = checkForReply({ raw, reply: BODY, stepped: true, hint: false, random: () => 0 });
    expect(check?.question).toBe(STORED[0].question);
  });
  it("keeps the shared check's id, so a miss can reach Back to basics (0398)", () => {
    const id = "11111111-1111-4111-8111-111111111111";
    const raw = resolveStoredCheck({ after: 1, question: "", right: "", wrongs: [], stored: 1 }, [{ ...STORED[0], checkId: id }]);
    const check = checkForReply({ raw, reply: BODY, stepped: true, hint: false, random: () => 0 });
    expect(check?.checkId).toBe(id);
    expect(parseStoredCheck(JSON.parse(JSON.stringify(check)))?.checkId).toBe(id);
  });
  it("drops a stored reference with no stored set or out of range, and passes V's own check through", () => {
    expect(resolveStoredCheck({ after: 1, question: "", right: "", wrongs: [], stored: 2 }, STORED)).toBeNull();
    expect(resolveStoredCheck({ after: 1, question: "", right: "", wrongs: [], stored: 1 }, null)).toBeNull();
    const own = splitCheckLines(`${BODY}\n\n${LINES}`).raw;
    expect(resolveStoredCheck(own, null)).toBe(own);
    expect(resolveStoredCheck(null, STORED)).toBeNull();
  });
});
