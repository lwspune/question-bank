import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PO_COEFFICIENTS_NOTE: SubtopicNote = {
  subtopicName: "Zeroes and Coefficients of a Quadratic Polynomial",
  title: "Finding Zeroes, and the Sum and Product of Zeroes",
  oneLineDefinition:
    "Factorise ax² + bx + c to find its zeroes α and β; their sum α + β is −b/a and their product αβ is c/a.",
  whyItMatters:
    "18 questions, the most of any page. Fourteen are Section A MCQs: the sum or product of the zeroes (2024 to 2026), the zeroes or factors of a quadratic (2024 to 2026), the value of k when −4 is a zero (2025), and the value of α² + β² or (α + 1)(β + 1) (2024 and 2025). The other four are Section B written answers: the zeroes of x² − 3 with the relationship verified (2024), a polynomial whose zeroes are negatives of each other (2024), the zeroes of 3x² − x − 4 (2026), and the sum and product of the roots of x² − x + 3 = 0 (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpo-factorise-zeroes",
      name: "Zeroes by factorising",
      intuition:
        "A product is zero only when one of its factors is zero. Break the quadratic into two brackets, and each bracket hands you one zero.",
      definition:
        "- Write the polynomial in **standard form** \\(ax^2 + bx + c\\).\n" +
        "- **Split the middle term:** find two numbers whose **product is \\(ac\\)** and whose **sum is \\(b\\)**, and write \\(bx\\) as two terms.\n" +
        "- Take out the common factor of each pair of terms to get two brackets.\n" +
        "- Put each bracket equal to 0. The two values you get are the zeroes.\n" +
        "- **A common number first:** \\(4x^2 + 8x - 12 = 4(x^2 + 2x - 3)\\). The 4 does not change the zeroes.\n" +
        "- **No x term:** \\(x^2 - m = (x - \\sqrt{m})(x + \\sqrt{m})\\).\n" +
        "- **Verify the relationship** means: add the two zeroes and compare with \\(-\\dfrac{b}{a}\\), then multiply them and compare with \\(\\dfrac{c}{a}\\). Write both lines.",
      formula: {
        label: "Splitting the middle term",
        latex: "ax^2 + bx + c = ax^2 + px + qx + c, \\quad p + q = b, \\; pq = ac",
      },
      authoredExample: {
        prompt: "Find the zeroes of \\(2x^2 + 5x - 12\\) and verify the relationship between the zeroes and the coefficients.",
        steps: [
          "\\(ac = 2 \\times (-12) = -24\\) and \\(b = 5\\). The pair \\(8\\) and \\(-3\\) has product \\(-24\\) and sum \\(5\\).",
          "\\(2x^2 + 5x - 12 = 2x^2 + 8x - 3x - 12 = 2x(x + 4) - 3(x + 4) = (x + 4)(2x - 3)\\)",
          "\\(x + 4 = 0\\) gives \\(x = -4\\), and \\(2x - 3 = 0\\) gives \\(x = \\dfrac{3}{2}\\).",
          "Sum \\(= -4 + \\dfrac{3}{2} = -\\dfrac{5}{2}\\), and \\(-\\dfrac{b}{a} = -\\dfrac{5}{2}\\).",
          "Product \\(= -4 \\times \\dfrac{3}{2} = -6\\), and \\(\\dfrac{c}{a} = \\dfrac{-12}{2} = -6\\). Both relations hold.",
        ],
        answer: "Zeroes \\(-4\\) and \\(\\dfrac{3}{2}\\); both relations hold",
      },
      selfCheckExample: {
        prompt: "Find the zeroes of \\(x^2 - 5\\) and verify the relationship between the zeroes and the coefficients.",
        steps: [
          "\\(x^2 - 5 = (x - \\sqrt{5})(x + \\sqrt{5})\\), so the zeroes are \\(\\sqrt{5}\\) and \\(-\\sqrt{5}\\).",
          "Here \\(a = 1\\), \\(b = 0\\), \\(c = -5\\).",
          "Sum \\(= \\sqrt{5} + (-\\sqrt{5}) = 0 = -\\dfrac{0}{1}\\). Product \\(= \\sqrt{5} \\times (-\\sqrt{5}) = -5 = \\dfrac{-5}{1}\\).",
        ],
        answer: "\\(\\sqrt{5}\\) and \\(-\\sqrt{5}\\); sum 0 and product \\(-5\\), as the rules give",
      },
      practiceSet: [
        { prompt: "Find the zeroes of \\(x^2 - 2x - 15\\).", answer: "\\(5\\) and \\(-3\\)" },
        { prompt: "Factorise \\(x^2 + 9x + 14\\).", answer: "\\((x + 2)(x + 7)\\)" },
        { prompt: "Find the zeroes of \\(4x^2 + 8x - 12\\).", answer: "\\(-3\\) and \\(1\\)" },
        { prompt: "Find the zeroes of \\(6x^2 - x - 2\\).", answer: "\\(\\dfrac{2}{3}\\) and \\(-\\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "3e091424-c157-4222-91da-8b4cccfe28d8",
      traps: [
        {
          title: "Copying the number in the bracket as the zero",
          body: "The bracket \\((x + 6)\\) gives the zero \\(-6\\). Set each bracket equal to 0 and solve it; do not copy its number.",
        },
        {
          title: "Expecting a zero from the common number",
          body: "\\(2x^2 - 6x - 8 = 2(x^2 - 3x - 4) = 2(x - 4)(x + 1)\\). The zeroes are 4 and \\(-1\\); the 2 in front never gives a zero.",
        },
        {
          title: "Verifying only one relation",
          body: "When the question says verify the relationship, show both the sum and the product. One line alone is an incomplete answer.",
        },
        {
          title: "Splitting with a pair that multiplies to c",
          body: "For \\(3x^2 + 7x + 2\\) the pair must multiply to \\(ac = 6\\), not to 2. The pair is 6 and 1: \\(3x^2 + 6x + x + 2 = (x + 2)(3x + 1)\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpo-sum-product-rule",
      name: "Sum and product of the zeroes",
      intuition:
        "The coefficients already hold the sum and the product of the zeroes. Read a, b and c, and two short fractions give you both, without finding the zeroes at all.",
      definition:
        "- For \\(ax^2 + bx + c\\) (\\(a \\ne 0\\)) with zeroes \\(\\alpha\\) and \\(\\beta\\):\n" +
        "- **Sum:** \\(\\alpha + \\beta = -\\dfrac{b}{a}\\), that is minus the coefficient of x over the coefficient of \\(x^2\\).\n" +
        "- **Product:** \\(\\alpha\\beta = \\dfrac{c}{a}\\), that is the constant term over the coefficient of \\(x^2\\).\n" +
        "- Go by **position**, not by letter. In \\(px^2 + qx + r\\) the sum is \\(-\\dfrac{q}{p}\\) and the product is \\(\\dfrac{r}{p}\\).\n" +
        "- The same rules give the **sum and product of the roots** of the equation \\(ax^2 + bx + c = 0\\).\n" +
        "- **A condition on the zeroes:** if one zero is the negative of the other, their sum is 0, so the x term must vanish (\\(b = 0\\)).\n" +
        "- **An unknown coefficient:** if the sum or the product is given, set the rule equal to it and solve.",
      formula: {
        label: "Sum and product of zeroes",
        latex: "\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "coefficient of x squared" },
          { symbol: "\\(b\\)", meaning: "coefficient of x" },
          { symbol: "\\(c\\)", meaning: "constant term" },
        ],
      },
      authoredExample: {
        prompt: "The sum of the zeroes of \\(3x^2 - (k - 2)x + 5\\) is \\(4\\). Find \\(k\\) and the product of the zeroes.",
        steps: [
          "Here \\(a = 3\\), \\(b = -(k - 2)\\), \\(c = 5\\).",
          "Sum \\(= -\\dfrac{b}{a} = \\dfrac{k - 2}{3}\\). So \\(\\dfrac{k - 2}{3} = 4\\), giving \\(k - 2 = 12\\) and \\(k = 14\\).",
          "Product \\(= \\dfrac{c}{a} = \\dfrac{5}{3}\\).",
        ],
        answer: "\\(k = 14\\); the product is \\(\\dfrac{5}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the sum and the product of the zeroes of \\(4x^2 + 9x - 2\\).",
        steps: [
          "Here \\(a = 4\\), \\(b = 9\\), \\(c = -2\\).",
          "Sum \\(= -\\dfrac{9}{4}\\).",
          "Product \\(= \\dfrac{-2}{4} = -\\dfrac{1}{2}\\).",
        ],
        answer: "Sum \\(-\\dfrac{9}{4}\\), product \\(-\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the product of the zeroes of \\(5x^2 - 3x + 10\\).", answer: "\\(2\\)" },
        { prompt: "Find the sum of the zeroes of \\(y^2 - 11y + 4\\).", answer: "\\(11\\)" },
        { prompt: "If one zero of \\(x^2 + (m - 4)x - 9\\) is the negative of the other, find \\(m\\).", answer: "\\(m = 4\\); the polynomial is \\(x^2 - 9\\)" },
        { prompt: "Find the sum and the product of the roots of \\(2x^2 + x + 5 = 0\\).", answer: "Sum \\(-\\dfrac{1}{2}\\), product \\(\\dfrac{5}{2}\\)" },
      ],
      pyqExampleId: "a2c61a29-7fd8-44bc-ba16-8b8c3227d571",
      traps: [
        {
          title: "Losing the minus in the sum",
          body: "For \\(5x^2 - 15x + 2\\), \\(b = -15\\), so the sum is \\(-\\dfrac{-15}{5} = 3\\), not \\(-3\\).",
        },
        {
          title: "Swapping the two rules",
          body: "\\(-\\dfrac{b}{a}\\) is the sum and \\(\\dfrac{c}{a}\\) is the product. Bihar's MCQs print the sum, the product and their negatives side by side, so one slip picks a wrong option.",
        },
        {
          title: "Going by letter, not by position",
          body: "In \\(qx^2 + rx + p\\) the coefficient of \\(x^2\\) is \\(q\\), so the product of the zeroes is \\(\\dfrac{p}{q}\\). Read each letter's place before using the rule.",
        },
        {
          title: "Forgetting to divide by a",
          body: "The product of the zeroes of \\(3x^2 + x - 12\\) is \\(\\dfrac{-12}{3} = -4\\), not \\(-12\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpo-symmetric-values",
      name: "Values like α² + β² without finding the zeroes",
      intuition:
        "Some MCQs ask for a mix of the two zeroes. Rewrite the mix using only the sum and the product, then put in the two numbers you read from the coefficients.",
      definition:
        "- First find \\(\\alpha + \\beta = -\\dfrac{b}{a}\\) and \\(\\alpha\\beta = \\dfrac{c}{a}\\).\n" +
        "- \\(\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta\\)\n" +
        "- \\((\\alpha + k)(\\beta + k) = \\alpha\\beta + k(\\alpha + \\beta) + k^2\\)\n" +
        "- \\(\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta}\\)\n" +
        "- **Tidy the polynomial first.** If it is printed with brackets, open them and collect the terms into \\(ax^2 + bx + c\\) before reading a, b and c.",
      formula: {
        label: "Rewriting in terms of the sum and product",
        latex: "\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta",
      },
      authoredExample: {
        prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the zeroes of \\(2x^2 - 6x + 1\\), find \\(\\alpha^2 + \\beta^2\\) and \\(\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta}\\).",
        steps: [
          "\\(\\alpha + \\beta = -\\dfrac{-6}{2} = 3\\) and \\(\\alpha\\beta = \\dfrac{1}{2}\\).",
          "\\(\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = 9 - 2 \\times \\dfrac{1}{2} = 8\\).",
          "\\(\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta} = 3 \\div \\dfrac{1}{2} = 6\\).",
        ],
        answer: "\\(8\\) and \\(6\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the zeroes of \\(x^2 + 2(x - 3) + 1\\), find \\((\\alpha + 2)(\\beta + 2)\\).",
        steps: [
          "Open the bracket: \\(x^2 + 2x - 6 + 1 = x^2 + 2x - 5\\).",
          "\\(\\alpha + \\beta = -2\\) and \\(\\alpha\\beta = -5\\).",
          "\\((\\alpha + 2)(\\beta + 2) = \\alpha\\beta + 2(\\alpha + \\beta) + 4 = -5 - 4 + 4 = -5\\).",
        ],
        answer: "\\(-5\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the zeroes of \\(x^2 - 7x + 12\\), find \\(\\alpha^2 + \\beta^2\\).", answer: "\\(25\\)" },
        { prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the zeroes of \\(x^2 + 4x + 2\\), find \\(\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta}\\).", answer: "\\(-2\\)" },
        { prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the zeroes of \\(x^2 - 5x - 6\\), find \\((\\alpha - 1)(\\beta - 1)\\).", answer: "\\(-10\\)" },
      ],
      pyqExampleId: "0142858f-a35f-46e9-98ed-3f55336fc282",
      traps: [
        {
          title: "Squaring the sum and stopping",
          body: "\\((\\alpha + \\beta)^2 = \\alpha^2 + 2\\alpha\\beta + \\beta^2\\). Leave out the \\(-2\\alpha\\beta\\) and the answer is too big by \\(2\\alpha\\beta\\).",
        },
        {
          title: "Reading c from an untidy polynomial",
          body: "Open the brackets first. \\(x^2 - 4(x - 2) + 1 = x^2 - 4x + 9\\), so the product of the zeroes is 9, not 1.",
        },
        {
          title: "Squaring only the top of a fraction",
          body: "If \\(\\alpha + \\beta = \\dfrac{4}{7}\\), then \\((\\alpha + \\beta)^2 = \\dfrac{16}{49}\\). Square the top and the bottom.",
        },
      ],
    },
  ],
};
