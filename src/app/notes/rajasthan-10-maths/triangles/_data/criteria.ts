import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_TR_CRITERIA_NOTE: SubtopicNote = {
  subtopicName: "Criteria for Similarity of Triangles",
  title: "Similar Triangles: What They Share and How to Prove It",
  oneLineDefinition:
    "Similar triangles have matching angles equal and matching sides proportional; the AA, SSS and SAS tests prove similarity from fewer facts.",
  whyItMatters:
    "4 questions, all one-mark items. A 2025 MCQ asked for BC : EF from one pair of sides, and a 2026 fill in the blank said corresponding sides are in the same ratio. Two MCQs had a figure: a 2025 pair of triangles with one equal angle and the sides around it given, and a 2026 pair across parallel lines where an angle had to be found.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmtr-corr-parts",
      name: "What similar triangles share",
      intuition:
        "If one triangle is an enlargement of the other, every side has been multiplied by the same number and no angle has changed. The order of the letters in \\(\\triangle ABC \\sim \\triangle DEF\\) tells you which vertex went where.",
      definition:
        "- \\(\\triangle ABC \\sim \\triangle DEF\\) means A matches D, B matches E and C matches F, in that order.\n" +
        "- **Corresponding angles are equal:** \\(\\angle A = \\angle D\\), \\(\\angle B = \\angle E\\), \\(\\angle C = \\angle F\\).\n" +
        "- **Matching sides are proportional** (one common ratio):\\(\\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{CA}{FD}\\).\n" +
        "- One known pair of sides gives the ratio for every pair. Reduce it to lowest terms.\n" +
        "- A missing angle often needs the **angle sum** (180°) or a **linear pair** first, then the matching angle of the other triangle.",
      formula: {
        label: "Similar triangles ABC and DEF",
        latex: "\\frac{AB}{DE} = \\frac{BC}{EF} = \\frac{CA}{FD}",
      },
      authoredExample: {
        prompt: "\\(\\triangle PQR \\sim \\triangle XYZ\\), with \\(PQ = 6\\) cm, \\(XY = 9\\) cm, \\(QR = 8\\) cm and \\(\\angle Q = 70^\\circ\\). Find YZ and \\(\\angle Y\\).",
        steps: [
          "Q matches Y, so \\(\\angle Y = \\angle Q = 70^\\circ\\).",
          "\\(\\dfrac{PQ}{XY} = \\dfrac{QR}{YZ}\\): \\(\\dfrac{6}{9} = \\dfrac{8}{YZ}\\).",
          "\\(YZ = \\dfrac{9 \\times 8}{6} = 12\\) cm.",
        ],
        answer: "\\(YZ = 12\\) cm, \\(\\angle Y = 70^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle LMN \\sim \\triangle RST\\), with \\(\\angle L = 45^\\circ\\) and \\(\\angle S = 75^\\circ\\). Find \\(\\angle N\\).",
        steps: [
          "L matches R and M matches S, so \\(\\angle M = 75^\\circ\\).",
          "Angle sum in \\(\\triangle LMN\\): \\(\\angle N = 180^\\circ - 45^\\circ - 75^\\circ = 60^\\circ\\).",
        ],
        answer: "60°",
      },
      practiceSet: [
        { prompt: "\\(\\triangle LMN \\sim \\triangle RST\\). Which side of \\(\\triangle RST\\) corresponds to MN?", answer: "ST (M matches S and N matches T)" },
        { prompt: "\\(\\triangle ABC \\sim \\triangle DEF\\), \\(AB : DE = 3 : 5\\) and \\(EF = 15\\) cm. Find BC.", answer: "\\(BC : EF = 3 : 5\\), so \\(BC = 9\\) cm" },
      ],
      pyqExampleId: "0b5b9485-7971-43ea-b739-c63f049a603c",
      traps: [
        {
          title: "The ratio written upside down",
          body: "If the question asks for \\(BC : EF\\), the first triangle's side comes first. \\(EF : BC\\) is the same ratio turned over and is a wrong option in an MCQ.",
        },
        {
          title: "Matching by the look of the figure",
          body: "Match vertices by the order of letters in the similarity statement, not by where they sit in the picture. A figure can show the second triangle turned round.",
        },
        {
          title: "Equal sides instead of proportional sides",
          body: "Matching sides of similar triangles are proportional, not equal. They come out equal only for congruent triangles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmtr-tests",
      name: "The AA, SSS and SAS tests",
      intuition:
        "You do not have to check all three angles and all three ratios. Two equal angles force the third to be equal, so AA is enough; three side ratios that agree are enough; and two ratios that agree with the angle between them equal is enough.",
      definition:
        "- **AA (or AAA):** two angles of one triangle equal two angles of the other. The third angles are then equal by the angle sum.\n" +
        "- **SSS:** all three pairs of corresponding sides are in the same ratio.\n" +
        "- **SAS:** two pairs of sides are in the same ratio **and the angles between those sides are equal**.\n" +
        "- Once the triangles are similar, the third pair of sides is in the same ratio: use it to find a missing side.\n" +
        "- Write the test by name at the end of the step: \"\\(\\triangle ABC \\sim \\triangle DEF\\) (SAS similarity criterion)\".",
      formula: {
        label: "SAS similarity",
        latex: "\\frac{AB}{DE} = \\frac{AC}{DF},\\; \\angle A = \\angle D \\;\\Rightarrow\\; \\triangle ABC \\sim \\triangle DEF",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), \\(\\angle A = 40^\\circ\\) and \\(\\angle B = 65^\\circ\\). In \\(\\triangle DEF\\), \\(\\angle D = 40^\\circ\\) and \\(\\angle F = 75^\\circ\\). Are the triangles similar? Name the test.",
        steps: [
          "\\(\\angle C = 180^\\circ - 40^\\circ - 65^\\circ = 75^\\circ\\) and \\(\\angle E = 180^\\circ - 40^\\circ - 75^\\circ = 65^\\circ\\).",
          "So \\(\\angle A = \\angle D\\), \\(\\angle B = \\angle E\\) and \\(\\angle C = \\angle F\\).",
          "Hence \\(\\triangle ABC \\sim \\triangle DEF\\) (AA similarity criterion).",
        ],
        answer: "Yes, \\(\\triangle ABC \\sim \\triangle DEF\\) by AA",
      },
      selfCheckExample: {
        prompt: "One triangle has sides 4 cm, 6 cm and 8 cm; another has sides 6 cm, 9 cm and 12 cm. Are they similar? Name the test.",
        steps: [
          "Compare shortest with shortest and so on: \\(\\dfrac{4}{6} = \\dfrac{2}{3}\\), \\(\\dfrac{6}{9} = \\dfrac{2}{3}\\), \\(\\dfrac{8}{12} = \\dfrac{2}{3}\\).",
          "All three ratios are equal.",
        ],
        answer: "Yes, by SSS",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle PQR\\), \\(PQ = 3\\) cm, \\(PR = 5\\) cm and \\(\\angle P = 70^\\circ\\). In \\(\\triangle LMN\\), \\(LM = 6\\) cm, \\(LN = 10\\) cm and \\(\\angle L = 70^\\circ\\). Are they similar?", answer: "Yes: \\(\\dfrac{3}{6} = \\dfrac{5}{10}\\) and the included angles are equal, so \\(\\triangle PQR \\sim \\triangle LMN\\) by SAS" },
        { prompt: "One triangle has angles 50° and 60°, another 60° and 80°. Are they similar?", answer: "No: the angles are 50°, 60°, 70° and 40°, 60°, 80°, which do not match" },
      ],
      pyqExampleId: "fdbbd395-57c9-45b4-9bb4-5b7fc6cb5b77",
      traps: [
        {
          title: "SAS with an angle that is not between the sides",
          body: "In SAS the equal angle must be the one between the two sides used. Two proportional sides with some other equal angle prove nothing.",
        },
        {
          title: "Sides compared in a mixed order",
          body: "For SSS, pair the shortest with the shortest, the middle with the middle and the longest with the longest. Mixing them can make similar triangles look unlike.",
        },
        {
          title: "Test not named",
          body: "\"So the triangles are similar\" needs the reason in brackets: AA, SSS or SAS. The name of the criterion carries marks in a written proof.",
        },
      ],
    },
  ],
};
