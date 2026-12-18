import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_QE_FORMING_NOTE: SubtopicNote = {
  subtopicName: "Identifying and Forming Quadratic Equations",
  title: "What a Quadratic Equation Is, and Forming One",
  oneLineDefinition:
    "A quadratic equation can be written as ax² + bx + c = 0 with a not 0; a root is a value of x that makes it true.",
  whyItMatters:
    "2 questions, both one-mark MCQs: write the equation for a rectangle from its area, and find an unknown coefficient from a given root.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmqe-forming",
      name: "Standard form, roots, and forming the equation",
      intuition:
        "Any situation where an unknown gets multiplied by itself, such as length times breadth with both in terms of x, leads to an x² term. Move everything to one side and you have a quadratic equation.",
      definition:
        "- **Standard form:** \\(ax^2 + bx + c = 0\\), with \\(a, b, c\\) real and \\(a \\neq 0\\). The highest power of x is 2.\n" +
        "- Expand and simplify before deciding: \\((x + 2)^2 = x^2 + 5\\) reduces to \\(4x - 1 = 0\\), which is **not** quadratic.\n" +
        "- A number \\(\\alpha\\) is a **root** if putting \\(x = \\alpha\\) makes the left side equal to 0.\n" +
        "- **Forming from words:** name the unknown, write the other quantity in terms of it, write the equation, and bring it to standard form.\n" +
        "- **Unknown from a root:** substitute the root and solve for the unknown.",
      formula: {
        label: "Standard form",
        latex: "ax^2 + bx + c = 0, \\quad a \\neq 0",
      },
      authoredExample: {
        prompt: "The product of two consecutive positive integers is 132. Write the quadratic equation for the smaller integer x.",
        steps: [
          "The integers are \\(x\\) and \\(x + 1\\).",
          "Product: \\(x(x + 1) = 132\\).",
          "Standard form: \\(x^2 + x - 132 = 0\\).",
        ],
        answer: "\\(x^2 + x - 132 = 0\\)",
      },
      practiceSet: [
        { prompt: "Is \\(x(x + 3) = x^2 - 5\\) a quadratic equation?", answer: "No: it reduces to \\(3x + 5 = 0\\)" },
        { prompt: "If 3 is a root of \\(x^2 - kx + 6 = 0\\), find k.", answer: "\\(k = 5\\)" },
        { prompt: "A rectangle's length is 4 m more than its breadth x and its area is 45 m². Write the equation.", answer: "\\(x^2 + 4x - 45 = 0\\)" },
      ],
      pyqExampleId: "5d0cdb24-fc0b-4eae-bf43-cc756bf08f4e",
      traps: [
        {
          title: "Wrong sign on the constant",
          body: "x(x + 1) = 30 becomes x² + x − 30 = 0 when 30 moves across. Its sign changes; check it before matching an option.",
        },
        {
          title: "Judging before expanding",
          body: "An equation with x² on both sides may lose the x² term. Expand and collect terms, then look at the highest power left.",
        },
      ],
    },
  ],
};
