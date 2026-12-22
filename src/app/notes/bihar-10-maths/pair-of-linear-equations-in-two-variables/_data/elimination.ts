import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PL_ELIMINATION_NOTE: SubtopicNote = {
  subtopicName: "Elimination Method",
  title: "The Elimination Method, and Writing the Pair from Words",
  oneLineDefinition:
    "Scale the two equations until one unknown carries the same number in each, then add or subtract them to wipe that unknown out.",
  whyItMatters:
    "4 questions. In 2024 Bihar set an MCQ asking which pair of values solves two equations, and a written answer that only asks you to write the two equations of a digit problem. In 2026 it set a written answer and an MCQ, both on two numbers whose sum and difference are given.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpl-elim-steps",
      name: "Removing one variable by adding or subtracting",
      intuition:
        "If one equation has \\(+12y\\) and the other \\(-12y\\), adding them wipes out \\(y\\). Elimination is the art of arranging that, by multiplying each equation by a suitable number first.",
      definition:
        "- **Step 1.** Pick the unknown to remove. Multiply each equation by a number that makes its coefficients match (the signs may differ).\n" +
        "- **Step 2.** Add the equations if the signs are opposite; subtract them if the signs are the same.\n" +
        "- **Step 3.** Solve the one-variable equation that is left.\n" +
        "- **Step 4.** Put that value into either original equation to get the other variable, then check in both.\n" +
        "- In an MCQ that lists pairs of values, putting each option into **both** equations is often quicker than solving.",
      formula: {
        label: "Match, then add or subtract",
        latex: "(a_1x + b_1y = c_1) \\times m \\ \\pm\\ (a_2x + b_2y = c_2) \\times n",
      },
      authoredExample: {
        prompt: "Solve by elimination: \\(3x + 4y = 18\\) and \\(2x - 3y = -5\\).",
        steps: [
          "Multiply the first by 3 and the second by 4: \\(9x + 12y = 54\\) and \\(8x - 12y = -20\\).",
          "Add them: \\(17x = 34\\), so \\(x = 2\\).",
          "From the first equation: \\(6 + 4y = 18\\), so \\(y = 3\\).",
          "Check: \\(2(2) - 3(3) = -5\\).",
        ],
        answer: "\\(x = 2\\), \\(y = 3\\)",
      },
      selfCheckExample: {
        prompt: "Solve by elimination: \\(5x + 2y = 22\\) and \\(3x - 2y = 10\\).",
        steps: [
          "The \\(y\\) terms are already opposite. Add: \\(8x = 32\\), so \\(x = 4\\).",
          "\\(20 + 2y = 22\\), so \\(y = 1\\).",
        ],
        answer: "\\(x = 4\\), \\(y = 1\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(4x + 3y = 11\\) and \\(4x - y = 7\\) by subtracting.", answer: "\\(4y = 4\\), so \\(y = 1\\) and \\(x = 2\\)" },
        { prompt: "Do \\(a = 3\\), \\(b = -1\\) satisfy both \\(2a + 5b = 1\\) and \\(a - 4b = 7\\)?", answer: "Yes: \\(6 - 5 = 1\\) and \\(3 + 4 = 7\\)" },
        { prompt: "Solve \\(2x + 3y = 12\\) and \\(3x + 2y = 13\\).", answer: "Adding gives \\(x + y = 5\\), subtracting gives \\(x - y = 1\\), so \\(x = 3\\), \\(y = 2\\)" },
      ],
      pyqExampleId: "53dbd9c5-7ed9-4905-8fea-f1849b75aa8a",
      traps: [
        {
          title: "Multiplying only the left side",
          body: "When you multiply \\(3x + 4y = 18\\) by 3, the 18 becomes 54 as well. Every term of the equation is multiplied.",
        },
        {
          title: "Signs when subtracting",
          body: "Subtracting \\(4x - y = 7\\) from \\(4x + 3y = 11\\) gives \\(3y - (-y) = 4y\\). Subtracting a negative term adds it.",
        },
        {
          title: "An option that fits one equation only",
          body: "In an MCQ, a wrong option is often built to satisfy one of the two equations. Test each option in both before you choose it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpl-words-to-pair",
      name: "Writing the pair of equations from a word problem",
      intuition:
        "A word problem with two unknowns gives two facts. Each fact becomes one equation, and together they make the pair you then solve.",
      definition:
        "- Name the two unknowns and say what each stands for, with its unit: \"Let the cost of one pen be ₹ \\(x\\)\".\n" +
        "- Turn the first fact into the first equation and the second fact into the second.\n" +
        "- Ages: \"\\(n\\) years ago\" subtracts \\(n\\) from **both** ages; \"after \\(n\\) years\" adds \\(n\\) to both.\n" +
        "- Fractions: let the fraction be \\(\\dfrac{x}{y}\\) and cross-multiply each condition.\n" +
        "- Simplify each equation to the form \\(ax + by = c\\). If the question says \"write the equations\", the pair is the answer.",
      formula: {
        label: "Two facts, two equations",
        latex: "a_1x + b_1y = c_1, \\quad a_2x + b_2y = c_2",
      },
      authoredExample: {
        prompt: "5 pens and 3 notebooks cost ₹ 110, while 2 pens and 1 notebook cost ₹ 40. Write the pair of equations and find the cost of each.",
        steps: [
          "Let one pen cost ₹ \\(x\\) and one notebook ₹ \\(y\\).",
          "\\(5x + 3y = 110\\) and \\(2x + y = 40\\).",
          "From the second, \\(y = 40 - 2x\\). Then \\(5x + 120 - 6x = 110\\), so \\(x = 10\\).",
          "\\(y = 40 - 20 = 20\\).",
        ],
        answer: "A pen costs ₹ 10 and a notebook ₹ 20",
      },
      selfCheckExample: {
        prompt: "Ten years ago a father was 4 times as old as his son. Ten years from now he will be twice as old as his son. Write the pair of equations and find their ages.",
        steps: [
          "Let the father be \\(x\\) years and the son \\(y\\) years old now.",
          "\\(x - 10 = 4(y - 10)\\) gives \\(x - 4y = -30\\).",
          "\\(x + 10 = 2(y + 10)\\) gives \\(x - 2y = 10\\).",
          "Subtract: \\(2y = 40\\), so \\(y = 20\\) and \\(x = 50\\).",
        ],
        answer: "Father 50 years, son 20 years",
      },
      practiceSet: [
        { prompt: "Half the perimeter of a rectangle is 36 m and its length is twice its breadth. Write the pair of equations and find the sides.", answer: "\\(l + b = 36\\), \\(l = 2b\\): breadth 12 m, length 24 m" },
        { prompt: "Raise the top of a fraction by 1 and it equals \\(\\dfrac{1}{2}\\); lower its bottom by 1 instead and it equals \\(\\dfrac{1}{3}\\). Find the fraction \\(\\dfrac{x}{y}\\).", answer: "\\(2x + 2 = y\\) and \\(3x = y - 1\\) give \\(\\dfrac{1}{4}\\)" },
      ],
      pyqExampleId: "fd50d25b-8e55-4d3c-b601-74636d65509c",
      traps: [
        {
          title: "Ago on one age only",
          body: "Ten years ago, the father AND the son were both 10 years younger. Write \\(x - 10\\) and \\(y - 10\\), never \\(x - 10\\) with \\(y\\).",
        },
        {
          title: "Solving when only the equations are asked",
          body: "If the question says only \"write the equations\", the marks are for a correct pair in simplest form. Solving it earns nothing more, so spend the time checking that each equation says what its sentence says.",
        },
      ],
    },
  ],
};
