import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_TG_DIRECTION_NOTE: SubtopicNote = {
  subtopicName: "Direction Cosines and Direction Ratios",
  title: "Direction Cosines and Direction Ratios",
  oneLineDefinition:
    "Direction ratios are any three numbers that show which way a line points; dividing them by the root of the sum of their squares gives the direction cosines.",
  whyItMatters:
    "3 questions: 1 in 2020, 1 in 2025 and 1 in 2026. The 2026 very short answer asked the direction cosines of the line through (−2, 4, −5) and (1, 2, 3). The 2025 written answer asked the direction cosines of all three sides of a triangle. The 2020 paper, set on the old syllabus, asked a proof that three points are collinear.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmtg-dcpoints",
      name: "Direction cosines of the line through two points",
      intuition:
        "Walk from one point to the other and note how far you move along x, along y and along z. Those three moves are direction ratios. They say which way the line runs, but they grow if the points are farther apart. Divide each move by the full length of the walk and the size drops out: what is left are the direction cosines, and their squares always add to 1.",
      definition:
        "- A directed line making angles \\(\\alpha, \\beta, \\gamma\\) with the positive x, y and z-axes has direction cosines \\(l = \\cos\\alpha\\), \\(m = \\cos\\beta\\), \\(n = \\cos\\gamma\\), and \\(l^2 + m^2 + n^2 = 1\\).\n" +
        "- **Direction ratios** \\(a, b, c\\) are any three numbers proportional to \\(l, m, n\\). Multiplying all three by the same nonzero number gives ratios of the same line.\n" +
        "- From ratios to cosines: divide each ratio by \\(\\sqrt{a^2 + b^2 + c^2}\\), keeping one sign for all three.\n" +
        "- For the line through \\(P(x_1, y_1, z_1)\\) and \\(Q(x_2, y_2, z_2)\\) the ratios are \\(x_2 - x_1, y_2 - y_1, z_2 - z_1\\), and the divisor is the length \\(PQ\\).\n" +
        "- Read in the opposite sense, the same line has cosines \\(-l, -m, -n\\).\n" +
        "- For a triangle, each side is its own line: find the ratios, the length and the cosines of AB, BC and CA one after another.",
      formula: {
        label: "Direction cosines of the line PQ",
        latex: "l = \\frac{x_2 - x_1}{PQ},\\quad m = \\frac{y_2 - y_1}{PQ},\\quad n = \\frac{z_2 - z_1}{PQ},\\qquad PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}",
        symbols: [
          { symbol: "\\(l, m, n\\)", meaning: "the direction cosines" },
          { symbol: "\\(PQ\\)", meaning: "the distance between the two points" },
        ],
      },
      authoredExample: {
        prompt: "Find the direction cosines of the line joining \\(P(1, -2, 0)\\) and \\(Q(-3, 2, 7)\\).",
        steps: [
          "Direction ratios: \\(-3 - 1,\\ 2 - (-2),\\ 7 - 0\\), that is \\(-4, 4, 7\\).",
          "\\(PQ = \\sqrt{16 + 16 + 49} = \\sqrt{81} = 9\\).",
          "Divide each ratio by 9.",
        ],
        answer: "\\(-\\dfrac{4}{9}, \\dfrac{4}{9}, \\dfrac{7}{9}\\)",
      },
      selfCheckExample: {
        prompt: "A line has direction ratios \\(6, -2, 3\\). Find its direction cosines.",
        steps: ["\\(\\sqrt{36 + 4 + 9} = \\sqrt{49} = 7\\); divide each ratio by 7."],
        answer: "\\(\\dfrac{6}{7}, -\\dfrac{2}{7}, \\dfrac{3}{7}\\)",
      },
      practiceSet: [
        { prompt: "Can \\(\\dfrac{1}{2}, \\dfrac{1}{2}, \\dfrac{1}{2}\\) be the direction cosines of a line?", answer: "No: the squares add to \\(\\dfrac{3}{4}\\), not 1" },
        { prompt: "A line makes \\(60^\\circ\\) with the x-axis and \\(45^\\circ\\) with the y-axis. Find the angle it makes with the z-axis.", answer: "\\(\\dfrac{1}{4} + \\dfrac{1}{2} + n^2 = 1\\), so \\(n = \\pm\\dfrac{1}{2}\\) and the angle is \\(60^\\circ\\) or \\(120^\\circ\\)" },
        { prompt: "Write the direction cosines of the z-axis.", answer: "\\(0, 0, 1\\)" },
      ],
      pyqExampleId: "56d4e7a5-35ac-42cc-b0bc-0d195f725b4d",
      traps: [
        {
          title: "Subtracting in a mixed order",
          body: "Take every ratio as (second point minus first point), or every one the other way. Doing x one way and y the other gives a line pointing somewhere else.",
        },
        {
          title: "Dividing by the sum of the ratios",
          body: "For ratios \\(2, 3, 6\\) the divisor is \\(\\sqrt{4 + 9 + 36} = 7\\), not \\(2 + 3 + 6 = 11\\). Check your answer: the squares of the cosines must add to 1.",
        },
        {
          title: "Answering one side of a triangle",
          body: "\"The sides of the triangle\" means three lines. A written answer that finds only AB earns only part of the marks; set out AB, BC and CA, each with its ratios, its length and its cosines.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmtg-collinear",
      name: "Collinear points by direction ratios",
      intuition:
        "If three points sit on one straight line, the step from the first to the second and the step from the second to the third point the same way. So their direction ratios are proportional. Proportional ratios alone only say the two pieces are parallel; because the middle point belongs to both pieces, they are pieces of one line.",
      definition:
        "- Find the direction ratios of AB and of BC.\n" +
        "- If they are proportional (one set is a fixed multiple of the other), AB is parallel to BC.\n" +
        "- B lies on both AB and BC, so the two pieces are one line and A, B, C are collinear.\n" +
        "- A second check by lengths: A, B, C are collinear when the two shorter distances add to the longest, such as \\(AB + BC = AC\\).\n" +
        "- Write the sentence about the common point in the answer: it is the step that turns \"parallel\" into \"collinear\".",
      formula: {
        label: "Collinear test for A, B, C",
        latex: "\\frac{x_2 - x_1}{x_3 - x_2} = \\frac{y_2 - y_1}{y_3 - y_2} = \\frac{z_2 - z_1}{z_3 - z_2}",
      },
      authoredExample: {
        prompt: "Show that \\(P(-1, 2, 5)\\), \\(Q(1, 3, 2)\\) and \\(R(5, 5, -4)\\) are collinear.",
        steps: [
          "Direction ratios of PQ: \\(1 + 1, 3 - 2, 2 - 5\\), that is \\(2, 1, -3\\).",
          "Direction ratios of QR: \\(5 - 1, 5 - 3, -4 - 2\\), that is \\(4, 2, -6\\).",
          "\\(4, 2, -6 = 2(2, 1, -3)\\), so the ratios are proportional and PQ is parallel to QR.",
          "Q lies on both PQ and QR, so P, Q, R lie on one line.",
          "Check by lengths: \\(PQ = \\sqrt{14}\\), \\(QR = 2\\sqrt{14}\\), \\(PR = \\sqrt{36 + 9 + 81} = 3\\sqrt{14} = PQ + QR\\).",
        ],
        answer: "P, Q and R are collinear",
      },
      selfCheckExample: {
        prompt: "Are \\((0, 0, 0)\\), \\((1, 2, 3)\\) and \\((2, 4, 7)\\) collinear?",
        steps: ["The ratios of the two steps are \\(1, 2, 3\\) and \\(1, 2, 4\\), which are not proportional."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Find k so that \\(A(1, 1, 1)\\), \\(B(2, 3, 4)\\) and \\(C(4, 7, k)\\) are collinear.", answer: "AB has ratios \\(1, 2, 3\\) and BC has \\(2, 4, k - 4\\); proportional when \\(k - 4 = 6\\), so \\(k = 10\\)" },
        { prompt: "Are \\(A(3, 0, -1)\\), \\(B(5, 1, 1)\\) and \\(C(9, 3, 5)\\) collinear?", answer: "Yes: AB has ratios \\(2, 1, 2\\) and BC has \\(4, 2, 4\\), proportional, with B common" },
      ],
      pyqExampleId: "c228f5ac-a393-4eaf-829a-683a51b343ae",
      traps: [
        {
          title: "Wanting the ratios to be equal",
          body: "The ratios need only be proportional. \\(1, -2, 4\\) and \\(-3, 6, -12\\) pass the test, because the second set is \\(-3\\) times the first.",
        },
        {
          title: "Stopping at \"parallel\"",
          body: "Proportional ratios prove AB is parallel to BC. Add the line \"B is common to both, so A, B, C are collinear\"; without it the proof is not finished.",
        },
      ],
    },
  ],
};
