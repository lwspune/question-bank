import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RMO_HIDDEN_NOTE: SubtopicNote = {
  subtopicName: "Hidden Operation Rules",
  title: "Hidden Operation Rules",
  oneLineDefinition:
    "Two worked examples hide a rule behind a mark such as ! or #. Find a rule that fits every example, then apply it to the new numbers.",
  whyItMatters:
    "Seven questions in the bank, all from the 2025 shifts, 5 EASY and 2 MODERATE. Three hide ordinary signs behind marks, and four hide a rule on two numbers; three of those four are a product times a fixed number, so that is the first rule to test.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrmohi-signs",
      name: "Marks that hide ordinary signs",
      intuition:
        "With three numbers and two marks in each example, each mark is usually one of the four signs. Guess the signs that make the first example work, then test the same signs on the second.",
      definition:
        "- **First**, compare the result with the first number. Far smaller suggests − or ÷; a little bigger suggests + with a small ÷ or × block after it.\n" +
        "- **Then** guess the two signs and work the first example in BODMAS order.\n" +
        "- **Test** the same signs on the second example. A guess that fits only one example is wrong, so guess again.\n" +
        "- **Apply** the signs to the new row, still in BODMAS order.\n" +
        "- Fast route: when the second number divides exactly by the third in every example, try ÷ between them first. It is a first guess only; the examples must confirm it.",
      authoredExample: {
        prompt: "If 15 @ 4 & 6 = 66 and 9 @ 7 & 3 = 66, find the value of 12 @ 5 & 8.",
        steps: [
          "Try @ as ×: \\(15 \\times 4 = 60\\), and \\(66 - 60 = 6\\), so & looks like +.",
          "Test on the second example: \\(9 \\times 7 + 3 = 63 + 3 = 66\\). It fits.",
          "Apply: \\(12 \\times 5 + 8 = 60 + 8 = 68\\).",
        ],
        answer: "68",
      },
      selfCheckExample: {
        prompt: "If 96 # 8 ^ 5 = 7 and 70 # 10 ^ 2 = 5, find the value of 54 # 6 ^ 3.",
        steps: [
          "The results are far smaller, so try # as ÷ and ^ as −: \\(96 \\div 8 - 5 = 12 - 5 = 7\\).",
          "Test: \\(70 \\div 10 - 2 = 7 - 2 = 5\\). It fits.",
          "Apply: \\(54 \\div 6 - 3 = 9 - 3 = 6\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "If 6 ! 7 = 42 and 5 ! 9 = 45, which sign does ! stand for?", answer: "×", method: "\\(6 \\times 7 = 42\\) and \\(5 \\times 9 = 45\\)." },
        { prompt: "If 30 ~ 6 = 5 and 44 ~ 4 = 11, find the value of 63 ~ 7.", answer: "9", method: "~ is ÷: \\(63 \\div 7\\)." },
        { prompt: "If 8 @ 3 ^ 2 = 14 and 5 @ 4 ^ 4 = 21, find the value of 6 @ 2 ^ 7.", answer: "20", method: "@ is + and ^ is ×: \\(6 + 2 \\times 7 = 6 + 14\\)." },
      ],
      pyqExampleId: "afa69e89-1532-45c4-8559-0d83c3626bac",
      traps: [
        {
          title: "Fitting only the first example",
          body:
            "Several sign choices can fit one example. The right choice fits every example given, so always test your guess on the second one.",
        },
        {
          title: "Forgetting BODMAS once the signs are found",
          body:
            "If the marks turn out to be + and ÷, the division still goes first: \\(50 + 20 \\div 5\\) is 54, not 14.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmohi-rule",
      name: "A rule on two numbers",
      intuition:
        "Here a mark joins two numbers and gives one result, made by a hidden rule. In this bank the rule is simple: multiply the two and scale, or subtract and divide.",
      definition:
        "- For the first example, work out \\(a \\times b\\), \\(a + b\\) and \\(a - b\\), and compare each with the result.\n" +
        "- If the result is a whole multiple of \\(a \\times b\\), the rule is probably \\(a \\times b \\times k\\). Find \\(k\\) by dividing the result by \\(a \\times b\\).\n" +
        "- If the result is smaller than both numbers, try \\(a - b\\) or \\(a + b\\) divided by a small number.\n" +
        "- Test the rule on the second example, then apply it to the new pair.\n" +
        "- Fast route: under a rule \\(a \\times b \\times k\\), every answer is a multiple of \\(k\\). With \\(k = 5\\) the answer ends in 0 or 5, which often removes options before you multiply. This is safe only after the rule has fitted every example.",
      formula: {
        label: "Product rule and its factor",
        latex: "a \\ast b = k \\times a \\times b, \\qquad k = \\frac{\\text{result}}{a \\times b}",
      },
      authoredExample: {
        prompt: "If 6 % 5 = 120 and 7 % 3 = 84, find the value of 9 % 4.",
        steps: [
          "\\(6 \\times 5 = 30\\) and \\(120 \\div 30 = 4\\), so try \\(a \\times b \\times 4\\).",
          "Test: \\(7 \\times 3 \\times 4 = 21 \\times 4 = 84\\). It fits.",
          "Apply: \\(9 \\times 4 \\times 4 = 36 \\times 4 = 144\\).",
        ],
        answer: "144",
      },
      selfCheckExample: {
        prompt: "If 50 & 14 = 9 and 33 & 9 = 6, find the value of 61 & 21.",
        steps: [
          "The results are small. Try the difference: \\(50 - 14 = 36\\) and \\(36 \\div 4 = 9\\).",
          "Test: \\(33 - 9 = 24\\) and \\(24 \\div 4 = 6\\). It fits.",
          "Apply: \\(61 - 21 = 40\\) and \\(40 \\div 4 = 10\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "If a ^ b means a × b × 2, find the value of 13 ^ 4.", answer: "104", method: "\\(13 \\times 4 \\times 2 = 52 \\times 2\\)." },
        { prompt: "If 3 # 4 = 36 and 5 # 2 = 30, find the value of 6 # 7.", answer: "126", method: "The rule is \\(a \\times b \\times 3\\): \\(42 \\times 3\\)." },
        { prompt: "If 20 ~ 8 = 4 and 35 ~ 11 = 8, find the value of 47 ~ 17.", answer: "10", method: "The rule is \\((a - b) \\div 3\\): \\(30 \\div 3\\)." },
        { prompt: "If a @ b means a × b × 7, which of 150, 161 and 170 could be a value of a @ b for whole numbers a and b?", answer: "161", method: "Only 161 is a multiple of 7: \\(161 = 7 \\times 23\\)." },
      ],
      pyqExampleId: "4aa447cf-aec0-4329-b9bf-c44d7f5ad875",
      traps: [
        {
          title: "Taking a rule that fits one example",
          body:
            "If 4 % 5 = 60 and 2 % 9 = 54, then \\(a \\times b + 40\\) fits the first (20 + 40 = 60) but not the second (18 + 40 = 58). The rule \\(a \\times b \\times 3\\) fits both, so it is the rule.",
        },
        {
          title: "Reading meaning into the mark",
          body:
            "A mark such as ! or : has no meaning of its own in these questions. Here ! is not a factorial and : is not a ratio; only the examples tell you the rule.",
        },
      ],
    },
  ],
};
