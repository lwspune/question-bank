import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_TG_PLANEFORM_NOTE: SubtopicNote = {
  subtopicName: "Plane",
  title: "Plane",
  oneLineDefinition:
    "A plane ax + by + cz + d = 0 has its normal along a, b, c, and dividing the equation so the right side is 1 shows the three intercepts it cuts on the axes.",
  whyItMatters:
    "2 questions, both one-mark parts of the 2023 paper: an MCQ asking for the plane with intercepts 2, 3 and 4, and a very short answer asking for the intercepts of 2x + y − z = 5. The present NCERT book has dropped the plane, and of the four Rajasthan papers here only 2023 asked it, so learn the intercept form well and spend little time beyond it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmtg-planenormal",
      name: "The equation of a plane and its normal",
      intuition:
        "A flat sheet in space is fixed by one point on it and one arrow standing straight out of it, the normal. Any point of the plane joined to the fixed point gives a vector lying in the sheet, and that vector is at right angles to the normal. Writing that right angle as a dot product equal to 0 gives the equation.",
      definition:
        "- The present NCERT book drops the plane; Rajasthan asked it in 2023, so this page teaches only what that paper needs.\n" +
        "- The general equation is \\(ax + by + cz + d = 0\\); the normal has direction ratios \\(a, b, c\\), and \\(d\\) only says where the plane sits.\n" +
        "- The plane through \\((x_1, y_1, z_1)\\) with normal ratios \\(a, b, c\\) is \\(a(x - x_1) + b(y - y_1) + c(z - z_1) = 0\\).\n" +
        "- In vector form, \\(\\vec{r} \\cdot \\vec{n} = d\\) is the plane with normal \\(\\vec{n}\\).\n" +
        "- A missing variable has coefficient 0: the normal to \\(3x - 5z = 2\\) is \\(3, 0, -5\\).",
      formula: {
        label: "Plane through a point with a given normal",
        latex: "a(x - x_1) + b(y - y_1) + c(z - z_1) = 0",
      },
      authoredExample: {
        prompt: "Find the plane through \\((1, -2, 3)\\) whose normal has direction ratios \\(2, 1, -4\\).",
        steps: [
          "\\(2(x - 1) + 1(y + 2) - 4(z - 3) = 0\\).",
          "Expand: \\(2x - 2 + y + 2 - 4z + 12 = 0\\).",
        ],
        answer: "\\(2x + y - 4z + 12 = 0\\)",
      },
      selfCheckExample: {
        prompt: "Does the point \\((1, 1, 1)\\) lie on the plane \\(x + 2y - 3z = 0\\)?",
        steps: ["\\(1 + 2 - 3 = 0\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Write the vector form of the plane \\(4x - y + 2z = 9\\).", answer: "\\(\\vec{r} \\cdot (4\\hat{i} - \\hat{j} + 2\\hat{k}) = 9\\)" },
        { prompt: "Write the direction ratios of the normal to \\(x - 6y = 4\\).", answer: "\\(1, -6, 0\\)" },
      ],
      traps: [
        {
          title: "Counting the constant in the normal",
          body: "The normal to \\(5x - y + 2z + 8 = 0\\) is \\(5, -1, 2\\). The 8 moves the plane without turning it.",
        },
        {
          title: "Expanding the brackets carelessly",
          body: "In \\(a(x - x_1) + b(y - y_1) + c(z - z_1) = 0\\) every bracket carries its own sign: \\(-4(z - 3)\\) gives \\(-4z + 12\\), not \\(-4z - 12\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmtg-intercepts",
      name: "Intercept form of a plane",
      intuition:
        "Where a plane meets the x-axis, y and z are both 0, and the same for the other axes. Divide the equation so that the right side is 1: each denominator is then the point where the plane crosses that axis.",
      definition:
        "- A plane cutting the x, y and z-axes at \\(a, b, c\\) is \\(\\dfrac{x}{a} + \\dfrac{y}{b} + \\dfrac{z}{c} = 1\\).\n" +
        "- To read the intercepts of \\(px + qy + rz = s\\), divide by \\(s\\): the x-intercept is \\(\\dfrac{s}{p}\\), the y-intercept \\(\\dfrac{s}{q}\\), the z-intercept \\(\\dfrac{s}{r}\\).\n" +
        "- A negative coefficient gives a negative intercept; keep the sign.\n" +
        "- To build the plane from intercepts, write the intercept form and multiply through by the LCM of the denominators.",
      formula: {
        label: "Intercept form",
        latex: "\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1",
        symbols: [{ symbol: "\\(a, b, c\\)", meaning: "the intercepts on the x, y and z-axes" }],
      },
      authoredExample: {
        prompt: "Find the intercepts cut off by the plane \\(6x - 3y + 2z = 18\\) on the coordinate axes.",
        steps: [
          "Divide by 18: \\(\\dfrac{6x}{18} - \\dfrac{3y}{18} + \\dfrac{2z}{18} = 1\\).",
          "That is \\(\\dfrac{x}{3} + \\dfrac{y}{-6} + \\dfrac{z}{9} = 1\\).",
          "Read the denominators.",
        ],
        answer: "\\(3, -6, 9\\)",
      },
      selfCheckExample: {
        prompt: "Find the plane with intercepts \\(1, -2\\) and \\(4\\) on the x, y and z-axes.",
        steps: ["\\(\\dfrac{x}{1} + \\dfrac{y}{-2} + \\dfrac{z}{4} = 1\\); multiply by 4."],
        answer: "\\(4x - 2y + z = 4\\)",
      },
      practiceSet: [
        { prompt: "Find the z-intercept of the plane \\(5x + 2y - 3z = 15\\).", answer: "\\(-5\\)" },
        { prompt: "Write \\(x + 4y + 2z = 8\\) in intercept form.", answer: "\\(\\dfrac{x}{8} + \\dfrac{y}{2} + \\dfrac{z}{4} = 1\\)" },
        { prompt: "Find the plane with intercepts 3, 3 and 3.", answer: "\\(x + y + z = 3\\)" },
      ],
      pyqExampleId: "2d1ba25a-96f2-4096-8e43-72bb018af2f3",
      traps: [
        {
          title: "Turning the intercept upside down",
          body: "The x-intercept of \\(4x + y + z = 6\\) is \\(\\dfrac{6}{4} = \\dfrac{3}{2}\\), the constant over the coefficient. \\(\\dfrac{4}{6}\\) is the slip.",
        },
        {
          title: "Swapping coefficients after the LCM",
          body: "Multiplying \\(\\dfrac{x}{3} + \\dfrac{y}{4} + \\dfrac{z}{6} = 1\\) by 12 gives each term 12 over its own intercept: \\(4x + 3y + 2z = 12\\). The option \\(3x + 4y + 6z = 12\\) has the intercepts as coefficients and is a different plane.",
        },
        {
          title: "Dropping the minus of an intercept",
          body: "For \\(x + 2y - z = 6\\) the z-intercept is \\(-6\\). Writing 6 puts the crossing on the wrong side of the origin.",
        },
      ],
    },
  ],
};
