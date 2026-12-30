import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PL_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Substitution Method",
  title: "The Substitution Method, and Forming the Equations",
  oneLineDefinition:
    "Make one variable the subject of one equation and put that expression into the other equation, which leaves one equation in one variable; most word problems in the chapter are first a matter of writing those two equations correctly.",
  whyItMatters:
    "42 questions, twenty-five of them from the board papers. Word problems that come down to two linear equations (ages, digits, angles, notes, perimeters) were asked every year from 2023 to 2026, usually for 2 or 3 marks. The NCERT exercises drill the method itself, including pairs with no solution or infinitely many.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpl-substitution",
      name: "Solving by substitution",
      intuition:
        "Use one equation to say what y is in terms of x, and replace y by that in the other equation. Now there is only x to find.",
      definition:
        "- **Step 1:** from one equation, express one variable in terms of the other. Pick a variable whose coefficient is 1 if there is one.\n" +
        "- **Step 2:** substitute that expression into the **other** equation and solve for the remaining variable.\n" +
        "- **Step 3:** put this value back into the expression from Step 1 to get the second variable.\n" +
        "- **Check** both values in both original equations.\n" +
        "- If Step 2 gives a **true statement** such as \\(0 = 0\\), there are **infinitely many** solutions; a **false statement** such as \\(0 = 5\\) means **no** solution.",
      formula: {
        label: "The idea",
        latex: "y = f(x) \\text{ from one equation} \\;\\Rightarrow\\; \\text{put } y = f(x) \\text{ into the other}",
      },
      authoredExample: {
        prompt: "Solve by substitution: \\(3x + y = 11\\) and \\(x - 2y = -1\\).",
        steps: [
          "From the first, \\(y = 11 - 3x\\).",
          "Substitute in the second: \\(x - 2(11 - 3x) = -1\\), so \\(x - 22 + 6x = -1\\), giving \\(7x = 21\\) and \\(x = 3\\).",
          "Then \\(y = 11 - 9 = 2\\).",
          "Check: \\(9 + 2 = 11\\) and \\(3 - 4 = -1\\).",
        ],
        answer: "x = 3, y = 2",
      },
      selfCheckExample: {
        prompt: "Solve by substitution: \\(x + y = 10\\) and \\(x - y = 2\\).",
        steps: [
          "\\(x = 10 - y\\).",
          "\\(10 - y - y = 2\\), so \\(y = 4\\) and \\(x = 6\\).",
        ],
        answer: "x = 6, y = 4",
      },
      practiceSet: [
        { prompt: "Solve: \\(0.3x + 0.2y = 1.2\\) and \\(0.1x + 0.5y = 1.7\\).", answer: "x = 2, y = 3" },
        { prompt: "Solve: \\(\\dfrac{x}{2} + \\dfrac{y}{3} = 4\\) and \\(x - y = 3\\).", answer: "x = 6, y = 3" },
        { prompt: "Solve: \\(2x - y = 4\\) and \\(6x - 3y = 12\\).", answer: "Substituting gives 0 = 0: infinitely many solutions" },
        { prompt: "If \\(x = 2\\), \\(y = -1\\) is a solution of \\(3x + ay = 4\\), find \\(a\\).", answer: "6 − a = 4, so a = 2" },
      ],
      pyqExampleId: "fc96f7a3-33ae-426f-94fd-b4d270735a96",
      traps: [
        {
          title: "Substituting back into the same equation",
          body: "Putting y = 11 − 3x into 3x + y = 11 always gives 11 = 11 and proves nothing. Substitute into the other equation.",
        },
        {
          title: "0 = 0 or 0 = 5 treated as a mistake",
          body: "A true statement like 0 = 0 means infinitely many solutions; a false one means none. Two rails x + 2y − 4 = 0 and 2x + 4y − 12 = 0 give a false statement: they never cross.",
        },
        {
          title: "Comparing before finding each unknown",
          body: "When (1, 2) satisfies 2x − 3y + a = 0 and 2x + 3y − b = 0, find a = 4 and b = 8 first, then compare: b = 2a (board 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpl-form-equations",
      name: "Turning words into two equations",
      intuition:
        "Name the two unknowns first. Each sentence that gives a number is one equation; two such sentences make the pair.",
      definition:
        "- Start with **'Let ... be x and ... be y'**, with units.\n" +
        "- **Two-digit number** with tens digit \\(y\\) and units digit \\(x\\): the number is \\(10y + x\\); reversed, it is \\(10x + y\\).\n" +
        "- **Ages:** '\\(n\\) years ago' subtracts \\(n\\) from **both** ages; '\\(n\\) years hence' adds \\(n\\) to both.\n" +
        "- **Fraction** \\(\\dfrac{x}{y}\\): change numerator or denominator as told, then cross-multiply.\n" +
        "- **Angles:** supplementary \\(x + y = 180°\\); the two acute angles of a right triangle \\(x + y = 90°\\).\n" +
        "- **Notes and coins:** one equation counts the notes, the other counts the money.\n" +
        "- After solving, **check against the story**: digits are whole numbers 0 to 9, ages and counts are positive.",
      formula: {
        label: "Two-digit number",
        latex: "\\text{number} = 10 \\times \\text{tens digit} + \\text{units digit}",
      },
      authoredExample: {
        prompt: "The sum of the digits of a two-digit number is 9. Reversing the digits gives a number 27 more than the original. Find the number.",
        steps: [
          "Let the units digit be \\(x\\) and the tens digit \\(y\\). The number is \\(10y + x\\).",
          "\\(x + y = 9\\).",
          "\\((10x + y) - (10y + x) = 27\\), so \\(9x - 9y = 27\\), that is \\(x - y = 3\\).",
          "Adding: \\(2x = 12\\), \\(x = 6\\), \\(y = 3\\). The number is 36; reversed, 63 = 36 + 27.",
        ],
        answer: "36",
      },
      selfCheckExample: {
        prompt: "Two complementary angles differ by \\(20°\\). Find them.",
        steps: [
          "\\(x + y = 90\\) and \\(x - y = 20\\).",
          "\\(2x = 110\\), so \\(x = 55°\\) and \\(y = 35°\\).",
        ],
        answer: "55° and 35°",
      },
      practiceSet: [
        { prompt: "A rectangle's perimeter is 50 cm and its length is 7 cm more than its breadth. Find its sides.", answer: "16 cm and 9 cm" },
        { prompt: "₹700 is made up of 30 notes of ₹10 and ₹50. How many of each?", answer: "20 notes of ₹10, 10 notes of ₹50" },
        { prompt: "A father and son's ages add to 50. Five years ago the father was 7 times as old as the son. Find their ages.", answer: "Father 40, son 10" },
        { prompt: "A fraction becomes \\(\\dfrac{1}{2}\\) when 1 is added to the numerator, and \\(\\dfrac{1}{3}\\) when 1 is subtracted from the denominator. Find it.", answer: "1/4" },
      ],
      pyqExampleId: "1f92a8eb-e51b-4efa-8791-d2308dea1dbf",
      traps: [
        {
          title: "Writing the number as the sum of its digits",
          body: "The number with tens digit y and units digit x is 10y + x, not x + y. The digit questions turn on this (board 2023 and 2024).",
        },
        {
          title: "Changing only one person's age",
          body: "'Three years ago' takes 3 years off both ages: x − 3 = 3(y − 3), not x − 3 = 3y (board 2024).",
        },
        {
          title: "Answering x instead of the question",
          body: "If x is the units digit, the answer is the number 10y + x, not x. Read the last line of the question before writing the answer.",
        },
      ],
    },
  ],
};
