import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_TG_PLANE_NOTE: SubtopicNote = {
  subtopicName: "Plane",
  title: "Plane",
  oneLineDefinition:
    "A plane is fixed by a point on it and a normal vector n: r · n = d, or a(x − x₁) + b(y − y₁) + c(z − z₁) = 0.",
  whyItMatters:
    "4 questions, all in 2023, and none on the plane since. The plane through (1, 0, −2) perpendicular to the vector (1, 1, −1), in vector and Cartesian form; the plane through three given points; and, asked twice, the plane through the intersection of two given planes and the point (1, 1, 1).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmtg-plane",
      name: "Plane through a point with a given normal",
      intuition:
        "Every line drawn in the plane from the given point is at right angles to the normal. That one dot product being zero is the whole equation.",
      definition:
        "- Through the point \\(\\vec{a}\\) with normal \\(\\vec{n}\\): \\((\\vec{r} - \\vec{a}) \\cdot \\vec{n} = 0\\), that is \\(\\vec{r} \\cdot \\vec{n} = \\vec{a} \\cdot \\vec{n}\\).\n" +
        "- Cartesian, with normal \\(a\\hat{i} + b\\hat{j} + c\\hat{k}\\) through \\((x_1, y_1, z_1)\\): \\(a(x - x_1) + b(y - y_1) + c(z - z_1) = 0\\).\n" +
        "- In \\(ax + by + cz = d\\), the normal has direction ratios a, b, c.\n" +
        "- Through three points A, B, C: take \\(\\vec{n} = \\overrightarrow{AB} \\times \\overrightarrow{AC}\\) and use A as the point.",
      formula: {
        label: "Point and normal",
        latex: "(\\vec{r} - \\vec{a}) \\cdot \\vec{n} = 0",
      },
      authoredExample: {
        prompt: "Find the plane through (2, −1, 1) with normal \\(3\\hat{i} + \\hat{j} - \\hat{k}\\), in both forms.",
        steps: [
          "\\(3(x - 2) + (y + 1) - (z - 1) = 0\\), so \\(3x + y - z = 4\\).",
          "Vector form: \\(\\vec{r} \\cdot (3\\hat{i} + \\hat{j} - \\hat{k}) = 4\\).",
        ],
        answer: "3x + y − z = 4",
      },
      selfCheckExample: {
        prompt: "Give a normal to the plane \\(2x - y + 5z = 7\\).",
        steps: ["Read the coefficients."],
        answer: "\\(2\\hat{i} - \\hat{j} + 5\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the plane through (0, 0, 0), (1, 0, 0) and (0, 1, 0).", answer: "z = 0" },
        { prompt: "Find the plane through (1, 1, 1) with normal \\(\\hat{i} + 2\\hat{j} + 3\\hat{k}\\).", answer: "x + 2y + 3z = 6" },
      ],
      pyqExampleId: "358a73ff-5ccd-42d3-a31c-470a28df7bbf",
      traps: [
        {
          title: "Normal or direction",
          body: "The vector in a plane's equation is perpendicular to the plane, not along it.",
        },
        {
          title: "Three points, one cross product",
          body: "Use two vectors from the same point, \\(\\overrightarrow{AB}\\) and \\(\\overrightarrow{AC}\\), then check the third point in your answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmtg-family",
      name: "Plane through the intersection of two planes",
      intuition:
        "Any point on both planes makes both brackets zero, so it satisfies (first) + λ(second) = 0 for every λ. One extra point fixes λ.",
      definition:
        "- Planes \\(\\vec{r} \\cdot \\vec{n_1} = d_1\\) and \\(\\vec{r} \\cdot \\vec{n_2} = d_2\\).\n" +
        "- Every plane through their line of intersection: \\((\\vec{r} \\cdot \\vec{n_1} - d_1) + \\lambda(\\vec{r} \\cdot \\vec{n_2} - d_2) = 0\\).\n" +
        "- Cartesian: \\((a_1x + b_1y + c_1z - d_1) + \\lambda(a_2x + b_2y + c_2z - d_2) = 0\\).\n" +
        "- Put the given point in to find λ, substitute back and simplify.",
      formula: {
        label: "The family of planes",
        latex: "(\\vec{r} \\cdot \\vec{n_1} - d_1) + \\lambda(\\vec{r} \\cdot \\vec{n_2} - d_2) = 0",
      },
      authoredExample: {
        prompt: "Find the plane through the intersection of \\(x + y = 1\\) and \\(y + z = 2\\) that passes through the origin.",
        steps: [
          "\\((x + y - 1) + \\lambda(y + z - 2) = 0\\). At (0, 0, 0): \\(-1 - 2\\lambda = 0\\), so \\(\\lambda = -\\dfrac{1}{2}\\).",
          "\\(2(x + y - 1) - (y + z - 2) = 0\\).",
        ],
        answer: "2x + y − z = 0",
      },
      selfCheckExample: {
        prompt: "Find λ for the plane through the intersection of \\(x = 1\\) and \\(y = 2\\) that passes through (0, 0, 5).",
        steps: ["\\((0 - 1) + \\lambda(0 - 2) = 0\\)."],
        answer: "\\(\\lambda = -\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "Plane through the intersection of \\(x + y + z = 1\\) and \\(x - y = 0\\) and the point (1, 0, 0).", answer: "λ = 0, so it is x + y + z = 1 itself" },
        { prompt: "Plane through the intersection of \\(x = 0\\) and \\(z = 0\\) and the point (1, 1, 1).", answer: "x − z = 0" },
      ],
      pyqExampleId: "3f217b60-b5e7-4ca6-9f50-bd80259ca7ac",
      traps: [
        {
          title: "Moving d to the wrong side",
          body: "Write each plane as (expression) − d = 0 before adding. \\(\\vec{r} \\cdot \\vec{n_2} = -5\\) gives the bracket \\(\\vec{r} \\cdot \\vec{n_2} + 5\\).",
        },
        {
          title: "Leaving λ in the answer",
          body: "Find λ from the point, substitute it, and clear fractions.",
        },
      ],
    },
  ],
};
