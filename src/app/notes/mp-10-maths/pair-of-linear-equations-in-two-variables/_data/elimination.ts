import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PL_ELIMINATION_NOTE: SubtopicNote = {
  subtopicName: "Elimination Method",
  title: "Elimination: Making One Variable Disappear",
  oneLineDefinition:
    "Multiply the equations so that one variable has the same coefficient in both, then add or subtract them to remove it.",
  whyItMatters:
    "7 questions. Six give a pair to solve: two in 2023 (one with fractional answers), one in 2024, two in 2025 (one of them names the elimination method), and one in 2026 that then asks for m in y = mx + 3. The seventh is a 2025 word problem: find a fraction from what it becomes when numbers are added to both its parts.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmpl-elim-steps",
      name: "The elimination steps",
      intuition:
        "If two equations are both true, their sum and their difference are true as well. Make the x terms (or the y terms) match, and adding or subtracting wipes that variable out.",
      definition:
        "- **Line up** both equations as \\(ax + by = c\\). Move terms across with their signs changed: \\(5x = 3y + 4\\) becomes \\(5x - 3y = 4\\).\n" +
        "- **Multiply** one or both equations by numbers that make the coefficients of one variable equal.\n" +
        "- **Subtract** when the matched terms have the **same sign**; **add** when they have **opposite signs**.\n" +
        "- Solve for the variable left, put it back into either equation for the other, and **check**.\n" +
        "- Keep a fractional answer as a fraction, such as \\(y = \\dfrac{7}{2}\\).\n" +
        "- A **\"hence\"** part (find \\(m\\) or \\(p\\) in a third equation) uses the values you just found: put them in and solve.",
      formula: {
        label: "Opposite signs: add. Same signs: subtract.",
        latex: "\\begin{aligned} 3x + 2y &= 7 \\\\ x - 2y &= 1 \\end{aligned} \\;\\Rightarrow\\; 4x = 8",
      },
      authoredExample: {
        prompt: "Solve by elimination: \\(3x + 2y = 16\\) and \\(5x - 4y = 1\\).",
        steps: [
          "Multiply the first equation by 2: \\(6x + 4y = 32\\).",
          "The y terms \\(+4y\\) and \\(-4y\\) have opposite signs, so add: \\(11x = 33\\), \\(x = 3\\).",
          "From the first: \\(9 + 2y = 16\\), so \\(y = \\dfrac{7}{2}\\).",
          "Check in the second: \\(15 - 14 = 1\\).",
        ],
        answer: "\\(x = 3, y = \\dfrac{7}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(4x - 3y = 2\\) and \\(7x = 3y + 8\\), and hence find \\(p\\) if \\(y = px - 2\\).",
        steps: [
          "Line up the second: \\(7x - 3y = 8\\).",
          "The y terms match with the same sign, so subtract the first: \\(3x = 6\\), \\(x = 2\\).",
          "\\(8 - 3y = 2\\), so \\(y = 2\\). Check: \\(14 = 6 + 8\\).",
          "In \\(y = px - 2\\): \\(2 = 2p - 2\\), so \\(p = 2\\).",
        ],
        answer: "\\(x = 2, y = 2, p = 2\\)",
      },
      practiceSet: [
        { prompt: "Solve: \\(x + y = 10\\) and \\(x - y = 2\\).", answer: "\\(x = 6, y = 4\\)" },
        { prompt: "Solve by elimination: \\(2x + 5y = 12\\) and \\(2x - y = 0\\).", answer: "Subtract: \\(6y = 12\\), so \\(y = 2\\) and \\(x = 1\\)" },
        { prompt: "Solve by elimination: \\(3x - 4y = 2\\) and \\(6x + y = 13\\).", answer: "\\(x = 2, y = 1\\)" },
      ],
      pyqExampleId: "fceec1b6-4e20-443f-a35b-31e39b653fe2",
      traps: [
        {
          title: "Adding when the signs are the same",
          body: "6x + 4y and 6x − 8y have the same sign on x, so subtract to remove x. Adding gives 12x and nothing cancels.",
        },
        {
          title: "A term moved without changing its sign",
          body: "5x = 3y + 4 lined up is 5x − 3y = 4. Keeping +3y on the left gives a different line and a wrong answer.",
        },
        {
          title: "Only one side multiplied",
          body: "Multiplying 3x + 2y = 16 by 2 gives 6x + 4y = 32. Forgetting the 32 changes the equation.",
        },
        {
          title: "The \"hence\" part left out",
          body: "When the question goes on to ask for m or p, put your x and y into that equation and solve. It carries its own mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpl-elim-fraction",
      name: "Finding a fraction from two conditions",
      intuition:
        "Call the fraction x over y. Each condition tells you what the fraction becomes, and cross-multiplying turns it into an ordinary linear equation.",
      definition:
        "- **Let** the fraction be \\(\\dfrac{x}{y}\\): \\(x\\) the numerator, \\(y\\) the denominator.\n" +
        "- Read each change: added to **both**, to the numerator only, or to the denominator only.\n" +
        "- \\(\\dfrac{x + p}{y + p} = \\dfrac{m}{n}\\) **cross-multiplies** to \\(n(x + p) = m(y + p)\\). Open the brackets and line it up as \\(ax + by = c\\).\n" +
        "- Solve the two equations by elimination.\n" +
        "- The answer is the fraction \\(\\dfrac{x}{y}\\). Check it in both conditions.",
      formula: {
        label: "Cross-multiplying a condition",
        latex: "\\frac{x + p}{y + p} = \\frac{m}{n} \\;\\Rightarrow\\; n(x + p) = m(y + p)",
      },
      authoredExample: {
        prompt: "A fraction becomes \\(\\dfrac{1}{2}\\) when 1 is subtracted from both its numerator and denominator, and \\(\\dfrac{2}{3}\\) when 4 is added to both. Find the fraction.",
        steps: [
          "\\(\\dfrac{x - 1}{y - 1} = \\dfrac{1}{2}\\): \\(2x - 2 = y - 1\\), so \\(2x - y = 1\\).",
          "\\(\\dfrac{x + 4}{y + 4} = \\dfrac{2}{3}\\): \\(3x + 12 = 2y + 8\\), so \\(3x - 2y = -4\\).",
          "Multiply the first by 2: \\(4x - 2y = 2\\). Subtract \\(3x - 2y = -4\\): \\(x = 6\\).",
          "Then \\(y = 2 \\times 6 - 1 = 11\\). Check: \\(\\dfrac{5}{10} = \\dfrac{1}{2}\\) and \\(\\dfrac{10}{15} = \\dfrac{2}{3}\\).",
        ],
        answer: "\\(\\dfrac{6}{11}\\)",
      },
      selfCheckExample: {
        prompt: "A fraction becomes \\(\\dfrac{3}{4}\\) when 3 is added to its numerator only, and \\(\\dfrac{1}{2}\\) when 2 is subtracted from its denominator only. Find the fraction.",
        steps: [
          "\\(\\dfrac{x + 3}{y} = \\dfrac{3}{4}\\): \\(4x + 12 = 3y\\), so \\(4x - 3y = -12\\).",
          "\\(\\dfrac{x}{y - 2} = \\dfrac{1}{2}\\): \\(2x = y - 2\\), so \\(2x - y = -2\\).",
          "Multiply the second by 3: \\(6x - 3y = -6\\). Subtract the first: \\(2x = 6\\), \\(x = 3\\), then \\(y = 8\\).",
          "Check: \\(\\dfrac{6}{8} = \\dfrac{3}{4}\\) and \\(\\dfrac{3}{6} = \\dfrac{1}{2}\\).",
        ],
        answer: "\\(\\dfrac{3}{8}\\)",
      },
      practiceSet: [
        { prompt: "The denominator of a fraction is 3 more than its numerator. When 2 is added to both, the fraction becomes \\(\\dfrac{3}{4}\\). Find the fraction.", answer: "\\(\\dfrac{7}{10}\\)" },
        { prompt: "A fraction becomes \\(\\dfrac{1}{3}\\) when 1 is added to its numerator, and \\(\\dfrac{1}{4}\\) when 1 is added to its denominator. Find the fraction.", answer: "\\(\\dfrac{4}{15}\\)" },
      ],
      pyqExampleId: "31422070-624b-4a9d-a827-0da51149b42d",
      traps: [
        {
          title: "Adding to the numerator only",
          body: "\"Added to both the numerator and the denominator\" gives (x + p)/(y + p). Writing (x + p)/y answers a different question.",
        },
        {
          title: "Cross-multiplying without brackets",
          body: "(x + 1)/(y + 1) = 4/7 gives 7(x + 1) = 4(y + 1), that is 7x + 7 = 4y + 4. Writing 7x + 1 = 4y + 1 drops part of each product.",
        },
        {
          title: "Two numbers given as the answer",
          body: "The question asks for the fraction. After finding x and y, write it as x/y, such as 6/11.",
        },
      ],
    },
  ],
};
