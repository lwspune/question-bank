import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_QE_FORMING_NOTE: SubtopicNote = {
  subtopicName: "Identifying and Forming Quadratic Equations",
  title: "Recognising and Forming Quadratic Equations",
  oneLineDefinition:
    "A quadratic equation can be brought to the form ax² + bx + c = 0 with a ≠ 0; decide only after simplifying both sides, because x² terms can cancel and x³ terms can cancel too.",
  whyItMatters:
    "46 questions, thirty-two of them from the board papers. One-mark items every year from 2023 to 2025 ask which equation is quadratic, or which equation has given roots. Case studies from 2022 to 2025 (a pool, a photo, floor tiles, a lawn) ask the student to write the equation before solving it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmqe-is-quadratic",
      name: "Is it a quadratic equation?",
      intuition:
        "Judge the equation after tidying it, not before. Expand both sides, bring everything to one side, and look at the highest power that survives.",
      definition:
        "- A **quadratic equation** in \\(x\\) can be written as \\(ax^2 + bx + c = 0\\), with \\(a, b, c\\) real numbers and \\(a \\neq 0\\).\n" +
        "- **Expand** both sides and bring all terms to one side **before** deciding.\n" +
        "- If the \\(x^2\\) terms **cancel**, the equation is linear, not quadratic.\n" +
        "- If the \\(x^3\\) terms cancel and an \\(x^2\\) term is left, it **is** quadratic.\n" +
        "- Terms such as \\(x\\sqrt{x}\\) may cancel on expanding; an equation still holding \\(\\sqrt{x}\\) or \\(\\dfrac{1}{x}\\) after simplifying is not of this form.",
      formula: {
        label: "Standard form",
        latex: "ax^2 + bx + c = 0, \\qquad a \\neq 0",
      },
      authoredExample: {
        prompt: "Check whether \\((x + 3)(x - 1) = x(x + 4) - 5\\) is a quadratic equation.",
        steps: [
          "Left side: \\(x^2 + 2x - 3\\). Right side: \\(x^2 + 4x - 5\\).",
          "Bring everything to one side: \\(x^2 + 2x - 3 - x^2 - 4x + 5 = 0\\), so \\(-2x + 2 = 0\\).",
          "The \\(x^2\\) terms cancel, leaving a linear equation.",
        ],
        answer: "Not quadratic: it reduces to −2x + 2 = 0",
      },
      selfCheckExample: {
        prompt: "Is \\((x - 1)^3 = x^3 + 2x\\) a quadratic equation?",
        steps: [
          "\\(x^3 - 3x^2 + 3x - 1 = x^3 + 2x\\).",
          "The \\(x^3\\) terms cancel: \\(-3x^2 + x - 1 = 0\\).",
        ],
        answer: "Yes: −3x² + x − 1 = 0",
      },
      practiceSet: [
        { prompt: "Is \\(x^2 + 5 = (x + 2)^2\\) quadratic?", answer: "No; it reduces to −4x + 1 = 0" },
        { prompt: "Is \\((2x + 1)(x - 2) = x^2 + 3\\) quadratic?", answer: "Yes; x² − 3x − 5 = 0" },
        { prompt: "Is \\((x + 1)^3 = x^3 + 4\\) quadratic?", answer: "Yes; 3x² + 3x − 3 = 0" },
        { prompt: "Write \\(x + \\dfrac{1}{x} = 3\\) (\\(x \\neq 0\\)) as a quadratic equation.", answer: "x² − 3x + 1 = 0" },
      ],
      pyqExampleId: "937c4403-e5f8-4b85-aee6-6e71643c04c8",
      traps: [
        {
          title: "Judging by the highest power before simplifying",
          body: "x³ = (x + 1)³ looks cubic, but the cubes cancel and 3x² + 3x + 1 = 0 is left, so it is quadratic (board 2025 MCQs).",
        },
        {
          title: "Calling it quadratic because x² appears",
          body: "x² + 1 = (x − 1)² has x² on both sides; they cancel and 2x = 0 is linear.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmqe-form-situation",
      name: "Writing the equation from a situation",
      intuition:
        "Pick one unknown, write every other quantity in terms of it, and let the sentence that gives a number become the equation.",
      definition:
        "- Choose **one** unknown, say \\(x\\), and express everything else through it (length \\(= 2x + 5\\), the next integer \\(= x + 1\\)).\n" +
        "- Turn the condition into an equation and bring it to **standard form** \\(ax^2 + bx + c = 0\\).\n" +
        "- **Uniform border or walkway of width \\(w\\)** around a rectangle: each side grows by \\(2w\\), one \\(w\\) on each side.\n" +
        "- **Speed questions:** time \\(= \\dfrac{\\text{distance}}{\\text{speed}}\\); a difference in time gives the equation.\n" +
        "- Keep \\(x\\) to its meaning: a length or a count must be positive.",
      formula: {
        label: "Border of width w",
        latex: "(l + 2w)(b + 2w) = \\text{total area}",
      },
      authoredExample: {
        prompt: "A rectangular plot has area 300 m², and its length is 5 m more than twice its breadth. Write the quadratic equation for the breadth.",
        steps: [
          "Let the breadth be \\(x\\) m. Then the length is \\((2x + 5)\\) m.",
          "Area: \\(x(2x + 5) = 300\\).",
          "Standard form: \\(2x^2 + 5x - 300 = 0\\).",
        ],
        answer: "2x² + 5x − 300 = 0",
      },
      selfCheckExample: {
        prompt: "The product of two consecutive odd positive integers is 143. Write the equation.",
        steps: [
          "Let the integers be \\(x\\) and \\(x + 2\\).",
          "\\(x(x + 2) = 143\\), that is \\(x^2 + 2x - 143 = 0\\).",
        ],
        answer: "x² + 2x − 143 = 0",
      },
      practiceSet: [
        { prompt: "A train covers 360 km at a uniform speed. At 10 km/h more it would take 1 hour less. Write the equation for its speed \\(x\\).", answer: "360/x − 360/(x + 10) = 1, that is x² + 10x − 3600 = 0" },
        { prompt: "A lawn 12 m by 8 m has a walkway of width \\(w\\) all round, and the total area is 160 m². Write the equation.", answer: "(12 + 2w)(8 + 2w) = 160, that is w² + 10w − 16 = 0" },
        { prompt: "The sum of the squares of two consecutive positive integers is 145. Write the equation.", answer: "x² + (x + 1)² = 145, that is x² + x − 72 = 0" },
      ],
      pyqExampleId: "5c8abfb2-98b3-455d-af3e-b830ce75d3b8",
      traps: [
        {
          title: "Adding w instead of 2w for a border",
          body: "A uniform walkway of width w lies on both sides, so each dimension grows by 2w (board 2022 pool and 2025 lawn case studies).",
        },
        {
          title: "Leaving the equation unsimplified",
          body: "'Represent as a quadratic equation' wants the standard form ax² + bx + c = 0, not the first line written from the story.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmqe-from-roots",
      name: "Equation from its roots",
      intuition:
        "Knowing the roots is knowing their sum and product, and those two numbers fix the equation up to a constant multiple.",
      definition:
        "- With roots \\(\\alpha\\) and \\(\\beta\\): \\(x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0\\).\n" +
        "- The **middle sign** is minus the sum; the constant is plus the product.\n" +
        "- Multiply through by a number to clear fractions: roots 7 and \\(\\tfrac{1}{7}\\) give \\(7x^2 - 50x + 7 = 0\\).\n" +
        "- A quadratic with **rational** coefficients and a root \\(p + \\sqrt{q}\\) has the other root \\(p - \\sqrt{q}\\).",
      formula: {
        label: "From the roots",
        latex: "x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0",
      },
      authoredExample: {
        prompt: "Form the quadratic equation whose roots are \\(4 + \\sqrt{3}\\) and \\(4 - \\sqrt{3}\\).",
        steps: [
          "Sum \\(= 8\\), product \\(= 16 - 3 = 13\\).",
          "Equation: \\(x^2 - 8x + 13 = 0\\).",
        ],
        answer: "x² − 8x + 13 = 0",
      },
      selfCheckExample: {
        prompt: "Form the quadratic equation whose roots are 5 and \\(\\dfrac{1}{5}\\).",
        steps: [
          "Sum \\(= \\dfrac{26}{5}\\), product \\(= 1\\).",
          "\\(x^2 - \\dfrac{26}{5}x + 1 = 0\\), that is \\(5x^2 - 26x + 5 = 0\\).",
        ],
        answer: "5x² − 26x + 5 = 0",
      },
      practiceSet: [
        { prompt: "Form the equation with roots 3 and \\(-4\\).", answer: "x² + x − 12 = 0" },
        { prompt: "Form the equation whose roots have sum 6 and product 4.", answer: "x² − 6x + 4 = 0" },
        { prompt: "One root of a quadratic with rational coefficients is \\(2 - \\sqrt{5}\\). Find the equation.", answer: "Other root 2 + √5: x² − 4x − 1 = 0" },
      ],
      pyqExampleId: "bddba18f-3451-4d21-9f23-e7f50e661ef3",
      traps: [
        {
          title: "Plus sign before the sum",
          body: "Roots 2 ± √3 give x² − 4x + 1 = 0; the option x² + 4x + 1 = 0 has roots −2 ± √3 (board 2023 MCQs).",
        },
        {
          title: "Not clearing the fraction the same way in every term",
          body: "Sum a and product 1/a give x² − ax + 1/a = 0; multiplying by a gives ax² − a²x + 1 = 0, with a² in the middle (board 2025).",
        },
      ],
    },
  ],
};
