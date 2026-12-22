import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_QE_FACTORISATION_NOTE: SubtopicNote = {
  subtopicName: "Solving a Quadratic Equation by Factorisation",
  title: "Roots by Splitting the Middle Term, and Word Problems",
  oneLineDefinition:
    "Write the quadratic as a product of two linear factors by splitting the middle term, then set each factor equal to 0; each gives one root.",
  whyItMatters:
    "4 questions, two MCQs and two written answers. The MCQs (2024 and 2025) give one root and ask for the other. The written answers are word problems solved by factorising: a rectangular field that becomes a square (2024) and two consecutive positive integers from the sum of their squares (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmqe-split-term",
      name: "Splitting the middle term, and the other root",
      intuition:
        "If a product of two brackets is 0, one of the brackets must be 0. So once the quadratic is written as two brackets multiplied together, each bracket hands you a root.",
      definition:
        "- For \\(ax^2 + bx + c = 0\\), find two numbers whose **product is \\(ac\\)** and whose **sum is \\(b\\)**.\n" +
        "- Write \\(bx\\) as the sum of those two terms, then take a common factor from each pair.\n" +
        "- You get \\((px + q)(rx + s) = 0\\). So \\(px + q = 0\\) or \\(rx + s = 0\\).\n" +
        "- **One root given, find the other:** factorise and read the second bracket. A quicker check uses the Polynomials chapter: the sum of the roots is \\(-\\dfrac{b}{a}\\) and their product is \\(\\dfrac{c}{a}\\).\n" +
        "- Never divide both sides by \\(x\\) or by a bracket. That throws a root away.",
      formula: {
        label: "Zero product rule",
        latex: "(px + q)(rx + s) = 0 \\Rightarrow px + q = 0 \\text{ or } rx + s = 0",
      },
      authoredExample: {
        prompt: "Find the roots of \\(3x^2 - 10x + 8 = 0\\) by factorisation.",
        steps: [
          "\\(ac = 24\\) and \\(b = -10\\). The two numbers are \\(-6\\) and \\(-4\\).",
          "\\(3x^2 - 6x - 4x + 8 = 0\\).",
          "\\(3x(x - 2) - 4(x - 2) = 0\\), so \\((3x - 4)(x - 2) = 0\\).",
          "\\(3x - 4 = 0\\) or \\(x - 2 = 0\\).",
        ],
        answer: "\\(x = \\dfrac{4}{3}\\) or \\(x = 2\\)",
      },
      selfCheckExample: {
        prompt: "One root of \\(x^2 - 2x - 15 = 0\\) is 5. Find the other root.",
        steps: [
          "\\(x^2 - 2x - 15 = (x - 5)(x + 3)\\).",
          "The second bracket gives \\(x + 3 = 0\\).",
          "Check with the sum: \\(5 + (-3) = 2 = -\\dfrac{-2}{1}\\).",
        ],
        answer: "The other root is \\(-3\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(2x^2 + 7x + 3 = 0\\) by factorisation.", answer: "\\((2x + 1)(x + 3) = 0\\), so \\(x = -\\dfrac{1}{2}\\) or \\(x = -3\\)" },
        { prompt: "Solve \\(6x^2 - x - 2 = 0\\) by factorisation.", answer: "\\((2x + 1)(3x - 2) = 0\\), so \\(x = -\\dfrac{1}{2}\\) or \\(x = \\dfrac{2}{3}\\)" },
        { prompt: "One root of \\(3x^2 + 5x - 2 = 0\\) is \\(-2\\). Find the other root.", answer: "\\((3x - 1)(x + 2) = 0\\), so the other root is \\(\\dfrac{1}{3}\\)" },
      ],
      pyqExampleId: "e65dfa84-ebd3-40e9-ba8a-de500313662c",
      traps: [
        {
          title: "Product c instead of product ac",
          body: "When \\(a\\) is not 1, the two numbers must multiply to \\(ac\\). For \\(3x^2 - 10x + 8\\) that is 24, not 8.",
        },
        {
          title: "The sign of the root",
          body: "The bracket \\((x + 3)\\) gives the root \\(-3\\), not 3. Set the bracket equal to 0 and solve it.",
        },
        {
          title: "Sum of roots with the wrong sign",
          body: "The sum of the roots is \\(-\\dfrac{b}{a}\\). For \\(x^2 + 3x - 10 = 0\\) it is \\(-3\\), not 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmqe-word-solve",
      name: "Word problems solved by factorisation",
      intuition:
        "A word problem gives you a quadratic that factorises neatly. The work is in writing the equation, then choosing the root that fits the story: a length or a positive integer cannot be negative.",
      definition:
        "- Let the unknown be \\(x\\) and write the other quantities in \\(x\\).\n" +
        "- Form the equation and bring it to \\(ax^2 + bx + c = 0\\). Divide through by a common factor if there is one.\n" +
        "- Factorise and find both roots.\n" +
        "- Reject a root that does not fit, and **say why** (\"a breadth cannot be negative\").\n" +
        "- Answer every quantity asked, with units, and check it in the words of the question.\n" +
        "- Consecutive integers are \\(x\\) and \\(x + 1\\); consecutive odd or even integers are \\(x\\) and \\(x + 2\\).",
      formula: {
        label: "Two consecutive integers",
        latex: "x \\text{ and } x + 1",
      },
      authoredExample: {
        prompt: "Two consecutive positive even integers multiply to give 224. Find them.",
        steps: [
          "Let the integers be \\(x\\) and \\(x + 2\\).",
          "\\(x(x + 2) = 224\\), so \\(x^2 + 2x - 224 = 0\\).",
          "\\((x + 16)(x - 14) = 0\\), so \\(x = -16\\) or \\(x = 14\\).",
          "The integers are positive, so \\(x = 14\\).",
          "Check: \\(14 \\times 16 = 224\\).",
        ],
        answer: "14 and 16",
      },
      selfCheckExample: {
        prompt: "The area of a rectangular plot is 180 m² and its length is 3 m more than its breadth. Find the length and breadth.",
        steps: [
          "Let the breadth be \\(x\\) m, so the length is \\((x + 3)\\) m.",
          "\\(x(x + 3) = 180\\), so \\(x^2 + 3x - 180 = 0\\).",
          "\\((x + 15)(x - 12) = 0\\). A breadth cannot be negative, so \\(x = 12\\).",
        ],
        answer: "Breadth 12 m, length 15 m",
      },
      practiceSet: [
        { prompt: "A positive number added to its own square makes 132. Find the number.", answer: "\\(x^2 + x - 132 = 0\\), \\((x + 12)(x - 11) = 0\\), so the number is 11" },
        { prompt: "Find two consecutive positive odd integers whose product is 255.", answer: "\\(x^2 + 2x - 255 = 0\\), \\((x + 17)(x - 15) = 0\\): 15 and 17" },
        { prompt: "The base of a right triangle is 7 cm more than its height and the hypotenuse is 13 cm. Find the base and the height.", answer: "\\(h^2 + (h + 7)^2 = 169\\) gives \\(h^2 + 7h - 60 = 0\\), so height 5 cm and base 12 cm" },
      ],
      pyqExampleId: "7311dda4-2bdc-4fa4-b739-febf07e02616",
      traps: [
        {
          title: "Keeping the negative root",
          body: "Both roots solve the equation, but a length, an age or a positive integer cannot be negative. Strike out that root and write the reason in words.",
        },
        {
          title: "Odd numbers one apart",
          body: "Two consecutive odd numbers, such as 15 and 17, differ by 2. Writing them as \\(x\\) and \\(x + 1\\) makes one of them even.",
        },
        {
          title: "Giving only x",
          body: "If the question asks for the length and the breadth, give both, with units. Stopping at \\(x = 12\\) loses the last mark.",
        },
      ],
    },
  ],
};
