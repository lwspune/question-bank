import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_RO_PRISM_NOTE: SubtopicNote = {
  subtopicName: "Refraction Through a Prism",
  title: "Refraction Through a Prism",
  oneLineDefinition:
    "A prism turns a ray through δ = i + e − A, with r₁ + r₂ = A; the deviation is least when the ray passes symmetrically, parallel to the base, and then n = sin((A + Dm)/2) / sin(A/2).",
  whyItMatters:
    "3 questions: one each from 2023, 2024 and 2025. Both written ones (2023 and 2025) ask you to derive the refractive index of the prism's material. 2024 asked, in one sentence, in which position the ray inside the prism runs parallel to its base.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppro-min-deviation",
      name: "Angle of deviation and the prism formula",
      intuition:
        "A glass prism bends a ray at the face it enters and again at the face it leaves, both times towards its thicker base. Turn the prism slowly and the total bend first shrinks, then grows again. At the smallest bend the ray goes through evenly, entering and leaving at the same angle, and that one angle is enough to find the glass's refractive index.",
      definition:
        "**Board derivation** (prism ABC of angle A; a ray PQ falls on face AB at angle of incidence i, refracts at \\(r_1\\), meets face AC at \\(r_2\\) and leaves along RS at angle e):\n" +
        "- The normals at Q and R meet at N. In the quadrilateral AQNR the angles at Q and R are right angles, so \\(\\angle QNR = 180^\\circ - A\\).\n" +
        "- In triangle QNR: \\(r_1 + r_2 + (180^\\circ - A) = 180^\\circ\\), so \\(r_1 + r_2 = A\\).\n" +
        "- Total deviation: \\(\\delta = (i - r_1) + (e - r_2) = i + e - A\\).\n" +
        "- At **minimum deviation** \\(D_m\\): \\(i = e\\) and \\(r_1 = r_2 = r\\). So \\(r = \\dfrac{A}{2}\\) and \\(i = \\dfrac{A + D_m}{2}\\).\n" +
        "- Snell's law at the first face: \\(n_{21} = \\dfrac{\\sin i}{\\sin r} = \\dfrac{\\sin\\left(\\dfrac{A + D_m}{2}\\right)}{\\sin\\dfrac{A}{2}}\\).\n" +
        "- A graph of δ against i has one lowest point, \\(D_m\\). There the ray inside the prism is **parallel to its base** (for an equilateral or isosceles prism).\n" +
        "- **Thin prism** (small A): \\(D_m = (n_{21} - 1)A\\).",
      formula: {
        label: "Refractive index of a prism",
        latex: "n_{21} = \\frac{\\sin\\left(\\frac{A + D_m}{2}\\right)}{\\sin\\frac{A}{2}}, \\qquad r_1 + r_2 = A",
      },
      authoredExample: {
        prompt: "An equilateral glass prism (A = 60°) gives a minimum deviation of 60°. Find the refractive index of the glass and the angle of incidence at minimum deviation.",
        steps: [
          "Given: \\(A = 60^\\circ\\), \\(D_m = 60^\\circ\\).",
          "Angle of incidence: \\(i = \\dfrac{A + D_m}{2} = 60^\\circ\\); inside, \\(r = \\dfrac{A}{2} = 30^\\circ\\).",
          "Formula: \\(n = \\dfrac{\\sin 60^\\circ}{\\sin 30^\\circ} = \\dfrac{\\sqrt{3}/2}{1/2} = \\sqrt{3}\\).",
        ],
        answer: "√3 ≈ 1.73; angle of incidence 60°",
      },
      selfCheckExample: {
        prompt: "A thin prism of angle 4° is made of glass of refractive index 1.5. Find its angle of minimum deviation.",
        steps: ["\\(D_m = (n - 1)A = 0.5 \\times 4^\\circ = 2^\\circ\\)."],
        answer: "2°",
      },
      practiceSet: [
        { prompt: "For a prism of angle 60° at minimum deviation, what is the angle of refraction inside the prism?", answer: "30°" },
        { prompt: "A prism of angle 60° has refractive index √2. Find its angle of minimum deviation.", answer: "30°, since \\(\\sin\\frac{60^\\circ + D_m}{2} = \\sqrt{2}\\sin 30^\\circ = \\frac{1}{\\sqrt{2}}\\) gives \\(\\frac{60^\\circ + D_m}{2} = 45^\\circ\\)" },
        { prompt: "Write the relation between the angle of deviation, the angles of incidence and emergence, and the angle of the prism.", answer: "δ = i + e − A" },
      ],
      pyqExampleId: "d87a5ef1-e4b5-4bfb-8854-a83b431c2784",
      traps: [
        {
          title: "Halves left out",
          body: "Both angles in the formula are halved: sin((A + Dm)/2) on top and sin(A/2) below. Writing sin(A + Dm) loses the mark.",
        },
        {
          title: "r₁ + r₂ = 180° − A",
          body: "180° − A is the angle between the NORMALS. The two angles of refraction add up to A itself.",
        },
        {
          title: "i = r at minimum deviation",
          body: "At minimum deviation i = e and r₁ = r₂. The angle of incidence is never equal to the angle of refraction at a glass face.",
        },
        {
          title: "No ray diagram",
          body: "The derivation needs the labelled diagram: the prism, the normals meeting at N, and the angles i, r₁, r₂, e and δ. Without it the steps cannot be followed.",
        },
      ],
    },
  ],
};
