import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_QE_ROOTS_NOTE: SubtopicNote = {
  subtopicName: "Roots of a Quadratic Equation",
  title: "Roots of a Quadratic Equation",
  oneLineDefinition:
    "A root of a quadratic equation is a value of the variable that satisfies it: put in the equation, it makes both sides equal, so the polynomial becomes zero.",
  whyItMatters:
    "27 questions, twenty of them from board papers, set in nine of the ten board years from 2016 to 2026. The board asks for k (or m) when one root is given (2018, 2022, 2024, 2026) and whether a number is a root (2022). Twelve board items here test the form itself: which equation is quadratic (2018, then an MCQ in 2020 and every year from 2022 to 2026) and the values of a, b, c or the general form (2016, 2020, 2023, 2025, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaqe-check-root",
      name: "Checking whether a value is a root",
      intuition:
        "A root is a value that makes the equation true. Put it in and work out the left side: 0 means it is a root, any other number means it is not.",
      definition:
        "- The values of the variable which **satisfy** the equation (for which both sides are equal) are called its **solutions** or **roots**.\n" +
        "- If \\(p(\\alpha) = 0\\), then \\(\\alpha\\) is a root of \\(p(x) = 0\\), and \\((x - \\alpha)\\) is a factor of \\(p(x)\\).\n" +
        "- **Method:** put the value in the polynomial, simplify, and end with the sentence '\\(\\therefore x = \\ldots\\) is (or is not) a root of the equation'.\n" +
        "- **Older paper:** board 2017 asked for the other root when one root is \\(3 - 2\\sqrt{5}\\). The present book does not teach this. For an equation whose coefficients have no surds, the other root is \\(3 + 2\\sqrt{5}\\); give this little time.",
      formula: {
        label: "Test for a root",
        latex: "p(\\alpha) = 0 \\;\\Rightarrow\\; \\alpha \\text{ is a root of } p(x) = 0",
      },
      authoredExample: {
        prompt: "Check whether \\(x = 3\\) and \\(x = -3\\) are roots of \\(x^2 + x - 12 = 0\\).",
        steps: [
          "Put \\(x = 3\\): \\(3^2 + 3 - 12 = 9 + 3 - 12 = 0\\). \\(\\therefore x = 3\\) is a root.",
          "Put \\(x = -3\\): \\((-3)^2 + (-3) - 12 = 9 - 3 - 12 = -6 \\neq 0\\). \\(\\therefore x = -3\\) is not a root.",
        ],
        answer: "3 is a root; \\(-3\\) is not",
      },
      selfCheckExample: {
        prompt: "Is \\(y = \\dfrac{1}{3}\\) a root of \\(3y^2 + 2y - 1 = 0\\)?",
        steps: [
          "\\(3\\left(\\dfrac{1}{3}\\right)^2 + 2\\left(\\dfrac{1}{3}\\right) - 1 = \\dfrac{1}{3} + \\dfrac{2}{3} - 1\\).",
          "\\(= 1 - 1 = 0\\).",
        ],
        answer: "Yes, \\(y = \\dfrac{1}{3}\\) is a root",
      },
      practiceSet: [
        { prompt: "Is \\(x = 4\\) a root of \\(x^2 - 7x + 12 = 0\\)?", answer: "Yes: \\(16 - 28 + 12 = 0\\)" },
        { prompt: "Is \\(m = -1\\) a root of \\(3m^2 - 4m = 0\\)?", answer: "No: \\(3 + 4 = 7 \\neq 0\\)" },
        { prompt: "Which of 2 and \\(-5\\) are roots of \\(x^2 + 3x - 10 = 0\\)?", answer: "Both: \\(4 + 6 - 10 = 0\\) and \\(25 - 15 - 10 = 0\\)" },
      ],
      pyqExampleId: "a1a5b222-daf0-4de9-ad6c-67c5549c0239",
      traps: [
        {
          title: "Stopping at the number",
          body: "Working out the left side is half the answer. End with the sentence '\\(\\therefore\\) it is (or is not) a root of the equation': the conclusion carries the mark.",
        },
        {
          title: "Squaring a negative value",
          body: "Put a negative value in brackets before squaring: \\((-3)^2 = 9\\), not \\(-9\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-find-k",
      name: "Finding an unknown coefficient from a given root",
      intuition:
        "A root satisfies the equation. Put it in, and the only unknown left is the coefficient, found from a simple linear equation.",
      definition:
        "- If \\(\\alpha\\) is a root, substituting \\(x = \\alpha\\) makes the equation true.\n" +
        "- Put the root in, simplify each term, and solve the **linear** equation in \\(k\\).\n" +
        "- In an activity, fill every box: the root, the substituted terms, their simplified values and the final value of \\(k\\).\n" +
        "- The board has asked this for \\(x^2 - 10x + k = 0\\) with root 2 (2018), \\(kx^2 - 10x + 3 = 0\\) with root 3 (2022, 2024), \\(kx^2 - 7x + 12 = 0\\) with root 3 (2024 MCQ) and \\(x^2 + mx - 5 = 0\\) with root 2 (2026 MCQ).",
      formula: {
        label: "Substituting a root",
        latex: "x = \\alpha \\text{ is a root of } ax^2 + bx + c = 0 \\;\\Rightarrow\\; a\\alpha^2 + b\\alpha + c = 0",
      },
      authoredExample: {
        prompt: "One root of \\(kx^2 + 3x - 4 = 0\\) is \\(-4\\). Find \\(k\\).",
        steps: [
          "Put \\(x = -4\\): \\(k(-4)^2 + 3(-4) - 4 = 0\\).",
          "\\(16k - 12 - 4 = 0\\), so \\(16k = 16\\).",
        ],
        answer: "\\(k = 1\\)",
      },
      selfCheckExample: {
        prompt: "One root of \\(2y^2 - 9y + k = 0\\) is \\(\\dfrac{3}{2}\\). Find \\(k\\).",
        steps: [
          "\\(2\\left(\\dfrac{3}{2}\\right)^2 - 9\\left(\\dfrac{3}{2}\\right) + k = 0\\).",
          "\\(\\dfrac{9}{2} - \\dfrac{27}{2} + k = 0\\), so \\(-9 + k = 0\\).",
        ],
        answer: "\\(k = 9\\)",
      },
      practiceSet: [
        { prompt: "Find \\(k\\) if \\(x = 2\\) is a root of \\(x^2 + kx - 6 = 0\\).", answer: "\\(4 + 2k - 6 = 0\\), so \\(k = 1\\)" },
        { prompt: "Find \\(p\\) if \\(x = -1\\) is a root of \\(3x^2 + px + 2 = 0\\).", answer: "\\(3 - p + 2 = 0\\), so \\(p = 5\\)" },
        { prompt: "Find \\(k\\) if \\(x = 4\\) is a root of \\(kx^2 - 9x + 4 = 0\\).", answer: "\\(16k - 36 + 4 = 0\\), so \\(k = 2\\)" },
      ],
      pyqExampleId: "96135480-f1ee-4125-baea-cb16091ba18e",
      traps: [
        {
          title: "Squaring a fraction root wrongly",
          body: "For a root \\(\\dfrac{-3}{4}\\), the square is \\(\\dfrac{9}{16}\\): square the top and the bottom, and the minus sign goes.",
        },
        {
          title: "Leaving boxes empty in the activity",
          body: "Each box of a 'complete the activity' item carries marks. Write the simplified value of every term, not only the final \\(k\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-board-form",
      name: "One-mark board items: is it quadratic, and what are a, b, c",
      intuition:
        "These items test the general form on a single line. The board repeats the same few equations, so learn why each option is or is not quadratic.",
      definition:
        "- **Which one is quadratic?** Clear fractions and brackets in each option. An \\(x\\) in a denominator, once cleared, usually raises the index to 3, and an equation with no square term is linear.\n" +
        "- **Which one is NOT quadratic?** Look for the same square term on both sides: it cancels and leaves a linear equation.\n" +
        "- **Write in the form \\(ax^2 + bx + c = 0\\):** take every term to one side and arrange by index.\n" +
        "- **'State whether it is quadratic, give reason':** name the variable, its maximum index 2, and \\(a \\neq 0\\).",
      formula: {
        label: "Test for a quadratic equation",
        latex: "\\text{one variable},\\; \\text{maximum index } 2,\\; a \\neq 0",
      },
      authoredExample: {
        prompt: "Which of the following is a quadratic equation?",
        options: [
          "\\(\\dfrac{4}{x^2} = x\\)",
          "\\(t^2 - 3t = t^2 + 6\\)",
          "\\(x^3 = 4x\\)",
          "\\((x - 1)(x + 6) = 3\\)",
        ],
        steps: [
          "(A) Multiply by \\(x^2\\): \\(4 = x^3\\), index 3.",
          "(B) The square terms cancel: \\(-3t - 6 = 0\\), linear.",
          "(C) Index 3.",
          "(D) \\(x^2 + 5x - 6 = 3\\), so \\(x^2 + 5x - 9 = 0\\), index 2 and \\(a = 1\\).",
        ],
        answer: "(D)",
      },
      selfCheckExample: {
        prompt: "Write \\(3t = 8 - t^2\\) in the form \\(at^2 + bt + c = 0\\) and give \\(a, b, c\\).",
        steps: [
          "Take every term to the left: \\(t^2 + 3t - 8 = 0\\).",
        ],
        answer: "\\(t^2 + 3t - 8 = 0\\): \\(a = 1\\), \\(b = 3\\), \\(c = -8\\)",
      },
      practiceSet: [
        { prompt: "Is \\(\\dfrac{3}{4}y^2 - 5 = 0\\) a quadratic equation? Give a reason.", answer: "Yes: it becomes \\(3y^2 - 20 = 0\\), one variable \\(y\\), maximum index 2, \\(a = 3 \\neq 0\\)" },
        { prompt: "Which is not quadratic: \\(x^2 = 9x\\) or \\(3x^2 + 2x = 3x^2 - 1\\)?", answer: "The second: it reduces to \\(2x + 1 = 0\\)" },
        { prompt: "Give \\(a\\) and \\(b\\) for \\(4x^2 + 9x - 2 = 0\\).", answer: "\\(a = 4\\), \\(b = 9\\)" },
      ],
      pyqExampleId: "24ca4bef-5b10-4622-8b54-e60fd686ed59",
      traps: [
        {
          title: "Cancelling squares that do not cancel",
          body: "In \\(2x - x^2 = x^2 + 5\\) the squares add: \\(2x^2 - 2x + 5 = 0\\) is quadratic. Only equal square terms on the two sides cancel.",
        },
        {
          title: "Reading b without its sign",
          body: "In \\(2x^2 - 5x + 7 = 0\\), \\(b = -5\\), not 5 (board 2020).",
        },
      ],
    },
  ],
};
