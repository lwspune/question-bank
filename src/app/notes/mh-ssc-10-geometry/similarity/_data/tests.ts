import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_SI_TESTS_NOTE: SubtopicNote = {
  subtopicName: "Tests of Similarity of Triangles",
  title: "Similar Triangles and the AA, SAS and SSS Tests",
  oneLineDefinition:
    "Two triangles are similar when their corresponding angles are congruent and their corresponding sides are in the same proportion; the AA, SAS and SSS tests prove it from three conditions.",
  whyItMatters:
    "28 questions, eight of them from board papers. One-mark items in 2019, 2022 and 2025 ask for an angle of a similar triangle, and 2024 asked which correspondence three equal side ratios give. Longer items asked for an SAS proof activity (2022), the similar triangles formed by the diagonals of a trapezium (2024), the sides of a similar triangle from its perimeter (2025), and the side AC from 2AX = 3BX (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgsi-similar-meaning",
      name: "Similar triangles and their correspondence",
      intuition:
        "Similar triangles are the same shape in different sizes: the angles match exactly and every side is scaled by the same number.",
      definition:
        "- \\(\\triangle ABC \\sim \\triangle DEF\\) means \\(\\angle A \\cong \\angle D\\), \\(\\angle B \\cong \\angle E\\), \\(\\angle C \\cong \\angle F\\) and \\(\\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{AC}{DF}\\).\n" +
        "- The **order of the letters** is the correspondence: the first vertex matches the first, and so on.\n" +
        "- **Properties:** \\(\\triangle ABC \\sim \\triangle ABC\\) (reflexivity); if \\(\\triangle ABC \\sim \\triangle DEF\\) then \\(\\triangle DEF \\sim \\triangle ABC\\) (symmetry); if \\(\\triangle ABC \\sim \\triangle DEF\\) and \\(\\triangle DEF \\sim \\triangle GHI\\) then \\(\\triangle ABC \\sim \\triangle GHI\\) (transitivity).\n" +
        "- **Reading a correspondence from equal ratios:** the vertex shared by two sides on top matches the vertex shared by the two sides below them.\n" +
        "- Sides in the same proportion can be written as \\(k\\) times the other triangle's sides; adding them shows the perimeters are in that ratio too.\n" +
        "- Similar triangles with a side ratio of 1 are **congruent**; any other ratio gives similar but not congruent triangles.",
      formula: {
        label: "Similar triangles",
        latex: "\\triangle ABC \\sim \\triangle DEF \\;\\Rightarrow\\; \\frac{AB}{DE} = \\frac{BC}{EF} = \\frac{AC}{DF}",
      },
      authoredExample: {
        prompt: "\\(\\triangle PQR \\sim \\triangle XYZ\\), \\(\\angle Q = 65^\\circ\\) and \\(\\angle R = 45^\\circ\\). Find \\(\\angle X\\).",
        steps: [
          "\\(\\angle P = 180^\\circ - 65^\\circ - 45^\\circ = 70^\\circ\\).",
          "P corresponds to X, so \\(\\angle X = \\angle P\\).",
        ],
        answer: "∠X = 70°",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle ABC \\sim \\triangle DEF\\) with \\(AB = 3\\) cm, \\(BC = 4\\) cm and \\(AC = 5\\) cm. If \\(DE = 9\\) cm, find EF and DF.",
        steps: [
          "\\(\\dfrac{DE}{AB} = \\dfrac{9}{3}\\), so every side of \\(\\triangle DEF\\) is 3 times the matching side.",
          "\\(EF = 3 \\times 4 = 12\\) cm and \\(DF = 3 \\times 5 = 15\\) cm.",
        ],
        answer: "EF = 12 cm, DF = 15 cm",
      },
      practiceSet: [
        { prompt: "If \\(\\triangle LMN \\sim \\triangle RST\\), which side corresponds to side MN?", answer: "Side ST" },
        { prompt: "The sides of \\(\\triangle ABC\\) are 5 cm, 7 cm and 8 cm. \\(\\triangle ABC \\sim \\triangle PQR\\) and the perimeter of \\(\\triangle PQR\\) is 60 cm. Find the sides of \\(\\triangle PQR\\).", answer: "Perimeter 20 cm, so the factor is 3: 15 cm, 21 cm, 24 cm" },
        { prompt: "In \\(\\triangle ABC\\) and \\(\\triangle DEF\\), \\(\\angle A \\cong \\angle E\\) and \\(\\angle B \\cong \\angle F\\). Write the similarity with the correct order of vertices.", answer: "\\(\\triangle ABC \\sim \\triangle EFD\\)" },
      ],
      pyqExampleId: "7a5845a5-5821-4a8d-a352-7d3e3d8d0ded",
      traps: [
        {
          title: "Writing the vertices in the wrong order",
          body: "If \\(\\angle A \\cong \\angle Q\\) and \\(\\angle B \\cong \\angle R\\), the statement is \\(\\triangle ABC \\sim \\triangle QRP\\), not \\(\\triangle ABC \\sim \\triangle PQR\\).",
        },
        {
          title: "Matching sides by position in the ratio",
          body: "When \\(\\dfrac{AB}{QR} = \\dfrac{BC}{PR} = \\dfrac{CA}{PQ}\\), find each vertex from the shared letters: A goes to Q, B to R, C to P, so \\(\\triangle PQR \\sim \\triangle CAB\\) (board 2024 MCQ).",
        },
        {
          title: "Similar taken as congruent",
          body: "Two pairs of equal angles with \\(AB = 3DE\\) give similar triangles that are not congruent, because the side ratio is 3, not 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgsi-aa-test",
      name: "The AA test and what it gives",
      intuition:
        "Two equal angles fix the third angle too, so two pairs of equal angles are enough to make the shape the same.",
      definition:
        "- **AAA test:** for a given correspondence, if the corresponding angles of two triangles are congruent, the triangles are similar.\n" +
        "- **AA test:** if two angles of one triangle are congruent to two corresponding angles of another, the remaining angles are also congruent, so the triangles are similar.\n" +
        "- Where the angle pairs come from: **vertically opposite** angles where two segments cross; **alternate** or **corresponding** angles from parallel lines; a **common** angle; two **right** angles.\n" +
        "- After proving similarity, write **corresponding sides of similar triangles** in proportion, taking the order from the similarity statement.\n" +
        "- Cross-multiply the proportion to get a product form such as \\(CA^2 = CB \\times CD\\).\n" +
        "- Poles and shadows at the same time: the sun's rays make the same angle, and each pole is perpendicular to the ground, so the triangles are similar by AA.",
      formula: {
        label: "AA test",
        latex: "\\angle A \\cong \\angle P,\\; \\angle B \\cong \\angle Q \\;\\Rightarrow\\; \\triangle ABC \\sim \\triangle PQR",
      },
      authoredExample: {
        prompt: "In trapezium PQRS, side \\(PQ \\parallel\\) side SR and the diagonals PR and QS meet at O. If \\(PQ = 18\\), \\(SR = 12\\) and \\(OQ = 9\\), find OS.",
        steps: [
          "In \\(\\triangle POQ\\) and \\(\\triangle ROS\\): \\(\\angle OPQ \\cong \\angle ORS\\) .......... alternate angles, \\(PQ \\parallel SR\\)",
          "\\(\\angle POQ \\cong \\angle ROS\\) .......... vertically opposite angles",
          "\\(\\therefore \\triangle POQ \\sim \\triangle ROS\\) .......... AA test",
          "\\(\\dfrac{PQ}{RS} = \\dfrac{OQ}{OS}\\), so \\(\\dfrac{18}{12} = \\dfrac{9}{OS}\\) and \\(OS = 6\\).",
        ],
        answer: "OS = 6",
      },
      selfCheckExample: {
        prompt: "A pole 6 m high casts a shadow 4 m long. At the same time a tower casts a shadow 30 m long. How tall is the tower?",
        steps: [
          "The two pole-and-shadow triangles are similar by the AA test.",
          "\\(\\dfrac{6}{4} = \\dfrac{h}{30}\\), so \\(h = 45\\).",
        ],
        answer: "45 m",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), seg \\(XY \\parallel\\) side AC with X on AB and Y on BC. \\(BX = 6\\), \\(XA = 4\\), \\(XY = 9\\). Find AC.", answer: "\\(\\triangle BXY \\sim \\triangle BAC\\), so \\(\\dfrac{6}{10} = \\dfrac{9}{AC}\\) and \\(AC = 15\\)" },
        { prompt: "In \\(\\triangle ABC\\), D lies on side BC with \\(\\angle BAC \\cong \\angle ADC\\). If \\(CB = 16\\) and \\(CD = 4\\), find CA.", answer: "\\(\\triangle ACB \\sim \\triangle DCA\\), so \\(CA^2 = 16 \\times 4 = 64\\) and \\(CA = 8\\)" },
        { prompt: "In \\(\\triangle PQR\\), seg \\(PM \\perp\\) QR and seg \\(QN \\perp\\) PR. Name the two similar triangles that contain the angle R.", answer: "\\(\\triangle RMP \\sim \\triangle RNQ\\): a right angle each and the common angle R" },
      ],
      pyqExampleId: "47c1415e-2f62-400d-87e3-611fd273dcfe",
      traps: [
        {
          title: "An angle pair without its reason",
          body: "Every pair of congruent angles needs its reason written beside it: alternate angles, vertically opposite angles or common angle.",
        },
        {
          title: "Writing the side ratio in the wrong order",
          body: "From \\(\\triangle BCA \\sim \\triangle BYX\\), the matching sides are BA with BX and CA with YX, so \\(\\dfrac{BA}{BX} = \\dfrac{AC}{XY}\\).",
        },
        {
          title: "Using a piece instead of a whole side",
          body: "From \\(2AX = 3BX\\), \\(\\dfrac{AB}{BX} = \\dfrac{5}{2}\\) by componendo, not \\(\\dfrac{3}{2}\\), so with \\(XY = 9\\), AC = 22.5. The answer list at the back of the book prints \\(\\dfrac{5}{3}\\) and 15 for this activity; trust your working.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgsi-sas-sss",
      name: "The SAS and SSS tests",
      intuition:
        "If two sides are scaled by the same number and the angle between them is the same, the third side has no choice. If all three sides are scaled by the same number, the angles have no choice either.",
      definition:
        "- **SAS test:** for a given correspondence, if two pairs of corresponding sides are in the same proportion and the **angles between them** are congruent, the triangles are similar.\n" +
        "- **SSS test:** if the three sides of one triangle are in proportion to the three corresponding sides of another, the triangles are similar.\n" +
        "- For SAS the angle must be the **included** angle, formed by the two sides used in the ratio.\n" +
        "- Write each ratio as a fraction, simplify, and show they are equal before naming the test.\n" +
        "- Where two segments cut each other, the **vertically opposite** angles are the included angles for SAS.",
      formula: {
        label: "SAS and SSS",
        latex: "\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} \\;\\Rightarrow\\; \\triangle ABC \\sim \\triangle PQR",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), \\(AB = 4\\), \\(BC = 6\\), \\(CA = 7\\). In \\(\\triangle PQR\\), \\(PQ = 8\\), \\(QR = 12\\), \\(RP = 14\\). Are the triangles similar? If yes, by which test?",
        steps: [
          "\\(\\dfrac{AB}{PQ} = \\dfrac{4}{8} = \\dfrac{1}{2}\\), \\(\\dfrac{BC}{QR} = \\dfrac{6}{12} = \\dfrac{1}{2}\\), \\(\\dfrac{CA}{RP} = \\dfrac{7}{14} = \\dfrac{1}{2}\\)",
          "All three ratios are equal.",
          "\\(\\therefore \\triangle ABC \\sim \\triangle PQR\\) .......... SSS test of similarity",
        ],
        answer: "Yes, by the SSS test",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle LMN\\) and \\(\\triangle XYZ\\), \\(LM = 6\\), \\(LN = 9\\), \\(XY = 4\\), \\(XZ = 6\\) and \\(\\angle L \\cong \\angle X\\). Are they similar? If yes, by which test?",
        steps: [
          "\\(\\dfrac{LM}{XY} = \\dfrac{6}{4} = \\dfrac{3}{2}\\) and \\(\\dfrac{LN}{XZ} = \\dfrac{9}{6} = \\dfrac{3}{2}\\).",
          "\\(\\angle L\\) and \\(\\angle X\\) are the angles between these sides.",
        ],
        answer: "Yes: △LMN ~ △XYZ by the SAS test",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle DEF\\), \\(DE = 5\\), \\(EF = 6\\), \\(\\angle E = 50^\\circ\\). In \\(\\triangle KLM\\), \\(KL = 10\\), \\(LM = 12\\), \\(\\angle L = 50^\\circ\\). Are they similar?", answer: "Yes, by the SAS test: \\(\\triangle DEF \\sim \\triangle KLM\\)" },
        { prompt: "Are triangles with sides 3, 5, 6 and 6, 10, 11 similar?", answer: "No: \\(\\dfrac{3}{6} = \\dfrac{5}{10}\\) but \\(\\dfrac{6}{11}\\) is different" },
        { prompt: "In \\(\\triangle ABC\\) and \\(\\triangle PQR\\), \\(\\dfrac{AB}{PQ} = \\dfrac{BC}{QR}\\) and \\(\\angle A \\cong \\angle P\\). Can we say they are similar?", answer: "No: the angle between AB and BC is \\(\\angle B\\), not \\(\\angle A\\)" },
      ],
      pyqExampleId: "bfe31828-e91a-4ad1-a229-90f87f517dbe",
      traps: [
        {
          title: "SAS with an angle that is not included",
          body: "Two sides in proportion with a congruent angle that is not between them prove nothing. The book's example with \\(\\angle Z \\cong \\angle P\\) is the case where the triangles cannot be said to be similar.",
        },
        {
          title: "Stopping at the ratios",
          body: "After writing the equal ratios and the angle, finish with the similarity statement and the name of the test; both carry marks.",
        },
      ],
    },
  ],
};
