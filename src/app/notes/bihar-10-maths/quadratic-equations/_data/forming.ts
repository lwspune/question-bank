import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_QE_FORMING_NOTE: SubtopicNote = {
  subtopicName: "Identifying and Forming Quadratic Equations",
  title: "What Makes an Equation Quadratic, and Using a Given Root",
  oneLineDefinition:
    "A quadratic equation in x is one that can be written as ax² + bx + c = 0 with a, b, c real and a not equal to 0; a root is a value of x that makes the left side 0.",
  whyItMatters:
    "8 questions, seven of them MCQs. Bihar asked which equation is (or is not) quadratic in 2024 and twice in 2025, the value of an unknown from a given root in 2024 and 2025 (once with a root shared by two equations), the condition a ≠ 0 in 2026, and in 2025 a written answer that turns a statement about two numbers into an equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmqe-general-form",
      name: "The general form and the one condition it needs",
      intuition:
        "The word quadratic comes from square. An equation is quadratic when, after tidying, the biggest power of x is exactly 2. Only the x squared term has to be there; the other two may be missing.",
      definition:
        "- **General form:** \\(ax^2 + bx + c = 0\\), where \\(a\\), \\(b\\), \\(c\\) are real numbers and \\(a \\neq 0\\).\n" +
        "- \\(a\\) goes with \\(x^2\\), \\(b\\) goes with \\(x\\), and \\(c\\) stands alone.\n" +
        "- \\(b = 0\\) or \\(c = 0\\) is allowed: \\(3x^2 - 12 = 0\\) and \\(x^2 + 4x = 0\\) are both quadratic.\n" +
        "- \\(a = 0\\) is not allowed, because then no \\(x^2\\) term is left and the equation is linear.\n" +
        "- To read \\(a\\), \\(b\\), \\(c\\), first move every term to the left so the right side is 0, and keep each sign with its number.",
      formula: {
        label: "General form",
        latex: "ax^2 + bx + c = 0,\\ a \\neq 0",
        symbols: [
          { symbol: "\\(a\\)", meaning: "number with x squared, must not be 0" },
          { symbol: "\\(b\\)", meaning: "number with x, may be 0" },
          { symbol: "\\(c\\)", meaning: "number on its own, may be 0" },
        ],
      },
      authoredExample: {
        prompt: "Write \\(7x = 4 - 2x^2\\) in the general form and name \\(a\\), \\(b\\) and \\(c\\).",
        steps: [
          "Move every term to the left: \\(2x^2 + 7x - 4 = 0\\).",
          "The terms now run from \\(x^2\\) down to the number.",
          "Read the numbers with their signs.",
        ],
        answer: "\\(2x^2 + 7x - 4 = 0\\): \\(a = 2\\), \\(b = 7\\), \\(c = -4\\)",
      },
      selfCheckExample: {
        prompt: "Write \\((x + 2)(x - 5) = 3\\) in the general form and name \\(a\\), \\(b\\) and \\(c\\).",
        steps: [
          "Open the brackets: \\(x^2 - 3x - 10 = 3\\).",
          "Move 3 to the left: \\(x^2 - 3x - 13 = 0\\).",
        ],
        answer: "\\(a = 1\\), \\(b = -3\\), \\(c = -13\\)",
      },
      practiceSet: [
        { prompt: "Name \\(a\\), \\(b\\) and \\(c\\) in \\(6x^2 + x = 0\\).", answer: "\\(a = 6\\), \\(b = 1\\), \\(c = 0\\)" },
        { prompt: "Write \\(3(x^2 - 2) = 5x\\) in the general form.", answer: "\\(3x^2 - 5x - 6 = 0\\)" },
        { prompt: "In \\(ax^2 + bx + c = 0\\), which of \\(a\\), \\(b\\), \\(c\\) can never be 0?", answer: "Only \\(a\\). Either \\(b\\) or \\(c\\) may be 0" },
      ],
      pyqExampleId: "b32479fa-8844-425b-b132-d33bbf6f0263",
      traps: [
        {
          title: "Thinking b or c must be non-zero",
          body: "\\(5x^2 - 20 = 0\\) has no \\(x\\) term, so \\(b = 0\\), and it is still quadratic. The only condition is \\(a \\neq 0\\).",
        },
        {
          title: "Reading c before moving the terms",
          body: "In \\(x^2 + 2x = 9\\), \\(c\\) is \\(-9\\), not 9. Bring the 9 across first, then read.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmqe-spot-quadratic",
      name: "Telling whether an equation is quadratic",
      intuition:
        "An MCQ often hides the answer. An equation with \\(x^3\\) can turn out quadratic once the cubes cancel, and one with \\(x^2\\) on both sides can turn out linear. Simplify before you decide.",
      definition:
        "- Open every bracket on both sides, then bring every term to the left.\n" +
        "- Collect like terms. Look at the highest power of \\(x\\) that is left.\n" +
        "- Highest power 2: **quadratic**. Highest power 1: **linear**. Highest power 3 or more: **not quadratic**.\n" +
        "- \\(x\\) under a root sign (\\(\\sqrt{x}\\)) or \\(x\\) in a denominator (\\(\\dfrac{1}{x}\\)) is not a power 0, 1 or 2, so the equation is not quadratic as it stands. Clearing \\(\\dfrac{1}{x}\\) by multiplying usually raises the power to 3 or more.\n" +
        "- A root sign on a NUMBER is fine: \\(\\sqrt{2}x^2 + x - 1 = 0\\) is quadratic.",
      formula: {
        label: "The test",
        latex: "\\text{simplify, then highest power of } x = 2",
      },
      authoredExample: {
        prompt: "Check whether \\((2x + 1)(x - 3) = x^2 + 4\\) is a quadratic equation.",
        steps: [
          "Left side: \\(2x^2 - 6x + x - 3 = 2x^2 - 5x - 3\\).",
          "So \\(2x^2 - 5x - 3 = x^2 + 4\\).",
          "Bring every term to the left: \\(x^2 - 5x - 7 = 0\\).",
          "The highest power is 2 and \\(a = 1 \\neq 0\\).",
        ],
        answer: "Yes, it is a quadratic equation",
      },
      selfCheckExample: {
        prompt: "Check whether \\((x - 2)^3 = x^3 - 4\\) is a quadratic equation.",
        steps: [
          "\\((x - 2)^3 = x^3 - 6x^2 + 12x - 8\\).",
          "\\(x^3 - 6x^2 + 12x - 8 = x^3 - 4\\) gives \\(-6x^2 + 12x - 4 = 0\\).",
          "Divide by \\(-2\\): \\(3x^2 - 6x + 2 = 0\\).",
        ],
        answer: "Yes: the cubes cancel and the highest power left is 2",
      },
      practiceSet: [
        { prompt: "Is \\(x^2 + \\dfrac{2}{x} = 3\\) a quadratic equation?", answer: "No: multiplying by \\(x\\) gives \\(x^3 - 3x + 2 = 0\\), a cubic" },
        { prompt: "Is \\((x + 1)^2 = x^2 + 2\\) a quadratic equation?", answer: "No: it becomes \\(2x - 1 = 0\\), which is linear" },
        { prompt: "Is \\(\\sqrt{3}x^2 - 2x = 1\\) a quadratic equation?", answer: "Yes: the root is on the number 3, not on \\(x\\)" },
      ],
      pyqExampleId: "c95a3443-5657-44c0-8bd3-f0356da9e2b3",
      traps: [
        {
          title: "Deciding before simplifying",
          body: "\\(x^2\\) on both sides may cancel and leave a linear equation. Write the simplified form in your working before you pick an option.",
        },
        {
          title: "Root on x or root on a number",
          body: "\\(x^2 + \\sqrt{x} = 6\\) is not quadratic, because \\(\\sqrt{x}\\) is not a whole power of \\(x\\). \\(\\sqrt{5}x + x^2 = 6\\) is quadratic, because the root is on 5.",
        },
        {
          title: "A not-quadratic question",
          body: "When the MCQ asks which one is NOT quadratic, the answer is the option that becomes linear, cubic or has \\(\\dfrac{1}{x}\\). Read the word not before you choose.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmqe-root-in",
      name: "Finding an unknown from a given root",
      intuition:
        "A root makes the equation true. So if you are told a root, put it in place of \\(x\\), and what is left is a small equation in the unknown letter.",
      definition:
        "- Put the given value of \\(x\\) into the equation. Use brackets for a negative root: \\((-3)^2 = 9\\).\n" +
        "- Simplify. The equation left has only the unknown in it.\n" +
        "- Solve it for the unknown.\n" +
        "- If the same root belongs to two equations, put it into each one separately. That gives one unknown from each.\n" +
        "- Check: put the root and the unknown back in; the left side must come to 0.",
      formula: {
        label: "A root makes the left side zero",
        latex: "a\\alpha^2 + b\\alpha + c = 0",
        symbols: [{ symbol: "\\(\\alpha\\)", meaning: "the given root" }],
      },
      authoredExample: {
        prompt: "If \\(x = 3\\) is a root of \\(3x^2 + kx - 6 = 0\\), find \\(k\\).",
        steps: [
          "Put \\(x = 3\\): \\(3(3)^2 + 3k - 6 = 0\\).",
          "\\(27 + 3k - 6 = 0\\), so \\(3k = -21\\).",
          "Check: \\(3x^2 - 7x - 6 = (3x + 2)(x - 3)\\), and \\(x = 3\\) makes it 0.",
        ],
        answer: "\\(k = -7\\)",
      },
      selfCheckExample: {
        prompt: "If \\(x = -4\\) is a root of \\(x^2 - mx - 12 = 0\\), find \\(m\\).",
        steps: [
          "Put \\(x = -4\\): \\((-4)^2 - m(-4) - 12 = 0\\).",
          "\\(16 + 4m - 12 = 0\\), so \\(4m = -4\\).",
        ],
        answer: "\\(m = -1\\)",
      },
      practiceSet: [
        { prompt: "If \\(x = \\dfrac{1}{2}\\) is a root of \\(4x^2 + 2x + c = 0\\), find \\(c\\).", answer: "\\(1 + 1 + c = 0\\), so \\(c = -2\\)" },
        { prompt: "If \\(x = 1\\) is a root of both \\(x^2 + ax - 3 = 0\\) and \\(bx^2 - 5x + 2 = 0\\), find \\(a + b\\).", answer: "\\(a = 2\\) and \\(b = 3\\), so \\(a + b = 5\\)" },
        { prompt: "Is \\(x = 5\\) a root of \\(x^2 - 6x + 5 = 0\\)?", answer: "Yes: \\(25 - 30 + 5 = 0\\)" },
      ],
      pyqExampleId: "20978e7c-bf9e-4083-a4a1-48f0238da381",
      traps: [
        {
          title: "Losing a sign with a negative root",
          body: "With \\(x = -1\\), \\(-q x\\) becomes \\(-q(-1) = +q\\), and \\(x^2\\) becomes \\(+1\\). Write the brackets every time.",
        },
        {
          title: "Answering with the root",
          body: "The question gives the root and asks for the letter in the equation. The answer is the value of that letter, not the root again.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmqe-statement-to-equation",
      name: "Turning a statement into an equation",
      intuition:
        "A word problem is a sentence about an unknown number. Give the unknown a letter, write each phrase in symbols, and the sentence becomes an equation.",
      definition:
        "- Begin with \"Let ... be \\(x\\)\". Say which quantity \\(x\\) stands for.\n" +
        "- Write every other quantity using \\(x\\): \"3 more than\" is \\(x + 3\\), \"twice\" is \\(2x\\).\n" +
        "- Use the sentence that gives a total, a product or a difference to write the equation.\n" +
        "- End in the general form \\(ax^2 + bx + c = 0\\). When the question says \"write the equation\", this line is the answer.",
      formula: {
        label: "The last line",
        latex: "ax^2 + bx + c = 0",
      },
      authoredExample: {
        prompt: "A rectangular garden has an area of 84 m², and its length exceeds its breadth by 5 m. Write the quadratic equation for the breadth.",
        steps: [
          "Let the breadth be \\(x\\) m. Then the length is \\((x + 5)\\) m.",
          "Area: \\(x(x + 5) = 84\\).",
          "\\(x^2 + 5x = 84\\), so \\(x^2 + 5x - 84 = 0\\).",
        ],
        answer: "\\(x^2 + 5x - 84 = 0\\), where \\(x\\) m is the breadth",
      },
      selfCheckExample: {
        prompt: "The square of a number is 6 more than 5 times the number. Write the quadratic equation.",
        steps: [
          "Let the number be \\(x\\).",
          "\\(x^2 = 5x + 6\\).",
        ],
        answer: "\\(x^2 - 5x - 6 = 0\\)",
      },
      practiceSet: [
        { prompt: "Two numbers differ by 3 and their product is 54. Write the equation in the smaller number \\(x\\).", answer: "\\(x(x + 3) = 54\\), that is \\(x^2 + 3x - 54 = 0\\)" },
        { prompt: "A natural number added to its square gives 110. Write the equation.", answer: "\\(x^2 + x - 110 = 0\\)" },
      ],
      pyqExampleId: "e4cb9d37-4188-4575-864e-88fd052457f0",
      traps: [
        {
          title: "Not saying what x is",
          body: "Start with \"Let the larger number be \\(x\\)\". Without that line the examiner cannot tell what your equation is about.",
        },
        {
          title: "Stopping before the general form",
          body: "\\(x^2 = 5x + 6\\) is true but not finished. Bring all the terms to one side and write it as \\(x^2 - 5x - 6 = 0\\).",
        },
      ],
    },
  ],
};
