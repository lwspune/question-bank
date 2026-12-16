import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_QE_FACTORISATION_NOTE: SubtopicNote = {
  subtopicName: "Solving by Factorisation",
  title: "Solving by Factorisation",
  oneLineDefinition:
    "Split the middle term so that the quadratic becomes a product of two linear factors, then set each factor to zero, because a product is zero only when one of its factors is zero.",
  whyItMatters:
    "27 questions, ten of them from board papers, set in eight of the ten board years from 2016 to 2026, almost always as a 2-mark 'solve by factorisation' item. The board reuses the book's equations: x² + x − 20 = 0 came in 2022, 2024 and 2026, and x² − 15x + 54 = 0 in 2020 and 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaqe-split",
      name: "Splitting the middle term",
      intuition:
        "If the product of two numbers is zero, at least one of them is zero. Factorise the quadratic into two linear factors, and each factor set to zero gives a root.",
      definition:
        "- For \\(ax^2 + bx + c\\), find two numbers whose **product is \\(a \\times c\\)** and whose **sum is \\(b\\)**.\n" +
        "- Split \\(bx\\) into those two terms, take out the common factor from each pair, and write the product of two brackets.\n" +
        "- **If the product of two numbers is zero, then at least one of them is zero:** set each bracket equal to 0.\n" +
        "- End with '\\(\\therefore\\) ... and ... are the roots of the given quadratic equation'.\n" +
        "- Signs: a positive product with a negative sum means both numbers are negative; a negative product means one of them is negative.",
      formula: {
        label: "Splitting the middle term",
        latex: "ax^2 + bx + c:\\quad pq = ac,\\; p + q = b \\;\\Rightarrow\\; ax^2 + px + qx + c",
      },
      authoredExample: {
        prompt: "Solve \\(2x^2 - 7x + 3 = 0\\) by factorisation.",
        steps: [
          "\\(ac = 6\\). Two numbers with product 6 and sum \\(-7\\): \\(-6\\) and \\(-1\\).",
          "\\(2x^2 - 6x - x + 3 = 0\\)",
          "\\(2x(x - 3) - 1(x - 3) = 0\\)",
          "\\((x - 3)(2x - 1) = 0\\)",
          "\\(x - 3 = 0\\) or \\(2x - 1 = 0\\)",
        ],
        answer: "\\(x = 3\\) or \\(x = \\dfrac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(y^2 - 3y - 28 = 0\\) by factorisation.",
        steps: [
          "Product \\(-28\\), sum \\(-3\\): the numbers are \\(-7\\) and 4.",
          "\\(y^2 - 7y + 4y - 28 = y(y - 7) + 4(y - 7) = (y - 7)(y + 4) = 0\\).",
        ],
        answer: "\\(y = 7\\) or \\(y = -4\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(x^2 - 9x + 20 = 0\\).", answer: "\\((x - 4)(x - 5) = 0\\): \\(x = 4\\) or 5" },
        { prompt: "Solve \\(3m^2 + 5m - 2 = 0\\).", answer: "\\((m + 2)(3m - 1) = 0\\): \\(m = -2\\) or \\(\\dfrac{1}{3}\\)" },
        { prompt: "Solve \\(x^2 + 11x + 30 = 0\\).", answer: "\\((x + 5)(x + 6) = 0\\): \\(x = -5\\) or \\(-6\\)" },
        { prompt: "Solve \\(4y^2 = 4y + 3\\).", answer: "\\(4y^2 - 4y - 3 = 0\\), \\((2y - 3)(2y + 1) = 0\\): \\(y = \\dfrac{3}{2}\\) or \\(-\\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "6950e54c-a3a6-4e06-9957-9addf661ac1d",
      traps: [
        {
          title: "Carrying the split number into the bracket",
          body: "In \\(3x^2 - 12x\\) the common factor is \\(3x\\), which leaves \\((x - 4)\\), not \\((x - 12)\\). Multiply each bracket back out to check it.",
        },
        {
          title: "Taking c as the product instead of ac",
          body: "For \\(5m^2 - 22m - 15 = 0\\) the two numbers multiply to \\(5 \\times (-15) = -75\\), not \\(-15\\): they are \\(-25\\) and 3.",
        },
        {
          title: "Copying the sign from the bracket",
          body: "From \\((x + 6)(x - 2) = 0\\) the roots are \\(-6\\) and 2: each root has the opposite sign to the number in its bracket.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-missing-term",
      name: "When a term is missing",
      intuition:
        "With no constant term, the variable is a common factor. With no first-power term, the equation is a difference of two squares. Both factorise at once.",
      definition:
        "- **No constant term:** in \\(ax^2 = bx\\), bring everything to one side and take \\(x\\) out: \\(x(ax - b) = 0\\), so \\(x = 0\\) or \\(x = \\dfrac{b}{a}\\).\n" +
        "- **Never divide both sides by \\(x\\):** it throws away the root \\(x = 0\\).\n" +
        "- **No first-power term:** write \\(x^2 = k\\) as \\(x^2 - (\\sqrt{k})^2 = 0\\), so \\((x + \\sqrt{k})(x - \\sqrt{k}) = 0\\) and the roots are \\(-\\sqrt{k}\\) and \\(\\sqrt{k}\\).\n" +
        "- Roots need not be whole numbers: the book's \\(x^2 = 3\\) has roots \\(-\\sqrt{3}\\) and \\(\\sqrt{3}\\).",
      formula: {
        label: "Difference of two squares",
        latex: "a^2 - b^2 = (a + b)(a - b)",
      },
      authoredExample: {
        prompt: "Solve \\(4x^2 = 12x\\) by factorisation.",
        steps: [
          "\\(4x^2 - 12x = 0\\)",
          "\\(4x(x - 3) = 0\\)",
          "\\(4x = 0\\) or \\(x - 3 = 0\\)",
        ],
        answer: "\\(x = 0\\) or \\(x = 3\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(3x^2 = 2x\\).",
        steps: [
          "\\(3x^2 - 2x = 0\\), so \\(x(3x - 2) = 0\\).",
          "\\(x = 0\\) or \\(3x - 2 = 0\\).",
        ],
        answer: "\\(x = 0\\) or \\(x = \\dfrac{2}{3}\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(6y^2 = 18y\\).", answer: "\\(6y(y - 3) = 0\\): \\(y = 0\\) or 3" },
        { prompt: "Solve \\(x^2 + 8x = 0\\).", answer: "\\(x(x + 8) = 0\\): \\(x = 0\\) or \\(-8\\)" },
        { prompt: "Solve \\(x^2 - 7 = 0\\).", answer: "\\((x + \\sqrt{7})(x - \\sqrt{7}) = 0\\): \\(x = -\\sqrt{7}\\) or \\(\\sqrt{7}\\)" },
      ],
      pyqExampleId: "8b06e200-c9d4-40b4-b6c9-fd415f58f568",
      traps: [
        {
          title: "Dividing by x",
          body: "From \\(5x^2 = 15x\\), dividing by \\(x\\) gives only \\(x = 3\\). Factorise instead: \\(5x(x - 3) = 0\\) gives \\(x = 0\\) or \\(x = 3\\).",
        },
        {
          title: "Only the positive square root",
          body: "\\(y^2 = 16\\) has two roots, 4 and \\(-4\\). Writing it as \\((y + 4)(y - 4) = 0\\) shows both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-surds-fractions",
      name: "Fractions and surds in the coefficients",
      intuition:
        "Clear the fractions first so that every coefficient is a whole number. With surds, split the middle term the same way: the two parts multiply to ac and add to b.",
      definition:
        "- **A fraction in a coefficient:** multiply every term by the LCM of the denominators, then factorise.\n" +
        "- **The variable in a denominator:** multiply every term by it, and note that it cannot be 0.\n" +
        "- **Surd coefficients:** find \\(ac\\) as usual. In \\(6\\sqrt{3}x^2 + 7x - \\sqrt{3} = 0\\), \\(ac = -18\\), and \\(9 + (-2) = 7\\); write \\(9x\\) as \\(3\\sqrt{3} \\times \\sqrt{3}x\\) to see the common bracket.\n" +
        "- A bracket that repeats, like \\((2x - 1)(2x - 1) = 0\\), gives **two equal roots**.",
      authoredExample: {
        prompt: "Solve \\(x^2 - \\dfrac{x}{4} - \\dfrac{3}{8} = 0\\) by factorisation.",
        steps: [
          "Multiply every term by 8: \\(8x^2 - 2x - 3 = 0\\).",
          "\\(ac = -24\\); product \\(-24\\), sum \\(-2\\): \\(-6\\) and 4.",
          "\\(8x^2 - 6x + 4x - 3 = 2x(4x - 3) + 1(4x - 3) = (4x - 3)(2x + 1) = 0\\).",
        ],
        answer: "\\(x = \\dfrac{3}{4}\\) or \\(x = -\\dfrac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(3x^2 - 4\\sqrt{3}x + 4 = 0\\) by factorisation.",
        steps: [
          "\\(ac = 12\\); product 12, sum \\(-4\\sqrt{3}\\): \\(-2\\sqrt{3}\\) and \\(-2\\sqrt{3}\\).",
          "\\(3x^2 - 2\\sqrt{3}x - 2\\sqrt{3}x + 4 = \\sqrt{3}x(\\sqrt{3}x - 2) - 2(\\sqrt{3}x - 2) = (\\sqrt{3}x - 2)(\\sqrt{3}x - 2) = 0\\).",
        ],
        answer: "\\(x = \\dfrac{2}{\\sqrt{3}}\\) and \\(x = \\dfrac{2}{\\sqrt{3}}\\): the roots are equal",
      },
      practiceSet: [
        { prompt: "Solve \\(\\dfrac{x^2}{2} - x - 4 = 0\\).", answer: "\\(x^2 - 2x - 8 = 0\\), \\((x - 4)(x + 2) = 0\\): \\(x = 4\\) or \\(-2\\)" },
        { prompt: "Solve \\(9x^2 - 6x + 1 = 0\\).", answer: "\\((3x - 1)(3x - 1) = 0\\): \\(x = \\dfrac{1}{3}\\), twice" },
        { prompt: "Solve \\(\\sqrt{3}x^2 + 4x + \\sqrt{3} = 0\\).", answer: "\\((x + \\sqrt{3})(\\sqrt{3}x + 1) = 0\\): \\(x = -\\sqrt{3}\\) or \\(-\\dfrac{1}{\\sqrt{3}}\\)" },
      ],
      pyqExampleId: "39064b43-22d2-4e52-83f8-e6bc32078d47",
      traps: [
        {
          title: "Multiplying only some terms",
          body: "When clearing fractions, multiply every term on both sides. \\(x^2 - \\dfrac{x}{4} = 1\\) times 4 is \\(4x^2 - x = 4\\), not \\(4x^2 - x = 1\\).",
        },
        {
          title: "Keeping a root that makes a denominator zero",
          body: "If the equation divides by \\(x\\), then \\(x = 0\\) can never be a root: say \\(x \\neq 0\\) when you multiply through.",
        },
      ],
    },
  ],
};
