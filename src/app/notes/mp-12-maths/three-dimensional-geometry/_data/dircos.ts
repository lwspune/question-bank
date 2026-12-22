import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_TG_DIRCOS_NOTE: SubtopicNote = {
  subtopicName: "Direction Cosines and Direction Ratios",
  title: "Direction Cosines and Direction Ratios",
  oneLineDefinition:
    "Direction cosines are the cosines of the three angles a directed line makes with the axes; direction ratios are any three numbers proportional to them.",
  whyItMatters:
    "4 questions: 2 in 2023, 1 in 2025 and 1 in 2026. Two are one-mark blanks, the direction cosines of the three axes (2023) and the value of l² + m² + n² (2025). Two are 2-mark answers: direction cosines from the direction ratios −18, 12, −4 (2023), and from the angles 90°, 60° and 30° a line makes with the axes (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmtg-dirangle",
      name: "Direction angles and direction cosines",
      intuition:
        "Point a line in a direction and it makes three angles with the positive x, y and z-axes. The cosines of those three angles are its direction cosines. Turn the line round and each angle becomes 180° minus itself, so all three cosines change sign together.",
      definition:
        "- If a directed line makes angles \\(\\alpha, \\beta, \\gamma\\) with the positive x, y and z-axes, its direction cosines are \\(l = \\cos\\alpha\\), \\(m = \\cos\\beta\\), \\(n = \\cos\\gamma\\).\n" +
        "- For every line, \\(l^2 + m^2 + n^2 = 1\\).\n" +
        "- A line can be read in two senses, so it has two sets of direction cosines: \\(l, m, n\\) and \\(-l, -m, -n\\).\n" +
        "- The x-axis makes angles \\(0^\\circ, 90^\\circ, 90^\\circ\\) with the axes, so its direction cosines are \\(1, 0, 0\\). The y-axis has \\(0, 1, 0\\) and the z-axis \\(0, 0, 1\\).\n" +
        "- A line that does not pass through the origin has the same direction cosines as the parallel line through the origin.",
      formula: {
        label: "Sum of squares of the direction cosines",
        latex: "l^2 + m^2 + n^2 = \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1",
        symbols: [
          { symbol: "\\(\\alpha, \\beta, \\gamma\\)", meaning: "angles with the positive x, y and z-axes" },
          { symbol: "\\(l, m, n\\)", meaning: "the direction cosines" },
        ],
      },
      authoredExample: {
        prompt: "A line makes an angle of \\(45^\\circ\\) with the x-axis and \\(45^\\circ\\) with the y-axis. Find the angle it makes with the z-axis.",
        steps: [
          "\\(l = \\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}\\) and \\(m = \\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}\\).",
          "Use \\(l^2 + m^2 + n^2 = 1\\): \\(\\dfrac{1}{2} + \\dfrac{1}{2} + n^2 = 1\\).",
          "So \\(n^2 = 0\\), that is \\(n = \\cos\\gamma = 0\\).",
        ],
        answer: "\\(\\gamma = 90^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Can \\(\\dfrac{1}{3}, \\dfrac{2}{3}, \\dfrac{2}{3}\\) be the direction cosines of a line?",
        steps: ["\\(\\dfrac{1}{9} + \\dfrac{4}{9} + \\dfrac{4}{9} = 1\\)."],
        answer: "Yes, their squares add to 1",
      },
      practiceSet: [
        { prompt: "A line makes equal angles with the three axes. Find its direction cosines.", answer: "\\(\\pm\\dfrac{1}{\\sqrt{3}}, \\pm\\dfrac{1}{\\sqrt{3}}, \\pm\\dfrac{1}{\\sqrt{3}}\\), all with the same sign" },
        { prompt: "A line has direction cosines \\(\\dfrac{2}{7}, \\dfrac{3}{7}, \\dfrac{6}{7}\\). Write the direction cosines of the same line read in the opposite sense.", answer: "\\(-\\dfrac{2}{7}, -\\dfrac{3}{7}, -\\dfrac{6}{7}\\)" },
        { prompt: "Fill in the blank: if \\(l, m, n\\) are the direction cosines of a line, then \\(l^2 + m^2 + n^2 = \\) ____.", answer: "1" },
      ],
      pyqExampleId: "3e10324f-5096-4331-a93d-d82fee164224",
      traps: [
        {
          title: "Writing sines in place of cosines",
          body: "Direction cosines are \\(\\cos\\alpha, \\cos\\beta, \\cos\\gamma\\). The sines satisfy \\(\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2\\), so a set of sines fails the check \\(l^2 + m^2 + n^2 = 1\\).",
        },
        {
          title: "One number for each axis",
          body: "The blank \"direction cosines of the x, y and z-axis are ____\" wants three triples: \\((1, 0, 0)\\), \\((0, 1, 0)\\) and \\((0, 0, 1)\\). Writing just \"1, 1, 1\" gives only one cosine of each axis.",
        },
        {
          title: "Adding the cosines, not their squares",
          body: "\\(l + m + n\\) need not be 1. For \\(\\dfrac{1}{3}, \\dfrac{2}{3}, \\dfrac{2}{3}\\) the sum is \\(\\dfrac{5}{3}\\) while the squares add to 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmtg-dirratio",
      name: "From direction ratios to direction cosines",
      intuition:
        "Direction ratios tell you the way a line points but not in a fixed size: 2, −1, 2 and 4, −2, 4 point the same way. Divide the three numbers by the square root of the sum of their squares and you reach the one set whose squares add to 1, the direction cosines.",
      definition:
        "- Any three numbers \\(a, b, c\\) proportional to \\(l, m, n\\) are direction ratios: \\(a = \\lambda l\\), \\(b = \\lambda m\\), \\(c = \\lambda n\\) for some nonzero \\(\\lambda\\).\n" +
        "- If \\(a, b, c\\) are direction ratios, so are \\(ka, kb, kc\\) for any nonzero \\(k\\).\n" +
        "- \\(l = \\pm\\dfrac{a}{\\sqrt{a^2 + b^2 + c^2}}\\), and the same for \\(m\\) and \\(n\\). Take the same sign for all three.\n" +
        "- The line through \\(P(x_1, y_1, z_1)\\) and \\(Q(x_2, y_2, z_2)\\) has direction ratios \\(x_2 - x_1, y_2 - y_1, z_2 - z_1\\); divide by \\(PQ\\) for the direction cosines.\n" +
        "- Three points A, B, C are collinear when the direction ratios of AB and BC are proportional.",
      formula: {
        label: "Direction cosines from direction ratios a, b, c",
        latex: "l = \\pm\\frac{a}{\\sqrt{a^2 + b^2 + c^2}},\\quad m = \\pm\\frac{b}{\\sqrt{a^2 + b^2 + c^2}},\\quad n = \\pm\\frac{c}{\\sqrt{a^2 + b^2 + c^2}}",
      },
      authoredExample: {
        prompt: "Find the direction cosines of the line through \\(P(1, 4, -2)\\) and \\(Q(5, 4, 1)\\).",
        steps: [
          "Direction ratios: \\(5 - 1, 4 - 4, 1 - (-2)\\), that is \\(4, 0, 3\\).",
          "\\(PQ = \\sqrt{4^2 + 0^2 + 3^2} = \\sqrt{25} = 5\\).",
          "Divide each ratio by 5.",
        ],
        answer: "\\(\\dfrac{4}{5}, 0, \\dfrac{3}{5}\\)",
      },
      selfCheckExample: {
        prompt: "Are \\(3, -6, 9\\) and \\(-1, 2, -3\\) direction ratios of the same line?",
        steps: ["Each number of the first set is \\(-3\\) times the matching number of the second."],
        answer: "Yes, they are proportional",
      },
      practiceSet: [
        { prompt: "Find the direction cosines of the line joining the origin to \\((2, 3, -6)\\).", answer: "\\(\\dfrac{2}{7}, \\dfrac{3}{7}, -\\dfrac{6}{7}\\)" },
        { prompt: "Show that the points \\(A(1, 2, 3)\\), \\(B(3, 6, 7)\\) and \\(C(4, 8, 9)\\) are collinear.", answer: "AB has ratios \\(2, 4, 4\\) and BC has \\(1, 2, 2\\). They are proportional and B is common, so A, B, C are collinear" },
      ],
      pyqExampleId: "b6bd6f47-782d-4412-b398-30cc90e029f7",
      traps: [
        {
          title: "Dividing by the sum, not the root",
          body: "For ratios \\(1, 2, 2\\) the divisor is \\(\\sqrt{1 + 4 + 4} = 3\\). Dividing by \\(1 + 2 + 2 = 5\\) or by 9 (no square root) gives numbers whose squares do not add to 1.",
        },
        {
          title: "Changing only one sign",
          body: "The opposite sense changes all three signs: \\(-\\dfrac{2}{3}, \\dfrac{1}{3}, \\dfrac{2}{3}\\) becomes \\(\\dfrac{2}{3}, -\\dfrac{1}{3}, -\\dfrac{2}{3}\\). Flipping one sign gives a different direction.",
        },
        {
          title: "Stopping at the direction ratios",
          body: "When cosines are asked, the answer must be the divided numbers. Reducing \\(4, 0, 3\\) to lowest terms is still a set of ratios; divide by 5 to finish.",
        },
      ],
    },
  ],
};
