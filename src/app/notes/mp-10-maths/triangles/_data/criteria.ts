import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_TR_CRITERIA_NOTE: SubtopicNote = {
  subtopicName: "Criteria for Similarity of Triangles",
  title: "Criteria for Similarity: AA, SSS and SAS",
  oneLineDefinition:
    "Two triangles are similar when two pairs of angles are equal (AA), all three pairs of sides are in one ratio (SSS), or one angle is equal and the sides including it are in one ratio (SAS).",
  whyItMatters:
    "4 questions. A 2025 one-sentence part asked for one condition of similarity. Proofs that two triangles are similar came as OR questions in 2024 (parallel lines) and 2025 (a product of lengths), and a 2026 OR asked for an angle after proving similarity by SSS.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmtr-three-tests",
      name: "The three tests for similar triangles",
      intuition:
        "Once two angles of a triangle are fixed, the third is fixed too, and so is the shape. That is why one test is enough for triangles, while a general polygon needs both angles and sides checked.",
      definition:
        "- **AAA:** if corresponding angles are equal, the sides are in the same ratio and the triangles are similar.\n" +
        "- **AA:** two pairs of equal angles are enough, since the third pair follows from the angle sum of \\(180^\\circ\\).\n" +
        "- **SSS:** if corresponding sides are in the same ratio, the corresponding angles are equal and the triangles are similar.\n" +
        "- **SAS:** one angle of a triangle equals one angle of the other, and the sides **including** these angles are in the same ratio.\n" +
        "- **Order of letters:** \\(\\triangle ABC \\sim \\triangle PQR\\) pairs A with P, B with Q, C with R. Matching angles are equal.\n" +
        "- To match vertices from side ratios, the vertex shared by two sides of one triangle pairs with the vertex shared by the matching two sides of the other.",
      formula: {
        label: "SSS similarity",
        latex: "\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{CA}{RP} \\;\\Rightarrow\\; \\triangle ABC \\sim \\triangle PQR",
      },
      authoredExample: {
        prompt: "The sides of \\(\\triangle ABC\\) are \\(AB = 4\\) cm, \\(BC = 5\\) cm, \\(CA = 7\\) cm, and of \\(\\triangle PQR\\) are \\(PQ = 10\\) cm, \\(QR = 12.5\\) cm, \\(RP = 17.5\\) cm. If \\(\\angle A = 44^\\circ\\) and \\(\\angle B = 78^\\circ\\), find \\(\\angle R\\).",
        steps: [
          "\\(\\dfrac{AB}{PQ} = \\dfrac{4}{10} = 0.4\\), \\(\\dfrac{BC}{QR} = \\dfrac{5}{12.5} = 0.4\\), \\(\\dfrac{CA}{RP} = \\dfrac{7}{17.5} = 0.4\\).",
          "All three ratios are equal, so \\(\\triangle ABC \\sim \\triangle PQR\\) (SSS similarity).",
          "R matches C, so \\(\\angle R = \\angle C = 180^\\circ - 44^\\circ - 78^\\circ\\).",
        ],
        answer: "\\(\\angle R = 58^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle DEF\\) and \\(\\triangle LMN\\), \\(\\angle D = \\angle L = 65^\\circ\\) and \\(\\dfrac{DE}{LM} = \\dfrac{DF}{LN} = \\dfrac{3}{2}\\). Are the triangles similar? Name the test.",
        steps: [
          "The equal angle D lies between sides DE and DF, and angle L between LM and LN.",
          "Those including sides are in one ratio.",
        ],
        answer: "Yes, \\(\\triangle DEF \\sim \\triangle LMN\\) by SAS",
      },
      practiceSet: [
        { prompt: "\\(\\triangle XYZ \\sim \\triangle KLM\\), \\(\\angle X = 52^\\circ\\) and \\(\\angle M = 73^\\circ\\). Find \\(\\angle Y\\).", answer: "\\(55^\\circ\\)" },
        { prompt: "Two angles of one triangle are \\(35^\\circ\\) and \\(95^\\circ\\). Two angles of another are \\(95^\\circ\\) and \\(50^\\circ\\). Are the triangles similar?", answer: "Yes, by AA: the third angle of the first is \\(50^\\circ\\)" },
        { prompt: "Are triangles with sides 3, 4, 6 cm and 6, 8, 10 cm similar?", answer: "No: \\(\\dfrac{3}{6} = \\dfrac{4}{8}\\), but \\(\\dfrac{6}{10} \\neq \\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "d27c7585-9b08-4b29-8774-2c1f82527eb2",
      traps: [
        {
          title: "SAS with a side that does not hold the angle",
          body: "In SAS the equal angle must sit between the two sides you compare. If angle B is the equal one, compare AB and BC, not AC.",
        },
        {
          title: "Pairing vertices from the picture, not the ratios",
          body: "When the sides decide the similarity, match each vertex by the two sides that meet there. Matching by position on the page can give the wrong angle.",
        },
        {
          title: "Thinking AA needs three angles",
          body: "Two pairs of equal angles prove similarity. The third pair is equal anyway, because each triangle's angles add up to \\(180^\\circ\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmtr-similarity-proof",
      name: "Writing a proof that two triangles are similar",
      intuition:
        "Every such proof has the same skeleton: name the two triangles, give two facts with a reason for each, and name the test. Parallel lines give equal angles; a product of lengths hides a ratio.",
      definition:
        "- Name the two triangles, with matching vertices in the same order.\n" +
        "- Give each equal angle with its reason in brackets: **vertically opposite angles**, **alternate angles** (parallel lines and a transversal), **corresponding angles**, or a **common angle**.\n" +
        "- A product such as \\(a \\cdot b = c \\cdot d\\) becomes a ratio when you divide: \\(\\dfrac{a}{c} = \\dfrac{d}{b}\\). Pick the triangles whose sides hold those lengths.\n" +
        "- End with the test in brackets (AA or SAS).\n" +
        "- If asked for equal angles after that, they are **corresponding angles of similar triangles**.",
      formula: {
        label: "A product turned into a ratio",
        latex: "a \\cdot b = c \\cdot d \\;\\Rightarrow\\; \\frac{a}{c} = \\frac{d}{b}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), S lies on PQ and T on PR with \\(ST \\parallel QR\\). Prove that \\(\\triangle PST \\sim \\triangle PQR\\).",
        steps: [
          "In \\(\\triangle PST\\) and \\(\\triangle PQR\\):",
          "\\(\\angle SPT = \\angle QPR\\) (common angle).",
          "\\(ST \\parallel QR\\) and PQ is a transversal, so \\(\\angle PST = \\angle PQR\\) (corresponding angles).",
          "So \\(\\triangle PST \\sim \\triangle PQR\\) (AA similarity).",
        ],
        answer: "\\(\\triangle PST \\sim \\triangle PQR\\), by AA",
      },
      selfCheckExample: {
        prompt: "Segments AD and BC cross at O, with \\(AO = 3\\) cm, \\(OD = 6\\) cm, \\(BO = 4\\) cm and \\(OC = 8\\) cm. Is \\(\\triangle AOB \\sim \\triangle DOC\\)? Name the test.",
        steps: [
          "\\(\\dfrac{AO}{DO} = \\dfrac{3}{6} = \\dfrac{1}{2}\\) and \\(\\dfrac{BO}{CO} = \\dfrac{4}{8} = \\dfrac{1}{2}\\).",
          "\\(\\angle AOB = \\angle DOC\\) (vertically opposite angles), and it lies between those sides.",
        ],
        answer: "Yes, by SAS",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(\\angle B = 90^\\circ\\) and \\(BD \\perp AC\\). Name a triangle similar to \\(\\triangle ABC\\) that shares angle A.", answer: "\\(\\triangle ADB\\): \\(\\angle A\\) is common and \\(\\angle ADB = \\angle ABC = 90^\\circ\\), so \\(\\triangle ABC \\sim \\triangle ADB\\) (AA)" },
        { prompt: "Two straight lines cross at a point. What reason makes the opposite angles equal?", answer: "They are vertically opposite angles" },
      ],
      pyqExampleId: "73d40aff-60f8-4e3b-b5a1-2a999037ff4e",
      traps: [
        {
          title: "An angle with no reason",
          body: "Writing 'angle POQ equals angle SOR' without '(vertically opposite angles)' loses the step mark. Every equal angle needs its reason.",
        },
        {
          title: "Leaving the product as it is",
          body: "A product of lengths cannot be used for SAS directly. Divide to turn it into two equal ratios, then check that the angle between those sides is equal.",
        },
      ],
    },
  ],
};
