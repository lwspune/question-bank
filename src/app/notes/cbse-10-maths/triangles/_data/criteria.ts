import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_TR_CRITERIA_NOTE: SubtopicNote = {
  subtopicName: "Criteria for Similarity of Triangles",
  title: "AA, SSS and SAS: Proving Triangles Similar",
  oneLineDefinition:
    "Two triangles are similar if two angles of one equal two angles of the other (AA), if all three pairs of sides are in one ratio (SSS), or if one angle is equal and the sides including it are in one ratio (SAS).",
  whyItMatters:
    "136 questions, one hundred and twenty-seven of them from the board papers, the most of any page in this chapter. Every year from 2023 to 2026 the board set proofs from parallel lines, proofs of a product such as CA² = CB · CD, and proofs about matching medians, besides one-mark MCQs on which criterion applies.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmtr-criteria",
      name: "Choosing the criterion",
      intuition:
        "For triangles you never need all six facts. Two equal angles force the third, and the right set of side ratios forces the angles, so three short tests are enough.",
      definition:
        "- **AA:** two pairs of equal angles (the third pair is then equal too).\n" +
        "- **SSS:** \\(\\dfrac{AB}{PQ} = \\dfrac{BC}{QR} = \\dfrac{CA}{RP}\\), all three ratios equal.\n" +
        "- **SAS:** one pair of equal angles, and the two sides **including** that angle in the same ratio.\n" +
        "- Match the shortest side with the shortest and the longest with the longest when testing SSS.\n" +
        "- In a proof, write the reason beside each equal angle (common, vertically opposite, alternate, given) and name the criterion at the end.\n" +
        "- Similar is not congruent: the ratio can be anything, not just 1.",
      formula: {
        label: "Three criteria",
        latex: "\\text{AA},\\quad \\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{CA}{RP}\\ (\\text{SSS}),\\quad \\angle B = \\angle Q,\\ \\frac{AB}{PQ} = \\frac{BC}{QR}\\ (\\text{SAS})",
      },
      authoredExample: {
        prompt: "In \\(\\Delta ABC\\), AB = 4 cm, BC = 6 cm, CA = 8 cm; in \\(\\Delta PQR\\), PQ = 6 cm, QR = 9 cm, RP = 12 cm. Are they similar? If \\(\\angle B = 104^\\circ\\), find \\(\\angle Q\\).",
        steps: [
          "\\(\\dfrac{4}{6} = \\dfrac{6}{9} = \\dfrac{8}{12} = \\dfrac{2}{3}\\): SSS, so \\(\\Delta ABC \\sim \\Delta PQR\\).",
          "B matches Q, so \\(\\angle Q = 104^\\circ\\).",
        ],
        answer: "Yes (SSS); ∠Q = 104°",
      },
      selfCheckExample: {
        prompt: "In \\(\\Delta ABC\\) and \\(\\Delta DEF\\), \\(\\dfrac{AB}{DE} = \\dfrac{AC}{DF}\\). Which angle pair must be equal for SAS?",
        steps: [
          "The angle included between AB and AC is \\(\\angle A\\); between DE and DF it is \\(\\angle D\\).",
        ],
        answer: "∠A = ∠D",
      },
      practiceSet: [
        { prompt: "∠A = 50°, ∠B = 60° in ΔABC; ∠P = 60°, ∠R = 70° in ΔPQR. Are they similar, and how?", answer: "Yes: ΔABC ~ ΔQPR (AA)" },
        { prompt: "Sides 3, 4, 5 and 9, 12, 16. Similar?", answer: "No: 3/9 = 4/12 but 5/16 ≠ 1/3" },
        { prompt: "ΔABC ~ ΔDEF with AB = 3DE. Are they congruent?", answer: "No, similar only (ratio 3)" },
      ],
      pyqExampleId: "6c63dc8c-2791-4036-84ee-99e35c987ad3",
      traps: [
        {
          title: "An angle that is not between the two sides",
          body: "SAS needs the angle included by the proportional sides: with AB/DE = BC/FD the angle is ∠B = ∠D (board 2023 MCQ). Two sides with a non-included angle prove nothing (NCERT).",
        },
        {
          title: "The wrong pair of ratios for a given angle",
          body: "If SAS used ∠C = ∠R, the ratios proved were the sides at C and R: AC/BC = PR/QR (board 2026 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmtr-parallel-lines",
      name: "Similar triangles from parallel lines",
      intuition:
        "Parallel lines cut by a transversal give equal alternate or corresponding angles, and two such pairs give AA. Trapeziums and parallelograms are full of them.",
      definition:
        "- Look for **alternate angles** (Z shape), **corresponding angles** (F shape) and **vertically opposite angles** where lines cross.\n" +
        "- **Trapezium** ABCD with \\(AB \\parallel DC\\), diagonals meeting at O: \\(\\Delta OAB \\sim \\Delta OCD\\), so \\(\\dfrac{OA}{OC} = \\dfrac{OB}{OD} = \\dfrac{AB}{CD}\\).\n" +
        "- In a **parallelogram**, opposite sides are parallel and equal: use the equality to turn a ratio into a known length.\n" +
        "- Lines **perpendicular** to the same line are parallel to each other.\n" +
        "- Write the vertices in matching order: the vertex at the crossing point goes first in both.",
      formula: {
        label: "Trapezium diagonals",
        latex: "AB \\parallel DC \\Rightarrow \\frac{OA}{OC} = \\frac{OB}{OD} = \\frac{AB}{CD}",
      },
      authoredExample: {
        prompt: "ABCD is a trapezium with \\(AB \\parallel DC\\), AB = 12 cm, DC = 8 cm. Its diagonals meet at O and OA = 6 cm. Find OC.",
        steps: [
          "\\(\\angle OAB = \\angle OCD\\) and \\(\\angle OBA = \\angle ODC\\) (alternate angles), so \\(\\Delta OAB \\sim \\Delta OCD\\) (AA).",
          "\\(\\dfrac{OA}{OC} = \\dfrac{AB}{CD} = \\dfrac{12}{8}\\), so \\(OC = 4\\) cm.",
        ],
        answer: "OC = 4 cm",
      },
      selfCheckExample: {
        prompt: "In a trapezium with \\(AB \\parallel DC\\), \\(\\dfrac{DO}{OB} = \\dfrac{1}{3}\\). How do AB and CD compare?",
        steps: [
          "\\(\\dfrac{CD}{AB} = \\dfrac{DO}{OB}\\).",
        ],
        answer: "AB = 3CD",
      },
      practiceSet: [
        { prompt: "\\(AB \\parallel PQ\\) with lines AQ and BP crossing at O; AB = 9, PQ = 3, OB = 6. Find OP.", answer: "ΔOAB ~ ΔOQP: OP = 2" },
        { prompt: "\\(XZ \\parallel BC\\) in ΔABC, X on AB, Z on AC, AZ = 4, ZC = 6, BC = 15. Find XZ.", answer: "XZ/BC = AZ/AC: 6" },
      ],
      pyqExampleId: "32c5e8f8-8826-487d-8f04-c13012071e30",
      traps: [
        {
          title: "Matching A with D instead of C",
          body: "In trapezium ABCD the diagonal AC runs from A to C, so ΔOAB matches ΔOCD with A ↔ C and B ↔ D; then OA/OC = OB/OD (board 2023 and 2024).",
        },
        {
          title: "Forgetting the parallelogram's equal sides",
          body: "In 'prove EL = 2BL', ΔELA ~ ΔBLC gives EL/BL = AE/BC. To get AE = 2BC you need DE = BC (congruent triangles at the mid-point M) and AD = BC (the parallelogram) (board 2023 and 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmtr-products",
      name: "Proving products of sides",
      intuition:
        "A product like CA² = CB · CD is a ratio in disguise: CA/CB = CD/CA. Find the two similar triangles whose sides those are, and cross-multiply.",
      definition:
        "- Rewrite the product as a ratio: \\(CA^2 = CB \\cdot CD \\iff \\dfrac{CA}{CB} = \\dfrac{CD}{CA}\\).\n" +
        "- Pick the triangles that have those sides: here \\(\\Delta ADC\\) and \\(\\Delta BAC\\) (both contain C).\n" +
        "- Prove them similar (usually AA, with a common angle), write the ratio, cross-multiply.\n" +
        "- **Converse type:** if \\(AD \\perp BC\\) and \\(AD^2 = BD \\cdot DC\\), then \\(\\Delta ADB \\sim \\Delta CDA\\) (SAS) and \\(\\angle BAC = 90^\\circ\\).\n" +
        "- \\(OA \\cdot OB = OC \\cdot OD\\) gives \\(\\dfrac{OA}{OD} = \\dfrac{OC}{OB}\\) with the vertically opposite angles at O: SAS.",
      formula: {
        label: "Product to ratio",
        latex: "CA^2 = CB \\cdot CD \\iff \\frac{CA}{CB} = \\frac{CD}{CA}",
      },
      authoredExample: {
        prompt: "D is on BC of \\(\\Delta ABC\\) with \\(\\angle ADC = \\angle BAC\\). If CB = 18 cm and CD = 8 cm, find CA.",
        steps: [
          "In \\(\\Delta ADC\\) and \\(\\Delta BAC\\): \\(\\angle ADC = \\angle BAC\\) (given), \\(\\angle C\\) common. So \\(\\Delta ADC \\sim \\Delta BAC\\) (AA).",
          "\\(\\dfrac{CA}{CB} = \\dfrac{CD}{CA}\\), so \\(CA^2 = CB \\cdot CD = 144\\).",
          "\\(CA = 12\\) cm.",
        ],
        answer: "12 cm",
      },
      selfCheckExample: {
        prompt: "Chords AB and CD of a circle meet at P. Which triangle is similar to ΔAPD?",
        steps: [
          "\\(\\angle DAP = \\angle BCP\\) (same segment) and \\(\\angle APD = \\angle CPB\\) (vertically opposite).",
        ],
        answer: "ΔCPB, so PA · PB = PC · PD",
      },
      practiceSet: [
        { prompt: "In ΔABC, AD ⊥ BC, BD = 9, DC = 4, AD = 6. Is ∠BAC = 90°?", answer: "AD² = 36 = BD · DC: yes" },
        { prompt: "Two right triangles PRQ and PSQ share the hypotenuse PQ; PR and QS meet at T. Which product is equal to ST · TQ?", answer: "PT · TR" },
      ],
      pyqExampleId: "818be4f8-5b6f-4300-9866-8905c5df0a09",
      traps: [
        {
          title: "Choosing triangles that do not contain the sides",
          body: "For CA² = CB · CD, both triangles must have C as a vertex: ΔADC and ΔBAC, matched as A ↔ B, D ↔ A, C ↔ C (board 2023, 2025 and 2026).",
        },
        {
          title: "Using AA in the converse",
          body: "Given AD² = BD · DC you know a ratio and a right angle, not two angles: the criterion is SAS, and the right angle at A comes after (board 2023 and 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmtr-medians",
      name: "Medians and other matching lines",
      intuition:
        "In similar triangles every matching length grows by the same factor: sides, medians, angle bisectors, altitudes and perimeters all share one ratio.",
      definition:
        "- If \\(\\Delta ABC \\sim \\Delta PQR\\), then \\(\\dfrac{AB}{PQ} = \\dfrac{AD}{PM}\\) for medians AD, PM, and likewise for angle bisectors and altitudes.\n" +
        "- **Proof for medians:** \\(\\dfrac{AB}{PQ} = \\dfrac{BC}{QR} = \\dfrac{2BD}{2QM}\\), and \\(\\angle B = \\angle Q\\), so \\(\\Delta ABD \\sim \\Delta PQM\\) (SAS).\n" +
        "- **Converse:** two sides and the median between them proportional (AB, BC, AD) gives first \\(\\Delta ABD \\sim \\Delta PQM\\) (SSS), then \\(\\Delta ABC \\sim \\Delta PQR\\) (SAS).\n" +
        "- If the median is to the third side (AB, AC, median AD), extend AD to E with DE = AD and use congruent triangles first.",
      formula: {
        label: "Matching lines",
        latex: "\\Delta ABC \\sim \\Delta PQR \\Rightarrow \\frac{AB}{PQ} = \\frac{\\text{median}}{\\text{median}} = \\frac{\\text{altitude}}{\\text{altitude}}",
      },
      authoredExample: {
        prompt: "\\(\\Delta ABC \\sim \\Delta PQR\\), AB = 10 cm, PQ = 15 cm and the median AD = 6 cm. Find the median PM.",
        steps: [
          "\\(\\dfrac{AD}{PM} = \\dfrac{AB}{PQ} = \\dfrac{2}{3}\\).",
          "\\(PM = 9\\) cm.",
        ],
        answer: "9 cm",
      },
      selfCheckExample: {
        prompt: "Similar triangles have corresponding altitudes 4 cm and 6 cm. The smaller has a side of 10 cm. Find the matching side.",
        steps: [
          "Ratio \\(\\dfrac{4}{6} = \\dfrac{2}{3}\\).",
        ],
        answer: "15 cm",
      },
      practiceSet: [
        { prompt: "ΔABC ~ ΔPQR in ratio 3 : 5; AD and PS are altitudes with AD = 4.5 cm. Find PS.", answer: "7.5 cm" },
        { prompt: "In the median proof, why is BD/QM = BC/QR?", answer: "BD = BC/2 and QM = QR/2" },
      ],
      pyqExampleId: "1fca2950-40c2-4ab6-9978-8d42b59054b6",
      traps: [
        {
          title: "Using SSS on the big triangles at once",
          body: "With only AB, BC and median AD proportional, you do not know the third sides; first prove ΔABD ~ ΔPQM, get ∠B = ∠Q, then SAS (board 2023, 2024 and 2025).",
        },
        {
          title: "Similar where congruent is needed",
          body: "When the median is drawn to the third side, extending it gives a pair of congruent triangles, and it is the congruence that gives the equal sides (board 2023).",
        },
      ],
    },
  ],
};
