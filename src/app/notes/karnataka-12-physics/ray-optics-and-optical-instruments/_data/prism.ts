import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_RO_PRISM_NOTE: SubtopicNote = {
  subtopicName: "Refraction Through a Prism",
  title: "Deviation by a Prism and Minimum Deviation",
  oneLineDefinition:
    "Inside a prism r₁ + r₂ = A and the ray turns through δ = i + e − A; at the lowest point of the δ against i graph, the minimum deviation Dm, the ray passes through evenly and n₂₁ = sin((A + Dm)/2) / sin(A/2), so Dm depends on the prism's angle and on the refractive index of its glass relative to the medium around it.",
  whyItMatters:
    "2 questions, both one-mark MCQs of 2026. The March paper asked what the angle of minimum deviation depends on, and the April paper asked you to read the minimum deviation off a graph of the angle of deviation against the angle of incidence.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapro-prism-deviation",
      name: "Angle of deviation and the minimum deviation formula",
      intuition:
        "A prism bends a ray twice, at the face it enters and at the face it leaves, both times towards its base. Swing the incoming ray from a small angle to a large one and the total bend first falls, then rises again. The bottom of that dip is the minimum deviation, and it happens when the ray enters and leaves at the same angle.",
      definition:
        "**Board derivation** (prism of angle A; a ray enters face AB at angle of incidence i, refracts at \\(r_1\\), meets face AC at \\(r_2\\) and leaves at angle of emergence e):\n" +
        "- The normals at the two faces meet at N. The quadrilateral formed by the prism's apex, the two points of refraction and N has right angles at both faces, so the angle at N is \\(180^\\circ - A\\).\n" +
        "- In the triangle formed by the two points of refraction and N: \\(r_1 + r_2 + (180^\\circ - A) = 180^\\circ\\), so \\(r_1 + r_2 = A\\).\n" +
        "- Deviation at the first face is \\(i - r_1\\) and at the second \\(e - r_2\\), so \\(\\delta = i + e - A\\).\n" +
        "- **Graph of δ against i:** δ falls to a lowest value \\(D_m\\) and then rises; any other δ comes from two values of i. At \\(D_m\\), \\(i = e\\) and \\(r_1 = r_2 = r\\).\n" +
        "- Then \\(2r = A\\), so \\(r = \\dfrac{A}{2}\\), and \\(D_m = 2i - A\\), so \\(i = \\dfrac{A + D_m}{2}\\).\n" +
        "- Snell's law at the first face: \\(n_{21} = \\dfrac{n_2}{n_1} = \\dfrac{\\sin\\left(\\dfrac{A + D_m}{2}\\right)}{\\sin\\dfrac{A}{2}}\\), where \\(n_2\\) is the prism's index and \\(n_1\\) the surrounding medium's.\n" +
        "- So \\(D_m\\) depends on the **prism angle A**, the **refractive index of the prism material** and the **refractive index of the surrounding medium**.\n" +
        "- **Thin prism** (small A): \\(D_m = (n_{21} - 1)A\\).",
      formula: {
        label: "Refractive index at minimum deviation",
        latex: "n_{21} = \\frac{\\sin\\left(\\frac{A + D_m}{2}\\right)}{\\sin\\frac{A}{2}}, \\qquad \\delta = i + e - A, \\qquad r_1 + r_2 = A",
        symbols: [
          { symbol: "\\(A\\)", meaning: "angle of the prism" },
          { symbol: "\\(D_m\\)", meaning: "angle of minimum deviation" },
          { symbol: "\\(n_{21}\\)", meaning: "refractive index of the prism with respect to the surrounding medium" },
        ],
      },
      authoredExample: {
        prompt: "A glass prism of angle 50° gives a minimum deviation of 30° in air. Find the angle of incidence at minimum deviation and the refractive index of the glass.",
        steps: [
          "Given: \\(A = 50^\\circ\\), \\(D_m = 30^\\circ\\).",
          "Angle of incidence: \\(i = \\dfrac{A + D_m}{2} = \\dfrac{80^\\circ}{2} = 40^\\circ\\); inside, \\(r = \\dfrac{A}{2} = 25^\\circ\\).",
          "Formula: \\(n = \\dfrac{\\sin 40^\\circ}{\\sin 25^\\circ}\\).",
          "Substitution: \\(n = \\dfrac{0.643}{0.423} \\approx 1.52\\).",
        ],
        answer: "Angle of incidence 40°; refractive index about 1.52",
      },
      selfCheckExample: {
        prompt: "A thin prism of angle 5° is made of glass of refractive index 1.6. Find its angle of minimum deviation in air.",
        steps: ["\\(D_m = (n - 1)A = 0.6 \\times 5^\\circ = 3^\\circ\\)."],
        answer: "3°",
      },
      practiceSet: [
        { prompt: "On the graph of deviation against incidence for a prism, the lowest point is at δ = 40° when i = 50°. Find the angle of the prism.", answer: "60°, since \\(A = 2i - D_m = 100^\\circ - 40^\\circ\\)" },
        { prompt: "A thin glass prism (n = 1.5) of angle 6° deviates light by 3° in air. About how much does it deviate light in water (n = 1.33)?", answer: "About 0.77°, since \\(n_{21} = \\frac{1.5}{1.33} \\approx 1.128\\) and \\(D_m = 0.128 \\times 6^\\circ\\)" },
        { prompt: "At minimum deviation, how are the two angles of refraction inside the prism related to the prism angle?", answer: "They are equal, each \\(\\frac{A}{2}\\)" },
      ],
      pyqExampleId: "3db100b4-7844-43c9-ba5b-46823b12ebed",
      traps: [
        {
          title: "Any point of the graph",
          body: "The minimum deviation is the LOWEST point of the δ against i curve. A deviation read at some other angle of incidence is larger, and the same value comes from two angles of incidence.",
        },
        {
          title: "The surrounding medium forgotten",
          body: "The formula gives the index of the prism RELATIVE to the medium around it. Put the prism in water and Dm becomes smaller, so Dm depends on the medium too, not on the prism alone.",
        },
        {
          title: "Halves left out",
          body: "Both angles are halved: sin((A + Dm)/2) on top and sin(A/2) below.",
        },
        {
          title: "r₁ + r₂ = 180° − A",
          body: "180° − A is the angle between the two normals. The two angles of refraction add up to A itself.",
        },
      ],
    },
  ],
};
