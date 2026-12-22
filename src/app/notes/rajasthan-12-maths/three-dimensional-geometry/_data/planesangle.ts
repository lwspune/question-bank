import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_TG_PLANESANGLE_NOTE: SubtopicNote = {
  subtopicName: "Angle Between Two Planes",
  title: "Angle Between Two Planes",
  oneLineDefinition:
    "The angle between two planes is the angle between their normals, found from the dot product of the two normals over the product of their lengths.",
  whyItMatters:
    "1 question: a 2023 written answer asking the angle between two planes given in vector form. The present NCERT book has dropped the plane and only the 2023 paper here asked this, so one clean method is enough.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmtg-planetilt",
      name: "Angle between two planes from their normals",
      intuition:
        "Tilt one sheet of card against another and the arrows standing out of them tilt by the same amount. So the angle between two planes is read off their normals, using the same cosine rule as for two lines. The constants on the right side only slide each plane along, so they never enter.",
      definition:
        "- The present NCERT book drops the plane; Rajasthan asked this in 2023.\n" +
        "- For \\(\\vec{r} \\cdot \\vec{n_1} = d_1\\) and \\(\\vec{r} \\cdot \\vec{n_2} = d_2\\): \\(\\cos\\theta = \\dfrac{|\\vec{n_1} \\cdot \\vec{n_2}|}{|\\vec{n_1}|\\,|\\vec{n_2}|}\\).\n" +
        "- In Cartesian form, the normals are the coefficients of x, y and z in each equation.\n" +
        "- A zero dot product means the planes are perpendicular.\n" +
        "- A cosine that is not a standard value is left as \\(\\theta = \\cos^{-1}(\\ldots)\\).",
      formula: {
        label: "Angle between two planes",
        latex: "\\cos\\theta = \\frac{|\\vec{n_1} \\cdot \\vec{n_2}|}{|\\vec{n_1}|\\,|\\vec{n_2}|}",
        symbols: [{ symbol: "\\(\\vec{n_1}, \\vec{n_2}\\)", meaning: "normals to the two planes" }],
      },
      authoredExample: {
        prompt: "Find the angle between the planes \\(\\vec{r} \\cdot (\\hat{i} + 2\\hat{j} + 2\\hat{k}) = 4\\) and \\(\\vec{r} \\cdot (2\\hat{i} - \\hat{j} + 2\\hat{k}) = 1\\).",
        steps: [
          "\\(\\vec{n_1} = \\hat{i} + 2\\hat{j} + 2\\hat{k}\\) and \\(\\vec{n_2} = 2\\hat{i} - \\hat{j} + 2\\hat{k}\\).",
          "\\(\\vec{n_1} \\cdot \\vec{n_2} = 2 - 2 + 4 = 4\\).",
          "\\(|\\vec{n_1}| = \\sqrt{1 + 4 + 4} = 3\\) and \\(|\\vec{n_2}| = \\sqrt{4 + 1 + 4} = 3\\).",
          "\\(\\cos\\theta = \\dfrac{4}{9}\\).",
        ],
        answer: "\\(\\theta = \\cos^{-1}\\left(\\dfrac{4}{9}\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between the planes \\(x + y - z = 2\\) and \\(x - y = 5\\).",
        steps: ["Normals \\(1, 1, -1\\) and \\(1, -1, 0\\); dot product \\(1 - 1 + 0 = 0\\)."],
        answer: "\\(90^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Find the angle between the planes \\(3x + 4z = 7\\) and \\(3y + 4z = 2\\).", answer: "Normals \\(3, 0, 4\\) and \\(0, 3, 4\\): \\(\\cos\\theta = \\dfrac{16}{5 \\times 5} = \\dfrac{16}{25}\\), so \\(\\theta = \\cos^{-1}\\left(\\dfrac{16}{25}\\right)\\)" },
        { prompt: "Find k if the planes \\(2x + ky - z = 3\\) and \\(x - 3y + 4z = 0\\) are perpendicular.", answer: "\\(2 - 3k - 4 = 0\\), so \\(k = -\\dfrac{2}{3}\\)" },
      ],
      pyqExampleId: "a83aaf83-9bca-4b3b-a89d-5f73b79c44c8",
      traps: [
        {
          title: "Bringing in the constants",
          body: "In \\(\\vec{r} \\cdot \\vec{n} = d\\), the number \\(d\\) tells where the plane is, not how it is tilted. Only the two normals enter the angle.",
        },
        {
          title: "A negative cosine",
          body: "If \\(\\vec{n_1} \\cdot \\vec{n_2}\\) comes out negative, take its modulus. The board wants the acute angle, so \\(\\cos\\theta\\) is written positive.",
        },
        {
          title: "Stopping at the cosine",
          body: "\"Find the angle\" wants \\(\\theta\\). Finish with \\(\\theta = \\cos^{-1}(\\ldots)\\), or the degree value when the cosine is a standard one.",
        },
      ],
    },
  ],
};
