import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_QE_RELATION_NOTE: SubtopicNote = {
  subtopicName: "Relation between Roots and Coefficients",
  title: "Sum and Product of the Roots",
  oneLineDefinition:
    "For roots α and β of ax² + bx + c = 0, α + β = −b/a and αβ = c/a; and the quadratic equation whose roots are α and β is x² − (α + β)x + αβ = 0.",
  whyItMatters:
    "28 questions, eight of them from board papers. Forming the equation from two given roots came in 2016, 2018, 2019, 2024, 2025 and 2026, twice as a 2-mark activity. Finding the equation from the sum of the roots and the sum of their cubes came in 2018 and 2026 as a 4-mark item; the 2018 one is Problem Set 2, Q.9 of the book.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaqe-sum-product",
      name: "Sum and product of the roots",
      intuition:
        "You do not need the roots to know their sum and their product: both sit in the coefficients.",
      definition:
        "- If \\(\\alpha\\) and \\(\\beta\\) are the roots of \\(ax^2 + bx + c = 0\\), then \\(\\alpha + \\beta = -\\dfrac{b}{a}\\) and \\(\\alpha \\times \\beta = \\dfrac{c}{a}\\).\n" +
        "- These come from adding and multiplying the two roots that the formula gives.\n" +
        "- **Given the difference of the roots:** add \\(\\alpha + \\beta\\) and \\(\\alpha - \\beta\\) to find \\(\\alpha\\), then \\(\\beta\\), then use \\(\\alpha\\beta\\). For \\(x^2 - 13x + k = 0\\) with roots differing by 7, the book gets \\(\\alpha = 10\\), \\(\\beta = 3\\), \\(k = 30\\).\n" +
        "- **A condition joining them**, such as 'the sum of the roots is double their product', becomes a linear equation in \\(k\\).",
      formula: {
        label: "Sum and product of the roots",
        latex: "\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
      },
      authoredExample: {
        prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the roots of \\(4x^2 + 8x - 5 = 0\\), find \\(\\alpha + \\beta\\) and \\(\\alpha\\beta\\).",
        steps: [
          "\\(a = 4\\), \\(b = 8\\), \\(c = -5\\).",
          "\\(\\alpha + \\beta = -\\dfrac{8}{4} = -2\\).",
          "\\(\\alpha\\beta = \\dfrac{-5}{4}\\).",
        ],
        answer: "\\(\\alpha + \\beta = -2\\), \\(\\alpha\\beta = -\\dfrac{5}{4}\\)",
      },
      selfCheckExample: {
        prompt: "The sum of the roots of \\(x^2 - 2kx + k + 4 = 0\\) equals their product. Find \\(k\\).",
        steps: [
          "\\(\\alpha + \\beta = 2k\\) and \\(\\alpha\\beta = k + 4\\).",
          "\\(2k = k + 4\\).",
        ],
        answer: "\\(k = 4\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\alpha + \\beta\\) and \\(\\alpha\\beta\\) for \\(x^2 - 7x + 10 = 0\\).", answer: "\\(\\alpha + \\beta = 7\\), \\(\\alpha\\beta = 10\\)" },
        { prompt: "Find \\(\\alpha + \\beta\\) and \\(\\alpha\\beta\\) for \\(6m^2 + m - 1 = 0\\).", answer: "\\(\\alpha + \\beta = -\\dfrac{1}{6}\\), \\(\\alpha\\beta = -\\dfrac{1}{6}\\)" },
        { prompt: "Which equation has the sum of its roots equal to 3: \\(x^2 + 3x + 1 = 0\\) or \\(2x^2 - 6x + 1 = 0\\)?", answer: "The second: \\(-\\dfrac{-6}{2} = 3\\)" },
        { prompt: "The roots of \\(x^2 - 10x + k = 0\\) differ by 4. Find \\(k\\).", answer: "\\(\\alpha = 7\\), \\(\\beta = 3\\), so \\(k = 21\\)" },
      ],
      pyqExampleId: "e06baa7f-6528-4e71-aa4f-a364bbdd6f48",
      traps: [
        {
          title: "Forgetting the minus in the sum",
          body: "The sum is \\(-\\dfrac{b}{a}\\): for \\(x^2 + 5x + 6 = 0\\) it is \\(-5\\), not 5.",
        },
        {
          title: "Taking c alone as the product",
          body: "The product is \\(\\dfrac{c}{a}\\). Divide by \\(a\\) whenever \\(a \\neq 1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-form-equation",
      name: "Forming the equation from its roots",
      intuition:
        "If α and β are the roots, then (x − α)(x − β) = 0. Multiplying out gives an equation built from just the sum and the product of the roots.",
      definition:
        "- \\(x = \\alpha\\) or \\(x = \\beta\\) \\(\\Rightarrow (x - \\alpha)(x - \\beta) = 0 \\Rightarrow x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0\\).\n" +
        "- In words: \\(x^2 - (\\text{sum of roots})x + \\text{product of roots} = 0\\).\n" +
        "- Find the sum and the product on separate lines, then substitute. With a negative sum, \\(-(-7)x = +7x\\).\n" +
        "- Roots like \\(2 - \\sqrt{5}\\) and \\(2 + \\sqrt{5}\\) give a whole-number sum (4) and product (\\(4 - 5 = -1\\)).\n" +
        "- Multiplying the equation by any non-zero number does not change its roots.",
      formula: {
        label: "Equation whose roots are α and β",
        latex: "x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0",
      },
      authoredExample: {
        prompt: "Form the quadratic equation whose roots are \\(-4\\) and 6.",
        steps: [
          "Sum \\(= -4 + 6 = 2\\).",
          "Product \\(= (-4) \\times 6 = -24\\).",
          "\\(x^2 - 2x + (-24) = 0\\).",
        ],
        answer: "\\(x^2 - 2x - 24 = 0\\)",
      },
      selfCheckExample: {
        prompt: "Form the quadratic equation whose roots are \\(3 + \\sqrt{2}\\) and \\(3 - \\sqrt{2}\\).",
        steps: [
          "Sum \\(= 6\\).",
          "Product \\(= 3^2 - (\\sqrt{2})^2 = 9 - 2 = 7\\).",
        ],
        answer: "\\(x^2 - 6x + 7 = 0\\)",
      },
      practiceSet: [
        { prompt: "Form the quadratic equation whose roots are 0 and \\(-3\\).", answer: "\\(x^2 + 3x = 0\\)" },
        { prompt: "Form the quadratic equation if the sum of its roots is 9 and their product is 14.", answer: "\\(x^2 - 9x + 14 = 0\\)" },
        { prompt: "Form the quadratic equation whose roots are \\(\\dfrac{1}{3}\\) and 2.", answer: "\\(x^2 - \\dfrac{7}{3}x + \\dfrac{2}{3} = 0\\), that is \\(3x^2 - 7x + 2 = 0\\)" },
        { prompt: "Form the quadratic equation whose roots are 7 and \\(-7\\).", answer: "\\(x^2 - 49 = 0\\)" },
      ],
      pyqExampleId: "fb49379d-48dd-4ee8-8655-a87130ae7779",
      traps: [
        {
          title: "A wrong sign on the product",
          body: "For roots \\(-2\\) and \\(-9\\) the product is \\(+18\\). Writing \\(-18\\) gives an equation whose roots are not \\(-2\\) and \\(-9\\).",
        },
        {
          title: "The sign of the middle term",
          body: "The middle term is \\(-(\\alpha + \\beta)x\\). For roots 1 and \\(-8\\) the sum is \\(-7\\), so the equation is \\(x^2 + 7x - 8 = 0\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-symmetric",
      name: "Squares and cubes of the roots",
      intuition:
        "α² + β² and α³ + β³ can be written using only α + β and αβ, which the coefficients give at once.",
      definition:
        "- \\(\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta\\).\n" +
        "- \\(\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)\\).\n" +
        "- **To find a value:** get \\(\\alpha + \\beta\\) and \\(\\alpha\\beta\\) from the equation, then substitute.\n" +
        "- **To find the equation** from the sum of the roots and the sum of their cubes: put both into the cube identity, solve for \\(\\alpha\\beta\\), then write \\(x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0\\).",
      formula: {
        label: "Squares and cubes of the roots",
        latex: "\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta, \\qquad \\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)",
      },
      authoredExample: {
        prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the roots of \\(x^2 - 4x + 1 = 0\\), find \\(\\alpha^2 + \\beta^2\\) and \\(\\alpha^3 + \\beta^3\\).",
        steps: [
          "\\(\\alpha + \\beta = 4\\) and \\(\\alpha\\beta = 1\\).",
          "\\(\\alpha^2 + \\beta^2 = 4^2 - 2 \\times 1 = 16 - 2 = 14\\).",
          "\\(\\alpha^3 + \\beta^3 = 4^3 - 3 \\times 1 \\times 4 = 64 - 12 = 52\\).",
        ],
        answer: "\\(\\alpha^2 + \\beta^2 = 14\\), \\(\\alpha^3 + \\beta^3 = 52\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the roots of \\(x^2 + 3x - 2 = 0\\), find \\(\\alpha^2 + \\beta^2\\).",
        steps: [
          "\\(\\alpha + \\beta = -3\\) and \\(\\alpha\\beta = -2\\).",
          "\\(\\alpha^2 + \\beta^2 = (-3)^2 - 2 \\times (-2) = 9 + 4\\).",
        ],
        answer: "\\(\\alpha^2 + \\beta^2 = 13\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\alpha + \\beta = 5\\) and \\(\\alpha\\beta = 4\\), find \\(\\alpha^2 + \\beta^2\\).", answer: "\\(25 - 8 = 17\\)" },
        { prompt: "If \\(\\alpha + \\beta = 3\\) and \\(\\alpha\\beta = 2\\), find \\(\\alpha^3 + \\beta^3\\).", answer: "\\(27 - 18 = 9\\)" },
        { prompt: "The roots of a quadratic equation add up to 4 and the sum of their squares is 10. Find the equation.", answer: "\\(16 - 2\\alpha\\beta = 10\\), so \\(\\alpha\\beta = 3\\): \\(x^2 - 4x + 3 = 0\\)" },
      ],
      pyqExampleId: "b9bf9ea7-7931-4c4f-bfe6-e20d69f214c7",
      traps: [
        {
          title: "Cubing the sum alone",
          body: "\\(\\alpha^3 + \\beta^3\\) is not \\((\\alpha + \\beta)^3\\): subtract \\(3\\alpha\\beta(\\alpha + \\beta)\\).",
        },
        {
          title: "Sign slips with a negative product",
          body: "With \\(\\alpha\\beta = -5\\), the term \\(-2\\alpha\\beta\\) is \\(+10\\), so \\(\\alpha^2 + \\beta^2\\) is bigger than \\((\\alpha + \\beta)^2\\).",
        },
      ],
    },
  ],
};
