import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_TR_CRITERIA_NOTE: SubtopicNote = {
  subtopicName: "Criteria for Similarity of Triangles",
  title: "AAA, SSS and SAS: Proving Triangles Similar",
  oneLineDefinition:
    "Two triangles are similar when their corresponding angles are equal (AAA, or just AA), when all three pairs of sides are in one ratio (SSS), or when one angle is equal and the sides holding it are in one ratio (SAS).",
  whyItMatters:
    "8 questions, the biggest page of the chapter. The four-mark long answer at Q36 asked the proof of the AAA criterion in 2023 and 2026, with the SAS criterion as the 2026 OR. Three-mark questions asked you to prove two triangles similar and use it (2024 twice and 2025) and, in 2026, to find the sides and angles of a similar triangle from its perimeter. A one-mark question in 2025 asked which criterion a figure shows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmtr-criteria-proofs",
      name: "Proving the AAA and SAS criteria",
      intuition:
        "Both proofs use one trick: copy the smaller triangle inside the bigger one at the shared angle. The copy is congruent to the small triangle, and a parallel line then links it to the big one through the Basic Proportionality Theorem.",
      definition:
        "- **AAA criterion (Theorem 6.3):** if in two triangles corresponding angles are equal, then their corresponding sides are in the same ratio, and so the triangles are similar.\n" +
        "- **Given:** \\(\\triangle ABC\\) and \\(\\triangle DEF\\) with \\(\\angle A = \\angle D\\), \\(\\angle B = \\angle E\\), \\(\\angle C = \\angle F\\).\n" +
        "- **Construction:** cut \\(DP = AB\\) on DE and \\(DQ = AC\\) on DF, and join PQ.\n" +
        "- **Proof:** \\(\\triangle ABC \\cong \\triangle DPQ\\) (SAS congruence), so \\(\\angle B = \\angle DPQ\\). As \\(\\angle B = \\angle E\\), \\(\\angle DPQ = \\angle E\\); these are corresponding angles, so \\(PQ \\parallel EF\\).\n" +
        "- By the Basic Proportionality Theorem, \\(\\dfrac{DP}{PE} = \\dfrac{DQ}{QF}\\), which gives \\(\\dfrac{DP}{DE} = \\dfrac{DQ}{DF}\\), that is \\(\\dfrac{AB}{DE} = \\dfrac{AC}{DF}\\). In the same way \\(\\dfrac{AB}{DE} = \\dfrac{BC}{EF}\\).\n" +
        "- **SAS criterion (Theorem 6.5):** if one angle of a triangle equals one angle of another and the sides including these angles are proportional, the triangles are similar.\n" +
        "- **SAS outline:** same construction. \\(\\dfrac{DP}{DE} = \\dfrac{DQ}{DF}\\) gives \\(PQ \\parallel EF\\) by the converse of the Basic Proportionality Theorem, so \\(\\triangle DPQ \\sim \\triangle DEF\\). Also \\(\\triangle ABC \\cong \\triangle DPQ\\) (SAS congruence), so \\(\\triangle ABC \\sim \\triangle DEF\\).\n" +
        "- Two pairs of equal angles are enough (**AA**): the third pair is then equal by the angle sum property.",
      formula: {
        label: "AAA criterion",
        latex: "\\angle A = \\angle D,\\ \\angle B = \\angle E,\\ \\angle C = \\angle F \\;\\Rightarrow\\; \\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{CA}{FD}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\) and \\(\\triangle DEF\\), \\(\\angle A = \\angle D = 50^\\circ\\) and \\(\\angle B = \\angle E = 70^\\circ\\). \\(AB = 4\\) cm, \\(BC = 5\\) cm and \\(DE = 6\\) cm. Find EF.",
        steps: [
          "Two pairs of angles are equal, so \\(\\triangle ABC \\sim \\triangle DEF\\) (AA criterion).",
          "So \\(\\dfrac{AB}{DE} = \\dfrac{BC}{EF}\\), that is \\(\\dfrac{4}{6} = \\dfrac{5}{EF}\\).",
          "\\(EF = \\dfrac{5 \\times 6}{4} = 7.5\\).",
        ],
        answer: "\\(EF = 7.5\\) cm",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\) and \\(\\triangle XYZ\\), \\(\\angle P = \\angle X\\), \\(PQ = 3\\) cm, \\(PR = 4.5\\) cm, \\(XY = 4\\) cm and \\(XZ = 6\\) cm. Are the triangles similar? Name the criterion.",
        steps: [
          "\\(\\dfrac{PQ}{XY} = \\dfrac{3}{4}\\) and \\(\\dfrac{PR}{XZ} = \\dfrac{4.5}{6} = \\dfrac{3}{4}\\).",
          "The equal angles P and X lie between these sides.",
        ],
        answer: "Yes, \\(\\triangle PQR \\sim \\triangle XYZ\\) by the SAS similarity criterion.",
      },
      practiceSet: [
        { prompt: "In the proof of the AAA criterion, which congruence rule shows \\(\\triangle ABC \\cong \\triangle DPQ\\)?", answer: "SAS congruence: \\(AB = DP\\), \\(\\angle A = \\angle D\\), \\(AC = DQ\\)." },
        { prompt: "Why is it enough to show two pairs of equal angles to prove two triangles similar?", answer: "The angles of a triangle add up to \\(180^\\circ\\), so the third pair of angles is then equal too." },
      ],
      pyqExampleId: "cffe9018-6294-4dd4-832f-c673f808c383",
      traps: [
        {
          title: "Mixing up ~ and ≅",
          body: "\\(\\triangle ABC \\cong \\triangle DPQ\\) (congruent) is a step inside the proof. The result is \\(\\triangle ABC \\sim \\triangle DEF\\) (similar). Writing the wrong symbol in the last line loses the conclusion mark.",
        },
        {
          title: "No reason for PQ parallel to EF",
          body: "Say why: \\(\\angle DPQ = \\angle E\\) and these are corresponding angles. Only then may you use the Basic Proportionality Theorem.",
        },
        {
          title: "Proving only one pair of ratios",
          body: "The AAA proof must end with all three ratios equal. After \\(\\dfrac{AB}{DE} = \\dfrac{AC}{DF}\\), write \"similarly \\(\\dfrac{AB}{DE} = \\dfrac{BC}{EF}\\)\" before the conclusion.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmtr-prove-similar",
      name: "Proving two triangles similar and using it",
      intuition:
        "Most three-mark questions are two steps. First find two pairs of equal angles, each with a reason. Then write the ratio of matching sides and turn it into the result the question wants.",
      definition:
        "- Name the two triangles with their vertices in matching order.\n" +
        "- Write each pair of equal angles on its own line, with its reason: given, common angle, vertically opposite angles, alternate or corresponding angles (parallel lines), or both \\(90^\\circ\\).\n" +
        "- Conclude with the criterion: \"so \\(\\triangle \\ldots \\sim \\triangle \\ldots\\) (AA similarity)\".\n" +
        "- Write the equal ratios of corresponding sides in the same vertex order.\n" +
        "- Cross-multiply if a product such as \\(AC^2 = BC \\cdot CD\\) is asked.",
      formula: {
        label: "From similarity to a product of sides",
        latex: "\\triangle PSQ \\sim \\triangle PQR \\;\\Rightarrow\\; \\dfrac{PS}{PQ} = \\dfrac{PQ}{PR} \\;\\Rightarrow\\; PQ^2 = PS \\times PR",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), \\(\\angle Q = 90^\\circ\\) and \\(QS \\perp PR\\). Prove that \\(\\triangle PSQ \\sim \\triangle PQR\\) and hence \\(PQ^2 = PS \\times PR\\).",
        steps: [
          "In \\(\\triangle PSQ\\) and \\(\\triangle PQR\\): \\(\\angle PSQ = \\angle PQR = 90^\\circ\\).",
          "\\(\\angle P\\) is common to both triangles.",
          "So \\(\\triangle PSQ \\sim \\triangle PQR\\) (AA similarity).",
          "Corresponding sides are proportional: \\(\\dfrac{PS}{PQ} = \\dfrac{PQ}{PR}\\).",
        ],
        answer: "Cross-multiplying, \\(PQ^2 = PS \\times PR\\).",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), D lies on AB and E on AC with \\(DE \\parallel BC\\). Prove that \\(\\triangle ADE \\sim \\triangle ABC\\).",
        steps: [
          "\\(\\angle ADE = \\angle ABC\\) (corresponding angles, as \\(DE \\parallel BC\\) and AB is a transversal).",
          "\\(\\angle A\\) is common.",
        ],
        answer: "So \\(\\triangle ADE \\sim \\triangle ABC\\) by AA similarity.",
      },
      practiceSet: [
        { prompt: "E is a point on side AD produced of a parallelogram ABCD, and BE meets CD at F. Prove that \\(\\triangle ABE \\sim \\triangle CFB\\).", answer: "\\(\\angle A = \\angle C\\) (opposite angles of a parallelogram) and \\(\\angle AEB = \\angle CBF\\) (alternate angles, \\(AE \\parallel BC\\)). So the triangles are similar by AA." },
        { prompt: "In \\(\\triangle LMN\\) and \\(\\triangle XYZ\\), \\(\\angle L = \\angle X\\) and \\(\\angle M = \\angle Y\\). Write the three equal ratios of their sides.", answer: "\\(\\dfrac{LM}{XY} = \\dfrac{MN}{YZ} = \\dfrac{NL}{ZX}\\)" },
      ],
      pyqExampleId: "52438d70-7745-42f7-ae55-796ce67f6c9f",
      traps: [
        {
          title: "Equal angles written with no reason",
          body: "\"\\(\\angle P = \\angle P\\)\" earns nothing on its own. Write the reason beside every pair: common angle, vertically opposite, alternate angles, or given.",
        },
        {
          title: "Vertices in the wrong order",
          body: "In \\(\\triangle PSQ \\sim \\triangle PQR\\), S matches Q and Q matches R. Writing \\(\\triangle PQS \\sim \\triangle PQR\\) pairs the wrong sides and spoils the ratio step.",
        },
        {
          title: "Stopping at similar",
          body: "If the question asks you to prove a product of sides, similarity is only the first step. Write the ratio and cross-multiply to reach exactly what was asked.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktmtr-which-test",
      name: "Naming the criterion",
      intuition:
        "A one-mark question can show two triangles with some angles or sides marked and ask only for the name of the test. Look at what is given: angles only, sides only, or two sides with the angle between them.",
      definition:
        "- **AAA or AA:** angles only. Two pairs of equal angles are enough.\n" +
        "- **SSS:** all three pairs of sides in one ratio, no angle needed.\n" +
        "- **SAS:** one pair of equal angles, and the two sides that hold that angle in one ratio.",
      table: {
        columns: ["Criterion", "What you must show", "Quick check"],
        rows: [
          { cells: ["AAA (or AA)", "Corresponding angles are equal", "\\(50^\\circ, 70^\\circ\\) in one triangle and \\(50^\\circ, 70^\\circ\\) in the other"] },
          {
            cells: ["SSS", "All three ratios of corresponding sides are equal", "Sides 3, 4, 6 and 4.5, 6, 9: every ratio is \\(\\dfrac{2}{3}\\)"],
            noteAmber: "Board 2025 asked which criterion a figure with all three sides in one ratio shows.",
          },
          { cells: ["SAS", "One equal angle and the two sides including it in one ratio", "\\(\\angle P = \\angle X\\), \\(\\dfrac{PQ}{XY} = \\dfrac{PR}{XZ}\\)"] },
        ],
      },
      practiceSet: [
        { prompt: "\\(\\triangle ABC\\) has sides 3 cm, 4 cm and 6 cm, and \\(\\triangle DEF\\) has sides 4.5 cm, 6 cm and 9 cm. Are they similar? Which criterion?", answer: "Yes. \\(\\dfrac{3}{4.5} = \\dfrac{4}{6} = \\dfrac{6}{9} = \\dfrac{2}{3}\\), so SSS." },
        { prompt: "In \\(\\triangle LMN\\) and \\(\\triangle RST\\), \\(\\angle L = \\angle R\\) and \\(\\dfrac{LM}{RS} = \\dfrac{LN}{RT}\\). Which criterion shows they are similar?", answer: "SAS similarity" },
      ],
      pyqExampleId: "6369aa76-dc3f-40ae-9b5c-d9733ea549f9",
      traps: [
        {
          title: "The angle must sit between the two sides",
          body: "SAS works only when the equal angle is the one formed by the two proportional sides. An equal angle elsewhere does not prove similarity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmtr-similar-measures",
      name: "Sides and angles of a similar triangle",
      intuition:
        "Similar triangles keep every angle and stretch every side by one factor. Find that factor once, from one pair of sides or from the perimeters, and use it for every side.",
      definition:
        "- Corresponding angles of similar triangles are equal. Use the angle sum (\\(180^\\circ\\)) to find a missing angle.\n" +
        "- Corresponding sides are in one ratio, and the perimeters are in that same ratio.\n" +
        "- If the sides are in a ratio such as \\(a : b : c\\), call them \\(ak\\), \\(bk\\), \\(ck\\), and use the perimeter to find \\(k\\).\n" +
        "- Match sides by their vertex letters, not by which looks longer in a sketch.",
      formula: {
        label: "Sides and perimeters of similar triangles",
        latex: "\\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{CA}{FD} = \\dfrac{\\text{perimeter of } \\triangle ABC}{\\text{perimeter of } \\triangle DEF}",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC \\sim \\triangle DEF\\). \\(AB = 4\\) cm, \\(BC = 6\\) cm, \\(CA = 5\\) cm and \\(DE = 6\\) cm. Find EF, FD and the perimeter of \\(\\triangle DEF\\).",
        steps: [
          "Scale factor \\(= \\dfrac{DE}{AB} = \\dfrac{6}{4} = 1.5\\).",
          "\\(EF = 1.5 \\times 6 = 9\\) cm and \\(FD = 1.5 \\times 5 = 7.5\\) cm.",
          "Perimeter \\(= 6 + 9 + 7.5\\).",
        ],
        answer: "\\(EF = 9\\) cm, \\(FD = 7.5\\) cm, perimeter 22.5 cm",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle PQR \\sim \\triangle XYZ\\) with \\(\\angle P = 48^\\circ\\) and \\(\\angle Q = 67^\\circ\\). Find all three angles of \\(\\triangle XYZ\\).",
        steps: [
          "\\(\\angle X = \\angle P = 48^\\circ\\) and \\(\\angle Y = \\angle Q = 67^\\circ\\).",
          "\\(\\angle Z = 180^\\circ - 48^\\circ - 67^\\circ = 65^\\circ\\).",
        ],
        answer: "\\(\\angle X = 48^\\circ\\), \\(\\angle Y = 67^\\circ\\), \\(\\angle Z = 65^\\circ\\)",
      },
      practiceSet: [
        { prompt: "The sides of a triangle are in the ratio \\(2 : 3 : 4\\) and its perimeter is 54 cm. Find its sides.", answer: "12 cm, 18 cm and 24 cm" },
        { prompt: "\\(\\triangle ABC \\sim \\triangle DEF\\). The perimeter of \\(\\triangle ABC\\) is 30 cm and of \\(\\triangle DEF\\) is 45 cm. If \\(AB = 8\\) cm, find DE.", answer: "12 cm" },
      ],
      pyqExampleId: "85e95701-53a4-443c-9c5d-374c189bd9a5",
      traps: [
        {
          title: "Matching sides by size",
          body: "In \\(\\triangle ABC \\sim \\triangle DEF\\), AB matches DE because A matches D and B matches E. Use the letters, not the length that looks similar.",
        },
        {
          title: "Squaring the ratio for a perimeter",
          body: "Perimeters are in the same ratio as the sides. Only areas go by the square of that ratio.",
        },
      ],
    },
  ],
};
