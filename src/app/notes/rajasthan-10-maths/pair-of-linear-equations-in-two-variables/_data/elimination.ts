import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_PL_ELIMINATION_NOTE: SubtopicNote = {
  subtopicName: "Elimination Method",
  title: "Elimination, and Turning Words Into Equations",
  oneLineDefinition:
    "Make the coefficients of one variable equal in both equations, then add or subtract the equations so that variable disappears.",
  whyItMatters:
    "7 questions, the busiest page of the chapter. Three give a pair to solve: one-mark items in 2024 and 2026 (a sum and a difference) and a 2-mark question in 2025 that names the elimination method. The other four turn words into equations: a 2024 MCQ on a sentence about two numbers, a 2024 two-number problem, a 2025 MCQ on how a two-digit number is written, and a 2026 question on a number and its reverse.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmpl-elim-steps",
      name: "The elimination steps",
      intuition:
        "If two equations are both true, so are their sum and their difference. Once the x terms (or the y terms) are made to match, adding or subtracting wipes that variable out and leaves one equation in one unknown.",
      definition:
        "- Write both equations as \\(ax + by = c\\), with the x terms, the y terms and the numbers lined up.\n" +
        "- Multiply one or both equations so that one variable has the **same coefficient** in both.\n" +
        "- **Same signs: subtract. Opposite signs: add.**\n" +
        "- Solve for the variable left, then put it into either equation to get the other.\n" +
        "- Check in **both** equations.\n" +
        "- \"Find all possible solutions\": if both variables vanish and you get a true statement such as \\(0 = 0\\), there are infinitely many solutions; a false one such as \\(0 = 4\\) means no solution.",
      formula: {
        label: "Opposite signs on y: add the equations",
        latex: "\\begin{aligned} 2x + 3y &= 8 \\\\ 4x - 3y &= 4 \\end{aligned} \\;\\Rightarrow\\; 6x = 12",
      },
      authoredExample: {
        prompt: "Solve by elimination: \\(4x + 3y = 18\\) and \\(2x - 5y = -4\\).",
        steps: [
          "Multiply the second equation by 2: \\(4x - 10y = -8\\).",
          "The x terms match with the same sign, so subtract: \\((4x + 3y) - (4x - 10y) = 18 - (-8)\\), that is \\(13y = 26\\), so \\(y = 2\\).",
          "From the first: \\(4x + 6 = 18\\), so \\(x = 3\\).",
          "Check in the second: \\(6 - 10 = -4\\).",
        ],
        answer: "\\(x = 3, y = 2\\)",
      },
      selfCheckExample: {
        prompt: "Solve by elimination: \\(5x + 2y = 1\\) and \\(3x + 4y = -5\\).",
        steps: [
          "Multiply the first by 2: \\(10x + 4y = 2\\).",
          "Subtract the second: \\(7x = 7\\), so \\(x = 1\\).",
          "\\(5 + 2y = 1\\), so \\(y = -2\\). Check: \\(3 - 8 = -5\\).",
        ],
        answer: "\\(x = 1, y = -2\\)",
      },
      practiceSet: [
        { prompt: "Solve: \\(2x + y = 11\\) and \\(x - y = 1\\).", answer: "Add: \\(3x = 12\\), so \\(x = 4\\) and \\(y = 3\\)" },
        { prompt: "Solve by elimination: \\(3x + 2y = 12\\) and \\(5x - 3y = 1\\).", answer: "Multiply by 3 and by 2, then add: \\(19x = 38\\), so \\(x = 2\\) and \\(y = 3\\)" },
        { prompt: "Find all possible solutions of \\(2x + 3y = 5\\) and \\(4x + 6y = 10\\).", answer: "Doubling the first gives the second, so subtracting leaves \\(0 = 0\\): infinitely many solutions" },
      ],
      pyqExampleId: "d3e6b9c5-6276-4730-a20c-4f1875242437",
      traps: [
        {
          title: "Adding when the signs are the same",
          body: "\\(4x + 3y\\) and \\(4x - 10y\\) both have \\(+4x\\), so subtract to remove x. Adding gives \\(8x\\) and nothing cancels.",
        },
        {
          title: "A negative number subtracted carelessly",
          body: "\\(18 - (-8) = 26\\), not 10. Put the subtracted equation in brackets and change every sign inside.",
        },
        {
          title: "Only the left side multiplied",
          body: "Multiplying \\(2x - 5y = -4\\) by 2 gives \\(4x - 10y = -8\\). Leaving the right side as \\(-4\\) makes a new, wrong equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpl-elim-words",
      name: "Turning a sentence about two numbers into equations",
      intuition:
        "Every phrase in a word problem has a maths meaning: \"sum\" is plus, \"difference\" is minus, \"times\" is multiply, \"more than\" adds and \"less than\" takes away. Translate one phrase at a time and the equations write themselves.",
      definition:
        "- **Let** the numbers be \\(x\\) and \\(y\\). For a difference, say which is larger, for example \\(x > y\\).\n" +
        "- \"Twice \\(x\\)\" is \\(2x\\); \"three times \\(y\\)\" is \\(3y\\).\n" +
        "- \"\\(p\\) **more than** \\(A\\)\" is \\(A + p\\). \"\\(p\\) **less than** \\(A\\)\" is \\(A - p\\): the number taken away comes second.\n" +
        "- \"\\(A\\) is\" becomes \"\\(A =\\)\". Write one equation for each fact.\n" +
        "- Solve the pair by elimination (or substitution) and answer in words: \"the numbers are ... and ...\".",
      formula: {
        label: "Less than: the amount taken away comes second",
        latex: "p \\text{ less than } A = A - p",
      },
      authoredExample: {
        prompt: "The sum of two numbers is 50 and their difference is 14. Find the numbers.",
        steps: [
          "Let the numbers be \\(x\\) and \\(y\\) with \\(x > y\\): \\(x + y = 50\\) and \\(x - y = 14\\).",
          "Add: \\(2x = 64\\), so \\(x = 32\\).",
          "Then \\(y = 50 - 32 = 18\\). Check: \\(32 - 18 = 14\\).",
        ],
        answer: "The numbers are 32 and 18",
      },
      selfCheckExample: {
        prompt: "Three times one number is 5 more than twice another, and the two numbers add up to 15. Find them.",
        steps: [
          "Let the numbers be \\(x\\) and \\(y\\): \\(3x = 2y + 5\\), that is \\(3x - 2y = 5\\), and \\(x + y = 15\\).",
          "Multiply the second by 2: \\(2x + 2y = 30\\). Add it to the first: \\(5x = 35\\), so \\(x = 7\\).",
          "Then \\(y = 8\\). Check: \\(21 = 16 + 5\\).",
        ],
        answer: "The numbers are 7 and 8",
      },
      practiceSet: [
        { prompt: "Write as an equation: three times \\(x\\) is 4 less than half of \\(y\\).", answer: "\\(3x = \\dfrac{y}{2} - 4\\)" },
        { prompt: "Two angles add up to 180° and one is 40° more than the other. Find them.", answer: "\\(x + y = 180\\), \\(x - y = 40\\): the angles are 110° and 70°" },
      ],
      pyqExampleId: "ee4c407c-f0c7-40cc-9985-c031cd712ec5",
      traps: [
        {
          title: "\"Less than\" written the wrong way round",
          body: "\"4 less than \\(3y\\)\" is \\(3y - 4\\). Writing \\(4 - 3y\\) takes the wrong thing away, and an MCQ always offers that wrong order.",
        },
        {
          title: "\"Times\" put on the wrong number",
          body: "\"\\(a\\) is twice \\(b\\)\" is \\(a = 2b\\), not \\(2a = b\\). Ask which one is the bigger: the twice goes on the smaller.",
        },
        {
          title: "The answer left as x and y",
          body: "End with the numbers in words, such as \"the numbers are 32 and 18\". A bare \\(x = 32, y = 18\\) does not answer the question asked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpl-elim-digits",
      name: "Two-digit numbers and their reverses",
      intuition:
        "In 47 the 4 is worth forty, not four. So a two-digit number is ten times its tens digit plus its units digit. Reversing the digits swaps which digit gets the ten.",
      definition:
        "- Let the **tens digit** be \\(x\\) and the **units digit** \\(y\\). The number is \\(10x + y\\).\n" +
        "- The number with the digits **reversed** is \\(10y + x\\).\n" +
        "- Number plus reverse: \\(11x + 11y\\), so divide by 11 to get \\(x + y\\).\n" +
        "- Number minus reverse: \\(9x - 9y\\), so divide by 9 to get \\(x - y\\).\n" +
        "- Solve for the digits, then write the **number**, not the digits. Each digit is a whole number from 0 to 9.",
      formula: {
        label: "The number and its reverse",
        latex: "\\text{number} = 10x + y, \\quad \\text{reverse} = 10y + x",
      },
      authoredExample: {
        prompt: "The digits of a two-digit number add up to 9. When the digits are reversed, the number increases by 27. Find the number.",
        steps: [
          "Let the tens digit be \\(x\\) and the units digit \\(y\\): \\(x + y = 9\\).",
          "\\((10y + x) - (10x + y) = 27\\), so \\(9y - 9x = 27\\), that is \\(y - x = 3\\).",
          "Add the two equations: \\(2y = 12\\), so \\(y = 6\\) and \\(x = 3\\).",
          "The number is 36. Check: \\(63 - 36 = 27\\).",
        ],
        answer: "36",
      },
      selfCheckExample: {
        prompt: "A two-digit number is 7 times the sum of its digits, and its units digit is 3 less than its tens digit. Find the number.",
        steps: [
          "Let the tens digit be \\(x\\) and the units digit \\(y\\): \\(10x + y = 7(x + y)\\), so \\(3x = 6y\\), that is \\(x = 2y\\).",
          "Also \\(x - y = 3\\). Then \\(2y - y = 3\\), so \\(y = 3\\) and \\(x = 6\\).",
          "The number is 63. Check: \\(7 \\times 9 = 63\\).",
        ],
        answer: "63",
      },
      practiceSet: [
        { prompt: "A two-digit number has tens digit \\(a\\) and units digit \\(b\\). Write the number with its digits reversed.", answer: "\\(10b + a\\)" },
        { prompt: "A two-digit number minus the number with its digits reversed is 45. What is the difference of its digits?", answer: "\\(9(x - y) = 45\\), so \\(x - y = 5\\)" },
      ],
      pyqExampleId: "b4e00198-095a-4416-8c35-012a425c8783",
      traps: [
        {
          title: "The ten on the wrong digit",
          body: "With tens digit \\(x\\) and units digit \\(y\\), the number is \\(10x + y\\). The option \\(10y + x\\) is the reverse, and \\(x + y\\) is only the sum of the digits.",
        },
        {
          title: "Not dividing out the common factor",
          body: "\\(11x + 11y = 88\\) simplifies to \\(x + y = 8\\). Leaving it undivided is correct but makes the next step harder and invites slips.",
        },
        {
          title: "The digits given instead of the number",
          body: "Finding \\(x = 3\\) and \\(y = 6\\) is not the end. The question asks for the number, 36.",
        },
      ],
    },
  ],
};
