import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RSE_MULTIPLY_NOTE: SubtopicNote = {
  subtopicName: "Multiplication Series",
  title: "Multiplication Series",
  oneLineDefinition:
    "When the terms grow or shrink too fast for differences, divide each term by the one before to find the multiplier, then look at what is left over.",
  whyItMatters:
    "Thirteen questions, eleven of them from the 2025 shifts and six of them MODERATE. Four multiply or divide by a fixed or changing number, six multiply and then add or take away a little, and three switch between two rules. The terms get large quickly, so a clean method saves more time here than anywhere else in the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrsemu-ratio",
      name: "Fixed and changing multipliers",
      intuition:
        "If 7 becomes 14 and 14 becomes 28, the gaps 7 and 14 already look like a doubling. Dividing gets you there in one step: every term is twice the last. Large, fast-growing terms almost always come from multiplying.",
      definition:
        "- **When to divide:** each term is about twice the last or more, or each term is a half or less of the last. Differences would only give you another fast-growing series.\n" +
        "- **Fixed multiplier:** next over this is the same every time (×3, ×3, ×3).\n" +
        "- **Changing multiplier:** the multipliers form their own small series: ×2, ×3, ×4, or the odd numbers ×3, ×5, ×7.\n" +
        "- **Falling series:** the same idea with division: ÷6, ÷5, ÷4.\n" +
        "- **Fast route:** after the multiplier, check the size of the options. A ×5 step from 72 must land near 360, which removes options in the 200s straight away.",
      formula: {
        label: "nth term with a fixed multiplier",
        latex: "t_{k+1} = r\\,t_k \\qquad t_n = a\\,r^{\\,n-1}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "the first term" },
          { symbol: "\\(r\\)", meaning: "the fixed multiplier" },
          { symbol: "\\(n\\)", meaning: "the place of the term" },
        ],
      },
      authoredExample: {
        prompt: "What comes next: 4, 4, 8, 24, 96, ?",
        steps: [
          "Divide each term by the one before: 1, 2, 3, 4.",
          "The multipliers rise by one, so the next is ×5.",
          "\\(96 \\times 5 = 480\\).",
        ],
        answer: "480",
      },
      selfCheckExample: {
        prompt: "What comes next: 2400, 480, 120, 40, ?",
        steps: [
          "The terms fall fast, so divide: \\(2400 \\div 480 = 5\\), \\(480 \\div 120 = 4\\), \\(120 \\div 40 = 3\\).",
          "The divisors fall by one, so the next is ÷2: \\(40 \\div 2 = 20\\).",
        ],
        answer: "20",
      },
      practiceSet: [
        { prompt: "What comes next: 7, 14, 28, 56, ?", answer: "112", method: "Each term is twice the one before." },
        { prompt: "What comes next: 1, 3, 15, 105, ?", answer: "945", method: "Multipliers 3, 5, 7, so the next is 9: \\(105 \\times 9 = 945\\)." },
        { prompt: "What is the 6th term of the series 2, 6, 18, ...?", answer: "486", method: "\\(2 \\times 3^5 = 2 \\times 243 = 486\\)." },
        { prompt: "What comes next: 729, 243, 81, 27, ?", answer: "9", method: "Each term is a third of the one before." },
      ],
      pyqExampleId: "c00c4511-c101-43c7-a94f-687be5b12286",
      traps: [
        {
          title: "Taking differences of a fast-growing series",
          body:
            "The gaps of 5, 15, 45, 135 are 10, 30, 90, which is just the same problem again. Dividing shows ×3 at once, and the next term is 405.",
        },
        {
          title: "Holding on to a rule that gives no option",
          body:
            "Some terms fit two rules: 2, 6, 30, 210 can be ×3, ×5, ×7 (next 1890) or a product of the primes (next 2310). If your answer is not among the options, try the other reading before you start again from scratch.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsemu-plus",
      name: "Multiply, then add or take away",
      intuition:
        "If the ratio is a little over 2 every time (13 to 27 to 55), the series is doubling and then adding a small number. Find the multiplier from the rough ratio, then the small number from what is left over.",
      definition:
        "- **Find a:** the whole number the ratio sits just above or below. From 40 to 121 is a little over 3, so a is 3.\n" +
        "- **Find b:** take a times the term away from the next term: \\(121 - 3 \\times 40 = 1\\).\n" +
        "- **Check on a second pair** before you trust it.\n" +
        "- **The added part can change:** +1, +2, +3 in turn, a cycle like +2, +3, +4, or a minus that grows (\\(-1, -2, -3\\)).\n" +
        "- **A quick test for ×2 + b:** the differences double. In 3, 7, 15, 31 the gaps are 4, 8, 16, so the rule is ×2 with something added.",
      formula: {
        label: "Multiply and add",
        latex: "t_{k+1} = a\\,t_k + b",
        symbols: [
          { symbol: "\\(a\\)", meaning: "the multiplier" },
          { symbol: "\\(b\\)", meaning: "the number added (negative if taken away)" },
        ],
      },
      authoredExample: {
        prompt: "What comes next: 4, 13, 40, 121, ?",
        steps: [
          "Ratios are a little over 3. Try ×3: \\(4 \\times 3 = 12\\), and 13 is 1 more.",
          "Check: \\(13 \\times 3 + 1 = 40\\) and \\(40 \\times 3 + 1 = 121\\). The rule is ×3 + 1.",
          "\\(121 \\times 3 + 1 = 364\\).",
        ],
        answer: "364",
      },
      selfCheckExample: {
        prompt: "What comes next: 5, 8, 14, 26, ?",
        steps: [
          "Ratios are a little under 2. Try ×2: \\(5 \\times 2 = 10\\), and 8 is 2 less.",
          "Check: \\(8 \\times 2 - 2 = 14\\), \\(14 \\times 2 - 2 = 26\\). Next: \\(26 \\times 2 - 2 = 50\\).",
        ],
        answer: "50",
      },
      practiceSet: [
        { prompt: "What comes next: 3, 7, 15, 31, ?", answer: "63", method: "Each term is twice the last plus 1." },
        { prompt: "What comes next: 2, 9, 30, 93, ?", answer: "282", method: "Each term is three times the last plus 3: \\(93 \\times 3 + 3 = 282\\)." },
        { prompt: "What comes next: 1, 3, 8, 19, ?", answer: "42", method: "Double and add 1, 2, 3, then 4: \\(19 \\times 2 + 4 = 42\\)." },
        { prompt: "Fill the gap: 6, 11, ?, 41, 81", answer: "21", method: "Each term is twice the last minus 1: \\(11 \\times 2 - 1 = 21\\), and \\(21 \\times 2 - 1 = 41\\)." },
      ],
      pyqExampleId: "d46e9038-cdd8-41fe-9e9d-98added79c2e",
      traps: [
        {
          title: "Trusting a rule found on one pair",
          body:
            "From 4 to 13, both ×3 + 1 and ×2 + 5 work. Only a second pair (13 to 40) tells them apart, so always test the rule twice.",
        },
        {
          title: "Reading the multiplier off a small first term",
          body:
            "From 2 to 9 looks like ×4.5, which no rule uses. Small starting numbers hide the multiplier; read it from a later pair, where 30 to 93 is clearly just over ×3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsemu-alternate",
      name: "Two rules that take turns",
      intuition:
        "When no single multiply-and-add rule fits every step, try two rules used one after the other, such as ×3 then +1. The odd steps follow one rule and the even steps the other.",
      definition:
        "- **Test the odd steps and the even steps apart:** the 1st, 3rd and 5th steps share one rule; the 2nd, 4th and 6th share the other.\n" +
        "- **Two rules of the same kind:** ×3 + 3 then ×4 + 3 is common, so try a change in the multiplier first.\n" +
        "- **Two series in alternate places:** if the terms rise and fall, places 1, 3, 5 may form one multiplying series and places 2, 4, 6 another.\n" +
        "- **Negative terms:** the same rules hold; just keep the minus sign on every term.",
      authoredExample: {
        prompt: "What comes next: 2, 6, 7, 21, 22, ?",
        steps: [
          "2 to 6 is ×3, 6 to 7 is +1, 7 to 21 is ×3, 21 to 22 is +1.",
          "The rules take turns, and the next step is ×3.",
          "\\(22 \\times 3 = 66\\).",
        ],
        answer: "66",
      },
      selfCheckExample: {
        prompt: "What comes next: 3, 7, 21, 25, 75, ?",
        steps: [
          "Steps: +4, ×3, +4, ×3.",
          "The next step is +4: \\(75 + 4 = 79\\).",
        ],
        answer: "79",
      },
      practiceSet: [
        { prompt: "What comes next: 1, 2, 6, 7, 21, ?", answer: "22", method: "Steps +1 and ×3 take turns; the next is +1." },
        { prompt: "Fill the gap: 5, 50, 10, 100, ?, 200", answer: "20", method: "Odd places 5, 10, 20 double; even places 50, 100, 200 double too." },
        { prompt: "What comes next: 4, 8, 6, 12, 10, ?", answer: "20", method: "Steps ×2 and \\(-2\\) take turns; the next is ×2." },
      ],
      pyqExampleId: "e2c82aed-d3e6-4bdd-924e-47b2494a905c",
      traps: [
        {
          title: "Forcing one rule onto every step",
          body:
            "If ×3 + 3 fits the first step and the third step but not the second, the second step has its own rule. Test the rule on every other step before you throw it away.",
        },
      ],
    },
  ],
};
