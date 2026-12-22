import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PL_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Substitution Method",
  title: "Substitution: Solving a Pair and Setting Up Word Problems",
  oneLineDefinition:
    "Write one variable in terms of the other from one equation, put it into the second equation, and solve the single equation that is left.",
  whyItMatters:
    "6 questions. Three give a pair of equations to solve (2024 twice, 2025). Three are word problems: two numbers from their difference (2023), a two-digit number and its reverse (2024), and the present ages of two people (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmpl-sub-steps",
      name: "The substitution steps",
      intuition:
        "Two unknowns in two equations is hard; one unknown in one equation is easy. Substitution turns the first into the second by swapping a variable for what it equals.",
      definition:
        "- **Step 1:** pick the equation where a variable is easiest to get alone, and write it as \\(y = \\ldots\\) or \\(x = \\ldots\\). Divide out a common factor first: \\(3x + 3y = 12\\) becomes \\(x + y = 4\\).\n" +
        "- **Step 2:** put that expression, **in brackets**, into the other equation and solve for the one variable left.\n" +
        "- **Step 3:** put the value back into the expression from Step 1 to get the other variable.\n" +
        "- **Step 4:** check both values in the equation you did not use in Step 1.\n" +
        "- If Step 2 gives a statement with no variable: a **true** one such as \\(6 = 6\\) means infinitely many solutions; a **false** one such as \\(12 = 9\\) means no solution (inconsistent).",
      formula: {
        label: "Swap a variable for what it equals",
        latex: "x = p + qy \\;\\Rightarrow\\; a(p + qy) + by = c",
      },
      authoredExample: {
        prompt: "Solve by substitution: \\(2x + 3y = 13\\) and \\(x - 2y = -4\\).",
        steps: [
          "From the second equation, \\(x = 2y - 4\\).",
          "Put it in the first: \\(2(2y - 4) + 3y = 13\\), so \\(7y - 8 = 13\\) and \\(y = 3\\).",
          "Then \\(x = 2 \\times 3 - 4 = 2\\).",
          "Check in the first: \\(4 + 9 = 13\\).",
        ],
        answer: "\\(x = 2, y = 3\\)",
      },
      selfCheckExample: {
        prompt: "Solve by substitution: \\(5x - y = 7\\) and \\(3x + 2y = 12\\).",
        steps: [
          "From the first, \\(y = 5x - 7\\).",
          "\\(3x + 2(5x - 7) = 12\\), so \\(13x - 14 = 12\\) and \\(x = 2\\).",
          "\\(y = 10 - 7 = 3\\). Check: \\(6 + 6 = 12\\).",
        ],
        answer: "\\(x = 2, y = 3\\)",
      },
      practiceSet: [
        { prompt: "Solve: \\(x + y = 11\\) and \\(x - y = 3\\).", answer: "\\(x = 7, y = 4\\)" },
        { prompt: "Solve by substitution: \\(4x + y = 9\\) and \\(2x + 3y = 7\\).", answer: "\\(x = 2, y = 1\\)" },
        { prompt: "Solve by substitution: \\(x + 3y = 6\\) and \\(2x + 6y = 9\\). What do you find?", answer: "\\(x = 6 - 3y\\) gives \\(12 = 9\\), a false statement: no solution, the pair is inconsistent" },
      ],
      pyqExampleId: "e9424d5e-99d2-4c2a-9f0a-d3267ada591a",
      traps: [
        {
          title: "The bracket left out",
          body: "Putting x = 2y − 4 into 2x without a bracket gives 4y − 4 instead of 4y − 8. Write the bracket first, then multiply every term inside it.",
        },
        {
          title: "Checking in the same equation",
          body: "The expression from Step 1 always fits the equation it came from. Check in the other equation, where a slip will show.",
        },
        {
          title: "A false statement taken as your mistake",
          body: "If the variable cancels and you get something like 12 = 9, the pair has no solution. Say so; do not start again looking for an error.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpl-sub-words",
      name: "Word problems on numbers, digits and ages",
      intuition:
        "Each sentence of the question is one equation. Name the two unknowns, turn each sentence into an equation, and the rest is the same as any pair.",
      definition:
        "- **Let** the two unknowns be \\(x\\) and \\(y\\), and say what each stands for (with units, such as years).\n" +
        "- \"\\(x\\) is three times \\(y\\)\" is \\(x = 3y\\). \"The difference is 15\" is \\(x - y = 15\\), larger minus smaller.\n" +
        "- **Two-digit number:** tens digit \\(x\\), units digit \\(y\\). The number is \\(10x + y\\); with the digits reversed it is \\(10y + x\\).\n" +
        "- **Ages:** \"\\(n\\) years ago\" takes \\(n\\) from **both** ages; \"\\(n\\) years later\" adds \\(n\\) to both.\n" +
        "- Finish with a sentence that answers the question in words, then check it against the story.",
      formula: {
        label: "A two-digit number and its reverse",
        latex: "10x + y \\quad \\text{and} \\quad 10y + x",
      },
      authoredExample: {
        prompt: "The digits of a two-digit number add up to 11. The number is 27 more than the number formed by reversing its digits. Find the number.",
        steps: [
          "Let the tens digit be \\(x\\) and the units digit \\(y\\): \\(x + y = 11\\).",
          "\\((10x + y) - (10y + x) = 27\\), so \\(9x - 9y = 27\\), that is \\(x - y = 3\\).",
          "Substitute \\(x = y + 3\\) in \\(x + y = 11\\): \\(2y + 3 = 11\\), so \\(y = 4\\) and \\(x = 7\\).",
          "Check: \\(74 - 47 = 27\\).",
        ],
        answer: "The number is 74.",
      },
      selfCheckExample: {
        prompt: "The larger of two numbers is 5 more than twice the smaller, and the two numbers add up to 32. Find them.",
        steps: [
          "Let the larger be \\(x\\) and the smaller \\(y\\): \\(x = 2y + 5\\) and \\(x + y = 32\\).",
          "\\(2y + 5 + y = 32\\), so \\(3y = 27\\) and \\(y = 9\\).",
          "\\(x = 23\\). Check: \\(23 + 9 = 32\\).",
        ],
        answer: "23 and 9",
      },
      practiceSet: [
        { prompt: "Two angles are supplementary, and one is four times the other. Find the angles.", answer: "\\(36^\\circ\\) and \\(144^\\circ\\)" },
        { prompt: "Asha is 6 years older than Ravi, and their ages add up to 40 years. Find their ages.", answer: "Asha 23 years, Ravi 17 years" },
        { prompt: "The digits of a two-digit number add up to 10, and the units digit is 4 times the tens digit. Find the number.", answer: "28" },
      ],
      pyqExampleId: "e112311e-6b6f-4162-8a20-29f1336ffff7",
      traps: [
        {
          title: "Changing only one age",
          body: "Years pass for both people. If the question goes back n years, write x − n and y − n, never x − n with y unchanged.",
        },
        {
          title: "\"Three times\" written the wrong way",
          body: "\"x is three times y\" means x = 3y. Writing 3x = y makes x the smaller number, and the answer comes out wrong.",
        },
        {
          title: "The number written as x + y",
          body: "With tens digit x and units digit y, the number is 10x + y. The sum of the digits is x + y, which is a different thing.",
        },
      ],
    },
  ],
};
