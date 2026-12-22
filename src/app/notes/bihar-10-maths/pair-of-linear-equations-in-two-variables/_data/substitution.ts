import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PL_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Substitution Method",
  title: "The Substitution Method, and Digit Problems",
  oneLineDefinition:
    "Use one equation to say what y (or x) equals, swap that into the second equation, solve for the single unknown left, then go back for the other.",
  whyItMatters:
    "3 questions, all written. In 2024 Bihar asked a pair with surd coefficients and zero constants; in 2025 a word problem on two numbers, one a fraction of the other, and a hard two-digit number problem using both the sum and the product of the digits.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpl-sub-steps",
      name: "Solving a pair by substitution",
      intuition:
        "If one equation tells you what \\(y\\) equals in terms of \\(x\\), you can swap that into the other equation. Then only \\(x\\) is left, and a one-variable equation is easy to solve.",
      definition:
        "- **Step 1.** Choose the equation where a letter stands alone or nearly so, and rewrite it, such as \\(y = 11 - 2x\\).\n" +
        "- **Step 2.** Put this into the **other** equation, in brackets. Solve for the one variable left.\n" +
        "- **Step 3.** Put that value back into the Step 1 expression to get the second variable.\n" +
        "- **Step 4.** Check both values in both equations.\n" +
        "- If both constants are 0 and the ratios \\(\\dfrac{a_1}{a_2}\\), \\(\\dfrac{b_1}{b_2}\\) differ, the only solution is \\(x = 0\\), \\(y = 0\\).\n" +
        "- In a word problem where one number is a fraction of the other, let the numbers be \\(x\\) and \\(\\dfrac{p}{q}x\\). That is substitution done in one line.",
      formula: {
        label: "The swap",
        latex: "y = f(x) \\text{ from one equation, put into the other}",
      },
      authoredExample: {
        prompt: "Solve by substitution: \\(2x + y = 11\\) and \\(3x - 2y = 6\\).",
        steps: [
          "From the first equation, \\(y = 11 - 2x\\).",
          "Put it into the second: \\(3x - 2(11 - 2x) = 6\\).",
          "\\(3x - 22 + 4x = 6\\), so \\(7x = 28\\) and \\(x = 4\\).",
          "\\(y = 11 - 8 = 3\\). Check: \\(8 + 3 = 11\\) and \\(12 - 6 = 6\\).",
        ],
        answer: "\\(x = 4\\), \\(y = 3\\)",
      },
      selfCheckExample: {
        prompt: "Solve by substitution: \\(x - 4y = 1\\) and \\(2x + 3y = 13\\).",
        steps: [
          "From the first, \\(x = 1 + 4y\\).",
          "\\(2(1 + 4y) + 3y = 13\\), so \\(11y = 11\\) and \\(y = 1\\).",
          "\\(x = 1 + 4 = 5\\).",
        ],
        answer: "\\(x = 5\\), \\(y = 1\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(y = 2x - 1\\) and \\(3x + 2y = 12\\).", answer: "\\(3x + 4x - 2 = 12\\), so \\(x = 2\\), \\(y = 3\\)" },
        { prompt: "Solve \\(\\sqrt{3}x - y = 0\\) and \\(x + y = 1 + \\sqrt{3}\\).", answer: "\\(y = \\sqrt{3}x\\) gives \\(x(1 + \\sqrt{3}) = 1 + \\sqrt{3}\\), so \\(x = 1\\), \\(y = \\sqrt{3}\\)" },
        { prompt: "Solve \\(3x + 4y = 0\\) and \\(5x - 2y = 0\\).", answer: "\\(x = 0\\), \\(y = 0\\)" },
      ],
      pyqExampleId: "6b895c6d-aa03-4fee-a5ad-57ed6d323e8c",
      traps: [
        {
          title: "No brackets when substituting",
          body: "\\(3x - 2(11 - 2x)\\) is \\(3x - 22 + 4x\\). Without the bracket you get \\(3x - 22 - 2x\\), and every later line is wrong.",
        },
        {
          title: "Putting back into the same equation",
          body: "The expression for \\(y\\) came from the first equation, so it must go into the second. Putting it back into the first gives \\(0 = 0\\) and no answer.",
        },
        {
          title: "Surds left untidy",
          body: "With surd coefficients, write \\(\\sqrt{8}\\) as \\(2\\sqrt{2}\\) and collect like surds before you divide. It keeps the working short and the signs clear.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpl-digit-number",
      name: "Two-digit number problems",
      intuition:
        "A two-digit number is not its digits added. The tens digit counts ten times over, so the number with tens digit \\(x\\) and units digit \\(y\\) is \\(10x + y\\). Every digit problem rests on that one line.",
      definition:
        "- Let the tens digit be \\(x\\) and the units digit be \\(y\\).\n" +
        "- The number is \\(10x + y\\). With the digits reversed it is \\(10y + x\\).\n" +
        "- The sum of the digits is \\(x + y\\); their product is \\(xy\\).\n" +
        "- Turn each sentence into an equation, then solve by substitution.\n" +
        "- If a condition uses the **product** of the digits, the equation becomes quadratic. Solve it, and reject \\(x = 0\\), because a two-digit number cannot start with 0.\n" +
        "- Check the number against every sentence of the question.",
      formula: {
        label: "The number and its reverse",
        latex: "N = 10x + y, \\qquad N_{\\text{reversed}} = 10y + x",
      },
      authoredExample: {
        prompt: "Eight times the sum of the digits of a two-digit number equals the number, and its tens digit exceeds its units digit by 5. Find the number.",
        steps: [
          "Let the tens digit be \\(x\\) and the units digit \\(y\\).",
          "\\(10x + y = 8(x + y)\\) gives \\(2x = 7y\\).",
          "\\(x = y + 5\\). Substitute: \\(2(y + 5) = 7y\\), so \\(5y = 10\\), \\(y = 2\\) and \\(x = 7\\).",
          "Check: \\(8 \\times (7 + 2) = 72\\).",
        ],
        answer: "The number is 72",
      },
      selfCheckExample: {
        prompt: "In a two-digit number the tens and units digits total 11, and the units digit is 5 more than the tens digit. Find the number.",
        steps: [
          "\\(x + y = 11\\) and \\(y = x + 5\\).",
          "\\(x + x + 5 = 11\\), so \\(x = 3\\) and \\(y = 8\\).",
        ],
        answer: "38",
      },
      practiceSet: [
        { prompt: "Write the number whose tens digit is \\(a\\) and units digit is \\(b\\), and the number with the digits reversed.", answer: "\\(10a + b\\) and \\(10b + a\\)" },
        { prompt: "A two-digit number is 6 times the sum of its digits, and its tens digit is one more than its units digit. Find it.", answer: "\\(4x = 5y\\) and \\(x = y + 1\\) give 54" },
        { prompt: "The units digit of a two-digit number is 3 more than the tens digit, and the product of the digits is 28. Find the number.", answer: "\\(x(x + 3) = 28\\) gives \\(x = 4\\), so the number is 47" },
      ],
      pyqExampleId: "b18ac0cd-ea7d-4cdb-aee4-ffdaa9a4cf58",
      traps: [
        {
          title: "The number written as x + y",
          body: "\\(x + y\\) is the sum of the digits. The number itself is \\(10x + y\\). Mixing the two is the most common slip in these problems.",
        },
        {
          title: "Dividing by x without a reason",
          body: "From \\(4x^2 = 16x\\) you may divide by \\(x\\) only after saying \\(x \\neq 0\\) (a tens digit cannot be 0). Better still, factorise: \\(4x(x - 4) = 0\\).",
        },
      ],
    },
  ],
};
