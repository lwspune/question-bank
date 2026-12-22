import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PO_DEGREE_NOTE: SubtopicNote = {
  subtopicName: "Geometrical Meaning of the Zeroes of a Polynomial",
  title: "Polynomials, Degree and What a Zero Means",
  oneLineDefinition:
    "A polynomial has only whole-number powers of x, its degree is the highest power, and a zero is a value k with p(k) = 0, seen on the graph where the curve meets the x-axis.",
  whyItMatters:
    "7 questions, all Section A MCQs. Two ask which expression is not a polynomial (2024 and 2025), two ask the degree of a product of two polynomials (2024 and 2025), and three use what a zero means: the zeroes of x² − 11 (2024), the value of k when −4 is a zero (2025) and the factor that the zero 2 gives (2025). No Bihar paper of 2024 to 2026 printed a graph to read zeroes from.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btmpo-polynomial-test",
      name: "Is it a polynomial?",
      intuition:
        "A polynomial is built only from whole-number powers of x. A negative power or a fraction power breaks the rule, and one such term is enough to spoil the whole expression.",
      definition:
        "- A **polynomial** in x is a sum of terms like \\(a x^n\\), where every power \\(n\\) is a **whole number** (0, 1, 2, 3 and so on).\n" +
        "- The **coefficients** can be any real numbers. Fractions such as \\(\\dfrac{2}{7}\\) and surds such as \\(\\sqrt{3}\\) are allowed.\n" +
        "- \\(\\dfrac{5}{x} = 5x^{-1}\\) has the power \\(-1\\). So an expression with x in a denominator is **not** a polynomial.\n" +
        "- \\(\\sqrt{x} = x^{1/2}\\) has a fraction power, so \\(\\sqrt{x} + 1\\) is **not** a polynomial. But \\(\\sqrt{3}\\,x\\) is one: there the root sits on the number, not on x.\n" +
        "- A plain number such as 9 is a **constant polynomial**.",
      table: {
        columns: ["Expression", "Polynomial?", "Reason"],
        rows: [
          { cells: ["\\(\\sqrt{3}x^2 - 6\\)", "Yes", "A surd coefficient is allowed"] },
          { cells: ["\\(\\dfrac{2}{5}x^3 + x - 1\\)", "Yes", "Fraction coefficients are allowed"] },
          {
            cells: ["\\(x - \\dfrac{6}{x}\\)", "No", "\\(\\dfrac{6}{x} = 6x^{-1}\\), a negative power"],
            pyqExampleId: "8241f1ec-1aeb-41a7-9c85-599f695f5b30",
            noteAmber: "Board 2024 and 2025 MCQs: the odd one out was x plus a number over x, beside polynomials with surd and fraction coefficients.",
          },
          { cells: ["\\(2\\sqrt{x} + 7\\)", "No", "\\(\\sqrt{x} = x^{1/2}\\), a fraction power"] },
          { cells: ["\\(9\\)", "Yes", "A constant polynomial"] },
        ],
      },
      practiceSet: [
        { prompt: "Is \\(y^2 - \\dfrac{1}{y^2}\\) a polynomial? Give a reason.", answer: "No: \\(\\dfrac{1}{y^2} = y^{-2}\\) has a negative power" },
        { prompt: "Is \\(\\dfrac{x^2}{5} + \\sqrt{11}\\) a polynomial? Give a reason.", answer: "Yes: the powers of x are whole numbers; only the coefficients are a fraction and a surd" },
        { prompt: "Is \\(x^3 + x^{3/2}\\) a polynomial? Give a reason.", answer: "No: the power \\(\\tfrac{3}{2}\\) is not a whole number" },
      ],
      pyqExampleId: "5121f45d-112a-4c45-a807-0af19fef5888",
      traps: [
        {
          title: "Thinking a surd or fraction coefficient spoils it",
          body: "\\(\\sqrt{2}x^2 + \\dfrac{1}{3}\\) is a polynomial. Only the powers of x must be whole numbers; the numbers in front can be any real numbers.",
        },
        {
          title: "Missing x in a denominator",
          body: "\\(\\dfrac{7}{x}\\) looks harmless, but it is \\(7x^{-1}\\). One such term makes the whole expression not a polynomial.",
        },
        {
          title: "Mixing up a root on the number with a root on x",
          body: "\\(\\sqrt{5}\\,x\\) is a polynomial of degree 1, but \\(\\sqrt{5x} = \\sqrt{5}\\,x^{1/2}\\) is not a polynomial.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpo-degree-product",
      name: "Degree, and the degree of a product",
      intuition:
        "When two polynomials are multiplied, the biggest term comes from multiplying their two biggest terms. So you never need to open all the brackets to find the degree.",
      definition:
        "- The **degree** of a polynomial is the **highest power** of x in it.\n" +
        "- Degree 1 is a **linear** polynomial, degree 2 a **quadratic** and degree 3 a **cubic**. A non-zero constant has degree 0.\n" +
        "- Find the **leading term** (the one with the highest power) wherever it is printed. In \\(6 + x - 2x^5\\) it is \\(-2x^5\\), so the degree is 5.\n" +
        "- For a **product**, multiply the leading terms: \\(x^m \\times x^n = x^{m+n}\\). So the degree of the product is the **sum** of the degrees.\n" +
        "- For a **power** of one polynomial, multiply: \\((x^2 + 1)^3\\) has degree \\(2 \\times 3 = 6\\).",
      formula: {
        label: "Degree of a product",
        latex: "\\deg\\big(p(x)\\,q(x)\\big) = \\deg p(x) + \\deg q(x)",
        symbols: [
          { symbol: "\\(\\deg p(x)\\)", meaning: "the highest power of x in p(x)" },
        ],
      },
      authoredExample: {
        prompt: "Find the degree of \\((9 - x^8 + 2x)(x^4 + 8x - 1)\\).",
        steps: [
          "The leading term of \\(9 - x^8 + 2x\\) is \\(-x^8\\), so its degree is 8.",
          "The leading term of \\(x^4 + 8x - 1\\) is \\(x^4\\), so its degree is 4.",
          "The highest term of the product is \\(-x^8 \\times x^4 = -x^{12}\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "Find the degree of \\((7x^2 + 9)(x^8 - x + 10)\\).",
        steps: [
          "The leading terms are \\(7x^2\\) and \\(x^8\\).",
          "\\(7x^2 \\times x^8 = 7x^{10}\\), so the degree is \\(2 + 8 = 10\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Find the degree of \\((x^9 - 2)(7x^7 + x)\\).", answer: "16" },
        { prompt: "Find the degree of \\((x^2 - 4x)^4\\).", answer: "8" },
        { prompt: "What name is given to a polynomial of degree 2?", answer: "A quadratic polynomial" },
      ],
      pyqExampleId: "38117b53-0a23-429a-afc5-9f50c69bb21c",
      traps: [
        {
          title: "Multiplying the degrees",
          body: "For \\((x^4 + 1)(x^3 - x)\\) the degree is \\(4 + 3 = 7\\), not \\(4 \\times 3 = 12\\). Powers add when terms are multiplied.",
        },
        {
          title: "Taking the first printed term as the leading term",
          body: "In \\(5 - x + 8x^4\\) the highest power is printed last. The degree is 4, not 0.",
        },
        {
          title: "Adding degrees in a sum",
          body: "For a sum such as \\((x^5 + 2) + (x^3 - 1)\\) the degree is 5, not 8. Only a product adds the degrees.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpo-what-zero-means",
      name: "A zero, its factor and its graph",
      intuition:
        "A zero is a value of x that makes the polynomial equal to 0. Put it in and the answer must come out 0. That one fact finds a missing coefficient and a factor.",
      definition:
        "- A real number \\(k\\) is a **zero** of \\(p(x)\\) when \\(p(k) = 0\\).\n" +
        "- **On the graph** of \\(y = p(x)\\), the zeroes are the x-coordinates of the points where the graph meets the x-axis.\n" +
        "- A polynomial of degree \\(n\\) has **at most** \\(n\\) zeroes: a quadratic at most 2, a cubic at most 3. The graph of a quadratic is a **parabola**, and that of a linear polynomial a **straight line**.\n" +
        "- **An unknown coefficient:** if \\(k\\) is a zero, put \\(x = k\\), set the value equal to 0 and solve for the unknown.\n" +
        "- **A zero gives a factor:** if \\(k\\) is a zero, then \\((x - k)\\) is a factor. The zero \\(-5\\) gives the factor \\((x + 5)\\).\n" +
        "- **No x term:** \\(x^2 - m = 0\\) gives \\(x = \\sqrt{m}\\) or \\(x = -\\sqrt{m}\\).",
      formula: {
        label: "Zero of a polynomial",
        latex: "p(k) = 0 \\;\\Rightarrow\\; k \\text{ is a zero of } p(x) \\text{ and } (x - k) \\text{ is a factor}",
      },
      authoredExample: {
        prompt: "If \\(3\\) is a zero of \\(x^2 + mx - 15\\), find \\(m\\) and the other zero.",
        steps: [
          "Since 3 is a zero, \\(p(3) = 0\\): \\(9 + 3m - 15 = 0\\).",
          "\\(3m = 6\\), so \\(m = 2\\).",
          "The polynomial is \\(x^2 + 2x - 15 = (x - 3)(x + 5)\\).",
          "So the other zero is \\(-5\\).",
        ],
        answer: "\\(m = 2\\); the other zero is \\(-5\\)",
      },
      selfCheckExample: {
        prompt: "Find the zeroes of \\(x^2 - 13\\).",
        steps: [
          "\\(x^2 - 13 = 0\\) gives \\(x^2 = 13\\).",
          "So \\(x = \\sqrt{13}\\) or \\(x = -\\sqrt{13}\\).",
        ],
        answer: "\\(\\sqrt{13}\\) and \\(-\\sqrt{13}\\)",
      },
      practiceSet: [
        { prompt: "If \\(-1\\) is a zero of \\(2x^2 + kx - 5\\), find \\(k\\).", answer: "\\(k = -3\\)" },
        { prompt: "One zero of a polynomial \\(p(x)\\) is \\(\\dfrac{1}{2}\\). Write one factor of \\(p(x)\\).", answer: "\\(x - \\dfrac{1}{2}\\), or \\(2x - 1\\)" },
        { prompt: "At most how many zeroes can a polynomial of degree 4 have?", answer: "4" },
        { prompt: "Name the curve that is the graph of a quadratic polynomial.", answer: "A parabola" },
      ],
      pyqExampleId: "20115198-1c9b-4b5c-8c5b-33fa75cbf060",
      traps: [
        {
          title: "Getting the sign of the factor wrong",
          body: "The zero \\(-7\\) gives the factor \\(x - (-7) = x + 7\\), not \\(x - 7\\).",
        },
        {
          title: "Dropping the negative root",
          body: "\\(x^2 - 17 = 0\\) has two zeroes, \\(\\sqrt{17}\\) and \\(-\\sqrt{17}\\). Writing only \\(\\sqrt{17}\\), or writing 17 and \\(-17\\), loses the mark.",
        },
        {
          title: "Squaring a negative zero carelessly",
          body: "Putting \\(x = -2\\) in \\(x^2\\) gives \\(+4\\). In \\((m + 1)x^2\\) that term becomes \\(4(m + 1)\\), not \\(-4(m + 1)\\).",
        },
      ],
    },
  ],
};
