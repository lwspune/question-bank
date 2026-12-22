import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_VA_COMPONENTS_NOTE: SubtopicNote = {
  subtopicName: "Components and Direction Cosines",
  title: "Components and Direction Cosines",
  oneLineDefinition:
    "A point P(x, y, z) has position vector xi + yj + zk, whose length is the square root of x² + y² + z², and the components divided by that length are the direction cosines.",
  whyItMatters:
    "2 questions, both one-mark MCQs: the direction cosines of i − j + 2k (2025), and a two-statement item in 2026 Exam 2 that checked one magnitude and the formula for the magnitude of xi + yj + zk. Each takes one line, and each has options built from a common slip.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamva-position",
      name: "Position vector, components and magnitude",
      intuition:
        "To reach P(x, y, z) from the origin, go x along the x-axis, y along the y-axis and z along the z-axis. Those three moves are the components, and the straight-line distance is Pythagoras used twice.",
      definition:
        "- The **position vector** of \\(P(x, y, z)\\) is \\(\\overrightarrow{OP} = \\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}\\).\n" +
        "- \\(x, y, z\\) are its **scalar components**; \\(x\\hat{i}, y\\hat{j}, z\\hat{k}\\) are its **vector components**.\n" +
        "- Its magnitude is \\(|\\vec{r}| = \\sqrt{x^2 + y^2 + z^2}\\). Without the root you have \\(|\\vec{r}|^2\\), not \\(|\\vec{r}|\\).\n" +
        "- The vector from \\(P_1(x_1, y_1, z_1)\\) to \\(P_2(x_2, y_2, z_2)\\) is \\((x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}\\): end minus start.\n" +
        "- Two vectors are equal exactly when their matching components are equal.",
      formula: {
        label: "Position vector and its length",
        latex: "\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}, \\quad |\\vec{r}| = \\sqrt{x^2 + y^2 + z^2}",
      },
      authoredExample: {
        prompt: "Find the vector joining \\(P(2, -1, 3)\\) to \\(Q(5, 3, 3)\\) and its magnitude.",
        steps: [
          "End minus start: \\(\\overrightarrow{PQ} = (5 - 2)\\hat{i} + (3 + 1)\\hat{j} + (3 - 3)\\hat{k} = 3\\hat{i} + 4\\hat{j}\\).",
          "\\(|\\overrightarrow{PQ}| = \\sqrt{9 + 16 + 0} = \\sqrt{25} = 5\\).",
        ],
        answer: "\\(\\overrightarrow{PQ} = 3\\hat{i} + 4\\hat{j}\\), magnitude 5",
      },
      selfCheckExample: {
        prompt: "Write the scalar and vector components of the position vector of the point \\((-3, 0, 5)\\).",
        steps: ["The position vector is \\(-3\\hat{i} + 0\\hat{j} + 5\\hat{k}\\)."],
        answer: "Scalar components \\(-3, 0, 5\\); vector components \\(-3\\hat{i}, 0\\hat{j}, 5\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(|-6\\hat{i} + 2\\hat{j} + 3\\hat{k}|\\).", answer: "7, since \\(36 + 4 + 9 = 49\\)" },
        { prompt: "Find the vector from \\(A(1, 2, -2)\\) to \\(B(-1, 4, 0)\\) and its magnitude.", answer: "\\(-2\\hat{i} + 2\\hat{j} + 2\\hat{k}\\), magnitude \\(2\\sqrt{3}\\)" },
      ],
      pyqExampleId: "547f1a1b-c717-4b61-82f9-d971c4307d52",
      traps: [
        {
          title: "Forgetting the square root",
          body: "\\(x^2 + y^2 + z^2\\) is the square of the magnitude. For \\(2\\hat{i} - 2\\hat{j} + \\hat{k}\\) the magnitude is \\(\\sqrt{9} = 3\\), not 9. A statement that leaves out the root is false.",
        },
        {
          title: "Start minus end",
          body: "The vector from P to Q is Q minus P. Subtracting the other way gives \\(\\overrightarrow{QP}\\), the same length with every sign reversed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamva-dc",
      name: "Direction cosines and direction ratios",
      intuition:
        "A direction in space is fixed by the three angles it makes with the axes. Their cosines turn out to be just the components divided by the length, so you never need to measure an angle.",
      definition:
        "- If \\(\\vec{r}\\) makes angles \\(\\alpha, \\beta, \\gamma\\) with the positive x, y and z axes, then \\(l = \\cos\\alpha\\), \\(m = \\cos\\beta\\), \\(n = \\cos\\gamma\\) are its **direction cosines**.\n" +
        "- For \\(\\vec{a} = a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}\\): \\(l = \\dfrac{a_1}{|\\vec{a}|}\\), \\(m = \\dfrac{a_2}{|\\vec{a}|}\\), \\(n = \\dfrac{a_3}{|\\vec{a}|}\\). Each keeps the sign of its component.\n" +
        "- \\(l^2 + m^2 + n^2 = 1\\) always. Any numbers proportional to \\(l, m, n\\), such as \\(a_1, a_2, a_3\\), are **direction ratios**; their squares need not add to 1.\n" +
        "- The unit vector along \\(\\vec{a}\\) is \\(l\\hat{i} + m\\hat{j} + n\\hat{k}\\).",
      formula: {
        label: "Direction cosines",
        latex: "l = \\frac{a_1}{|\\vec{a}|},\\; m = \\frac{a_2}{|\\vec{a}|},\\; n = \\frac{a_3}{|\\vec{a}|}, \\quad l^2 + m^2 + n^2 = 1",
        symbols: [
          { symbol: "\\(l, m, n\\)", meaning: "cosines of the angles with the x, y and z axes" },
          { symbol: "\\(a_1, a_2, a_3\\)", meaning: "the components, which are also direction ratios" },
        ],
      },
      authoredExample: {
        prompt: "Find the direction cosines of \\(\\vec{a} = 6\\hat{i} - 2\\hat{j} + 9\\hat{k}\\).",
        steps: [
          "\\(|\\vec{a}| = \\sqrt{36 + 4 + 81} = \\sqrt{121} = 11\\).",
          "Divide each component by 11, keeping its sign.",
          "Check: \\(\\dfrac{36 + 4 + 81}{121} = 1\\).",
        ],
        answer: "\\(\\dfrac{6}{11}, -\\dfrac{2}{11}, \\dfrac{9}{11}\\)",
      },
      selfCheckExample: {
        prompt: "A vector makes angles \\(90^\\circ\\), \\(60^\\circ\\) and \\(30^\\circ\\) with the x, y and z axes. Write its direction cosines and check them.",
        steps: ["\\(\\cos 90^\\circ = 0\\), \\(\\cos 60^\\circ = \\dfrac{1}{2}\\), \\(\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}\\); and \\(0 + \\dfrac{1}{4} + \\dfrac{3}{4} = 1\\)."],
        answer: "\\(0, \\dfrac{1}{2}, \\dfrac{\\sqrt{3}}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the direction cosines of the vector from \\(A(1, -2, 3)\\) to \\(B(3, -1, 1)\\).", answer: "\\(\\dfrac{2}{3}, \\dfrac{1}{3}, -\\dfrac{2}{3}\\)" },
        { prompt: "Can \\(\\dfrac{1}{2}, \\dfrac{1}{2}, \\dfrac{1}{2}\\) be the direction cosines of a vector?", answer: "No. Their squares add up to \\(\\dfrac{3}{4}\\), not 1" },
      ],
      pyqExampleId: "d0aea78e-95d1-431d-8b52-25a9fe249712",
      traps: [
        {
          title: "Dividing without the root",
          body: "The divisor is the magnitude, \\(\\sqrt{121} = 11\\) for \\(6\\hat{i} - 2\\hat{j} + 9\\hat{k}\\). Dividing by 121 gives numbers whose squares do not add to 1, so they are not direction cosines.",
        },
        {
          title: "Losing a minus sign",
          body: "A negative component gives a negative direction cosine: the vector makes an obtuse angle with that axis. Options that show every cosine positive are a different direction.",
        },
        {
          title: "Ratios given as cosines",
          body: "6, −2, 9 are direction ratios. A question asking for direction cosines wants them divided by the magnitude.",
        },
      ],
    },
  ],
};
