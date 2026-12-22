import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_VA_SECTION_NOTE: SubtopicNote = {
  subtopicName: "Section Formula",
  title: "Section Formula",
  oneLineDefinition:
    "The point dividing the join of two points in a given ratio has a position vector that is a weighted average of the two end points, each weighted by the part of the ratio next to the other end.",
  whyItMatters:
    "3 questions, one of each size. 2024 set a 2-mark answer: the point dividing PQ internally in the ratio 2 : 1, with P and Q given in terms of two vectors a and b. 2026 Exam 1 asked the midpoint of two points as an MCQ, and 2026 Exam 2 asked for the 3-mark proof of the internal section formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamva-sectionproof",
      name: "Proving the section formula",
      intuition:
        "If R splits PQ in the ratio m : n, then the piece from P to R and the piece from R to Q point the same way, and n copies of the first equal m copies of the second. That one vector equation, written with position vectors, is the whole proof.",
      definition:
        "Let P and Q have position vectors \\(\\vec{a}\\) and \\(\\vec{b}\\) from the origin O, and let R, with position vector \\(\\vec{r}\\), divide PQ internally in the ratio \\(m : n\\).\n" +
        "- Internally means R lies between P and Q with \\(\\dfrac{PR}{RQ} = \\dfrac{m}{n}\\), so \\(n\\,PR = m\\,RQ\\) as lengths.\n" +
        "- \\(\\overrightarrow{PR}\\) and \\(\\overrightarrow{RQ}\\) have the same direction, so \\(n\\,\\overrightarrow{PR} = m\\,\\overrightarrow{RQ}\\) as vectors.\n" +
        "- By the triangle law, \\(\\overrightarrow{PR} = \\vec{r} - \\vec{a}\\) and \\(\\overrightarrow{RQ} = \\vec{b} - \\vec{r}\\).\n" +
        "- So \\(n(\\vec{r} - \\vec{a}) = m(\\vec{b} - \\vec{r})\\), which gives \\((m + n)\\vec{r} = m\\vec{b} + n\\vec{a}\\).\n" +
        "- Hence \\(\\vec{r} = \\dfrac{m\\vec{b} + n\\vec{a}}{m + n}\\).\n" +
        "- **Externally** (R on PQ produced, \\(\\dfrac{PR}{QR} = \\dfrac{m}{n}\\)): \\(\\vec{r} = \\dfrac{m\\vec{b} - n\\vec{a}}{m - n}\\). **Midpoint** (\\(m = n\\)): \\(\\vec{r} = \\dfrac{\\vec{a} + \\vec{b}}{2}\\).",
      formula: {
        label: "Section formula, internal",
        latex: "\\vec{r} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}",
        symbols: [
          { symbol: "\\(\\vec{a}, \\vec{b}\\)", meaning: "position vectors of the first and second end points" },
          { symbol: "\\(m : n\\)", meaning: "the ratio, first part next to the first end point" },
        ],
      },
      authoredExample: {
        prompt: "Show that the point R dividing the join of A and B (position vectors \\(\\vec{a}\\) and \\(\\vec{b}\\)) externally in the ratio \\(m : n\\) has position vector \\(\\dfrac{m\\vec{b} - n\\vec{a}}{m - n}\\).",
        steps: [
          "Let \\(\\overrightarrow{OR} = \\vec{r}\\). Externally means R lies on AB produced with \\(\\dfrac{AR}{BR} = \\dfrac{m}{n}\\), so \\(n\\,AR = m\\,BR\\).",
          "\\(\\overrightarrow{AR}\\) and \\(\\overrightarrow{BR}\\) point the same way, so \\(n\\,\\overrightarrow{AR} = m\\,\\overrightarrow{BR}\\).",
          "\\(\\overrightarrow{AR} = \\vec{r} - \\vec{a}\\) and \\(\\overrightarrow{BR} = \\vec{r} - \\vec{b}\\), so \\(n(\\vec{r} - \\vec{a}) = m(\\vec{r} - \\vec{b})\\).",
          "\\(n\\vec{r} - n\\vec{a} = m\\vec{r} - m\\vec{b}\\).",
          "\\(m\\vec{b} - n\\vec{a} = (m - n)\\vec{r}\\).",
          "\\(\\vec{r} = \\dfrac{m\\vec{b} - n\\vec{a}}{m - n}\\). Hence proved.",
        ],
        answer: "\\(\\vec{r} = \\dfrac{m\\vec{b} - n\\vec{a}}{m - n}\\)",
      },
      selfCheckExample: {
        prompt: "Using the internal section formula, show that the midpoint of the join of points with position vectors \\(\\vec{a}\\) and \\(\\vec{b}\\) has position vector \\(\\dfrac{\\vec{a} + \\vec{b}}{2}\\).",
        steps: ["A midpoint divides in the ratio \\(1 : 1\\): put \\(m = n\\), so \\(\\vec{r} = \\dfrac{m\\vec{b} + m\\vec{a}}{2m}\\)."],
        answer: "\\(\\vec{r} = \\dfrac{\\vec{a} + \\vec{b}}{2}\\)",
      },
      practiceSet: [
        { prompt: "A point divides the join of A and B (position vectors \\(\\vec{a}\\) and \\(\\vec{b}\\)) internally in the ratio \\(3 : 4\\). Write its position vector.", answer: "\\(\\dfrac{3\\vec{b} + 4\\vec{a}}{7}\\)" },
        { prompt: "C is the midpoint of AB, where A, B, C have position vectors \\(\\vec{a}\\), \\(\\vec{b}\\), \\(\\vec{c}\\). Write \\(\\vec{b}\\) in terms of \\(\\vec{a}\\) and \\(\\vec{c}\\).", answer: "\\(\\vec{b} = 2\\vec{c} - \\vec{a}\\)" },
      ],
      pyqExampleId: "a818ab8b-1ed9-4f6b-a2c5-3a704d57cb8c",
      traps: [
        {
          title: "m with the wrong end",
          body: "In the ratio \\(m : n\\) from A to B, m multiplies the position vector of B, the far end, and n multiplies that of A. Writing \\(\\dfrac{m\\vec{a} + n\\vec{b}}{m + n}\\) is the commonest slip, and it gives the point dividing in the ratio \\(n : m\\).",
        },
        {
          title: "Turning lengths into vectors without a reason",
          body: "\\(\\dfrac{PR}{RQ} = \\dfrac{m}{n}\\) is about lengths. A full-marks proof says why \\(n\\,\\overrightarrow{PR} = m\\,\\overrightarrow{RQ}\\) holds for the vectors: the two pieces point the same way. Leaving that line out costs a step mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamva-divide",
      name: "Using the section formula and the midpoint",
      intuition:
        "Write down which point is first, which is second and the ratio, then substitute. With coordinates, do the same thing to x, to y and to z separately.",
      definition:
        "- Internal: \\(\\vec{r} = \\dfrac{m\\vec{b} + n\\vec{a}}{m + n}\\). External: \\(\\vec{r} = \\dfrac{m\\vec{b} - n\\vec{a}}{m - n}\\).\n" +
        "- In coordinates, the point dividing the join of \\((x_1, y_1, z_1)\\) and \\((x_2, y_2, z_2)\\) internally in the ratio \\(m : n\\) is \\(\\left(\\dfrac{mx_2 + nx_1}{m + n}, \\dfrac{my_2 + ny_1}{m + n}, \\dfrac{mz_2 + nz_1}{m + n}\\right)\\).\n" +
        "- Midpoint: average each coordinate, \\(\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}, \\dfrac{z_1 + z_2}{2}\\right)\\), and write it as \\(x\\hat{i} + y\\hat{j} + z\\hat{k}\\).\n" +
        "- When the end points are given in terms of \\(\\vec{a}\\) and \\(\\vec{b}\\), collect the \\(\\vec{a}\\) terms and the \\(\\vec{b}\\) terms separately.",
      formula: {
        label: "Midpoint",
        latex: "\\vec{r} = \\frac{\\vec{a} + \\vec{b}}{2}",
      },
      authoredExample: {
        prompt: "Points A and B have position vectors \\(4\\vec{a} + \\vec{b}\\) and \\(\\vec{a} - 2\\vec{b}\\). Find the position vector of the point dividing AB in the ratio \\(3 : 1\\) (i) internally, (ii) externally.",
        steps: [
          "(i) \\(\\vec{r} = \\dfrac{3(\\vec{a} - 2\\vec{b}) + 1(4\\vec{a} + \\vec{b})}{3 + 1} = \\dfrac{3\\vec{a} - 6\\vec{b} + 4\\vec{a} + \\vec{b}}{4}\\).",
          "\\(= \\dfrac{7\\vec{a} - 5\\vec{b}}{4}\\).",
          "(ii) \\(\\vec{r} = \\dfrac{3(\\vec{a} - 2\\vec{b}) - 1(4\\vec{a} + \\vec{b})}{3 - 1} = \\dfrac{3\\vec{a} - 6\\vec{b} - 4\\vec{a} - \\vec{b}}{2}\\).",
          "\\(= \\dfrac{-\\vec{a} - 7\\vec{b}}{2}\\).",
        ],
        answer: "(i) \\(\\dfrac{7\\vec{a} - 5\\vec{b}}{4}\\), (ii) \\(-\\dfrac{\\vec{a} + 7\\vec{b}}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the position vector of the midpoint of the join of \\(A(-1, 4, 2)\\) and \\(B(5, 0, -6)\\).",
        steps: ["Average each coordinate: \\(\\dfrac{-1 + 5}{2}\\), \\(\\dfrac{4 + 0}{2}\\), \\(\\dfrac{2 - 6}{2}\\)."],
        answer: "\\(2\\hat{i} + 2\\hat{j} - 2\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the position vector of the point dividing the join of \\((1, -2, 3)\\) and \\((7, 4, -3)\\) internally in the ratio \\(1 : 2\\).", answer: "\\(3\\hat{i} + \\hat{k}\\), the point \\((3, 0, 1)\\)" },
        { prompt: "The midpoint of AB has position vector \\(2\\hat{i} - \\hat{j} + 3\\hat{k}\\) and A has position vector \\(\\hat{i} + \\hat{j} + \\hat{k}\\). Find the position vector of B.", answer: "\\(3\\hat{i} - 3\\hat{j} + 5\\hat{k}\\)" },
      ],
      pyqExampleId: "a4fe9091-8c8c-4c72-80af-a052d9852880",
      traps: [
        {
          title: "External with plus signs",
          body: "The external formula has a minus in the numerator and \\(m - n\\) below. Using the internal formula for an external point puts R between the two points, which it never is.",
        },
        {
          title: "A sign lost in the midpoint",
          body: "Average each coordinate with its sign. For z-coordinates 2 and −6 the midpoint has z = −2, not 4. In an MCQ the options differ by exactly such a sign.",
        },
        {
          title: "Leaving the answer unsimplified",
          body: "Collect like terms: \\(3\\vec{a} + 4\\vec{a} = 7\\vec{a}\\) and \\(-6\\vec{b} + \\vec{b} = -5\\vec{b}\\). The last line should be one fraction with each vector written once.",
        },
      ],
    },
  ],
};
