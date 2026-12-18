import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_TR_CRITERIA_NOTE: SubtopicNote = {
  subtopicName: "Criteria for Similarity of Triangles",
  title: "Criteria for Similarity of Triangles",
  oneLineDefinition:
    "Two triangles are similar if two angles match (AA), all three sides are in proportion (SSS), or one angle matches and the sides including it are in proportion (SAS).",
  whyItMatters:
    "11 questions. The MCQs find a missing angle of similar triangles or pick the condition for SAS similarity. The written ones prove two triangles similar from their sides, prove the AAA theorem itself, or use similarity to prove a result about lengths.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmtr-criteria",
      name: "AA, SSS and SAS",
      intuition:
        "Fix two angles of a triangle and the third is fixed too, so the shape is decided and only the size can change. That is why matching angles is enough for similarity, and matching side ratios works just as well.",
      definition:
        "- **AAA / AA:** corresponding angles equal; two pairs are enough, since the third follows from the angle sum.\n" +
        "- **SSS:** \\(\\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{CA}{FD}\\).\n" +
        "- **SAS:** one pair of angles equal and the sides **including** those angles in proportion: if \\(\\angle B = \\angle E\\), you need \\(\\dfrac{AB}{DE} = \\dfrac{BC}{EF}\\).\n" +
        "- In \\(\\triangle ABC \\sim \\triangle DEF\\) the **order** of letters fixes the pairs: A with D, B with E, C with F.\n" +
        "- Similar triangles have **equal corresponding angles**, so a missing angle comes from the angle sum, \\(180^\\circ\\).\n" +
        "- **AAA theorem proof:** cut DP = AB on DE and DQ = AC on DF; \\(\\triangle ABC \\cong \\triangle DPQ\\) (SAS), so \\(PQ \\parallel EF\\), and BPT gives the ratios.",
      formula: {
        label: "SAS similarity",
        latex: "\\angle B = \\angle E \\;\\text{and}\\; \\frac{AB}{DE} = \\frac{BC}{EF} \\;\\Rightarrow\\; \\triangle ABC \\sim \\triangle DEF",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC \\sim \\triangle PQR\\), \\(\\angle A = 50^\\circ\\) and \\(\\angle Q = 70^\\circ\\). Find \\(\\angle C\\).",
        steps: [
          "B corresponds to Q, so \\(\\angle B = 70^\\circ\\).",
          "\\(\\angle C = 180^\\circ - 50^\\circ - 70^\\circ\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Triangles with sides 2, 3, 4 cm and 5, 7.5, 10 cm: are they similar?",
        steps: [
          "\\(\\dfrac{2}{5} = 0.4\\), \\(\\dfrac{3}{7.5} = 0.4\\), \\(\\dfrac{4}{10} = 0.4\\).",
          "All three ratios are equal.",
        ],
        answer: "Yes, by SSS",
      },
      practiceSet: [
        { prompt: "\\(\\triangle PQR \\sim \\triangle XYZ\\), \\(\\angle P = 35^\\circ\\), \\(\\angle Z = 85^\\circ\\). Find \\(\\angle Q\\).", answer: "\\(60^\\circ\\)" },
        { prompt: "If \\(\\angle A = \\angle D\\) in triangles ABC and DEF, which ratio of sides gives SAS similarity?", answer: "\\(\\dfrac{AB}{DE} = \\dfrac{AC}{DF}\\)" },
        { prompt: "Are triangles with sides 4, 6, 9 and 6, 9, 12 similar?", answer: "No: \\(\\dfrac{9}{12} \\neq \\dfrac{4}{6}\\)" },
      ],
      pyqExampleId: "f58c9dad-1285-4627-83bb-0b7f446d2434",
      traps: [
        {
          title: "SAS with the wrong sides",
          body: "The equal angle must lie between the two sides you compare. For ∠B = ∠E use AB, BC and DE, EF, not a side opposite the angle.",
        },
        {
          title: "Matching angles out of order",
          body: "In △ABC ∼ △DEF, ∠E pairs with ∠B, not ∠C. Read the pairs from the order of the letters.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmtr-similarity-proofs",
      name: "Using similar triangles to prove a result",
      intuition:
        "A result like RP² = RQ × RM, or a ratio of pieces of diagonals, is really a pair of equal ratios in disguise. Find two triangles that hold those lengths, prove them similar, and write their sides in proportion.",
      definition:
        "- Read the result and spot the triangles whose sides appear in it.\n" +
        "- Prove them similar, usually by **AA**: a common angle, vertically opposite angles, or alternate angles from parallel lines.\n" +
        "- Write the proportion of corresponding sides, then cross-multiply or rearrange to reach the result.\n" +
        "- **Trapezium** \\(AB \\parallel DC\\), diagonals meeting at O: \\(\\triangle AOB \\sim \\triangle COD\\) by alternate angles.\n" +
        "- Write **Given, To prove, Proof**, and give a reason for every step.",
      formula: {
        label: "Product of lengths from a proportion",
        latex: "\\frac{RM}{RP} = \\frac{RP}{RQ} \\;\\Rightarrow\\; RP^2 = RQ \\times RM",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), D is a point on BC with \\(\\angle ADC = \\angle BAC\\). Prove that \\(CA^2 = CB \\times CD\\).",
        steps: [
          "In \\(\\triangle CDA\\) and \\(\\triangle CAB\\): \\(\\angle CDA = \\angle CAB\\) (given), \\(\\angle C\\) is common.",
          "So \\(\\triangle CDA \\sim \\triangle CAB\\) (AA).",
          "Corresponding sides: \\(\\dfrac{CD}{CA} = \\dfrac{CA}{CB}\\).",
        ],
        answer: "\\(CA^2 = CB \\times CD\\)",
      },
      practiceSet: [
        { prompt: "In a trapezium ABCD with \\(AB \\parallel DC\\), diagonals meet at O. Name the two similar triangles and the criterion.", answer: "\\(\\triangle AOB \\sim \\triangle COD\\), by AA (alternate angles)" },
        { prompt: "Two triangles share an angle and have another pair of equal angles. Which criterion makes them similar?", answer: "AA" },
      ],
      pyqExampleId: "647d3921-60d1-4968-bd67-f9d6acba2210",
      traps: [
        {
          title: "Wrong correspondence",
          body: "Write the similar triangles with matching vertices in matching places. △RMP ∼ △RPQ, not △RMP ∼ △RQP, or the side ratios come out wrong.",
        },
      ],
    },
  ],
};
