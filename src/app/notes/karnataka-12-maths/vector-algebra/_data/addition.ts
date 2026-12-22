import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_VA_ADDITION_NOTE: SubtopicNote = {
  subtopicName: "Addition of Vectors",
  title: "Addition of Vectors",
  oneLineDefinition:
    "Vectors add head to tail by the triangle law, and in component form you simply add the matching i, j and k parts.",
  whyItMatters:
    "1 question, a 2-mark answer in 2025: the unit vector parallel to 2a − b + 3c for three vectors given in i, j, k form. It joins two skills, combining vectors component by component and then dividing by the length.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamva-combine",
      name: "Adding vectors and taking multiples in components",
      intuition:
        "Walk from A to B and then from B to C, and you end up where a single walk from A to C would take you. In components the same idea is plain bookkeeping: total the steps along x, then along y, then along z.",
      definition:
        "- **Triangle law**: \\(\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}\\). Round a whole triangle, \\(\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\vec{0}\\).\n" +
        "- **Parallelogram law**: with \\(\\vec{a}\\) and \\(\\vec{b}\\) as adjacent sides from one corner, \\(\\vec{a} + \\vec{b}\\) is the diagonal from that corner. The two laws are equivalent.\n" +
        "- **Difference**: \\(\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})\\).\n" +
        "- Addition is commutative and associative, and \\(\\vec{a} + \\vec{0} = \\vec{a}\\).\n" +
        "- **In components**: \\(\\vec{a} \\pm \\vec{b} = (a_1 \\pm b_1)\\hat{i} + (a_2 \\pm b_2)\\hat{j} + (a_3 \\pm b_3)\\hat{k}\\), and a scalar multiplies every component.\n" +
        "- A unit vector **parallel to** a combination: find the combination first, then divide it by its own magnitude.",
      formula: {
        label: "Sum in components",
        latex: "\\vec{a} \\pm \\vec{b} = (a_1 \\pm b_1)\\hat{i} + (a_2 \\pm b_2)\\hat{j} + (a_3 \\pm b_3)\\hat{k}",
      },
      authoredExample: {
        prompt: "If \\(\\vec{p} = 2\\hat{i} + \\hat{j} - \\hat{k}\\), \\(\\vec{q} = \\hat{i} - 3\\hat{j} + 2\\hat{k}\\) and \\(\\vec{r} = -\\hat{i} + 2\\hat{j} + 4\\hat{k}\\), find the unit vector parallel to \\(\\vec{p} + 2\\vec{q} - \\vec{r}\\).",
        steps: [
          "\\(\\hat{i}\\) part: \\(2 + 2(1) - (-1) = 5\\).",
          "\\(\\hat{j}\\) part: \\(1 + 2(-3) - 2 = -7\\).",
          "\\(\\hat{k}\\) part: \\(-1 + 2(2) - 4 = -1\\).",
          "So \\(\\vec{p} + 2\\vec{q} - \\vec{r} = 5\\hat{i} - 7\\hat{j} - \\hat{k}\\), with magnitude \\(\\sqrt{25 + 49 + 1} = \\sqrt{75} = 5\\sqrt{3}\\).",
          "Divide by \\(5\\sqrt{3}\\).",
        ],
        answer: "\\(\\dfrac{5\\hat{i} - 7\\hat{j} - \\hat{k}}{5\\sqrt{3}}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(3\\vec{u} - 2\\vec{v}\\) for \\(\\vec{u} = \\hat{i} + 2\\hat{k}\\) and \\(\\vec{v} = 2\\hat{i} - \\hat{j} + \\hat{k}\\).",
        steps: ["Component by component: \\(3 - 4\\), \\(0 + 2\\), \\(6 - 2\\)."],
        answer: "\\(-\\hat{i} + 2\\hat{j} + 4\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "In triangle PQR, simplify \\(\\overrightarrow{PQ} + \\overrightarrow{QR} + \\overrightarrow{RP}\\).", answer: "\\(\\vec{0}\\), the zero vector" },
        { prompt: "Find \\(|\\vec{x} - \\vec{y}|\\) for \\(\\vec{x} = 4\\hat{i} + \\hat{j}\\) and \\(\\vec{y} = \\hat{i} - 3\\hat{j} + 2\\hat{k}\\).", answer: "\\(\\sqrt{29}\\), since \\(\\vec{x} - \\vec{y} = 3\\hat{i} + 4\\hat{j} - 2\\hat{k}\\)" },
      ],
      pyqExampleId: "c3c95e79-508f-4ec6-b51c-86dbaa14c3a3",
      traps: [
        {
          title: "Subtracting only part of a vector",
          body: "In \\(\\vec{p} - \\vec{r}\\) every component of \\(\\vec{r}\\) changes sign. A frequent slip changes the \\(\\hat{i}\\) part and copies the \\(\\hat{j}\\) and \\(\\hat{k}\\) parts as they were.",
        },
        {
          title: "Unit vectors added one by one",
          body: "The unit vector parallel to a combination is the combination divided by its own length. Adding the unit vectors of \\(\\vec{p}\\), \\(\\vec{q}\\) and \\(\\vec{r}\\) separately gives a different vector, usually not of length 1.",
        },
        {
          title: "Writing 0 for the zero vector",
          body: "A sum of vectors is a vector, so the sum round a triangle is \\(\\vec{0}\\), not the number 0. A blank on this wants the arrow over the zero.",
        },
      ],
    },
  ],
};
