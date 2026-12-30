import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_TR_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Similarity",
  title: "Using Similarity: Heights, Shadows and Proofs",
  oneLineDefinition:
    "Once two triangles are similar, their sides are in one ratio: this finds heights from shadows, lengths in a game board, and proves results about altitudes, medians and right triangles.",
  whyItMatters:
    "41 questions, eighteen of them from the board papers. The board asked for a shadow or a tower's height in 2024, 2025 and 2026, a carom-board case study in 2026, and proofs on a right triangle with the altitude to its hypotenuse.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmtr-measure",
      name: "Heights and shadows",
      intuition:
        "At one moment the sun's rays all make the same angle with the ground, so every upright object and its shadow form similar right triangles. A lamp works the same way, with the lamp post in the picture.",
      definition:
        "- **Sun:** pole and tower, with their shadows at the same time, give similar right triangles: \\(\\dfrac{\\text{height}_1}{\\text{shadow}_1} = \\dfrac{\\text{height}_2}{\\text{shadow}_2}\\).\n" +
        "- **Lamp post:** the post and the person are both vertical, so the big triangle (post, its foot to the tip of the shadow) is similar to the small one (person and shadow).\n" +
        "- In the lamp case the big triangle's base is **distance walked + shadow**.\n" +
        "- Draw the figure, mark the right angles, and name the similar triangles before writing the ratio.\n" +
        "- Distance walked = speed × time.",
      formula: {
        label: "Lamp post",
        latex: "\\frac{\\text{lamp height}}{\\text{person's height}} = \\frac{\\text{distance} + \\text{shadow}}{\\text{shadow}}",
      },
      authoredExample: {
        prompt: "A 1.6 m tall girl walks away from a 4.8 m lamp post at 1 m/s. Find the length of her shadow after 5 seconds.",
        steps: [
          "She is 5 m from the post. Let the shadow be \\(x\\) m.",
          "The two triangles are similar (both right-angled, common angle at the shadow's tip): \\(\\dfrac{4.8}{1.6} = \\dfrac{5 + x}{x}\\).",
          "\\(3x = 5 + x\\), so \\(x = 2.5\\) m.",
        ],
        answer: "2.5 m",
      },
      selfCheckExample: {
        prompt: "A 4 m pole casts a 3 m shadow. At the same time a building casts a 21 m shadow. How tall is the building?",
        steps: [
          "\\(\\dfrac{h}{21} = \\dfrac{4}{3}\\).",
        ],
        answer: "28 m",
      },
      practiceSet: [
        { prompt: "A 1.8 m man stands 6 m from a 5.4 m lamp post. Find his shadow.", answer: "3 m" },
        { prompt: "A tree casts a 15 m shadow when a 2 m stick casts a 2.5 m shadow. Height of the tree?", answer: "12 m" },
      ],
      pyqExampleId: "560c65a8-b7ac-4594-9c44-1c8c0668183a",
      traps: [
        {
          title: "Forgetting the distance walked",
          body: "In the lamp-post questions the shadow is not compared with the walk alone: the big triangle's base is the distance from the post plus the shadow (board 2025 and 2026).",
        },
        {
          title: "Turning the ratio upside down",
          body: "Keep height over shadow on both sides: 7.5 / 5 = h / 24 gives h = 36 m (board 2024 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmtr-app-lines",
      name: "Perimeters, medians and bisectors in the same ratio",
      intuition:
        "Scaling a triangle scales everything drawn on it. The ratio of any two matching lengths, including perimeters, equals the ratio of the sides.",
      definition:
        "- If \\(\\Delta ABC \\sim \\Delta PQR\\): \\(\\dfrac{\\text{perimeter of } ABC}{\\text{perimeter of } PQR} = \\dfrac{AB}{PQ}\\).\n" +
        "- The same ratio holds for matching **medians**, **altitudes** and **angle bisectors**.\n" +
        "- To prove it for bisectors CD and GH: half-angles are equal, so \\(\\Delta ACD \\sim \\Delta FGH\\) (AA), then read the ratio.\n" +
        "- Write the ratio in the order the question asks (PQ/AB, not AB/PQ).",
      formula: {
        label: "Perimeters",
        latex: "\\frac{\\text{perimeter}(ABC)}{\\text{perimeter}(PQR)} = \\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{CA}{RP}",
      },
      authoredExample: {
        prompt: "Similar triangles ABC and PQR have perimeters 45 cm and 30 cm, and AB = 12 cm. Find PQ.",
        steps: [
          "\\(\\dfrac{PQ}{AB} = \\dfrac{30}{45} = \\dfrac{2}{3}\\).",
          "\\(PQ = 8\\) cm.",
        ],
        answer: "8 cm",
      },
      selfCheckExample: {
        prompt: "ΔABC ~ ΔDEF; the bisector of ∠C is 5 cm and that of ∠F is 7.5 cm. Find AB : DE.",
        steps: [
          "Bisectors are in the ratio of sides.",
        ],
        answer: "2 : 3",
      },
      practiceSet: [
        { prompt: "Perimeters are 60 cm and 40 cm. Find QR if BC = 18 cm.", answer: "12 cm" },
        { prompt: "Medians AD = 8 cm and PM = 10 cm in similar triangles. If AB = 12 cm, find PQ.", answer: "15 cm" },
      ],
      pyqExampleId: "c8589d3d-3ded-4ee1-9217-7cb4cb75106f",
      traps: [
        {
          title: "The ratio the wrong way round",
          body: "Perimeters 56 cm (ABC) and 48 cm (PQR) give PQ/AB = 48/56 = 6/7; 7/6 is AB/PQ (board 2024 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmtr-app-proofs",
      name: "Proofs with altitudes and right triangles",
      intuition:
        "Most of these proofs come down to two right angles, or one right angle and a common angle. Name the pair, state AA, and read the ratio you were asked for.",
      definition:
        "- Two **altitudes** of a triangle give many right triangles; pair any two that share an angle (AA).\n" +
        "- **Right triangle with the altitude to the hypotenuse** (\\(\\angle A = 90^\\circ\\), \\(AD \\perp BC\\)): \\(\\Delta ADB \\sim \\Delta CDA \\sim \\Delta CAB\\).\n" +
        "- From these: \\(AD^2 = BD \\cdot DC\\), \\(AB^2 = BD \\cdot BC\\), \\(AC^2 = CD \\cdot CB\\).\n" +
        "- If the question says 'hence', use the similarity just proved to find the length.",
      formula: {
        label: "Altitude to the hypotenuse",
        latex: "AD^2 = BD \\cdot DC, \\quad AC^2 = CD \\cdot CB",
      },
      authoredExample: {
        prompt: "In \\(\\Delta ABC\\), \\(\\angle A = 90^\\circ\\) and \\(AD \\perp BC\\). If BD = 9 cm and DC = 16 cm, find AD and AC.",
        steps: [
          "\\(\\Delta ADB \\sim \\Delta CDA\\) (each right-angled at D, and \\(\\angle B = \\angle CAD\\), both being \\(90^\\circ - \\angle C\\)).",
          "\\(\\dfrac{AD}{CD} = \\dfrac{BD}{AD}\\), so \\(AD^2 = 9 \\times 16 = 144\\) and \\(AD = 12\\) cm.",
          "\\(AC^2 = CD \\cdot CB = 16 \\times 25 = 400\\), so \\(AC = 20\\) cm.",
        ],
        answer: "AD = 12 cm, AC = 20 cm",
      },
      selfCheckExample: {
        prompt: "Altitudes AD and CE of ΔABC meet at P. Why is ΔAEP ~ ΔCDP?",
        steps: [
          "\\(\\angle AEP = \\angle CDP = 90^\\circ\\), and \\(\\angle APE = \\angle CPD\\) (vertically opposite).",
        ],
        answer: "AA",
      },
      practiceSet: [
        { prompt: "∠A = 90°, AD ⊥ BC, BC = 13 cm, BD = 4 cm. Find AD.", answer: "DC = 9: AD = 6 cm" },
        { prompt: "∠A = 90°, AD ⊥ BC, BD = 2, BC = 8. Find AB.", answer: "AB² = 16: 4" },
      ],
      pyqExampleId: "ae4a6ed7-c40d-4863-b3ad-e69df9cb988f",
      traps: [
        {
          title: "Matching the wrong vertices",
          body: "In ΔADB ~ ΔCDA, D matches D (the right angles) and B matches A: the ratio is AD/CD = BD/AD, not AD/BD = CD/AD read off the wrong pairs (board 2025).",
        },
        {
          title: "Using DC where the whole hypotenuse is needed",
          body: "AC² = CD · CB uses the whole of BC, not BD: with BC = 16 cm and DC = 4 cm, AC² = 64 and AC = 8 cm (board 2025 MCQ).",
        },
      ],
    },
  ],
};
