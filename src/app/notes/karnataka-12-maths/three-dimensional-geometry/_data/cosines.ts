import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_TG_COSINES_NOTE: SubtopicNote = {
  subtopicName: "Direction Cosines and Direction Ratios",
  title: "Direction Cosines and Direction Ratios",
  oneLineDefinition:
    "Direction cosines are the cosines of the angles a directed line makes with the x, y and z-axes; direction ratios are any three numbers in the same proportion.",
  whyItMatters:
    "4 questions, all one-mark items of Part A. The 2024 MCQ gave the angles 90°, 135° and 45° and asked for the direction cosines, and a 2024 blank asked for K when lines with direction ratios 1, 3, 5 and 2, K, 10 are parallel. In 2026 question 13 of Exam 1 asked for the direction ratios of the x-axis, and question 13 of Exam 2 for the direction cosines of the negative z-axis.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamtg-dcangles",
      name: "Direction angles and direction cosines",
      intuition:
        "Hold a pencil pointing out from the origin. It makes one angle with each positive axis. Take the cosine of each angle and you have its three direction cosines. Point the pencil the other way and every angle is replaced by 180° minus itself, so all three cosines change sign at once.",
      definition:
        "- A directed line making angles \\(\\alpha, \\beta, \\gamma\\) with the positive x, y and z-axes (its direction angles) has direction cosines \\(l = \\cos\\alpha\\), \\(m = \\cos\\beta\\), \\(n = \\cos\\gamma\\).\n" +
        "- They always satisfy \\(l^2 + m^2 + n^2 = 1\\), so two of them fix the third up to its sign.\n" +
        "- Reversing the line gives \\(-l, -m, -n\\). A line has two sets of direction cosines; a directed line has one.\n" +
        "- A line perpendicular to an axis makes \\(90^\\circ\\) with it, so its cosine for that axis is 0.\n" +
        "- Each axis makes \\(0^\\circ\\) with itself and \\(90^\\circ\\) with the other two axes: the x, y and z-axes have direction cosines \\(1, 0, 0\\), \\(0, 1, 0\\) and \\(0, 0, 1\\). A negative axis makes \\(180^\\circ\\) with its own positive axis.\n" +
        "- A line that misses the origin has the same direction cosines as the parallel line through the origin.",
      formula: {
        label: "Direction cosines and the identity they satisfy",
        latex: "l = \\cos\\alpha,\\quad m = \\cos\\beta,\\quad n = \\cos\\gamma,\\qquad l^2 + m^2 + n^2 = 1",
        symbols: [
          { symbol: "\\(\\alpha, \\beta, \\gamma\\)", meaning: "the angles with the positive x, y and z-axes" },
          { symbol: "\\(l, m, n\\)", meaning: "the direction cosines" },
        ],
      },
      authoredExample: {
        prompt: "A line makes \\(60^\\circ\\) with the x-axis, \\(45^\\circ\\) with the y-axis and an acute angle with the z-axis. Find its direction cosines and that angle.",
        steps: [
          "\\(l = \\cos 60^\\circ = \\dfrac{1}{2}\\), \\(m = \\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}\\).",
          "\\(l^2 + m^2 + n^2 = 1\\) gives \\(\\dfrac{1}{4} + \\dfrac{1}{2} + n^2 = 1\\), so \\(n^2 = \\dfrac{1}{4}\\).",
          "The angle with the z-axis is acute, so \\(n\\) is positive: \\(n = \\dfrac{1}{2}\\) and \\(\\gamma = 60^\\circ\\).",
        ],
        answer: "\\(\\dfrac{1}{2}, \\dfrac{1}{\\sqrt{2}}, \\dfrac{1}{2}\\); the angle with the z-axis is \\(60^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Can \\(\\dfrac{1}{2}, \\dfrac{1}{2}, \\dfrac{1}{2}\\) be the direction cosines of a line?",
        steps: ["\\(\\dfrac{1}{4} + \\dfrac{1}{4} + \\dfrac{1}{4} = \\dfrac{3}{4}\\), which is not 1."],
        answer: "No, their squares do not add to 1",
      },
      practiceSet: [
        { prompt: "A line makes angles \\(120^\\circ\\), \\(60^\\circ\\) and \\(135^\\circ\\) with the x, y and z-axes. Write its direction cosines.", answer: "\\(-\\dfrac{1}{2}, \\dfrac{1}{2}, -\\dfrac{1}{\\sqrt{2}}\\)" },
        { prompt: "Two direction cosines of a line are \\(\\dfrac{2}{11}\\) and \\(\\dfrac{6}{11}\\). Find the third.", answer: "\\(n^2 = 1 - \\dfrac{4}{121} - \\dfrac{36}{121} = \\dfrac{81}{121}\\), so \\(n = \\pm\\dfrac{9}{11}\\)" },
        { prompt: "A line makes \\(90^\\circ\\) with the z-axis. What is its third direction cosine, and how does the line sit?", answer: "\\(n = 0\\); the line is perpendicular to the z-axis, so it is parallel to the xy-plane" },
      ],
      pyqExampleId: "2a6b091c-f658-41c3-bfe0-a4de3e9291af",
      traps: [
        {
          title: "Dropping the sign of an obtuse angle",
          body: "The cosine of an angle between \\(90^\\circ\\) and \\(180^\\circ\\) is negative: \\(\\cos 135^\\circ = -\\dfrac{1}{\\sqrt{2}}\\). An MCQ always offers the same triple with that minus sign lost.",
        },
        {
          title: "Taking cos 90° as 1",
          body: "A line at a right angle to an axis has cosine 0 for that axis. Options that start with 1 for a \\(90^\\circ\\) angle mix up \\(\\cos 90^\\circ\\) with \\(\\sin 90^\\circ\\).",
        },
        {
          title: "Treating a negative axis as a new direction",
          body: "A negative axis is the same line read the other way. Only the sign of its one nonzero cosine changes; the two zero cosines stay zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamtg-drs",
      name: "Direction ratios, and the parallel test",
      intuition:
        "Direction ratios keep the shape of the direction but not its size: 3, −1, 2 and 6, −2, 4 point the same way. To get back the direction cosines, divide each ratio by the length \\(\\sqrt{a^2 + b^2 + c^2}\\). Two lines are parallel exactly when their ratios are in proportion.",
      definition:
        "- Numbers \\(a, b, c\\) are direction ratios of a line when \\(a = \\lambda l\\), \\(b = \\lambda m\\), \\(c = \\lambda n\\) for some nonzero real \\(\\lambda\\). Any nonzero multiple of a set of direction ratios is again a set of direction ratios.\n" +
        "- From ratios to cosines: \\(l = \\pm\\dfrac{a}{\\sqrt{a^2 + b^2 + c^2}}\\), with \\(m\\) and \\(n\\) the same way, one sign for all three.\n" +
        "- The line through \\(P(x_1, y_1, z_1)\\) and \\(Q(x_2, y_2, z_2)\\) has direction ratios \\(x_2 - x_1, y_2 - y_1, z_2 - z_1\\), and dividing them by \\(PQ\\) gives its direction cosines.\n" +
        "- Lines with direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\) are parallel when \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\).\n" +
        "- Points A, B, C are collinear when the ratios of AB and BC are in proportion (B is common to both).",
      formula: {
        label: "Direction cosines from direction ratios a, b, c",
        latex: "l = \\frac{a}{\\sqrt{a^2 + b^2 + c^2}},\\quad m = \\frac{b}{\\sqrt{a^2 + b^2 + c^2}},\\quad n = \\frac{c}{\\sqrt{a^2 + b^2 + c^2}}",
        symbols: [
          { symbol: "\\(a, b, c\\)", meaning: "direction ratios of the line" },
          { symbol: "\\(l, m, n\\)", meaning: "its direction cosines (or all three with the opposite sign)" },
        ],
      },
      authoredExample: {
        prompt: "Find the direction cosines of the line through \\(P(-1, 2, 3)\\) and \\(Q(3, -2, 5)\\).",
        steps: [
          "Direction ratios: \\(3 - (-1), -2 - 2, 5 - 3\\), that is \\(4, -4, 2\\).",
          "\\(PQ = \\sqrt{16 + 16 + 4} = \\sqrt{36} = 6\\).",
          "Divide each ratio by 6: \\(\\dfrac{4}{6}, -\\dfrac{4}{6}, \\dfrac{2}{6}\\).",
        ],
        answer: "\\(\\dfrac{2}{3}, -\\dfrac{2}{3}, \\dfrac{1}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Lines with direction ratios \\(2, -1, 3\\) and \\(6, p, 9\\) are parallel. Find \\(p\\).",
        steps: ["\\(\\dfrac{2}{6} = \\dfrac{3}{9} = \\dfrac{1}{3}\\), so \\(\\dfrac{-1}{p} = \\dfrac{1}{3}\\)."],
        answer: "\\(p = -3\\)",
      },
      practiceSet: [
        { prompt: "Find the direction cosines of a line with direction ratios \\(1, -4, 8\\).", answer: "\\(\\sqrt{1 + 16 + 64} = 9\\), so \\(\\dfrac{1}{9}, -\\dfrac{4}{9}, \\dfrac{8}{9}\\)" },
        { prompt: "Show that \\(A(2, 1, -1)\\), \\(B(4, 4, 0)\\) and \\(C(8, 10, 2)\\) are collinear.", answer: "AB has ratios \\(2, 3, 1\\) and BC has \\(4, 6, 2\\). They are in proportion and B is common, so A, B and C lie on one line" },
      ],
      pyqExampleId: "e08a4389-1760-488b-9383-c0226d9f73bd",
      traps: [
        {
          title: "Dividing by the sum of the ratios",
          body: "For ratios \\(1, -4, 8\\) the divisor is \\(\\sqrt{1 + 16 + 64} = 9\\), not \\(1 - 4 + 8 = 5\\). The test: the squares of your answers must add to 1.",
        },
        {
          title: "Using the perpendicular test for parallel lines",
          body: "Ratios \\(1, 2, -3\\) and \\(4, q, -12\\) give \\(q = 8\\) for parallel lines (every ratio four times). Setting the sum of products to 0 instead gives \\(q = -20\\), which is the perpendicular case.",
        },
        {
          title: "Thinking direction ratios are unique",
          body: "Any nonzero multiple of a set of direction ratios is correct. Direction cosines are fixed once the direction is chosen; direction ratios are not, so do not reject an option for being a multiple.",
        },
      ],
    },
  ],
};
